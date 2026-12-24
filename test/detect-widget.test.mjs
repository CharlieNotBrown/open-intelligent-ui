import test from 'node:test';
import assert from 'node:assert/strict';
import { detectWidgetFromCodeBlock } from '../src/shared/detect-widget.js';

test('auto-detects Web Gemini generic 代码段 blocks for flow, calc, and compare', () => {
  const flow = detectWidgetFromCodeBlock({
    lang: '代码段',
    raw: JSON.stringify({
      title: '空调制冷循环闭环',
      subtitle: '冷媒相变搬运热量',
      direction: 'tb',
      groups: [
        { id: 'out', label: '室外机' },
        { id: 'in', label: '室内机' },
      ],
      nodes: [
        { id: 'c', label: '1. 压缩机', sub: '升压升温', group: 'out', tone: 'hot' },
        { id: 'v', label: '2. 蒸发器', sub: '吸热汽化', group: 'in', tone: 'cool' },
      ],
      edges: [{ from: 'c', to: 'v', label: '制冷剂' }],
    }),
    complete: true,
  });
  assert.equal(flow.matched, true);
  assert.equal(flow.widgetType, 'ui-flow');
  assert.equal(flow.explicit, false);

  const calc = detectWidgetFromCodeBlock({
    lang: '代码段',
    raw: JSON.stringify({
      title: '空调能效与搬运热量估算（示例）',
      inputs: [{ id: 'kwh', label: '空调耗电量', type: 'slider', min: 1, max: 20, step: 1, default: 5, unit: '度' }],
      outputs: [{ id: 'heat', label: '搬运热量', formula: 'round(kwh*3.5,1)', suffix: ' 度' }],
    }),
    complete: true,
  });
  assert.equal(calc.matched, true);
  assert.equal(calc.widgetType, 'ui-calc');

  const compare = detectWidgetFromCodeBlock({
    lang: 'Code snippet',
    raw: JSON.stringify({
      title: '定频空调 vs 变频空调',
      lenses: [{ id: 'comfort', label: '舒适与省电优先', recommendedId: 'inv', scores: { fix: 60, inv: 92 } }],
      options: [
        { id: 'fix', name: '定频空调', summary: '启停控温', pros: ['价格低'], cons: ['波动大'] },
        { id: 'inv', name: '变频空调', summary: '调速控温', recommended: true, pros: ['省电'], cons: ['维修贵'] },
      ],
    }),
    complete: true,
  });
  assert.equal(compare.matched, true);
  assert.equal(compare.widgetType, 'ui-compare');
});

test('auto-detects ui-svg, ui-checklist, ui-metrics, and ui-cards from json fences', () => {
  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'json',
      raw: JSON.stringify({
        title: '能量流',
        svg: '<svg viewBox="0 0 200 100"><rect x="10" y="10" width="80" height="40"/></svg>',
      }),
    }).widgetType,
    'ui-svg',
  );

  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'json',
      raw: JSON.stringify({
        title: '上线清单',
        items: [{ id: '1', title: '构建', command: 'npm run build', checked: false }],
      }),
    }).widgetType,
    'ui-checklist',
  );

  assert.equal(
    detectWidgetFromCodeBlock({
      lang: '',
      raw: JSON.stringify({
        title: '响应耗时',
        unit: 'ms',
        lowerIsBetter: true,
        items: [{ id: 'a', label: '直连', value: 18, note: '慢' }],
      }),
    }).widgetType,
    'ui-metrics',
  );

  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'json',
      raw: JSON.stringify({
        title: '工具速览',
        items: [{ id: '1', title: '工具A', summary: '一句话', badge: '常用' }],
      }),
    }).widgetType,
    'ui-cards',
  );
});

test('supports explicit ui-* streaming partial JSON and raw svg', () => {
  const partialFlow = detectWidgetFromCodeBlock({
    lang: 'language-ui-flow',
    raw: '{"title":"流程","nodes":[{"id":"a","label":"开始',
    complete: false,
  });
  assert.equal(partialFlow.matched, true);
  assert.equal(partialFlow.widgetType, 'ui-flow');
  assert.equal(partialFlow.explicit, true);

  const rawSvg = detectWidgetFromCodeBlock({
    lang: 'ui-svg',
    raw: '<svg viewBox="0 0 100 50"><circle cx="50" cy="25" r="10"/></svg>',
    complete: true,
  });
  assert.equal(rawSvg.matched, true);
  assert.equal(rawSvg.widgetType, 'ui-svg');
});

test('rejects ordinary JSON, package.json, JS code, and objects without title', () => {
  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'json',
      raw: JSON.stringify({ name: 'demo', version: '1.0.0', scripts: { test: 'node --test' } }),
    }).matched,
    false,
  );
  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'json',
      raw: JSON.stringify({ status: 'ok', data: { items: [{ id: 1, title: 'row' }] } }),
    }).matched,
    false,
  );
  assert.equal(
    detectWidgetFromCodeBlock({
      lang: '代码段',
      raw: 'const x = { title: "hello", nodes: [] };',
    }).matched,
    false,
  );
  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'json',
      raw: JSON.stringify({ nodes: [{ id: 'a', label: 'A' }], edges: [] }),
    }).matched,
    false,
  );
  assert.equal(
    detectWidgetFromCodeBlock({
      lang: 'javascript',
      raw: JSON.stringify({ title: 'Should ignore js lang', nodes: [{ id: 'a', label: 'A' }], edges: [] }),
    }).matched,
    false,
  );
});

test('recovers real Gemini ui-compare failure and flexible compare shapes', () => {
  const realGeminiFail = `{"title":"开头钩子策略对比","lenses":[{"id":"retention","label":"完播率优先（抖音/小红书）","recommendedId":"a","scores":{"a":92,"b":85,"c":48}},{"id":"memorable","label":"记忆点与传播（B站/X）","recommendedId":"b","scores":{"a":80,"b":94,"c":58}},{"id":"low_effort","label":"低剪辑成本","recommendedId":"a","scores":{"a":90,"b":65,"c":76}}],"options":[{"id":"a","name":"方案 A：3秒视觉直切","headline":"3秒","headlineUnit":"见效果","summary":"删除小品梗，开屏直接展示 Gemini 回答里原地长出可交互图表","badge":"稳妥首选","recommended":true,"score":92,"pros":["零理解门槛，前3秒留存最高"],"cons":["开场风格偏工具评测"]},{"id":"b","name":"方案 B：梗图合一双关","headline":"6秒","headlineUnit":"现场出图","summary":"同步在屏幕里生成「冰箱流程图」","badge":"创意最高","recommended":false,"score":85,"pros":["破题极丝滑"],"cons":["剪辑成本高"]},{"id":"c","name":"方案 C：原样音频+补过渡句","headline":"12秒","headlineUnit":"慢热切入","summary":"保留原脚本4句","badge":"不建议","recommended":false,"score":48,"pros":["改动最小"],"cons":["总时长大概率突破95秒"}]}`;
  const detReal = detectWidgetFromCodeBlock({
    lang: '代码段',
    raw: realGeminiFail,
    complete: true,
  });
  assert.equal(detReal.matched, true);
  assert.equal(detReal.widgetType, 'ui-compare');
  assert.equal(detReal.data.lenses.length, 3);
  assert.equal(detReal.data.options.length, 3);

  const noTitleCompare = detectWidgetFromCodeBlock({
    lang: '代码段',
    raw: JSON.stringify({
      lenses: [{ id: 'a', label: '视角一', recommendedId: 'x', scores: { x: 90, y: 60 } }],
      options: [
        { id: 'x', title: '方案 X', pros: ['快'], cons: ['贵'] },
        { id: 'y', label: '方案 Y', pros: ['省钱'], cons: ['慢'] },
      ],
    }),
    complete: true,
  });
  assert.equal(noTitleCompare.matched, true);
  assert.equal(noTitleCompare.widgetType, 'ui-compare');

  const prefixed = detectWidgetFromCodeBlock({
    lang: '代码段',
    raw: 'ui-compare\n{"title":"切换","options":[{"id":"a","name":"A","pros":["好"]}]}',
    complete: true,
  });
  assert.equal(prefixed.matched, true);
  assert.equal(prefixed.widgetType, 'ui-compare');
  assert.equal(prefixed.explicit, true);
});
