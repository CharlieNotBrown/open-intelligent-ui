import React, { useState, useMemo, useEffect, useRef } from 'react';
import { computeFlowLayout, estimateTextWidth } from '../../shared/flow-layout.js';
import { WidgetShell } from './WidgetShell.jsx';
import { DiagramLightbox } from './DiagramLightbox.jsx';

let flowUidCounter = 0;

const TONE_CLASS = {
  cool: 'diui-svg-tone-cool',
  warm: 'diui-svg-tone-warm',
  hot: 'diui-svg-tone-hot',
  ok: 'diui-svg-tone-ok',
  ctrl: 'diui-svg-tone-ctrl',
};

function truncateForWidth(str, maxWidth, fontSize) {
  const s = String(str ?? '');
  if (!s) return '';
  if (estimateTextWidth(s, fontSize) <= maxWidth) return s;
  let out = '';
  for (const ch of s) {
    if (estimateTextWidth(out + ch + '…', fontSize) > maxWidth) break;
    out += ch;
  }
  return `${out}…`;
}

export function FlowDiagramCard({ data, streaming, inputActions }) {
  const uid = useRef(null);
  if (uid.current === null) {
    flowUidCounter += 1;
    uid.current = `diui-f-${flowUidCounter}`;
  }

  const rawNodes = Array.isArray(data?.nodes) ? data.nodes : [];
  const rawEdges = Array.isArray(data?.edges) ? data.edges : [];
  const rawGroups = Array.isArray(data?.groups) ? data.groups : [];
  const direction = data?.direction === 'lr' ? 'lr' : 'tb';

  const layout = useMemo(
    () =>
      computeFlowLayout({
        nodes: rawNodes,
        edges: rawEdges,
        groups: rawGroups,
        direction,
      }),
    [rawNodes, rawEdges, rawGroups, direction],
  );

  const [focusId, setFocusId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [playIdx, setPlayIdx] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasCycle = useMemo(() => layout.edges.some((e) => e.isBack), [layout.edges]);
  const nodeCount = layout.nodes.length;

  useEffect(() => {
    if (!playing || nodeCount < 2 || streaming) return undefined;
    const timer = setInterval(() => {
      setPlayIdx((prev) => {
        const cur = prev === null ? 0 : prev;
        const next = cur + 1;
        if (next >= nodeCount) {
          if (hasCycle) return 0;
          setPlaying(false);
          return cur;
        }
        return next;
      });
    }, 1700);
    return () => clearInterval(timer);
  }, [playing, nodeCount, hasCycle, streaming]);

  useEffect(() => {
    if (playIdx !== null && playIdx >= nodeCount) {
      setPlayIdx(null);
      setPlaying(false);
    }
  }, [playIdx, nodeCount]);

  const walkNode = playIdx !== null ? layout.nodes[playIdx] || null : null;
  const activeId = focusId || (playing && walkNode ? walkNode.id : null) || selectedId || walkNode?.id || null;

  const connectedNodes = new Set();
  const connectedEdgeIds = new Set();
  if (activeId) {
    connectedNodes.add(activeId);
    for (const edge of layout.edges) {
      if (playing && walkNode && !focusId) {
        if (edge.from === activeId) {
          connectedEdgeIds.add(edge.id);
          connectedNodes.add(edge.to);
        }
      } else if (edge.from === activeId || edge.to === activeId) {
        connectedEdgeIds.add(edge.id);
        connectedNodes.add(edge.from);
        connectedNodes.add(edge.to);
      }
    }
  }

  const selectedNode = layout.nodes.find((n) => n.id === selectedId) || walkNode || null;

  function togglePlay() {
    if (nodeCount < 2 || streaming) return;
    if (playing) {
      setPlaying(false);
      return;
    }
    setSelectedId(null);
    setPlayIdx((prev) => (prev === null || prev >= nodeCount - 1 ? 0 : prev));
    setPlaying(true);
  }

  function resetWalk() {
    setPlaying(false);
    setPlayIdx(null);
    setSelectedId(null);
    setFocusId(null);
  }

  function handleNodeClick(id) {
    setPlaying(false);
    setPlayIdx(null);
    setSelectedId((prev) => (prev === id ? null : id));
  }

  function renderSvg(idSuffix = '') {
    const arrowId = `${uid.current}${idSuffix}-arrow`;
    const arrowActiveId = `${uid.current}${idSuffix}-arrow-active`;
    return (
      <svg
        className="diui-flow-svg"
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        style={idSuffix === '' ? { maxWidth: `${layout.width}px` } : undefined}
        role="img"
        aria-label={data?.title || '流程图'}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker
            id={arrowId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.2"
            markerHeight="5.2"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="diui-svg-arrow-head" />
          </marker>
          <marker
            id={arrowActiveId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.6"
            markerHeight="5.6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="diui-svg-arrow-head is-active" />
          </marker>
        </defs>

        {/* Group frames */}
        {layout.groups.map((g) => (
          <g key={g.id} className="diui-svg-group">
            <rect
              className="diui-svg-group-rect"
              x={g.x}
              y={g.y}
              width={g.w}
              height={g.h}
              rx="16"
              ry="16"
            />
            <rect
              className="diui-svg-group-pill"
              x={g.x + 10}
              y={g.y + 8}
              width={g.labelW}
              height="19"
              rx="9.5"
              ry="9.5"
            />
            <text
              className="diui-svg-group-text"
              x={g.x + 10 + g.labelW / 2}
              y={g.y + 17.5}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {g.label}
            </text>
          </g>
        ))}

        {/* Edges */}
        {layout.edges.map((edge) => {
          const isActive = connectedEdgeIds.has(edge.id);
          const isDim = Boolean(activeId && !isActive);
          return (
            <g
              key={edge.id}
              className={`diui-svg-edge${isActive ? ' is-active' : ''}${isDim ? ' is-dim' : ''}${edge.isBack ? ' is-back' : ''}`}
            >
              <path
                className="diui-svg-edge-path"
                d={edge.path}
                fill="none"
                markerEnd={`url(#${isActive ? arrowActiveId : arrowId})`}
              />
              {isActive ? (
                <path className="diui-svg-edge-flow" d={edge.path} fill="none" />
              ) : null}
              {edge.label ? (
                <g transform={`translate(${edge.labelX}, ${edge.labelY})`}>
                  <rect
                    className="diui-svg-edge-ko"
                    x={-edge.labelW / 2 + 2}
                    y={-10}
                    width={Math.max(24, edge.labelW - 4)}
                    height={20}
                    rx={4}
                    ry={4}
                  />
                  <text
                    className="diui-svg-edge-text"
                    x={0}
                    y={0}
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {edge.label}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}

        {/* Nodes: calm neutral surface + semantic dot (quiet) or 3.5px left stripe (linear) + mono index */}
        {layout.nodes.map((node, idx) => {
          const toneClass = TONE_CLASS[node.tone] || 'diui-svg-tone-cool';
          const isDim = Boolean(activeId && !connectedNodes.has(node.id));
          const isSel = selectedId === node.id || (walkNode && walkNode.id === node.id);
          const titleText = truncateForWidth(node.label, Math.max(48, node.w - 64), 14.5);
          const subText = node.sub ? truncateForWidth(node.sub, Math.max(48, node.w - 32), 12) : '';
          const stepIdx = String(idx + 1).padStart(2, '0');
          const titleY = subText ? node.y + 24 : node.cy;
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`${node.label}${node.sub ? ' ' + node.sub : ''}`}
              className={`diui-svg-node ${toneClass}${isDim ? ' is-dim' : ''}${isSel ? ' is-selected' : ''}`}
              onMouseEnter={() => setFocusId(node.id)}
              onMouseLeave={() => setFocusId(null)}
              onClick={() => handleNodeClick(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNodeClick(node.id);
                }
              }}
            >
              <rect
                className="diui-svg-node-rect"
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="12"
                ry="12"
              />
              <rect
                className="diui-svg-node-stripe"
                x={node.x}
                y={node.y + 12}
                width="3.5"
                height={Math.max(20, node.h - 24)}
                rx="1.75"
              />
              <circle
                className="diui-svg-node-dot"
                cx={node.x + 18}
                cy={titleY}
                r="3.5"
              />
              <text
                className="diui-svg-node-title"
                x={node.x + 30}
                y={titleY}
                textAnchor="start"
                dominantBaseline="central"
              >
                {titleText}
              </text>
              <text
                className="diui-svg-node-idx"
                x={node.x + node.w - 14}
                y={titleY}
                textAnchor="end"
                dominantBaseline="central"
              >
                {stepIdx}
              </text>
              {subText ? (
                <text
                  className="diui-svg-node-sub"
                  x={node.x + 18}
                  y={node.y + 46}
                  textAnchor="start"
                  dominantBaseline="central"
                >
                  {subText}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    );
  }

  const headerRight =
    nodeCount >= 1 && !streaming ? (
      <div className="diui-chips">
        {nodeCount >= 2 ? (
          <button
            type="button"
            className={`diui-chip${playing ? ' is-active' : ''}`}
            onClick={togglePlay}
          >
            {playing ? '⏸ 暂停演示' : '▶ 逐步演示'}
          </button>
        ) : null}
        {(playIdx !== null || selectedId !== null) ? (
          <button type="button" className="diui-chip" onClick={resetWalk}>
            重置
          </button>
        ) : null}
        <button
          type="button"
          className="diui-chip"
          onClick={() => setLightboxOpen(true)}
        >
          放大
        </button>
      </div>
    ) : null;

  const summaryText =
    playIdx !== null && walkNode
      ? `第 ${playIdx + 1}/${nodeCount} 步：${walkNode.label}${walkNode.sub ? ` · ${walkNode.sub}` : ''}`
      : selectedId && selectedNode
        ? `已选：${selectedNode.label}${selectedNode.sub ? ` · ${selectedNode.sub}` : ''}`
        : '悬停查看流向 · 点击节点可追问';

  const followUpText = selectedNode
    ? `在「${data?.title || '流程图'}」里，请详细解释「${selectedNode.label}」这一环节的作用和关键边界。`
    : '';

  return (
    <>
      <WidgetShell
        title={data?.title || '流程图'}
        subtitle={data?.subtitle}
        streaming={streaming}
        headerRight={headerRight}
        summaryText={summaryText}
        followUpText={followUpText}
        sendLabel="展开该环节 →"
        inputActions={inputActions}
      >
        {layout.nodes.length === 0 ? (
          <div className="diui-skeleton">
            <div className="diui-skeleton-card" />
            <div className="diui-skeleton-card" />
          </div>
        ) : (
          <div className="diui-flow-stage">{renderSvg('')}</div>
        )}
      </WidgetShell>

      {layout.nodes.length > 0 ? (
        <DiagramLightbox
          open={lightboxOpen}
          title={data?.title || '流程图'}
          subtitle={data?.subtitle}
          onClose={() => setLightboxOpen(false)}
        >
          {renderSvg('-modal')}
        </DiagramLightbox>
      ) : null}
    </>
  );
}
