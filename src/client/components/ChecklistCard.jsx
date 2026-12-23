import React, { useState } from 'react';
import { WidgetShell, pillToneClass } from './WidgetShell.jsx';

export function ChecklistCard({ data, streaming, inputActions }) {
  const items = Array.isArray(data?.items)
    ? data.items.filter((i) => i && typeof i === 'object' && i.title)
    : [];

  // Map of itemId -> boolean override so streaming additions never reset ticks.
  const [checkedMap, setCheckedMap] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  const isItemDone = (item, idx) => {
    const key = item.id || String(idx);
    if (Object.prototype.hasOwnProperty.call(checkedMap, key)) return checkedMap[key];
    return Boolean(item.checked);
  };

  const doneCount = items.filter((item, idx) => isItemDone(item, idx)).length;
  const pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
  const remaining = items.filter((item, idx) => !isItemDone(item, idx)).map((i) => i.title);

  const summaryText =
    items.length === 0
      ? '等待清单项…'
      : doneCount === items.length
        ? `全部 ${items.length} 项已完成`
        : `已完成 ${doneCount} / ${items.length} 项 · 剩余 ${items.length - doneCount} 项`;

  const followUpText = items.length
    ? remaining.length > 0
      ? `我在「${data?.title || '执行清单'}」已完成 ${doneCount}/${items.length} 项，还剩：${remaining.join('、')}。请重点协助处理剩余项。`
      : `「${data?.title || '执行清单'}」的 ${items.length} 项已全部完成，请给出验证方法或下一步建议。`
    : '';

  const headerRight = (
    <span className={doneCount === items.length && items.length > 0 ? 'diui-pill diui-pill-success' : 'diui-pill diui-pill-primary'}>
      {doneCount} / {items.length}
    </span>
  );

  async function handleCopy(e, key, cmd) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  return (
    <WidgetShell
      title={data?.title || '执行清单'}
      subtitle={data?.subtitle}
      streaming={streaming}
      headerRight={headerRight}
      summaryText={summaryText}
      followUpText={followUpText}
      sendLabel="反馈进度继续 →"
      inputActions={inputActions}
    >
      <div className="diui-bar-track">
        <div className="diui-bar-fill is-success" style={{ width: `${pct}%` }} />
      </div>

      {items.length > 0 ? (
        <div className="diui-checklist">
          {items.map((item, idx) => {
            const key = item.id || String(idx);
            const done = isItemDone(item, idx);
            return (
              <div
                key={key}
                role="checkbox"
                aria-checked={done}
                tabIndex={0}
                className={`diui-check-item${done ? ' is-done' : ''}`}
                onClick={() => setCheckedMap((prev) => ({ ...prev, [key]: !done }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCheckedMap((prev) => ({ ...prev, [key]: !done }));
                  }
                }}
              >
                <span className="diui-check-box">{done ? '✓' : ''}</span>
                <div className="diui-check-body">
                  <div className="diui-check-title-row">
                    <span className="diui-check-title">{item.title}</span>
                    {item.tag ? <span className={pillToneClass(item.tagTone)}>{item.tag}</span> : null}
                  </div>
                  {item.detail ? <span className="diui-check-detail">{item.detail}</span> : null}
                  {item.command ? (
                    <div className="diui-cmd-row">
                      <code className="diui-cmd">{item.command}</code>
                      <button
                        type="button"
                        className={`diui-copy-btn${copiedId === key ? ' is-copied' : ''}`}
                        onClick={(e) => handleCopy(e, key, item.command)}
                      >
                        {copiedId === key ? '已复制' : '复制'}
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="diui-skeleton">
          <div className="diui-skeleton-card" />
          <div className="diui-skeleton-card" />
        </div>
      )}
    </WidgetShell>
  );
}
