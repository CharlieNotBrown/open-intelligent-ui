import React, { useState } from 'react';
import { WidgetShell, gridColsClass } from './WidgetShell.jsx';

const normId = (s) => String(s || '').replace(/[-_\s]/g, '').toLowerCase();

function findScore(scoresObj, optId) {
  if (!scoresObj || typeof scoresObj !== 'object') return undefined;
  if (scoresObj[optId] !== undefined) return scoresObj[optId];
  const target = normId(optId);
  const key = Object.keys(scoresObj).find((k) => normId(k) === target);
  return key !== undefined ? scoresObj[key] : undefined;
}

function normalizeTags(val) {
  if (Array.isArray(val)) {
    return val
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') return item.text || item.label || item.title || '';
        return '';
      })
      .filter(Boolean);
  }
  if (typeof val === 'string' && val.trim()) return [val.trim()];
  return [];
}

function getOptName(opt) {
  return opt?.name || opt?.title || opt?.label || '';
}

export function ComparisonCard({ data, streaming, inputActions }) {
  const options = Array.isArray(data?.options)
    ? data.options.filter((o) => o && typeof o === 'object' && getOptName(o))
    : [];
  const lenses = Array.isArray(data?.lenses)
    ? data.lenses.filter((l) => l && typeof l === 'object' && l.label)
    : [];

  const [activeLensIdx, setActiveLensIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  const lens = lenses[activeLensIdx] || lenses[0] || null;
  const fallbackRec = options.find((o) => o.recommended)?.id || options[0]?.id || '';
  const recId = lens?.recommendedId || lens?.recommended || fallbackRec;
  const effectiveSelected =
    options.find((o) => o.id === selectedId)?.id || fallbackRec;
  const selectedOpt = options.find((o) => o.id === effectiveSelected) || null;

  const summaryParts = [];
  if (lens) summaryParts.push(`视角：${lens.label}`);
  if (selectedOpt) {
    summaryParts.push(
      `已选：${getOptName(selectedOpt)}${selectedOpt.headline ? ` (${selectedOpt.headline})` : ''}`,
    );
  }

  const followUpText = selectedOpt
    ? `在「${data?.title || '方案对比'}」中我倾向「${getOptName(selectedOpt)}」${lens ? `（侧重「${lens.label}」）` : ''}，请给出具体的落地步骤与关键注意点。`
    : '';

  const headerRight = lenses.length > 0 ? (
    <div className="diui-seg" role="tablist" aria-label="评估视角">
      {lenses.map((l, idx) => (
        <button
          key={l.id || idx}
          type="button"
          role="tab"
          aria-selected={idx === (lenses[activeLensIdx] ? activeLensIdx : 0)}
          className={`diui-seg-btn${idx === (lenses[activeLensIdx] ? activeLensIdx : 0) ? ' is-active' : ''}`}
          onClick={() => setActiveLensIdx(idx)}
        >
          {l.label}
        </button>
      ))}
    </div>
  ) : null;

  return (
    <WidgetShell
      title={data?.title || '方案对比'}
      subtitle={data?.subtitle}
      streaming={streaming}
      headerRight={headerRight}
      summaryText={summaryParts.join(' · ')}
      followUpText={followUpText}
      sendLabel="深入展开所选 →"
      inputActions={inputActions}
    >
      {options.length > 0 ? (
        <div className={gridColsClass(options.length)}>
          {options.map((opt, idx) => {
            const oid = opt.id || String(idx);
            const isRec = Boolean(recId && (opt.id === recId || normId(opt.id) === normId(recId)));
            const isSel = oid === effectiveSelected || opt.id === effectiveSelected;
            const lensScore = findScore(lens?.scores, opt.id);
            const score = lensScore !== undefined ? Number(lensScore) : opt.score !== undefined ? Number(opt.score) : null;
            const pct = score !== null && Number.isFinite(score) ? Math.max(4, Math.min(100, score)) : null;

            const optName = getOptName(opt);
            const pros = normalizeTags(opt.pros);
            const cons = normalizeTags(opt.cons);

            return (
              <button
                key={oid}
                type="button"
                className={`diui-card${isSel ? ' is-selected' : ''}`}
                onClick={() => setSelectedId(opt.id || oid)}
              >
                <div className="diui-card-head">
                  <span className="diui-card-title">{optName}</span>
                  {isRec ? (
                    <span className="diui-pill diui-pill-success">{opt.badge || '推荐'}</span>
                  ) : opt.badge ? (
                    <span className="diui-pill diui-pill-muted">{opt.badge}</span>
                  ) : null}
                </div>
                {opt.headline ? (
                  <div className="diui-metric-row">
                    <span className="diui-metric-big">{opt.headline}</span>
                    {opt.headlineUnit ? <span className="diui-metric-unit">{opt.headlineUnit}</span> : null}
                  </div>
                ) : null}
                {opt.summary ? <p className="diui-card-sub">{opt.summary}</p> : null}
                {pct !== null ? (
                  <div className="diui-bar-track">
                    <div
                      className={`diui-bar-fill${isRec ? ' is-success' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                ) : null}
                {(pros.length || cons.length) ? (
                  <div className="diui-pills">
                    {pros.map((p, i) => (
                      <span key={`p-${i}`} className="diui-pill diui-pill-success">{p}</span>
                    ))}
                    {cons.map((c, i) => (
                      <span key={`c-${i}`} className="diui-pill diui-pill-warning">{c}</span>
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
