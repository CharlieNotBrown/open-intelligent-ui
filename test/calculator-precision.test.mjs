import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveCalculatorState, computeCalculatorOutputs } from '../src/shared/calculator.js';
import { formatNumber } from '../src/shared/format-number.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

test('scenarios 1 & 9: 3-4-5 right triangle trig and live slider updates', () => {
  const inputs = [
    { id: 'a', label: '对边 a', type: 'slider', min: 0, max: 20, step: 1, default: 3 },
    { id: 'b', label: '邻边 b', type: 'slider', min: 0, max: 20, step: 1, default: 4 },
  ];
  const outputs = [
    { id: 'c', label: '斜边 c', formula: 'sqrt(a^2 + b^2)' },
    { id: 'sinA', label: 'sin θ', formula: 'a / c' },
    { id: 'cosA', label: 'cos θ', formula: 'b / c' },
    { id: 'tanA', label: 'tan θ', formula: 'a / b' },
  ];

  // Default 3, 4, 5
  const s1 = resolveCalculatorState(inputs);
  const r1 = computeCalculatorOutputs(outputs, s1).computed;
  assert.deepEqual(
    r1.map((x) => x.display),
    ['5', '0.6', '0.8', '0.75'],
  );

  // Drag to 1, 1
  const s2 = resolveCalculatorState(inputs, { a: 1, b: 1 });
  const r2 = computeCalculatorOutputs(outputs, s2).computed;
  assert.deepEqual(
    r2.map((x) => x.display),
    ['1.4142', '0.7071', '0.7071', '1'],
  );

  // Drag to 5, 12
  const s3 = resolveCalculatorState(inputs, { a: 5, b: 12 });
  const r3 = computeCalculatorOutputs(outputs, s3).computed;
  assert.deepEqual(
    r3.map((x) => x.display),
    ['13', '0.3846', '0.9231', '0.4167'],
  );

  // Drag to 3, 0 (tan θ undefined / ∞)
  const s4 = resolveCalculatorState(inputs, { a: 3, b: 0 });
  const r4 = computeCalculatorOutputs(outputs, s4).computed;
  assert.deepEqual(
    r4.map((x) => x.display),
    ['3', '1', '0', '∞'],
  );
  assert.equal(r4[3].pct, null);
  assert.ok(r4[0].pct > 0 && r4[0].pct <= 100);
});

test('scenarios 2, 3, 4, 5: repeating, irrational, float noise, and tiny non-zero', () => {
  const outputs = [
    { id: 'third', label: '1/3', formula: '1 / 3' },
    { id: 'twoThird', label: '2/3', formula: '2 / 3' },
    { id: 'pi', label: 'π', formula: '3.141592653' },
    { id: 'root2', label: '√2', formula: 'sqrt(2)' },
    { id: 'floatErr', label: '0.1+0.2', formula: '0.1 + 0.2' },
    { id: 'tiny', label: '极小值', formula: 'a / 1000000' },
  ];
  const { computed } = computeCalculatorOutputs(outputs, { a: 12.34 });
  assert.deepEqual(
    computed.map((x) => x.display),
    ['0.3333', '0.6667', '3.1416', '1.4142', '0.3', '1.234e-5'],
  );
});

test('scenarios 6 & 7: explicit currency decimals:2 and integer decimals:0', () => {
  const outputs = [
    { id: 'price', label: '总价', formula: 'qty * unitPrice', prefix: '¥', decimals: 2 },
    { id: 'people', label: '人数', formula: 'rawPeople', decimals: 0 },
  ];
  const { computed } = computeCalculatorOutputs(outputs, {
    qty: 3,
    unitPrice: 400,
    rawPeople: 2.6,
  });
  assert.equal(computed[0].display, '¥1,200.00');
  assert.equal(computed[1].display, '3');
});

test('scenario 8: legacy JSON without decimals in ui-calc and ui-metrics', () => {
  const legacyCalc = [
    { id: 'ratio', label: '比例', formula: 'n * 0.25' },
    { id: 'whole', label: '整数', formula: 'n * 2' },
  ];
  const { computed } = computeCalculatorOutputs(legacyCalc, { n: 3 });
  assert.equal(computed[0].display, '0.75');
  assert.equal(computed[1].display, '6');

  // MetricsCard passes data?.decimals (undefined when omitted)
  assert.equal(formatNumber(18, undefined, '', 'ms'), '18ms');
  assert.equal(formatNumber(0.85, undefined, '', ''), '0.85');
  assert.equal(formatNumber(18.6, 0, '', 'ms'), '19ms');
});

test('scenario 10: chained outputs and highlightWhen use raw unformatted numbers', () => {
  const outputs = [
    { id: 'u', label: '单价占比', formula: '1 / 3' },
    { id: 'v', label: '还原', formula: 'u * 3', highlightWhen: 'v == 1' },
    { id: 'money', label: '金额', formula: '1200', prefix: '¥', decimals: 2 },
    { id: 'tax', label: '税额', formula: 'money * 0.06', prefix: '¥', decimals: 2, highlightWhen: 'money >= 1000' },
  ];
  const { computed } = computeCalculatorOutputs(outputs, {});
  assert.equal(computed[0].display, '0.3333');
  assert.equal(computed[1].display, '1');
  assert.equal(computed[1].isHighlight, true);
  assert.equal(computed[2].display, '¥1,200.00');
  assert.equal(computed[3].display, '¥72.00');
  assert.equal(computed[3].isHighlight, true);
});

test('scenario 11: division by zero, 0/0, negative sqrt, and invalid formulas', () => {
  const outputs = [
    { id: 'ok', label: '正常', formula: '10' },
    { id: 'posInf', label: '正无穷', formula: '1 / 0' },
    { id: 'nanVal', label: '零除零', formula: '0 / 0' },
    { id: 'badSqrt', label: '负开方', formula: 'sqrt(-1)' },
    { id: 'badExpr', label: '非法公式', formula: 'unknownVar + 1' },
  ];
  const { computed } = computeCalculatorOutputs(outputs, {});
  assert.equal(computed[0].display, '10');
  assert.equal(computed[0].pct, 100);
  assert.equal(computed[1].display, '∞');
  assert.equal(computed[1].pct, null);
  assert.equal(computed[2].display, '未定义');
  assert.equal(computed[2].pct, null);
  assert.equal(computed[3].display, '未定义');
  assert.equal(computed[3].pct, null);
  assert.equal(computed[4].display, '未定义');
  assert.equal(computed[4].pct, null);
});

test('scenario 12: CSS overflow protection and both quiet & linear skins exist', async () => {
  const srcCss = await fs.readFile(path.join(rootDir, 'src/client/styles.css'), 'utf-8');
  assert.match(srcCss, /\.diui-metric-big\s*\{[\s\S]*?overflow-wrap:\s*anywhere;/);
  assert.match(srcCss, /\[data-diui-skin="linear"\]\s*\.diui-metric-big/);

  const extJs = await fs.readFile(path.join(rootDir, 'adapters/browser-extension/dist/content.js'), 'utf-8');
  assert.match(extJs, /\.diui-metric-big\s*\{[\s\S]*?overflow-wrap:\s*anywhere;/);
  assert.match(extJs, /\[data-diui-skin="linear"\]\s*\.diui-metric-big/);

  const agCss = await fs.readFile(path.join(rootDir, 'adapters/antigravity/mcp-app/src/styles.css'), 'utf-8');
  assert.match(agCss, /\.ve-metric-big\s*\{[\s\S]*?overflow-wrap:\s*anywhere;/);
});
