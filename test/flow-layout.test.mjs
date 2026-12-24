import test from 'node:test';
import assert from 'node:assert/strict';
import { computeFlowLayout } from '../src/shared/flow-layout.js';

function assertFiniteLayout(layout) {
  assert.ok(Number.isFinite(layout.width) && layout.width > 0);
  assert.ok(Number.isFinite(layout.height) && layout.height > 0);
  for (const n of layout.nodes) {
    assert.ok(Number.isFinite(n.x) && Number.isFinite(n.y));
    assert.ok(Number.isFinite(n.w) && n.w > 0);
    assert.ok(Number.isFinite(n.h) && n.h > 0);
    assert.ok(n.x >= 0 && n.x + n.w <= layout.width, `node ${n.id} overflows width`);
    assert.ok(n.y >= 0 && n.y + n.h <= layout.height, `node ${n.id} overflows height`);
  }
  for (const g of layout.groups) {
    assert.ok(Number.isFinite(g.x) && Number.isFinite(g.y));
    assert.ok(g.x >= 0 && g.x + g.w <= layout.width, `group ${g.id} overflows width`);
    assert.ok(g.y >= 0 && g.y + g.h <= layout.height, `group ${g.id} overflows height`);
  }
  for (const e of layout.edges) {
    assert.ok(e.path && e.path.startsWith('M '), `edge ${e.id} missing SVG path`);
    assert.ok(Number.isFinite(e.labelX) && Number.isFinite(e.labelY));
    if (e.label) {
      assert.ok(e.labelX - e.labelW / 2 >= 0, `edge ${e.id} label overflows left`);
      assert.ok(e.labelX + e.labelW / 2 <= layout.width, `edge ${e.id} label overflows right`);
      assert.ok(e.labelY - 12 >= 0, `edge ${e.id} label overflows top`);
      assert.ok(e.labelY + 12 <= layout.height, `edge ${e.id} label overflows bottom`);
    }
  }
}

test('linear vertical flow produces straight ranked chain', () => {
  const layout = computeFlowLayout({
    direction: 'tb',
    nodes: [
      { id: 'a', label: '步骤一', sub: '输入' },
      { id: 'b', label: '步骤二', sub: '处理' },
      { id: 'c', label: '步骤三', sub: '输出' },
    ],
    edges: [
      { from: 'a', to: 'b', label: '原始数据' },
      { from: 'b', to: 'c', label: '结果' },
    ],
  });
  assertFiniteLayout(layout);
  assert.equal(layout.nodes.length, 3);
  assert.equal(layout.edges.length, 2);
  assert.ok(layout.nodes[0].y < layout.nodes[1].y && layout.nodes[1].y < layout.nodes[2].y);
  assert.ok(layout.edges.every((e) => !e.isBack));
});

test('branching DAG places sibling nodes side-by-side', () => {
  const layout = computeFlowLayout({
    direction: 'tb',
    nodes: [
      { id: 'root', label: '入口' },
      { id: 'left', label: '缓存命中' },
      { id: 'right', label: '回源查询' },
      { id: 'end', label: '返回' },
    ],
    edges: [
      { from: 'root', to: 'left', label: '命中' },
      { from: 'root', to: 'right', label: '未命中' },
      { from: 'left', to: 'end' },
      { from: 'right', to: 'end' },
    ],
  });
  assertFiniteLayout(layout);
  const left = layout.nodes.find((n) => n.id === 'left');
  const right = layout.nodes.find((n) => n.id === 'right');
  assert.equal(left.y, right.y);
  assert.ok(left.x + left.w < right.x);
});

test('grouped 4-node cycle detects back-edge and keeps return label inside viewBox', () => {
  const layout = computeFlowLayout({
    direction: 'tb',
    groups: [
      { id: 'out', label: '室外机' },
      { id: 'in', label: '室内机' },
    ],
    nodes: [
      { id: 'c', label: '1. 压缩机', sub: '升压升温', group: 'out', tone: 'hot' },
      { id: 'd', label: '2. 冷凝器', sub: '放热液化', group: 'out', tone: 'warm' },
      { id: 'e', label: '3. 节流阀', sub: '降压降温', group: 'out', tone: 'ctrl' },
      { id: 'v', label: '4. 蒸发器', sub: '吸热汽化', group: 'in', tone: 'cool' },
    ],
    edges: [
      { from: 'c', to: 'd', label: '高温高压气' },
      { from: 'd', to: 'e', label: '高压液' },
      { from: 'e', to: 'v', label: '低温低压两相' },
      { from: 'v', to: 'c', label: '低温低压气体回流' },
    ],
  });
  assertFiniteLayout(layout);
  assert.equal(layout.groups.length, 2);
  const backEdge = layout.edges.find((e) => e.from === 'v' && e.to === 'c');
  assert.ok(backEdge, 'missing cycle back-edge');
  assert.equal(backEdge.isBack, true);
  assert.ok(backEdge.labelX > layout.nodes[0].x + layout.nodes[0].w);
});

test('horizontal lr layout with cycle back-edge along bottom lane', () => {
  const layout = computeFlowLayout({
    direction: 'lr',
    groups: [
      { id: 'g1', label: '前端' },
      { id: 'g2', label: '后端' },
    ],
    nodes: [
      { id: 'a', label: '请求', group: 'g1' },
      { id: 'b', label: '处理', group: 'g2' },
      { id: 'c', label: '存储', group: 'g2' },
    ],
    edges: [
      { from: 'a', to: 'b', label: 'JSON' },
      { from: 'b', to: 'c', label: 'SQL' },
      { from: 'c', to: 'a', label: '响应回传' },
    ],
  });
  assertFiniteLayout(layout);
  assert.ok(layout.nodes[0].x < layout.nodes[1].x && layout.nodes[1].x < layout.nodes[2].x);
  const back = layout.edges.find((e) => e.isBack);
  assert.ok(back);
  assert.ok(back.labelY > layout.nodes[0].y + layout.nodes[0].h);
});

test('4-node ungrouped lr cycle uses readable 2x2 clockwise grid', () => {
  const layout = computeFlowLayout({
    direction: 'lr',
    nodes: [
      { id: 'power', label: '谁有权定规则', sub: '正式权限 + 实际否决点', tone: 'cool' },
      { id: 'exec', label: '规则怎么落地', sub: '条文、口径、例外', tone: 'ctrl' },
      { id: 'inc', label: '激励怎么设', sub: '成本收益与相对价格', tone: 'warm' },
      { id: 'cost', label: '谁承担代价', sub: '直接、转嫁、最终归宿', tone: 'hot' },
    ],
    edges: [
      { from: 'power', to: 'exec', label: '授权与约束' },
      { from: 'exec', to: 'inc', label: '改变账本' },
      { from: 'inc', to: 'cost', label: '行为与分配' },
      { from: 'cost', to: 'power', label: '受损者再动员' },
    ],
  });
  assertFiniteLayout(layout);
  assert.equal(layout.layoutMode, 'grid-2x2');
  assert.ok(layout.width <= 720, `expected compact width <= 720, got ${layout.width}`);
  assert.equal(layout.nodes[0].y, layout.nodes[1].y);
  assert.ok(layout.nodes[1].x > layout.nodes[0].x);
  assert.equal(layout.nodes[2].y, layout.nodes[3].y);
  assert.ok(layout.nodes[2].y > layout.nodes[0].y);
  assert.ok(layout.nodes[3].x < layout.nodes[2].x);
  const back = layout.edges.find((e) => e.from === 'cost' && e.to === 'power');
  assert.ok(back);
  assert.equal(back.isBack, true);
});

test('5-node lr chain wraps cleanly into 2 wide rows', () => {
  const layout = computeFlowLayout({
    direction: 'lr',
    nodes: [
      { id: 'n1', label: '节点一', sub: '说明一' },
      { id: 'n2', label: '节点二', sub: '说明二' },
      { id: 'n3', label: '节点三', sub: '说明三' },
      { id: 'n4', label: '节点四', sub: '说明四' },
      { id: 'n5', label: '节点五', sub: '说明五' },
    ],
    edges: [
      { from: 'n1', to: 'n2', label: '一步' },
      { from: 'n2', to: 'n3', label: '二步' },
      { from: 'n3', to: 'n4', label: '三步' },
      { from: 'n4', to: 'n5', label: '四步' },
    ],
  });
  assertFiniteLayout(layout);
  assert.equal(layout.layoutMode, 'wrapped-rows');
  assert.ok(layout.width <= 760, `expected compact width <= 760, got ${layout.width}`);
  assert.ok(layout.height <= 360, `expected compact height <= 360, got ${layout.height}`);
  assert.equal(layout.nodes[0].y, layout.nodes[1].y);
  assert.equal(layout.nodes[1].y, layout.nodes[2].y);
  assert.equal(layout.nodes[3].y, layout.nodes[4].y);
  assert.ok(layout.nodes[3].y > layout.nodes[0].y);
});

test('5-node 2-group narrative flow (tb) uses landscape wrapped-rows with group boxes', () => {
  const layout = computeFlowLayout({
    direction: 'tb',
    groups: [
      { id: 'g1', label: '前段留存' },
      { id: 'g2', label: '核心演示与转化' },
    ],
    nodes: [
      { id: 's1', label: '1. 视觉钩子', sub: '3秒见效果', group: 'g1', tone: 'cool' },
      { id: 's2', label: '2. 痛点共鸣', sub: '切出差异', group: 'g1', tone: 'ctrl' },
      { id: 's3', label: '3. 实机演示', sub: '原地出图', group: 'g2', tone: 'warm' },
      { id: 's4', label: '4. Token成本', sub: '打消顾虑', group: 'g2', tone: 'hot' },
      { id: 's5', label: '5. 开源引导', sub: 'Star与获取', group: 'g2', tone: 'ok' },
    ],
    edges: [
      { from: 's1', to: 's2', label: '吸引停留' },
      { from: 's2', to: 's3', label: '引出方案' },
      { from: 's3', to: 's4', label: '验证能力' },
      { from: 's4', to: 's5', label: '降低门槛' },
    ],
  });
  assertFiniteLayout(layout);
  assert.equal(layout.layoutMode, 'wrapped-rows');
  assert.equal(layout.groups.length, 2);
  assert.ok(layout.width > layout.height, `expected landscape ratio, got ${layout.width}x${layout.height}`);
  assert.ok(layout.height <= 380, `expected compact height <= 380, got ${layout.height}`);
  assert.equal(layout.nodes[0].y, layout.nodes[1].y);
  assert.equal(layout.nodes[2].y, layout.nodes[3].y);
  assert.equal(layout.nodes[3].y, layout.nodes[4].y);
});

test('partial streaming nodes gracefully ignore dangling edges', () => {
  const layout = computeFlowLayout({
    direction: 'tb',
    nodes: [{ id: 'a', label: '第一步' }],
    edges: [{ from: 'a', to: 'b', label: '还未生成' }],
  });
  assertFiniteLayout(layout);
  assert.equal(layout.nodes.length, 1);
  assert.equal(layout.edges.length, 0);
});
