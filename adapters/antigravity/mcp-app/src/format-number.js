// Zero-dependency smart number formatter for ui-calc and ui-metrics.
// - Adaptive precision when decimals is omitted/null/invalid.
// - Strict fixed precision when decimals is an explicit non-negative integer (including 0).
// - Safe handling for NaN, ±Infinity, undefined, negative zero, and JS float noise.

function cleanZero(n) {
  return Object.is(n, -0) || n === 0 ? 0 : n;
}

export function normalizeDecimals(decimals) {
  if (
    decimals === undefined ||
    decimals === null ||
    decimals === '' ||
    typeof decimals === 'boolean'
  ) {
    return null;
  }
  const d = Number(decimals);
  if (!Number.isFinite(d) || !Number.isInteger(d) || d < 0) {
    return null;
  }
  return Math.min(d, 10);
}

export function formatNumber(val, decimals, prefix = '', suffix = '') {
  if (val === null || val === undefined) return '未定义';

  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (trimmed === '') return '未定义';
    if (Number.isNaN(Number(trimmed))) {
      return `${prefix}${val}${suffix}`;
    }
  }

  const n = typeof val === 'number' ? val : Number(val);
  if (Number.isNaN(n)) return '未定义';
  if (!Number.isFinite(n)) return n > 0 ? '∞' : '-∞';

  const cleaned = cleanZero(Number(n.toPrecision(12)));
  const fixedDecimals = normalizeDecimals(decimals);

  if (fixedDecimals !== null) {
    const rounded = cleanZero(Number(cleaned.toFixed(fixedDecimals)));
    const formatted = rounded.toLocaleString('zh-CN', {
      minimumFractionDigits: fixedDecimals,
      maximumFractionDigits: fixedDecimals,
    });
    return `${prefix}${formatted}${suffix}`;
  }

  if (cleaned === 0) return `${prefix}0${suffix}`;

  const abs = Math.abs(cleaned);
  if (abs < 1e-4 || abs >= 1e12) {
    const sci = cleaned
      .toExponential(3)
      .replace(/(\.\d*?[1-9])0+e/, '$1e')
      .replace(/\.0+e/, 'e')
      .replace(/e\+/, 'e');
    return `${prefix}${sci}${suffix}`;
  }

  const rounded = cleanZero(Number(cleaned.toFixed(4)));
  const formatted = rounded.toLocaleString('zh-CN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });
  return `${prefix}${formatted}${suffix}`;
}
