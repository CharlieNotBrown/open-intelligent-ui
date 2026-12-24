import React, { useState, useRef, useEffect, useContext } from 'react';

export const WidgetMetaContext = React.createContext(null);

export function pillToneClass(tone) {
  if (tone === 'success') return 'diui-pill diui-pill-success';
  if (tone === 'warning') return 'diui-pill diui-pill-warning';
  if (tone === 'primary') return 'diui-pill diui-pill-primary';
  if (tone === 'danger') return 'diui-pill diui-pill-danger';
  return 'diui-pill diui-pill-muted';
}

export function gridColsClass(count) {
  if (count >= 4) return 'diui-grid diui-grid-4';
  if (count === 3) return 'diui-grid diui-grid-3';
  return 'diui-grid diui-grid-2';
}

export { formatNumber } from '../../shared/format-number.js';

export function WidgetShell({
  title,
  subtitle,
  streaming,
  headerRight,
  summaryText,
  followUpText,
  sendLabel = '直接追问 →',
  inputActions,
  children,
}) {
  const [feedback, setFeedback] = useState(null);
  const timerRef = useRef(null);
  const meta = useContext(WidgetMetaContext);
  const onToggleSource = meta?.onToggleSource;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const hasActions = Boolean(
    inputActions && typeof inputActions.setDraft === 'function' && followUpText,
  );
  const canSubmit = hasActions && typeof inputActions.submit === 'function';

  function flash(kind, text) {
    clearTimeout(timerRef.current);
    setFeedback({ kind, text });
    timerRef.current = setTimeout(() => setFeedback(null), 1800);
  }

  function handleFill() {
    if (!hasActions) return;
    inputActions.setDraft(followUpText);
    flash('fill', '已填入输入框 ✓');
  }

  function handleSend() {
    if (!canSubmit) return;
    inputActions.setDraft(followUpText);
    inputActions.submit();
    flash('send', '已发送追问 ✓');
  }

  return (
    <div className="diui-widget" data-diui-streaming={streaming || undefined}>
      {(title || subtitle || streaming || headerRight || onToggleSource) ? (
        <div className="diui-header">
          <div className="diui-title-group">
            {title ? <h3 className="diui-title">{title}</h3> : null}
            {subtitle ? <span className="diui-subtitle">{subtitle}</span> : null}
            {streaming ? (
              <span className="diui-live-pill">
                <span className="diui-live-dot" />
                生成中
              </span>
            ) : null}
          </div>
          {(headerRight || onToggleSource) ? (
            <div className="diui-header-right">
              {headerRight || null}
              {onToggleSource ? (
                <button
                  type="button"
                  className="diui-source-icon"
                  title="查看源码"
                  aria-label="查看源码"
                  onClick={onToggleSource}
                >
                  {'</>'}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="diui-content">
        {children}
      </div>

      {(summaryText || hasActions) ? (
        <div className="diui-footer">
          <span className={`diui-summary${feedback ? ' is-ok' : ''}`}>
            {feedback ? feedback.text : summaryText || ''}
          </span>
          {hasActions ? (
            <div className="diui-footer-actions">
              <button
                type="button"
                className={`diui-btn diui-btn-ghost${feedback?.kind === 'fill' ? ' is-done' : ''}`}
                onClick={handleFill}
              >
                {feedback?.kind === 'fill' ? '已填入 ✓' : '填进输入框'}
              </button>
              {canSubmit ? (
                <button
                  type="button"
                  className={`diui-btn diui-btn-primary${feedback?.kind === 'send' ? ' is-done' : ''}`}
                  onClick={handleSend}
                >
                  {feedback?.kind === 'send' ? '已发送 ✓' : sendLabel}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
