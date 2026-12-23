import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePartialJson } from '../src/shared/partial-json.js';

test('strict and trailing-comma complete JSON', () => {
  const r1 = parsePartialJson('{"title":"测试","items":[1,2]}', { isComplete: true });
  assert.equal(r1.ok, true);
  assert.equal(r1.partial, false);
  assert.equal(r1.value.title, '测试');

  const r2 = parsePartialJson('{"title":"尾逗号","items":[1,2,],}', { isComplete: true });
  assert.equal(r2.ok, true);
  assert.equal(r2.value.items.length, 2);
});

test('progressively parses truncated streaming JSON across cuts', () => {
  const full = JSON.stringify({
    title: '制冷循环',
    nodes: [
      { id: 'c', label: '压缩机', sub: '升压升温', tone: 'hot' },
      { id: 'v', label: '蒸发器', sub: '汽化吸热', tone: 'cool' },
    ],
    edges: [{ from: 'c', to: 'v', label: '循环' }],
  });

  let okCount = 0;
  for (let len = 12; len <= full.length; len += 5) {
    const slice = full.slice(0, len);
    const res = parsePartialJson(slice, { isComplete: false });
    if (res.ok) {
      okCount++;
      assert.equal(typeof res.value, 'object');
      if (len < full.length) assert.equal(res.partial, true);
    }
  }
  assert.ok(okCount > 15, `Expected progressive parses, got ${okCount}`);

  const mid = parsePartialJson('{"title":"测试","options":[{"id":"a","name":"方案A","pros":["省钱', {
    isComplete: false,
  });
  assert.equal(mid.ok, true);
  assert.equal(mid.value.title, '测试');
  assert.equal(mid.value.options[0].name, '方案A');
  assert.deepEqual(mid.value.options[0].pros, ['省钱']);
});

test('finalized malformed JSON degrades cleanly without throwing', () => {
  const broken = parsePartialJson('{"title":"断了', { isComplete: true });
  assert.equal(broken.ok, false);
  assert.equal(broken.value, null);
  assert.equal(broken.partial, false);
});
