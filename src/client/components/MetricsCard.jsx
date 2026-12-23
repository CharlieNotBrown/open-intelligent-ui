import React, { useState } from 'react';
import { WidgetShell, formatNumber, pillToneClass } from './WidgetShell.jsx';

export function MetricsCard({ data, streaming, inputActions }) {
  const items = Array.isArray(data?.items)
    ? data.items.filter((i) => i && typeof i === 'object' && i.label && Number.isFinite(Number(i.value)))
    : [];
  const unit = data?.unit || '';
  const decimals = data?.decimals ?? 0;
  const lowerIsBetter = Boolean(data?.lowerIsBetter);

  const [sortMode, setSortMode] = useState('default');
  const [selectedId, setSelectedId] = useState(null);

  const vals = items.map((i) => Number(i.value));
  const maxVal = Math.max(...vals, 1);
  const bestVal = items.length >= 2 ? (lowerIsBetter ? Math.min(...vals) : Math.max(...vals)) : null;

  const sorted = [...items];
  if (sortMode === 'asc') sorted.sort((a, b) => Number(a.value) - Number(b.value));
  else if (sortMode === 'desc') sorted.sort((a, b) => Number(b.value) - Number(a.value));

  const effectiveSelected = items.find((i) => (i.id || i.label) === selectedId) || items[0] || null;
  const selDisplay = effectiveSelected
    ? effectiveSelected.displayValue || formatNumber(effectiveSelected.value, decimals, '', unit)
    : '';

  const headerRight = items.length >= 2 ? (
    <div className="diui-chips">
      {[
        { id: 'default', label: '默认' },
        { id: 'asc', label: '升序' },
        { id: 'desc', label: '降序' },
      ].map((m) => (
        <button
          key={m.id}
          type="button"
          className={`diui-chip${sortMode === m.id ? ' is-active' : ''}`}
          onClick={() => setSortMode(m.id)}
        >
          {m.label}
        </button>
      ))}
    </div>
  ) : null;

  return (
    <WidgetShell
      title={data?.title || '指标对比'}
      subtitle={data?.subtitle}
      streaming={streaming}
      headerRight={headerRight}
      summaryText={effectiveSelected ? `已选：${effectiveSelected.label} (${selDisplay})` : ''}
      followUpText={
        effectiveSelected
          ? `针对「${data?.title || '指标对比'}」中的「${effectiveSelected.label}」(${selDisplay})，请分析原因并给出优化建议。`
          : ''
      }
      sendLabel="分析该指标 →"
      inputActions={inputActions}
    >
      {sorted.length > 0 ? (
        <div className="diui-metrics">
          {sorted.map((item, idx) => {
            const key = item.id || item.label || String(idx);
            const numVal = Number(item.value);
            const isBest = bestVal !== null && numVal === bestVal;
            const isSel = effectiveSelected && (effectiveSelected.id || effectiveSelected.label) === key;
            const pct = Math.max(4, Math.min(100, Math.round((Math.max(0, numVal) / maxVal) * 100)));
            const displayVal = item.displayValue || formatNumber(numVal, decimals, '', unit);

            return (
              <button
                key={key}
                type="button"
                className={`diui-metric-item${isSel ? ' is-selected' : ''}`}
                onClick={() => setSelectedId(key)}
              >
                <div className="diui-metric-item-top">
                  <div className="diui-metric-name-wrap">
                    <span className="diui-metric-name">{item.label}</span>
                    {isBest ? (
                      <span className="diui-pill diui-pill-success">
                        {lowerIsBetter ? '最低' : '最优'}
                      </span>
                    ) : item.badge ? (
                      <span className={pillToneClass(item.badgeTone)}>{item.badge}</span>
                    ) : null}
                  </div>
                  <span className="diui-metric-value">{displayVal}</span>
                </div>
                <div className="diui-bar-track">
                  <div
                    className={`diui-bar-fill${isBest ? ' is-success' : isSel ? ' is-primary' : ''}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {item.note ? <span className="diui-metric-note">{item.note}</span> : null}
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
