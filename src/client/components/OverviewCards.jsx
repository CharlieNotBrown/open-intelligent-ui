import React, { useState } from 'react';
import { WidgetShell, gridColsClass, pillToneClass } from './WidgetShell.jsx';

export function OverviewCards({ data, streaming, inputActions }) {
  const items = Array.isArray(data?.items)
    ? data.items.filter((i) => i && typeof i === 'object' && i.title)
    : [];
  const groups = Array.from(new Set(items.map((i) => i.group).filter(Boolean)));

  const [activeGroup, setActiveGroup] = useState('ALL');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = activeGroup === 'ALL' ? items : items.filter((i) => i.group === activeGroup);
  const selectedItem = items.find((i) => (i.id || i.title) === selectedId) || items[0] || null;

  const headerRight = groups.length >= 2 ? (
    <div className="diui-chips">
      {['ALL', ...groups].map((g) => (
        <button
          key={g}
          type="button"
          className={`diui-chip${activeGroup === g ? ' is-active' : ''}`}
          onClick={() => setActiveGroup(g)}
        >
          {g === 'ALL' ? '全部' : g}
        </button>
      ))}
    </div>
  ) : null;

  return (
    <WidgetShell
      title={data?.title || '要点速览'}
      subtitle={data?.subtitle}
      streaming={streaming}
      headerRight={headerRight}
      summaryText={selectedItem ? `已选：${selectedItem.title}` : ''}
      followUpText={
        selectedItem
          ? `请围绕「${data?.title || '要点速览'}」里的「${selectedItem.title}」展开详细说明和实践建议。`
          : ''
      }
      sendLabel="深入展开此项 →"
      inputActions={inputActions}
    >
      {filtered.length > 0 ? (
        <div className={gridColsClass(filtered.length)}>
          {filtered.map((item, idx) => {
            const key = item.id || item.title || String(idx);
            const isSel = selectedItem && (selectedItem.id || selectedItem.title) === key;
            return (
              <button
                key={key}
                type="button"
                className={`diui-card${isSel ? ' is-selected' : ''}`}
                onClick={() => setSelectedId(key)}
              >
                <div className="diui-card-head">
                  <span className="diui-card-title">{item.title}</span>
                  {item.badge ? (
                    <span className={pillToneClass(item.badgeTone || 'primary')}>{item.badge}</span>
                  ) : null}
                </div>
                {item.summary ? <p className="diui-card-sub">{item.summary}</p> : null}
                {item.tags?.length ? (
                  <div className="diui-pills">
                    {item.tags.map((t, ti) =>
                      typeof t === 'string' ? (
                        <span key={ti} className="diui-pill diui-pill-muted">{t}</span>
                      ) : (
                        <span key={ti} className={pillToneClass(t.tone)}>{t.text}</span>
                      ),
                    )}
                  </div>
                ) : null}
              </button>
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
