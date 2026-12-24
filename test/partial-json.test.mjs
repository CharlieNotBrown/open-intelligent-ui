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

  const dangling = parsePartialJson('{"title":"ok","items":', { isComplete: true });
  assert.equal(dangling.ok, false);
  assert.equal(dangling.value, null);
});

test('repairs finalized JSON with dropped trailing brackets, missing ], inner quotes, and raw newlines', () => {
  const realGeminiFail = `{"title":"开头钩子策略对比","lenses":[{"id":"retention","label":"完播率优先（抖音/小红书）","recommendedId":"a","scores":{"a":92,"b":85,"c":48}},{"id":"memorable","label":"记忆点与传播（B站/X）","recommendedId":"b","scores":{"a":80,"b":94,"c":58}},{"id":"low_effort","label":"低剪辑成本","recommendedId":"a","scores":{"a":90,"b":65,"c":76}}],"options":[{"id":"a","name":"方案 A：3秒视觉直切","headline":"3秒","headlineUnit":"见效果","summary":"删除小品梗，开屏直接展示 Gemini 回答里原地长出可交互图表","badge":"稳妥首选","recommended":true,"score":92,"pros":["零理解门槛，前3秒留存最高","省出11秒给核心演示与读图留白","适合全平台分发，不挑受众年龄"],"cons":["开场风格偏工具评测，记忆点较常规"]},{"id":"b","name":"方案 B：梗图合一双关","headline":"6秒","headlineUnit":"现场出图","summary":"保留压缩版小品音频，同步在屏幕里用插件原地生成「冰箱流程图」","badge":"创意最高","recommended":false,"score":85,"pros":["天然演示插件能力，破题极丝滑","音频怀旧感与现代交互UI形成反差","B站/X 平台极易触发弹幕与转发"],"cons":["需要专门录一段大象/长颈鹿的渲染画面","小品音频需严格卡点，剪辑微调成本高"]},{"id":"c","name":"方案 C：原样音频+补过渡句","headline":"12秒","headlineUnit":"慢热切入","summary":"保留原脚本4句，末尾补一句“换AI功能不用把主力模型请出去”","badge":"不建议","recommended":false,"score":48,"pros":["改动最小，保留原稿完整性","口播连贯度比原版有所修复"],"cons":["前12秒仍无产品实拍，流失风险高","总时长大概率突破95秒"}]}`;
  const rReal = parsePartialJson(realGeminiFail, { isComplete: true });
  assert.equal(rReal.ok, true);
  assert.equal(rReal.value.title, '开头钩子策略对比');
  assert.equal(rReal.value.lenses.length, 3);
  assert.equal(rReal.value.options.length, 3);

  const missingInnerBracket = '{"title":"t","items":[1,2}';
  const rInner = parsePartialJson(missingInnerBracket, { isComplete: true });
  assert.equal(rInner.ok, true);
  assert.deepEqual(rInner.value.items, [1, 2]);

  const innerQuotes = '{"title":"对比","summary":"抛弃"大象装冰箱"旧梗，\n直接演示"}';
  const rQuotes = parsePartialJson(innerQuotes, { isComplete: true });
  assert.equal(rQuotes.ok, true);
  assert.equal(rQuotes.value.summary, '抛弃"大象装冰箱"旧梗，\n直接演示');
});
