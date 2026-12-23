import test from 'node:test';
import assert from 'node:assert/strict';
import { splitAssistantText } from '../src/shared/split-text.js';

test('interleaves prose with multiple completed UI blocks', () => {
  const text = [
    '第一段解释。',
    '```ui-flow',
    '{"title":"流程","nodes":[{"id":"a","label":"开始"}]}',
    '```',
    '第二段过渡。',
    '```ui-compare',
    '{"title":"对比","options":[{"id":"x","name":"X"},{"id":"y","name":"Y"}]}',
    '```',
    '结尾总结。',
  ].join('\n');

  const segs = splitAssistantText(text, false, false);
  assert.equal(segs.length, 5);
  assert.equal(segs[0].kind, 'markdown');
  assert.equal(segs[1].kind, 'widget');
  assert.equal(segs[1].widgetType, 'ui-flow');
  assert.equal(segs[1].complete, true);
  assert.equal(segs[2].kind, 'markdown');
  assert.equal(segs[3].kind, 'widget');
  assert.equal(segs[3].widgetType, 'ui-compare');
  assert.equal(segs[4].kind, 'markdown');
});

test('captures open streaming fence while generating', () => {
  const partial = '先说结论。\n```ui-calc\n{"title":"电费速算","inputs":[{"id":"h","label":"小时';
  const liveSegs = splitAssistantText(partial, true, false);
  assert.equal(liveSegs.length, 2);
  assert.equal(liveSegs[0].kind, 'markdown');
  assert.equal(liveSegs[1].kind, 'widget');
  assert.equal(liveSegs[1].widgetType, 'ui-calc');
  assert.equal(liveSegs[1].complete, false);

  const finalSegs = splitAssistantText(partial, false, false);
  assert.equal(finalSegs.length, 1);
  assert.equal(finalSegs[0].kind, 'markdown');
});

test('captures completed and streaming ui-svg fences', () => {
  const complete = '看图：\n```ui-svg\n{"title":"能量流","svg":"<svg viewBox=\'0 0 100 60\'></svg>"}\n```\n说明。';
  const cSegs = splitAssistantText(complete, false, false);
  assert.equal(cSegs.length, 3);
  assert.equal(cSegs[1].kind, 'widget');
  assert.equal(cSegs[1].widgetType, 'ui-svg');
  assert.equal(cSegs[1].complete, true);

  const partial = '看图：\n```ui-svg\n{"title":"能量流","svg":"<svg viewBox=\'0 0 100 60\'>';
  const pSegs = splitAssistantText(partial, true, false);
  assert.equal(pSegs.length, 2);
  assert.equal(pSegs[1].kind, 'widget');
  assert.equal(pSegs[1].widgetType, 'ui-svg');
  assert.equal(pSegs[1].complete, false);
});

test('leaves unknown code fences untouched as markdown', () => {
  const text = '```js\nconsole.log(1)\n```';
  const segs = splitAssistantText(text, false, false);
  assert.equal(segs.length, 1);
  assert.equal(segs[0].kind, 'markdown');
});
