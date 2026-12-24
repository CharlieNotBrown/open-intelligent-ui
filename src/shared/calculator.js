// Pure calculator evaluation helpers shared across UI components and tests.
// Always keeps full raw numeric precision for chained formulas, highlightWhen,
// and bar proportions; formatting happens strictly at final display layer.

import { evaluateExpr } from './expr.js';
import { formatNumber } from './format-number.js';

export function safeEval(expr, scope, fallback = Number.NaN) {
  if (!expr) return fallback;
  try {
    return evaluateExpr(expr, scope);
  } catch {
    return fallback;
  }
}

export function resolveCalculatorState(inputs, overrides = {}) {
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
  return state;
}

export function computeCalculatorOutputs(outputs, state) {
  const scope = { ...state };
  const rawItems = outputs.map((out) => {
    const raw = safeEval(out.formula, scope, Number.NaN);
    scope[out.id] = raw;
    return { out, raw };
  });

  const finiteAbs = rawItems
    .filter((item) => typeof item.raw === 'number' && Number.isFinite(item.raw))
    .map((item) => Math.abs(item.raw));
  const maxAbs = Math.max(...finiteAbs, 1);
  const hasFiniteBars = rawItems.length >= 2 && finiteAbs.length > 0;

  const computed = rawItems.map(({ out, raw }) => ({
    out,
    id: out.id,
    label: out.label,
    raw,
    display: formatNumber(raw, out.decimals, out.prefix || '', out.suffix || ''),
    isHighlight: out.highlightWhen ? Boolean(safeEval(out.highlightWhen, scope, false)) : false,
    pct:
      hasFiniteBars && typeof raw === 'number' && Number.isFinite(raw)
        ? Math.max(4, Math.min(100, Math.round((Math.abs(raw) / maxAbs) * 100)))
        : null,
  }));

  return { scope, computed, maxAbs };
}
