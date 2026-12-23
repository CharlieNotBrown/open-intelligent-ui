import React, { useState } from 'react';
import { evaluateExpr } from '../../shared/expr.js';
import { WidgetShell, formatNumber, gridColsClass, pillToneClass } from './WidgetShell.jsx';

function safeEval(expr, scope, fallback = 0) {
  if (!expr) return fallback;
  try {
    return evaluateExpr(expr, scope);
  } catch {
    return fallback;
  }
}

export function CalculatorCard({ data, streaming, inputActions }) {
  const inputs = Array.isArray(data?.inputs)
    ? data.inputs.filter((i) => i && typeof i === 'object' && i.id && i.label)
    : [];
  const outputs = Array.isArray(data?.outputs)
    ? data.outputs.filter((o) => o && typeof o === 'object' && o.id && o.label && o.formula)
    : [];

  // Only store user overrides so streaming newly-arrived inputs never wipe adjustments.
  const [overrides, setOverrides] = useState({});
  const [selectedId, setSelectedId] = useState(null);

  const state = {};
  for (const inp of inputs) {
    if (Object.prototype.hasOwnProperty.call(overrides, inp.id)) {
      state[inp.id] = overrides[inp.id];
    } else if (inp.type === 'toggle') {
      state[inp.id] = Boolean(inp.default);
    } else if (inp.type === 'select') {
      const first = inp.options?.[0]?.value ?? 0;
      state[inp.id] = inp.default !== undefined ? inp.default : first;
    } else {
      state[inp.id] = inp.default !== undefined ? Number(inp.default) : Number(inp.min ?? 0);
    }
  }

  const scope = { ...state };
  const computed = outputs.map((out) => {
    const raw = safeEval(out.formula, scope, 0);
    scope[out.id] = raw;
    return {
      out,
      id: out.id,
      label: out.label,
      raw: Number(raw) || 0,
      display: formatNumber(raw, out.decimals ?? 0, out.prefix || '', out.suffix || ''),
    };
  });

  const maxAbs = Math.max(...computed.map((c) => Math.abs(c.raw)), 1);
  const effectiveSelected = computed.find((c) => c.id === selectedId)?.id || computed[0]?.id || '';

  const paramsText = inputs
    .map((inp) => {
      if (inp.type === 'toggle') return `${inp.label}:${state[inp.id] ? '开' : '关'}`;
      if (inp.type === 'select') {
        const hit = (inp.options || []).find((o) => o.value === state[inp.id]);
        return `${inp.label}:${hit ? hit.label : state[inp.id]}`;
      }
      return `${inp.label}:${state[inp.id]}${inp.unit || ''}`;
    })
    .join(' · ');

  const resultsText = computed.map((c) => `${c.label}=${c.display}`).join('，');
  const selItem = computed.find((c) => c.id === effectiveSelected);
  const summaryText = selItem
    ? `${paramsText}${paramsText ? ' · ' : ''}已选 ${selItem.label} (${selItem.display})`
    : paramsText;

  const followUpText = resultsText
    ? `按我在「${data?.title || '参数估算'}」里调好的参数（${paramsText}；结果：${resultsText}），请给出具体建议。`
    : '';

  return (
    <WidgetShell
      title={data?.title || '参数估算器'}
      subtitle={data?.subtitle}
      streaming={streaming}
      summaryText={summaryText}
      followUpText={followUpText}
      sendLabel="带入参数继续 →"
      inputActions={inputActions}
    >
      {inputs.length > 0 ? (
        <div className="diui-controls">
          {inputs.map((inp) => {
            if (inp.type === 'toggle') {
              const on = Boolean(state[inp.id]);
              return (
                <div key={inp.id} className="diui-control-item">
                  <div className="diui-toggle-row">
                    <span className="diui-control-label">{inp.label}</span>
                    <button
                      type="button"
                      className={`diui-toggle${on ? ' is-on' : ''}`}
                      onClick={() => setOverrides((prev) => ({ ...prev, [inp.id]: !on }))}
                    >
                      {on ? inp.onLabel || '已开启' : inp.offLabel || '未开启'}
                    </button>
                  </div>
                </div>
              );
            }
            if (inp.type === 'select') {
              const opts = Array.isArray(inp.options) ? inp.options : [];
              return (
                <div key={inp.id} className="diui-control-item">
                  <span className="diui-control-label">{inp.label}</span>
                  <div className="diui-chips">
                    {opts.map((o, idx) => (
                      <button
                        key={`${o.value}-${idx}`}
                        type="button"
                        className={`diui-chip${state[inp.id] === o.value ? ' is-active' : ''}`}
                        onClick={() => setOverrides((prev) => ({ ...prev, [inp.id]: o.value }))}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            }
            const min = Number(inp.min ?? 0);
            const max = Number(inp.max ?? 100);
            const step = inp.step ?? 1;
            const pct = max > min ? Math.max(0, Math.min(100, ((Number(state[inp.id]) - min) / (max - min)) * 100)) : 0;
            return (
              <div key={inp.id} className="diui-control-item">
                <div className="diui-control-top">
                  <span className="diui-control-label">{inp.label}</span>
                  <span className="diui-control-val">
                    {state[inp.id]}{inp.unit ? ` ${inp.unit}` : ''}
                  </span>
                </div>
                <input
                  type="range"
                  className="diui-slider"
                  min={min}
                  max={max}
                  step={step}
                  value={state[inp.id]}
                  style={{ '--pct': `${pct}%` }}
                  onChange={(e) =>
                    setOverrides((prev) => ({ ...prev, [inp.id]: Number(e.target.value) }))
                  }
                />
              </div>
            );
          })}
        </div>
      ) : null}

      {computed.length > 0 ? (
        <div className={gridColsClass(computed.length)}>
          {computed.map((item) => {
            const isHighlight = item.out.highlightWhen
              ? Boolean(safeEval(item.out.highlightWhen, scope, false))
              : false;
            const isSel = item.id === effectiveSelected;
            const pct = computed.length >= 2
              ? Math.max(4, Math.min(100, Math.round((Math.abs(item.raw) / maxAbs) * 100)))
              : null;

            return (
              <button
                key={item.id}
                type="button"
                className={`diui-card${isSel ? ' is-selected' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="diui-card-head">
                  <span className="diui-card-title">{item.label}</span>
                  {isHighlight ? (
                    <span className="diui-pill diui-pill-success">
                      {item.out.highlightLabel || '推荐'}
                    </span>
                  ) : null}
                </div>
                <div className="diui-metric-row">
                  <span className="diui-metric-big">{item.display}</span>
                  {item.out.note ? <span className="diui-metric-unit">{item.out.note}</span> : null}
                </div>
                {pct !== null ? (
                  <div className="diui-bar-track">
                    <div
                      className={`diui-bar-fill${isHighlight ? ' is-success' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                ) : null}
                {item.out.tags?.length ? (
                  <div className="diui-pills">
                    {item.out.tags.map((t, idx) => (
                      <span key={idx} className={pillToneClass(t.tone)}>{t.text}</span>
                    ))}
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
