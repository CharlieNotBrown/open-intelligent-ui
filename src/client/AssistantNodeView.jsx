import React, { memo, useMemo, useEffect, Fragment } from 'react';
import { MarkdownText, JsonBlock } from '@deepseek-ai/dsh-client-ui-primitives';
import { splitAssistantText } from '../shared/split-text.js';
import { UiBlockRenderer } from './UiBlockRenderer.jsx';
import { reportDebug } from './debug.js';
import { useDiuiSkin } from './skin.js';

const reportedUiBlocks = new Set();

function recordUiBlockRendered(step, idx, widgetType, complete) {
  const key = `${step ?? 'unknown'}:${idx}:${widgetType}:${complete ? 'done' : 'stream'}`;
  if (reportedUiBlocks.has(key)) return;
  if (reportedUiBlocks.size > 200) reportedUiBlocks.clear();
  reportedUiBlocks.add(key);
  reportDebug('ui-block-rendered', { step: step ?? null, widgetType, complete: Boolean(complete) });
}

function blockBelongsToGroupPart(kind, groupPart) {
  if (groupPart === 'reasoning') return kind === 'reasoning';
  if (groupPart === 'response') return kind !== 'reasoning';
  return true;
}

function markdownLabels(safeT) {
  return {
    code: {
      copyLabel: safeT('copy'),
      copiedLabel: safeT('copied'),
    },
    footnotes: safeT('markdown.footnotes'),
  };
}

const MixedTextBody = memo(function MixedTextBody({
  text,
  step,
  streaming,
  interrupted,
  labels,
  mentions,
  inputActions,
}) {
  const safeText = typeof text === 'string' ? text : '';
  const segments = useMemo(
    () => splitAssistantText(safeText, streaming, interrupted),
    [safeText, streaming, interrupted],
  );

  useEffect(() => {
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (seg && seg.kind !== 'markdown') {
        recordUiBlockRendered(step, i, seg.widgetType, seg.complete);
      }
    }
  }, [segments, step]);

  return (
    <>
      {segments.map((seg, i) => {
        if (seg.kind === 'markdown') {
          if (seg.text.trim().length === 0) return null;
          return (
            <MarkdownText
              key={`md-${i}`}
              text={seg.text}
              streaming={streaming}
              labels={labels}
              fileMentions={mentions}
            />
          );
        }
        return (
          <UiBlockRenderer
            key={`ui-${i}-${seg.widgetType}`}
            widgetType={seg.widgetType}
            raw={seg.raw}
            complete={seg.complete}
            streaming={streaming}
            rawFence={seg.rawFence}
            labels={labels}
            inputActions={inputActions}
          />
        );
      })}
    </>
  );
});

export const AssistantNodeView = memo(function AssistantNodeView({
  node,
  renderSlot,
  renderMessageImages,
  loadImage,
  fileMentions,
  t,
  useTurnData,
  openFile,
  turnProcess,
  inputActions,
  groupPart,
}) {
  const [skin] = useDiuiSkin();
  const safeT = typeof t === 'function' ? t : (k) => k;
  const data = node?.data ?? {};
  const streaming = data.status === 'running';
  const interrupted = data.status === 'interrupted';
  const locationKind = node?.location?.kind;

  const turn =
    locationKind === 'turn' || locationKind === 'step'
      ? node.location.turn
      : undefined;
  const tail = typeof useTurnData === 'function' ? useTurnData('turn-tail') : undefined;

  const owner = useMemo(() => {
    if (turn?.status !== 'closed' || data?.finalNode === undefined) return undefined;
    if (tail?.closing?.finalNode?.seq !== data?.finalNode?.seq) return undefined;
    return { turn, seq: data.finalNode.seq, openFile };
  }, [data?.finalNode, openFile, tail, turn]);

  const mentions = useMemo(
    () => (owner === undefined || typeof fileMentions !== 'function' ? undefined : fileMentions(owner)),
    [fileMentions, owner],
  );
  const labels = useMemo(() => markdownLabels(safeT), [safeT]);

  const reasoningHidden =
    turnProcess !== undefined &&
    turnProcess.foldable &&
    turnProcess.spec?.answerStep === data.step &&
    turnProcess.spec?.inlineReasoning &&
    !turnProcess.open;

  const blocks = Array.isArray(data?.blocks) ? data.blocks : [];
  const rendered = [];
  const last = blocks.length - 1;

  try {
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (!block) continue;
      if (!blockBelongsToGroupPart(block.kind, groupPart)) continue;

      switch (block.kind) {
        case 'text':
          rendered.push(
            <MixedTextBody
              key={i}
              text={block.text}
              step={data.step}
              streaming={streaming}
              interrupted={interrupted}
              labels={labels}
              mentions={mentions}
              inputActions={inputActions}
            />,
          );
          break;
        case 'reasoning':
          if (reasoningHidden) break;
          rendered.push(
            <details key={i} className="diui-think" open={streaming && i === last}>
              <summary>{safeT('message.think')}</summary>
              <MarkdownText text={typeof block.text === 'string' ? block.text : ''} streaming={streaming && i === last} labels={labels} />
            </details>,
          );
          break;
        case 'image': {
          const start = i;
          const group = [block];
          while (i + 1 < blocks.length && blocks[i + 1]?.kind === 'image') {
            group.push(blocks[++i]);
          }
          const images = group.map(({ attachment }) => ({ attachment }));
          let imageNode = null;
          if (typeof renderSlot === 'function') {
            imageNode = renderSlot('conversation.chat.message.images', {
              images,
              loadImage,
              align: 'start',
            });
          } else if (typeof renderMessageImages === 'function') {
            imageNode = renderMessageImages({
              images,
              align: 'start',
            });
          }
          if (imageNode !== null && imageNode !== undefined) {
            rendered.push(<Fragment key={start}>{imageNode}</Fragment>);
          }
          break;
        }
        case 'tool-call':
          break;
        default:
          rendered.push(
            <JsonBlock
              key={i}
              label={safeT('message.unknownBlock')}
              payload={'block' in block ? block.block : block}
              truncatedLabel={(total) => safeT('json.truncated', { total })}
            />,
          );
      }
    }
  } catch (err) {
    reportDebug('assistant-render-error', {
      message: String(err?.message || err),
      stack: String(err?.stack || ''),
    });
    rendered.length = 0;
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (!block || !blockBelongsToGroupPart(block.kind, groupPart)) continue;
      if (block.kind === 'text' && typeof block.text === 'string') {
        rendered.push(
          <MarkdownText
            key={`fallback-${i}`}
            text={block.text}
            streaming={streaming}
            labels={labels}
            fileMentions={mentions}
          />,
        );
      }
    }
  }

  const showStopped = interrupted && groupPart !== 'reasoning';
  const legacyStreamingShell = streaming && groupPart === undefined;
  if (rendered.length === 0 && !showStopped && !legacyStreamingShell) return null;

  return (
    <div
      className="diui-root"
      data-streaming={streaming || undefined}
      data-dsh-intelligent-ui=""
      data-diui-skin={skin}
    >
      <div className="diui-body">
        {rendered}
        {showStopped ? <span className="diui-stopped">{safeT('message.stopped')}</span> : null}
      </div>
    </div>
  );
});
