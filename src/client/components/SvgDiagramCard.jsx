import React, { useMemo, useState } from 'react';
import { sanitizeSvg } from '../../shared/sanitize-svg.js';
import { WidgetShell } from './WidgetShell.jsx';
import { DiagramLightbox } from './DiagramLightbox.jsx';

export function SvgDiagramCard({ data, streaming, inputActions }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const title = data?.title || '示意图';
  const subtitle = data?.subtitle;
  const caption = data?.caption;

  const sanitized = useMemo(() => sanitizeSvg(data?.svg || ''), [data?.svg]);

  const followUpText =
    typeof data?.followUpPrompt === 'string' && data.followUpPrompt.trim()
      ? data.followUpPrompt.trim()
      : `请结合「${title}」这张示意图，进一步展开关键细节或实际案例。`;

  const headerRight = sanitized.ok ? (
    <button
      type="button"
      className="diui-chip"
      onClick={() => setLightboxOpen(true)}
    >
      放大
    </button>
  ) : null;

  return (
    <>
      <WidgetShell
        title={title}
        subtitle={subtitle}
        streaming={streaming}
        headerRight={headerRight}
        summaryText="矢量示意图 · 点击「放大」全屏查看"
        followUpText={followUpText}
        sendLabel="继续讲解 →"
        inputActions={inputActions}
      >
        {!sanitized.ok ? (
          streaming ? (
            <div className="diui-svg-pending">
              <div className="diui-skeleton-card" style={{ height: '140px' }} />
              <span className="diui-svg-pending-label">正在绘制示意图…</span>
            </div>
          ) : (
            <p className="diui-card-sub">示意图内容不完整，暂无法渲染。</p>
          )
        ) : (
          <div className="diui-svg-stage">
            <div
              className="diui-svg-canvas"
              title="点击放大查看"
              onClick={() => setLightboxOpen(true)}
              dangerouslySetInnerHTML={{ __html: sanitized.svg }}
            />
            {caption ? <p className="diui-svg-caption">{caption}</p> : null}
          </div>
        )}
      </WidgetShell>

      {sanitized.ok ? (
        <DiagramLightbox
          open={lightboxOpen}
          title={title}
          subtitle={subtitle}
          caption={caption}
          onClose={() => setLightboxOpen(false)}
        >
          <div
            className="diui-svg-canvas diui-lightbox-svg"
            dangerouslySetInnerHTML={{ __html: sanitized.svg }}
          />
        </DiagramLightbox>
      ) : null}
    </>
  );
}
