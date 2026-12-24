// Zero-dependency SVG flowchart layout engine for dsh-intelligent-ui.
// Produces finite, clipping-free coordinates for nodes, group boxes,
// forward edges (straight/bezier/skip), and cycle return back-edges.

export function estimateTextWidth(str, fontSize = 13) {
  const s = String(str ?? '');
  let units = 0;
  for (const ch of s) {
    const code = ch.codePointAt(0) ?? 0;
    if (code > 0x2e7f || (code >= 0xff00 && code <= 0xffef)) {
      units += 1.0;
    } else {
      units += 0.58;
    }
  }
  return units * fontSize;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function roundedOrthoPath(points, radius = 12) {
  if (points.length < 2) return '';
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }
  const cmds = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const d1x = curr.x - prev.x;
    const d1y = curr.y - prev.y;
    const d2x = next.x - curr.x;
    const d2y = next.y - curr.y;
    const len1 = Math.hypot(d1x, d1y);
    const len2 = Math.hypot(d2x, d2y);
    if (len1 < 0.001 || len2 < 0.001) continue;
    const r = Math.min(radius, len1 / 2, len2 / 2);
    const p1x = curr.x - (d1x / len1) * r;
    const p1y = curr.y - (d1y / len1) * r;
    const p2x = curr.x + (d2x / len2) * r;
    const p2y = curr.y + (d2y / len2) * r;
    cmds.push(`L ${p1x.toFixed(1)} ${p1y.toFixed(1)}`);
    cmds.push(`Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`);
  }
  const last = points[points.length - 1];
  cmds.push(`L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`);
  return cmds.join(' ');
}

function cubicPoint(p0, p1, p2, p3, t = 0.5) {
  const mt = 1 - t;
  return (
    mt * mt * mt * p0 +
    3 * mt * mt * t * p1 +
    3 * mt * t * t * p2 +
    t * t * t * p3
  );
}

export function computeFlowLayout({
  nodes: rawNodes = [],
  edges: rawEdges = [],
  groups: rawGroups = [],
  direction = 'tb',
} = {}) {
  const nodes = [];
  const seenIds = new Set();
  for (const n of Array.isArray(rawNodes) ? rawNodes : []) {
    if (!n || typeof n !== 'object' || !n.id || !n.label) continue;
    const id = String(n.id);
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    nodes.push({
      id,
      label: String(n.label),
      sub: n.sub ? String(n.sub) : '',
      group: n.group ? String(n.group) : '',
      tone: n.tone ? String(n.tone) : 'cool',
    });
  }

  if (nodes.length === 0) {
    return { width: 320, height: 120, nodes: [], groups: [], edges: [] };
  }

  const orderMap = new Map();
  nodes.forEach((n, idx) => orderMap.set(n.id, idx));

  const validGroups = Array.isArray(rawGroups)
    ? rawGroups
        .filter((g) => g && typeof g === 'object' && g.id && g.label)
        .map((g) => ({ id: String(g.id), label: String(g.label) }))
    : [];
  const knownGroupIds = new Set(validGroups.map((g) => g.id));

  const edges = (Array.isArray(rawEdges) ? rawEdges : [])
    .filter(
      (e) =>
        e &&
        typeof e === 'object' &&
        e.from !== undefined &&
        e.to !== undefined &&
        orderMap.has(String(e.from)) &&
        orderMap.has(String(e.to)),
    )
    .map((e, idx) => {
      const from = String(e.from);
      const to = String(e.to);
      const isBack = orderMap.get(to) <= orderMap.get(from);
      const label = e.label ? String(e.label) : '';
      return {
        id: `${from}->${to}#${idx}`,
        from,
        to,
        label,
        isBack,
      };
    });

  const forwardEdges = edges.filter((e) => !e.isBack);
  const rankMap = new Map();
  nodes.forEach((n) => rankMap.set(n.id, 0));

  if (forwardEdges.length > 0) {
    for (const n of nodes) {
      const uRank = rankMap.get(n.id);
      for (const e of forwardEdges) {
        if (e.from === n.id) {
          const nextRank = Math.max(rankMap.get(e.to), uRank + 1);
          rankMap.set(e.to, nextRank);
        }
      }
    }
    // Place isolated nodes without any incident edges sequentially after existing chain if needed
    const hasEdge = new Set();
    for (const e of edges) {
      hasEdge.add(e.from);
      hasEdge.add(e.to);
    }
    if (hasEdge.size < nodes.length) {
      let maxR = Math.max(...Array.from(rankMap.values()), 0);
      for (const n of nodes) {
        if (!hasEdge.has(n.id)) {
          maxR += 1;
          rankMap.set(n.id, maxR);
        }
      }
    }
  } else {
    nodes.forEach((n, idx) => rankMap.set(n.id, idx));
  }

  // Group nodes by rank preserving author order within each layer
  const layerMap = new Map();
  for (const n of nodes) {
    const r = rankMap.get(n.id);
    if (!layerMap.has(r)) layerMap.set(r, []);
    layerMap.get(r).push(n);
  }
  const sortedRanks = Array.from(layerMap.keys()).sort((a, b) => a - b);
  const layers = sortedRanks.map((r, layerIdx) => {
    const items = layerMap.get(r);
    for (const n of items) n._rank = layerIdx;
    return items;
  });

  const hasSub = nodes.some((n) => n.sub.length > 0);
  const maxLayerSize = Math.max(...layers.map((l) => l.length), 1);
  const requestedLR = direction === 'lr';

  const maxTitleW = Math.max(...nodes.map((n) => estimateTextWidth(n.label, 15)), 64);
  const maxSubW = hasSub
    ? Math.max(...nodes.map((n) => estimateTextWidth(n.sub, 12.5)), 44)
    : 0;
  const contentW = Math.max(maxTitleW, maxSubW) + 36;
  const nodeH = hasSub ? 66 : 52;

  const shiftAndBuild = (posNodes, grpBoxes, rtEdges, extra = {}) => {
    let bbMinX = Math.min(
      ...posNodes.map((n) => n.x),
      ...grpBoxes.map((g) => g.x),
    );
    let bbMaxX = Math.max(
      ...posNodes.map((n) => n.x + n.w),
      ...grpBoxes.map((g) => g.x + g.w),
    );
    let bbMinY = Math.min(
      ...posNodes.map((n) => n.y),
      ...grpBoxes.map((g) => g.y),
    );
    let bbMaxY = Math.max(
      ...posNodes.map((n) => n.y + n.h),
      ...grpBoxes.map((g) => g.y + g.h),
    );

    for (const re of rtEdges) {
      if (re.label) {
        const halfW = re.labelW / 2;
        const halfH = 13;
        bbMinX = Math.min(bbMinX, re.labelX - halfW);
        bbMaxX = Math.max(bbMaxX, re.labelX + halfW);
        bbMinY = Math.min(bbMinY, re.labelY - halfH);
        bbMaxY = Math.max(bbMaxY, re.labelY + halfH);
      }
      const nums = re.path.match(/-?\d+(?:\.\d+)?/g);
      if (nums) {
        for (let i = 0; i + 1 < nums.length; i += 2) {
          const px = Number(nums[i]);
          const py = Number(nums[i + 1]);
          if (Number.isFinite(px) && Number.isFinite(py)) {
            bbMinX = Math.min(bbMinX, px);
            bbMaxX = Math.max(bbMaxX, px);
            bbMinY = Math.min(bbMinY, py);
            bbMaxY = Math.max(bbMaxY, py);
          }
        }
      }
    }

    const margin = extra.margin ?? 18;
    const shiftX = Math.round(margin - bbMinX);
    const shiftY = Math.round(margin - bbMinY);

    const finalNodes = posNodes.map((n) => ({
      ...n,
      x: Number((n.x + shiftX).toFixed(1)),
      y: Number((n.y + shiftY).toFixed(1)),
      cx: Number((n.cx + shiftX).toFixed(1)),
      cy: Number((n.cy + shiftY).toFixed(1)),
    }));

    const finalGroups = grpBoxes.map((g) => ({
      ...g,
      x: Number((g.x + shiftX).toFixed(1)),
      y: Number((g.y + shiftY).toFixed(1)),
    }));

    const finalEdges = rtEdges.map((re) => {
      const shiftedPath = re.path.replace(
        /([MLQCT])\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)(?:\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?))?(?:\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?))?/g,
        (_, cmd, x1, y1, x2, y2, x3, y3) => {
          const pair = (x, y) => `${(Number(x) + shiftX).toFixed(1)} ${(Number(y) + shiftY).toFixed(1)}`;
          if (x3 !== undefined) return `${cmd} ${pair(x1, y1)}, ${pair(x2, y2)}, ${pair(x3, y3)}`;
          if (x2 !== undefined) return `${cmd} ${pair(x1, y1)} ${pair(x2, y2)}`;
          return `${cmd} ${pair(x1, y1)}`;
        },
      );
      return {
        ...re,
        path: shiftedPath,
        labelX: Number((re.labelX + shiftX).toFixed(1)),
        labelY: Number((re.labelY + shiftY).toFixed(1)),
      };
    });

    const width = Math.ceil(bbMaxX - bbMinX + margin * 2);
    const height = Math.ceil(bbMaxY - bbMinY + margin * 2);

    const result = {
      width: Math.max(width, 200),
      height: Math.max(height, 100),
      nodes: finalNodes,
      groups: finalGroups,
      edges: finalEdges,
    };
    if (extra.layoutMode) result.layoutMode = extra.layoutMode;
    return result;
  };

  // Case A: 4-node ungrouped linear/cycle chain requested as lr -> crisp 2x2 clockwise layout
  if (
    requestedLR &&
    validGroups.length === 0 &&
    nodes.length === 4 &&
    layers.length === 4 &&
    maxLayerSize === 1
  ) {
    const ordered = layers.map((l) => l[0]);
    const idToSlot = new Map();
    ordered.forEach((n, idx) => idToSlot.set(n.id, idx));

    const maxHorizEdgeLabelW = edges.reduce((acc, e) => {
      const a = idToSlot.get(e.from);
      const b = idToSlot.get(e.to);
      const isHoriz = (a === 0 && b === 1) || (a === 1 && b === 0) || (a === 2 && b === 3) || (a === 3 && b === 2);
      if (!isHoriz || !e.label) return acc;
      return Math.max(acc, Math.round(estimateTextWidth(e.label, 12) + 20));
    }, 0);

    const nodeW = clamp(Math.round(contentW), 184, 224);
    const colGap = Math.max(96, maxHorizEdgeLabelW + 28);
    const rowGap = 74;

    // Clockwise placement: 0 (top-left), 1 (top-right), 2 (bottom-right), 3 (bottom-left)
    const slotCoords = [
      { x: 0, y: 0, rank: 0 },
      { x: nodeW + colGap, y: 0, rank: 1 },
      { x: nodeW + colGap, y: nodeH + rowGap, rank: 2 },
      { x: 0, y: nodeH + rowGap, rank: 3 },
    ];

    const gridNodes = ordered.map((n, idx) => {
      const c = slotCoords[idx];
      return {
        id: n.id,
        label: n.label,
        sub: n.sub,
        group: n.group,
        tone: n.tone,
        rank: c.rank,
        x: c.x,
        y: c.y,
        w: nodeW,
        h: nodeH,
        cx: c.x + nodeW / 2,
        cy: c.y + nodeH / 2,
      };
    });
    const gridById = new Map(gridNodes.map((n) => [n.id, n]));

    const gridEdges = edges.map((e) => {
      const from = gridById.get(e.from);
      const to = gridById.get(e.to);
      const fi = idToSlot.get(e.from);
      const ti = idToSlot.get(e.to);
      const labelW = e.label ? Math.round(estimateTextWidth(e.label, 12) + 20) : 0;

      let path = '';
      let labelX = 0;
      let labelY = 0;

      if (fi === 0 && ti === 1) {
        const x1 = from.x + from.w;
        const x2 = to.x - 5;
        const y = from.cy;
        path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
        labelX = (x1 + x2) / 2;
        labelY = y;
      } else if (fi === 1 && ti === 2) {
        const x = from.cx;
        const y1 = from.y + from.h;
        const y2 = to.y - 5;
        path = `M ${x.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = x;
        labelY = (y1 + y2) / 2;
      } else if (fi === 2 && ti === 3) {
        const x1 = from.x;
        const x2 = to.x + to.w + 5;
        const y = from.cy;
        path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
        labelX = (x1 + x2) / 2;
        labelY = y;
      } else if (fi === 3 && ti === 0) {
        const x = from.cx;
        const y1 = from.y;
        const y2 = to.y + to.h + 5;
        path = `M ${x.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = x;
        labelY = (y1 + y2) / 2;
      } else if (Math.abs(from.cy - to.cy) < 4) {
        const goRight = to.cx > from.cx;
        const x1 = goRight ? from.x + from.w : from.x;
        const x2 = goRight ? to.x - 5 : to.x + to.w + 5;
        const y = from.cy;
        path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
        labelX = (x1 + x2) / 2;
        labelY = y;
      } else if (Math.abs(from.cx - to.cx) < 4) {
        const goDown = to.cy > from.cy;
        const x = from.cx;
        const y1 = goDown ? from.y + from.h : from.y;
        const y2 = goDown ? to.y - 5 : to.y + to.h + 5;
        path = `M ${x.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = x;
        labelY = (y1 + y2) / 2;
      } else {
        const goDown = to.cy > from.cy;
        const x1 = from.cx;
        const y1 = goDown ? from.y + from.h : from.y;
        const x2 = to.cx;
        const y2 = goDown ? to.y - 5 : to.y + to.h + 5;
        const midY = (y1 + y2) / 2;
        path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = cubicPoint(x1, x1, x2, x2, 0.5);
        labelY = cubicPoint(y1, midY, midY, y2, 0.5);
      }

      return {
        id: e.id,
        from: e.from,
        to: e.to,
        label: e.label,
        isBack: e.isBack,
        path,
        labelX: Number(labelX.toFixed(1)),
        labelY: Number(labelY.toFixed(1)),
        labelW,
      };
    });

    return shiftAndBuild(gridNodes, [], gridEdges, { margin: 20, layoutMode: 'grid-2x2' });
  }

  // Case A2: 4-6 node sequential forward chain (ungrouped or 2 contiguous groups)
  // -> wide 2-row wrapped layout so narrative flows render 1:1 across chat column width
  const hasBackEdge = edges.some((e) => e.isBack);
  if (
    !hasBackEdge &&
    nodes.length >= 4 &&
    nodes.length <= 6 &&
    layers.length === nodes.length &&
    maxLayerSize === 1
  ) {
    const ordered = layers.map((l) => l[0]);
    let row1 = null;
    let row2 = null;
    let rowGroups = null;

    if (validGroups.length === 0) {
      const splitIdx = Math.ceil(ordered.length / 2);
      row1 = ordered.slice(0, splitIdx);
      row2 = ordered.slice(splitIdx);
      rowGroups = [];
    } else if (validGroups.length === 2) {
      const g0 = ordered[0].group;
      const g1 = ordered[ordered.length - 1].group;
      if (g0 && g1 && g0 !== g1 && knownGroupIds.has(g0) && knownGroupIds.has(g1)) {
        const firstSwitch = ordered.findIndex((n) => n.group !== g0);
        if (
          firstSwitch >= 1 &&
          firstSwitch <= 3 &&
          ordered.length - firstSwitch >= 1 &&
          ordered.length - firstSwitch <= 3 &&
          ordered.slice(firstSwitch).every((n) => n.group === g1)
        ) {
          row1 = ordered.slice(0, firstSwitch);
          row2 = ordered.slice(firstSwitch);
          const gMeta0 = validGroups.find((g) => g.id === g0);
          const gMeta1 = validGroups.find((g) => g.id === g1);
          rowGroups = [
            { meta: gMeta0, members: row1 },
            { meta: gMeta1, members: row2 },
          ];
        }
      }
    }

    if (row1 && row2) {
      const rowOfId = new Map();
      const idxInRowOfId = new Map();
      row1.forEach((n, i) => { rowOfId.set(n.id, 0); idxInRowOfId.set(n.id, i); });
      row2.forEach((n, i) => { rowOfId.set(n.id, 1); idxInRowOfId.set(n.id, i); });

      const maxCols = Math.max(row1.length, row2.length);
      const wrapNodeW = maxCols === 3
        ? clamp(Math.round(contentW), 178, 206)
        : clamp(Math.round(contentW), 210, 268);
      const wrapNodeH = hasSub ? 64 : 50;

      const maxSameRowLabelW = edges.reduce((acc, e) => {
        if (rowOfId.get(e.from) !== rowOfId.get(e.to) || !e.label) return acc;
        return Math.max(acc, Math.round(estimateTextWidth(e.label, 12) + 20));
      }, 0);

      const colGap = maxCols === 3
        ? clamp(Math.max(44, maxSameRowLabelW + 18), 44, 72)
        : clamp(Math.max(60, maxSameRowLabelW + 20), 60, 96);

      const totalW = maxCols * wrapNodeW + (maxCols - 1) * colGap;
      const isGroupedRows = rowGroups.length === 2;
      const gPadX = 18;
      const gPadTop = 30;
      const gPadBottom = 14;
      const row1Y = isGroupedRows ? gPadTop : 0;
      const gutter = isGroupedRows ? 44 : 54;
      const row2Y = isGroupedRows
        ? row1Y + wrapNodeH + gPadBottom + gutter + gPadTop
        : row1Y + wrapNodeH + gutter;
      const midY = isGroupedRows
        ? row1Y + wrapNodeH + gPadBottom + gutter / 2
        : row1Y + wrapNodeH + gutter / 2;

      const wrapNodes = [];
      const wrapById = new Map();
      const placeRow = (rowItems, y, rankOffset) => {
        const rw = rowItems.length * wrapNodeW + (rowItems.length - 1) * colGap;
        let cx = (totalW - rw) / 2;
        rowItems.forEach((n, i) => {
          const pn = {
            id: n.id,
            label: n.label,
            sub: n.sub,
            group: n.group,
            tone: n.tone,
            rank: rankOffset + i,
            x: cx,
            y,
            w: wrapNodeW,
            h: wrapNodeH,
            cx: cx + wrapNodeW / 2,
            cy: y + wrapNodeH / 2,
          };
          wrapNodes.push(pn);
          wrapById.set(pn.id, pn);
          cx += wrapNodeW + colGap;
        });
      };

      placeRow(row1, row1Y, 0);
      placeRow(row2, row2Y, row1.length);

      const wrapGroupBoxes = isGroupedRows
        ? rowGroups.map(({ meta, members }) => {
            const pMembers = members.map((m) => wrapById.get(m.id));
            const minX = Math.min(...pMembers.map((m) => m.x));
            const maxX = Math.max(...pMembers.map((m) => m.x + m.w));
            const minY = Math.min(...pMembers.map((m) => m.y));
            const maxY = Math.max(...pMembers.map((m) => m.y + m.h));
            const labelW = Math.max(estimateTextWidth(meta.label, 12) + 18, 48);
            const boxW = Math.max(maxX - minX + gPadX * 2, labelW + 16);
            return {
              id: meta.id,
              label: meta.label,
              x: minX - gPadX,
              y: minY - gPadTop,
              w: boxW,
              h: maxY - minY + gPadTop + gPadBottom,
              labelW,
            };
          })
        : [];

      let skipCount = 0;
      const wrapEdges = edges.map((e) => {
        const from = wrapById.get(e.from);
        const to = wrapById.get(e.to);
        const fr = rowOfId.get(e.from);
        const tr = rowOfId.get(e.to);
        const fi = idxInRowOfId.get(e.from);
        const ti = idxInRowOfId.get(e.to);
        const labelW = e.label ? Math.round(estimateTextWidth(e.label, 12) + 20) : 0;

        let path = '';
        let labelX = 0;
        let labelY = 0;

        if (fr === tr && ti === fi + 1) {
          const x1 = from.x + from.w;
          const x2 = to.x - 5;
          const y = from.cy;
          path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
          labelX = (x1 + x2) / 2;
          labelY = y;
        } else if (fr === 0 && tr === 1) {
          const x1 = from.cx;
          const y1 = from.y + from.h;
          const x2 = to.cx;
          const y2 = to.y - 5;
          if (Math.abs(x1 - x2) < 4) {
            path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
            labelX = x1;
            labelY = midY;
          } else {
            const pts = [
              { x: x1, y: y1 },
              { x: x1, y: midY },
              { x: x2, y: midY },
              { x: x2, y: y2 },
            ];
            path = roundedOrthoPath(pts, 12);
            labelX = (x1 + x2) / 2;
            labelY = midY;
          }
        } else if (fr === tr) {
          const laneOffset = 22 + skipCount * 18;
          skipCount += 1;
          const laneY = fr === 0 ? from.y - laneOffset : from.y + from.h + laneOffset;
          const yEdge = fr === 0 ? from.y : from.y + from.h;
          const yEnd = fr === 0 ? to.y - 5 : to.y + to.h + 5;
          const pts = [
            { x: from.cx, y: yEdge },
            { x: from.cx, y: laneY },
            { x: to.cx, y: laneY },
            { x: to.cx, y: yEnd },
          ];
          path = roundedOrthoPath(pts, 10);
          labelX = (from.cx + to.cx) / 2;
          labelY = laneY;
        } else {
          const midX = (from.cx + to.cx) / 2;
          path = `M ${from.cx.toFixed(1)} ${(from.y + from.h).toFixed(1)} C ${midX.toFixed(1)} ${midY.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}, ${to.cx.toFixed(1)} ${(to.y - 5).toFixed(1)}`;
          labelX = midX;
          labelY = midY;
        }

        return {
          id: e.id,
          from: e.from,
          to: e.to,
          label: e.label,
          isBack: e.isBack,
          path,
          labelX: Number(labelX.toFixed(1)),
          labelY: Number(labelY.toFixed(1)),
          labelW,
        };
      });

      return shiftAndBuild(wrapNodes, wrapGroupBoxes, wrapEdges, {
        margin: 18,
        layoutMode: 'wrapped-rows',
      });
    }
  }

  // Case B: Wide lr with >=4 columns falls back to vertical tb so cards stay readable
  const isLR = requestedLR && layers.length < 4;

  const maxForwardLabelW = edges
    .filter((e) => !e.isBack && e.label)
    .reduce((acc, e) => Math.max(acc, Math.round(estimateTextWidth(e.label, 12) + 20)), 0);

  const nodeW = isLR
    ? clamp(Math.round(contentW), 164, 206)
    : maxLayerSize === 1
      ? clamp(Math.round(contentW), 240, 340)
      : clamp(Math.round(contentW), 192, maxLayerSize >= 3 ? 196 : 256);

  const padOuter = 24;
  const positionedNodes = [];
  const nodeById = new Map();

  const primaryGroupOfLayer = (layer) => {
    for (const n of layer) {
      if (n.group && knownGroupIds.has(n.group)) return n.group;
    }
    return '';
  };

  if (!isLR) {
    const colGap = 28;
    const rowGap = 48;
    const groupSwitchGap = 28;

    const maxLayerW = maxLayerSize * nodeW + (maxLayerSize - 1) * colGap;
    const centerX = padOuter + maxLayerW / 2;

    let curY = padOuter;
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      if (li > 0) {
        const prevG = primaryGroupOfLayer(layers[li - 1]);
        const curG = primaryGroupOfLayer(layer);
        curY += nodeH + rowGap + (prevG !== curG && (prevG || curG) ? groupSwitchGap : 0);
      } else if (primaryGroupOfLayer(layer)) {
        curY += 20;
      }

      const layerW = layer.length * nodeW + (layer.length - 1) * colGap;
      let curX = centerX - layerW / 2;

      for (const n of layer) {
        const pn = {
          id: n.id,
          label: n.label,
          sub: n.sub,
          group: n.group,
          tone: n.tone,
          rank: li,
          x: curX,
          y: curY,
          w: nodeW,
          h: nodeH,
          cx: curX + nodeW / 2,
          cy: curY + nodeH / 2,
        };
        positionedNodes.push(pn);
        nodeById.set(pn.id, pn);
        curX += nodeW + colGap;
      }
    }
  } else {
    // Case C: Compact lr (<= 3 columns) with dynamic colGap for edge label pills
    const colGap = Math.max(88, maxForwardLabelW + 24);
    const rowGap = 24;
    const groupSwitchGap = 32;

    const maxLayerH = maxLayerSize * nodeH + (maxLayerSize - 1) * rowGap;
    const centerY = padOuter + 24 + maxLayerH / 2;

    let curX = padOuter;
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      if (li > 0) {
        const prevG = primaryGroupOfLayer(layers[li - 1]);
        const curG = primaryGroupOfLayer(layer);
        curX += nodeW + colGap + (prevG !== curG && (prevG || curG) ? groupSwitchGap : 0);
      } else if (primaryGroupOfLayer(layer)) {
        curX += 14;
      }

      const layerH = layer.length * nodeH + (layer.length - 1) * rowGap;
      let curY = centerY - layerH / 2;

      for (const n of layer) {
        const pn = {
          id: n.id,
          label: n.label,
          sub: n.sub,
          group: n.group,
          tone: n.tone,
          rank: li,
          x: curX,
          y: curY,
          w: nodeW,
          h: nodeH,
          cx: curX + nodeW / 2,
          cy: curY + nodeH / 2,
        };
        positionedNodes.push(pn);
        nodeById.set(pn.id, pn);
        curY += nodeH + rowGap;
      }
    }
  }

  // Compute group bounding boxes around member nodes
  const groupBoxes = [];
  for (const g of validGroups) {
    const members = positionedNodes.filter((n) => n.group === g.id);
    if (members.length === 0) continue;
    const minX = Math.min(...members.map((m) => m.x));
    const maxX = Math.max(...members.map((m) => m.x + m.w));
    const minY = Math.min(...members.map((m) => m.y));
    const maxY = Math.max(...members.map((m) => m.y + m.h));
    const gPadX = isLR ? 18 : 22;
    const gPadTop = isLR ? 30 : 32;
    const gPadBottom = 16;
    const labelW = Math.max(estimateTextWidth(g.label, 12) + 18, 48);
    const boxW = Math.max(maxX - minX + gPadX * 2, labelW + 16);
    const boxX = minX - gPadX;
    groupBoxes.push({
      id: g.id,
      label: g.label,
      x: boxX,
      y: minY - gPadTop,
      w: boxW,
      h: maxY - minY + gPadTop + gPadBottom,
      labelW,
    });
  }

  // Determine overall geometry bounds before routing skip/back edges
  const allMinX = Math.min(
    ...positionedNodes.map((n) => n.x),
    ...groupBoxes.map((g) => g.x),
  );
  const allMaxX = Math.max(
    ...positionedNodes.map((n) => n.x + n.w),
    ...groupBoxes.map((g) => g.x + g.w),
  );
  const allMinY = Math.min(
    ...positionedNodes.map((n) => n.y),
    ...groupBoxes.map((g) => g.y),
  );
  const allMaxY = Math.max(
    ...positionedNodes.map((n) => n.y + n.h),
    ...groupBoxes.map((g) => g.y + g.h),
  );

  // Route edges
  const routedEdges = [];
  let backIdx = 0;
  let skipIdx = 0;

  for (const e of edges) {
    const from = nodeById.get(e.from);
    const to = nodeById.get(e.to);
    const labelW = e.label ? Math.round(estimateTextWidth(e.label, 12) + 20) : 0;

    let path = '';
    let labelX = 0;
    let labelY = 0;

    if (!isLR) {
      if (e.isBack) {
        const laneX = allMaxX + 44 + backIdx * 34;
        backIdx += 1;
        const pts = [
          { x: from.x + from.w, y: from.cy },
          { x: laneX, y: from.cy },
          { x: laneX, y: to.cy },
          { x: to.x + to.w + 6, y: to.cy },
        ];
        path = roundedOrthoPath(pts, 14);
        labelX = laneX;
        labelY = (from.cy + to.cy) / 2;
      } else {
        const x1 = from.cx;
        const y1 = from.y + from.h;
        const x2 = to.cx;
        const y2 = to.y - 5;
        if (to.rank === from.rank + 1 && Math.abs(x1 - x2) < 4) {
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = x1;
          labelY = (y1 + y2) / 2;
        } else if (to.rank > from.rank + 1 && Math.abs(x1 - x2) < 4) {
          const laneX = allMinX - 32 - skipIdx * 24;
          skipIdx += 1;
          const pts = [
            { x: from.x, y: from.cy },
            { x: laneX, y: from.cy },
            { x: laneX, y: to.cy },
            { x: to.x - 6, y: to.cy },
          ];
          path = roundedOrthoPath(pts, 14);
          labelX = laneX;
          labelY = (from.cy + to.cy) / 2;
        } else {
          const midY = (y1 + y2) / 2;
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = cubicPoint(x1, x1, x2, x2, 0.5);
          labelY = cubicPoint(y1, midY, midY, y2, 0.5);
        }
      }
    } else {
      if (e.isBack) {
        const laneY = allMaxY + 42 + backIdx * 32;
        backIdx += 1;
        const pts = [
          { x: from.cx, y: from.y + from.h },
          { x: from.cx, y: laneY },
          { x: to.cx, y: laneY },
          { x: to.cx, y: to.y + to.h + 6 },
        ];
        path = roundedOrthoPath(pts, 14);
        labelX = (from.cx + to.cx) / 2;
        labelY = laneY;
      } else {
        const x1 = from.x + from.w;
        const y1 = from.cy;
        const x2 = to.x - 5;
        const y2 = to.cy;
        if (to.rank === from.rank + 1 && Math.abs(y1 - y2) < 4) {
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = (x1 + x2) / 2;
          labelY = y1;
        } else if (to.rank > from.rank + 1 && Math.abs(y1 - y2) < 4) {
          const laneY = allMinY - 30 - skipIdx * 24;
          skipIdx += 1;
          const pts = [
            { x: from.cx, y: from.y },
            { x: from.cx, y: laneY },
            { x: to.cx, y: laneY },
            { x: to.cx, y: to.y - 6 },
          ];
          path = roundedOrthoPath(pts, 14);
          labelX = (from.cx + to.cx) / 2;
          labelY = laneY;
        } else {
          const midX = (x1 + x2) / 2;
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${midX.toFixed(1)} ${y1.toFixed(1)}, ${midX.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = cubicPoint(x1, midX, midX, x2, 0.5);
          labelY = cubicPoint(y1, y1, y2, y2, 0.5);
        }
      }
    }

    routedEdges.push({
      id: e.id,
      from: e.from,
      to: e.to,
      label: e.label,
      isBack: e.isBack,
      path,
      labelX: Number(labelX.toFixed(1)),
      labelY: Number(labelY.toFixed(1)),
      labelW,
    });
  }

  return shiftAndBuild(positionedNodes, groupBoxes, routedEdges, { margin: 18 });
}
