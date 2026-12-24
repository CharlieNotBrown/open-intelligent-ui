import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatNumber, normalizeDecimals } from '../src/shared/format-number.js';
import { evaluateExpr as evalShared } from '../src/shared/expr.js';
import { evaluateExpr as evalAg } from '../adapters/antigravity/mcp-app/src/expr.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

test('adaptive precision formats integers, decimals, repeating fractions, and irrationals', () => {
  assert.equal(formatNumber(5), '5');
  assert.equal(formatNumber(0.6), '0.6');
  assert.equal(formatNumber(0.8), '0.8');
  assert.equal(formatNumber(0.75), '0.75');
  assert.equal(formatNumber(1 / 3), '0.3333');
  assert.equal(formatNumber(2 / 3), '0.6667');
  assert.equal(formatNumber(Math.PI), '3.1416');
  assert.equal(formatNumber(Math.SQRT2), '1.4142');
  assert.equal(formatNumber(3.141592653), '3.1416');
});

test('floating-point noise and negative zero are eliminated', () => {
  assert.equal(formatNumber(0.1 + 0.2), '0.3');
  assert.equal(formatNumber(0.30000000000000004), '0.3');
  assert.equal(formatNumber(-0), '0');
  assert.equal(formatNumber(-0.0001, 0), '0');
  assert.equal(formatNumber(-0.00001, 2), '0.00');
});

test('tiny non-zero and huge numbers use compact scientific notation', () => {
  assert.equal(formatNumber(0.00001234), '1.234e-5');
  assert.equal(formatNumber(1e-6), '1e-6');
  assert.equal(formatNumber(-0.000025), '-2.5e-5');
  assert.equal(formatNumber(1.234e12), '1.234e12');
});

test('explicit decimals are strictly respected and separated from omitted decimals', () => {
  assert.equal(formatNumber(0.6, 0), '1');
  assert.equal(formatNumber(0.4, 0), '0');
  assert.equal(formatNumber(1234.5, 2, '¥'), '¥1,234.50');
  assert.equal(formatNumber(100, 2, '¥'), '¥100.00');
  assert.equal(formatNumber(0.75, 4), '0.7500');
  assert.equal(formatNumber(0.75, undefined), '0.75');
  assert.equal(formatNumber(0.75, null), '0.75');
});

test('invalid decimals safely fall back to adaptive precision', () => {
  assert.equal(normalizeDecimals(-1), null);
  assert.equal(normalizeDecimals(Number.NaN), null);
  assert.equal(normalizeDecimals(1.5), null);
  assert.equal(normalizeDecimals('abc'), null);
  assert.equal(normalizeDecimals(true), null);
  assert.equal(normalizeDecimals(99), 10);
  assert.equal(normalizeDecimals(0), 0);
  assert.equal(formatNumber(0.75, -1), '0.75');
  assert.equal(formatNumber(0.75, 'bad'), '0.75');
  assert.equal(formatNumber(0.75, Number.NaN), '0.75');
  assert.equal(formatNumber(0.75, true), '0.75');
});

test('non-finite values, missing values, and intentional strings are handled cleanly', () => {
  assert.equal(formatNumber(Infinity, undefined, '¥', ' 元'), '∞');
  assert.equal(formatNumber(-Infinity, 2, '¥'), '-∞');
  assert.equal(formatNumber(Number.NaN, 2, '¥'), '未定义');
  assert.equal(formatNumber(null), '未定义');
  assert.equal(formatNumber(undefined), '未定义');
  assert.equal(formatNumber(''), '未定义');
  assert.equal(formatNumber('   '), '未定义');
  assert.equal(formatNumber('等边三角形'), '等边三角形');
});

test('antigravity adapter keeps identical format-number.js and expr.js behavior', async () => {
  const sharedFmt = await fs.readFile(path.join(rootDir, 'src/shared/format-number.js'), 'utf-8');
  const agFmt = await fs.readFile(path.join(rootDir, 'adapters/antigravity/mcp-app/src/format-number.js'), 'utf-8');
  assert.equal(agFmt, sharedFmt);

  const cases = [
    ['10 / 0', {}],
    ['-10 / 0', {}],
    ['0 / 0', {}],
    ['10 % 0', {}],
    ['sqrt(-4)', {}],
    ['0 / 0 + 5', {}],
    ['round(10 / 0, 2)', {}],
    ['round(0 / 0, 2)', {}],
    ['sqrt(a^2 + b^2)', { a: 3, b: 4 }],
    ['a / sqrt(a^2 + b^2)', { a: 3, b: 4 }],
    ['0.1 + 0.2', {}],
  ];
  for (const [expr, scope] of cases) {
    const a = evalShared(expr, scope);
    const b = evalAg(expr, scope);
    if (Number.isNaN(a)) assert.ok(Number.isNaN(b), `Expected NaN for ${expr}`);
    else assert.equal(b, a, `Mismatch for ${expr}`);
  }
});
