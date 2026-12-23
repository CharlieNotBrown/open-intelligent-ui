import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateExpr } from '../src/shared/expr.js';

test('arithmetic, precedence, and right-associative power', () => {
  assert.equal(evaluateExpr('1 + 2 * 3'), 7);
  assert.equal(evaluateExpr('(1 + 2) * 3'), 9);
  assert.equal(evaluateExpr('2 ^ 3 ^ 2'), 512);
  assert.equal(evaluateExpr('-5 + 12'), 7);
});

test('variables, ternary, comparisons, and logical operators', () => {
  assert.equal(evaluateExpr('round(req * 2.1)', { req: 20 }), 42);
  assert.equal(
    evaluateExpr('req <= 40 ? 98 : 98 + round((req - 40) * 0.9)', { req: 60 }),
    116,
  );
  assert.equal(evaluateExpr('a <= b && enabled', { a: 42, b: 98, enabled: true }), true);
  assert.equal(evaluateExpr('a > b || !enabled', { a: 42, b: 98, enabled: false }), true);
  assert.equal(evaluateExpr('clamp(x, 10, 20)', { x: 25 }), 20);
  assert.equal(evaluateExpr('max(a, b) - min(a, b)', { a: 12, b: 5 }), 7);
});

test('division by zero safety and injection blocking', () => {
  assert.equal(evaluateExpr('10 / 0'), 0);
  assert.equal(evaluateExpr('10 % 0'), 0);
  assert.throws(() => evaluateExpr('alert(1)'), /Unknown function/);
  assert.throws(() => evaluateExpr('window.location'), /Unexpected character|Unknown identifier/);
  assert.throws(() => evaluateExpr('missing + 1'), /Unknown identifier/);
  assert.throws(() => evaluateExpr('1 + (2'), /Expected "\)"/);
});
