import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';
import { evaluateExpr } from './expr.js';

const root = document.getElementById('ve-root');
const app = new App({ name: 'Visual Expression UI', version: '3.0.0' }, {});

let hostCaps = {};
let currentPayload = null;
let feedbackTimer = null;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === undefined || val === null || val === false) continue;
    if (key === 'class') node.className = val;
    else if (key === 'text') node.textContent = String(val);
    else if (key.startsWith('on') && typeof val === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), val);
    } else if (key === 'style' && typeof val === 'object') {
      Object.assign(node.style, val);
    } else {
      node.setAttribute(key, String(val));
    }
  }
  for (const child of children) {
    if (child === undefined || child === null || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

function clearAndMount(...nodes) {
  root.replaceChildren(...nodes.filter(Boolean));
}

function applyHostContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
}

function safeEval(expr, scope, fallback = 0) {
  if (!expr) return fallback;
  try {
    return evaluateExpr(expr, scope);
  } catch {
    return fallback;
  }
}

function formatNumber(val, decimals = 0, prefix = '', suffix = '') {
  const n = Number(val);
  if (!Number.isFinite(n)) return `${prefix}${val ?? ''}${suffix}`;
  const rounded = decimals > 0 ? n.toFixed(decimals) : String(Math.round(n));
  const formatted = Number(rounded).toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${prefix}${formatted}${suffix}`;
}

function pillClass(tone) {
  if (tone === 'success') return 've-pill ve-pill-success';
  if (tone === 'warning') return 've-pill ve-pill-warning';
  if (tone === 'primary') return 've-pill ve-pill-primary';
  if (tone === 'danger') return 've-pill ve-pill-danger';
  return 've-pill ve-pill-muted';
}

function gridColsClass(count) {
  if (count >= 4) return 've-grid ve-grid-4';
  if (count === 3) return 've-grid ve-grid-3';
  return 've-grid ve-grid-2';
}

function renderSkeleton(title) {
  const header = el('div', { class: 've-header' }, [
    el('div', { class: 've-title-group' }, [
      el('span', { class: 've-title', text: title || '正在准备交互组件…' }),
      el('span', { class: 've-subtitle', text: '加载中' }),
    ]),
  ]);
  const grid = el('div', { class: 've-grid ve-grid-2' }, [
    el('div', { class: 've-skeleton-card' }),
    el('div', { class: 've-skeleton-card' }),
  ]);
  clearAndMount(header, grid);
}

function createFooter(getSummaryText, getContextPayload, sendLabel = '继续追问 →') {
  const canContext = Boolean(hostCaps && hostCaps.updateModelContext);
  const canMessage = Boolean(hostCaps && hostCaps.message);

  const summaryEl = el('span', { class: 've-summary', text: getSummaryText() });
  const actions = el('div', { class: 've-footer-actions' });

  const attachBtn = canContext
    ? el('button', {
        type: 'button',
        class: 've-btn ve-btn-ghost',
        text: '附带到下轮',
        onClick: async () => {
          const payload = getContextPayload();
          try {
            await app.updateModelContext({
              content: [
                {
                  type: 'text',
                  text: payload.text,
                  _meta: { 'com.google.antigravity/ui': { label: payload.label } },
                },
              ],
            });
            showFeedback('已附带到下轮对话 ✓', attachBtn, '已附带 ✓');
          } catch {
            showFeedback('附带失败，请重试', attachBtn, '附带到下轮');
          }
        },
      })
    : null;

  const sendBtn = canMessage
    ? el('button', {
        type: 'button',
        class: 've-btn ve-btn-primary',
        text: sendLabel,
        onClick: async () => {
          const payload = getContextPayload();
          try {
            await app.sendMessage({
              role: 'user',
              content: [{ type: 'text', text: payload.prompt || payload.text }],
            });
            showFeedback('已发送追问 ✓', sendBtn, '已发送 ✓');
          } catch {
            showFeedback('发送失败，请重试', sendBtn, sendLabel);
          }
        },
      })
    : null;

  function showFeedback(msg, btn, doneText) {
    clearTimeout(feedbackTimer);
    summaryEl.textContent = msg;
    summaryEl.classList.add('is-ok');
    const prevText = btn === attachBtn ? '附带到下轮' : sendLabel;
    btn.textContent = doneText;
    btn.classList.add('is-done');
    feedbackTimer = setTimeout(() => {
      summaryEl.textContent = getSummaryText();
      summaryEl.classList.remove('is-ok');
      btn.textContent = prevText;
      btn.classList.remove('is-done');
    }, 2000);
  }

  if (attachBtn) actions.appendChild(attachBtn);
  if (sendBtn) actions.appendChild(sendBtn);

  const footer = el('div', { class: 've-footer' }, [
    summaryEl,
    actions.childNodes.length ? actions : null,
  ]);

  return {
    node: footer,
    updateSummary() {
      summaryEl.classList.remove('is-ok');
      summaryEl.textContent = getSummaryText();
    },
  };
}

// 1. Comparison Cards Renderer
function renderComparison(data) {
  const options = Array.isArray(data.options) ? data.options : [];
  const lenses = Array.isArray(data.lenses) ? data.lenses : [];
  let activeLensIdx = lenses.length ? 0 : -1;
  let selectedId = options.find((o) => o.recommended)?.id || options[0]?.id || '';

  const chipWrap = el('div', { class: 've-chips' });
  const grid = el('div', { class: gridColsClass(options.length) });

  const header = el('div', { class: 've-header' }, [
    el('div', { class: 've-title-group' }, [
      el('h3', { class: 've-title', text: data.title || '方案对比' }),
      data.subtitle ? el('span', { class: 've-subtitle', text: data.subtitle }) : null,
    ]),
    lenses.length ? chipWrap : null,
  ]);

  function getActiveLens() {
    return activeLensIdx >= 0 ? lenses[activeLensIdx] : null;
  }

  const footer = createFooter(
    () => {
      const opt = options.find((o) => o.id === selectedId);
      const lens = getActiveLens();
      const parts = [];
      if (lens) parts.push(`视角：${lens.label}`);
      if (opt) parts.push(`已选：${opt.name}${opt.headline ? ` (${opt.headline})` : ''}`);
      return parts.join(' · ') || '点击卡片选择偏好的方案';
    },
    () => {
      const opt = options.find((o) => o.id === selectedId);
      const lens = getActiveLens();
      const name = opt ? opt.name : '未指定';
      const lensText = lens ? `，侧重「${lens.label}」` : '';
      return {
        label: `已选方案：${name}`,
        text: `[${data.title || '方案对比'}] 用户已选「${name}」${lensText}${opt?.headline ? `，关键指标：${opt.headline}` : ''}。`,
        prompt: `在「${data.title || '方案对比'}」中我选了「${name}」${lensText}，请围绕这个方案给出下一步落地方案和关键注意点。`,
      };
    },
    '深入展开所选 →',
  );

  function update() {
    const lens = getActiveLens();
    chipWrap.replaceChildren(
      ...lenses.map((l, idx) =>
        el('button', {
          type: 'button',
          class: `ve-chip${idx === activeLensIdx ? ' is-active' : ''}`,
          text: l.label,
          onClick: () => {
            activeLensIdx = idx;
            update();
          },
        }),
      ),
    );

    const normId = (s) => String(s || '').replace(/[-_\s]/g, '').toLowerCase();
    const recId = lens?.recommendedId || options.find((o) => o.recommended)?.id;
    const findScore = (scoresObj, optId) => {
      if (!scoresObj || typeof scoresObj !== 'object') return undefined;
      if (scoresObj[optId] !== undefined) return scoresObj[optId];
      const target = normId(optId);
      const matchKey = Object.keys(scoresObj).find((k) => normId(k) === target);
      return matchKey !== undefined ? scoresObj[matchKey] : undefined;
    };
    const cards = options.map((opt) => {
      const isRec = Boolean(recId && (opt.id === recId || normId(opt.id) === normId(recId)));
      const isSel = opt.id === selectedId;
      const lensScore = findScore(lens?.scores, opt.id);
      const score = lensScore !== undefined
        ? Number(lensScore)
        : opt.score !== undefined
          ? Number(opt.score)
          : null;
      const pct = score !== null && Number.isFinite(score) ? Math.max(4, Math.min(100, score)) : null;

      const pills = el('div', { class: 've-pills' });
      for (const p of opt.pros || []) {
        pills.appendChild(el('span', { class: 've-pill ve-pill-success', text: p }));
      }
      for (const c of opt.cons || []) {
        pills.appendChild(el('span', { class: 've-pill ve-pill-warning', text: c }));
      }

      const card = el(
        'button',
        {
          type: 'button',
          class: `ve-card${isSel ? ' is-selected' : ''}`,
          onClick: () => {
            selectedId = opt.id;
            update();
          },
        },
        [
          el('div', { class: 've-card-head' }, [
            el('span', { class: 've-card-title', text: opt.name }),
            isRec
              ? el('span', { class: 've-pill ve-pill-success', text: opt.badge || '推荐' })
              : opt.badge
                ? el('span', { class: 've-pill ve-pill-muted', text: opt.badge })
                : null,
          ]),
          opt.headline
            ? el('div', { class: 've-metric-row' }, [
                el('span', { class: 've-metric-big', text: opt.headline }),
                opt.headlineUnit ? el('span', { class: 've-metric-unit', text: opt.headlineUnit }) : null,
              ])
            : null,
          opt.summary ? el('p', { class: 've-card-sub', text: opt.summary }) : null,
          pct !== null
            ? el('div', { class: 've-bar-track' }, [
                el('div', {
                  class: `ve-bar-fill${isRec ? ' is-success' : ''}`,
                  style: { width: `${pct}%` },
                }),
              ])
            : null,
          pills.childNodes.length ? pills : null,
        ],
      );
      return card;
    });

    grid.replaceChildren(...cards);
    footer.updateSummary();
  }

  clearAndMount(header, grid, footer.node);
  update();
}

// 2. Live Calculator / Parameter Lab Renderer
function renderCalculator(data) {
  const inputs = Array.isArray(data.inputs) ? data.inputs : [];
  const outputs = Array.isArray(data.outputs) ? data.outputs : [];
  const state = {};
  for (const inp of inputs) {
    if (inp.type === 'toggle') state[inp.id] = Boolean(inp.default);
    else if (inp.type === 'select') {
      const first = inp.options?.[0]?.value ?? 0;
      state[inp.id] = inp.default !== undefined ? inp.default : first;
    } else {
      state[inp.id] = inp.default !== undefined ? Number(inp.default) : Number(inp.min ?? 0);
    }
  }
  let selectedId = outputs[0]?.id || '';

  const header = el('div', { class: 've-header' }, [
    el('div', { class: 've-title-group' }, [
      el('h3', { class: 've-title', text: data.title || '参数速算' }),
      data.subtitle ? el('span', { class: 've-subtitle', text: data.subtitle }) : null,
    ]),
  ]);

  const controlsEl = el('div', { class: 've-controls' });
  const readoutMap = new Map();

  for (const inp of inputs) {
    if (inp.type === 'toggle') {
      const toggleBtn = el('button', {
        type: 'button',
        class: `ve-toggle${state[inp.id] ? ' is-on' : ''}`,
        text: state[inp.id] ? inp.onLabel || '已开启' : inp.offLabel || '未开启',
        onClick: () => {
          state[inp.id] = !state[inp.id];
          toggleBtn.classList.toggle('is-on', state[inp.id]);
          toggleBtn.textContent = state[inp.id] ? inp.onLabel || '已开启' : inp.offLabel || '未开启';
          updateOutputs();
        },
      });
      controlsEl.appendChild(
        el('div', { class: 've-control-item' }, [
          el('div', { class: 've-toggle-row' }, [
            el('span', { class: 've-control-label', text: inp.label }),
            toggleBtn,
          ]),
        ]),
      );
    } else if (inp.type === 'select') {
      const chips = el('div', { class: 've-chips' });
      const opts = inp.options || [];
      const syncSelect = () => {
        chips.replaceChildren(
          ...opts.map((o) =>
            el('button', {
              type: 'button',
              class: `ve-chip${state[inp.id] === o.value ? ' is-active' : ''}`,
              text: o.label,
              onClick: () => {
                state[inp.id] = o.value;
                syncSelect();
                updateOutputs();
              },
            }),
          ),
        );
      };
      syncSelect();
      controlsEl.appendChild(
        el('div', { class: 've-control-item' }, [
          el('span', { class: 've-control-label', text: inp.label }),
          chips,
        ]),
      );
    } else {
      const min = inp.min ?? 0;
      const max = inp.max ?? 100;
      const step = inp.step ?? 1;
      const valBadge = el('span', {
        class: 've-control-val',
        text: `${state[inp.id]}${inp.unit ? ` ${inp.unit}` : ''}`,
      });
      readoutMap.set(inp.id, { el: valBadge, unit: inp.unit || '' });
      const slider = el('input', {
        type: 'range',
        class: 've-slider',
        min,
        max,
        step,
        value: state[inp.id],
        onInput: (e) => {
          state[inp.id] = Number(e.target.value);
          valBadge.textContent = `${state[inp.id]}${inp.unit ? ` ${inp.unit}` : ''}`;
          updateOutputs();
        },
      });
      controlsEl.appendChild(
        el('div', { class: 've-control-item' }, [
          el('div', { class: 've-control-top' }, [
            el('span', { class: 've-control-label', text: inp.label }),
            valBadge,
          ]),
          slider,
        ]),
      );
    }
  }

  const outGrid = el('div', { class: gridColsClass(outputs.length) });
  let latestComputed = [];

  function formatParamsSummary() {
    return inputs
      .map((inp) => {
        if (inp.type === 'toggle') return `${inp.label}:${state[inp.id] ? '开' : '关'}`;
        if (inp.type === 'select') {
          const hit = (inp.options || []).find((o) => o.value === state[inp.id]);
          return `${inp.label}:${hit ? hit.label : state[inp.id]}`;
        }
        return `${inp.label}:${state[inp.id]}${inp.unit || ''}`;
      })
      .join(' · ');
  }

  const footer = createFooter(
    () => {
      const sel = latestComputed.find((c) => c.id === selectedId) || latestComputed[0];
      const base = formatParamsSummary();
      return sel ? `${base} · 已选 ${sel.label} (${sel.display})` : base;
    },
    () => {
      const paramsText = formatParamsSummary();
      const resultsText = latestComputed.map((c) => `${c.label}=${c.display}`).join('，');
      const sel = latestComputed.find((c) => c.id === selectedId);
      return {
        label: `${data.title || '参数速算'}结果`,
        text: `[${data.title || '参数速算'}] 参数：${paramsText}；结果：${resultsText}${sel ? `；当前选中：${sel.label}` : ''}。`,
        prompt: `按我当前在「${data.title || '参数速算'}」里调好的参数（${paramsText}，结果：${resultsText}），请给出具体建议或方案。`,
      };
    },
    '带入参数继续 →',
  );

  function updateOutputs() {
    const scope = { ...state };
    const values = outputs.map((out) => {
      const raw = safeEval(out.formula, scope, 0);
      scope[out.id] = raw;
      return { out, raw };
    });

    const maxAbs = Math.max(...values.map((v) => Math.abs(Number(v.raw) || 0)), 1);
    const showBars = values.length >= 2 && values.every((v) => Number.isFinite(Number(v.raw)));

    latestComputed = values.map(({ out, raw }) => {
      const display = formatNumber(raw, out.decimals ?? 0, out.prefix || '', out.suffix || '');
      const isHighlight = out.highlightWhen ? Boolean(safeEval(out.highlightWhen, scope, false)) : false;
      return {
        id: out.id,
        label: out.label,
        raw: Number(raw) || 0,
        display,
        isHighlight,
        out,
      };
    });

    const cards = latestComputed.map((item) => {
      const isSel = item.id === selectedId;
      const pct = showBars ? Math.max(4, Math.min(100, Math.round((Math.abs(item.raw) / maxAbs) * 100))) : null;
      const tags = el('div', { class: 've-pills' });
      for (const t of item.out.tags || []) {
        tags.appendChild(el('span', { class: pillClass(t.tone), text: t.text }));
      }
      return el(
        'button',
        {
          type: 'button',
          class: `ve-card${isSel ? ' is-selected' : ''}`,
          onClick: () => {
            selectedId = item.id;
            updateOutputs();
          },
        },
        [
          el('div', { class: 've-card-head' }, [
            el('span', { class: 've-card-title', text: item.label }),
            item.isHighlight
              ? el('span', { class: 've-pill ve-pill-success', text: item.out.highlightLabel || '推荐' })
              : null,
          ]),
          el('div', { class: 've-metric-row' }, [
            el('span', { class: 've-metric-big', text: item.display }),
            item.out.note ? el('span', { class: 've-metric-unit', text: item.out.note }) : null,
          ]),
          pct !== null
            ? el('div', { class: 've-bar-track' }, [
                el('div', {
                  class: `ve-bar-fill${item.isHighlight ? ' is-success' : ''}`,
                  style: { width: `${pct}%` },
                }),
              ])
            : null,
          tags.childNodes.length ? tags : null,
        ],
      );
    });

    outGrid.replaceChildren(...cards);
    footer.updateSummary();
  }

  clearAndMount(header, inputs.length ? controlsEl : null, outGrid, footer.node);
  updateOutputs();
}

// 3. Actionable Checklist Renderer
function renderChecklist(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  const doneSet = new Set(items.filter((i) => i.checked).map((i) => i.id));

  const progressPill = el('span', { class: 've-pill ve-pill-primary', text: '' });
  const header = el('div', { class: 've-header' }, [
    el('div', { class: 've-title-group' }, [
      el('h3', { class: 've-title', text: data.title || '执行清单' }),
      data.subtitle ? el('span', { class: 've-subtitle', text: data.subtitle }) : null,
    ]),
    progressPill,
  ]);

  const progressFill = el('div', { class: 've-bar-fill is-success', style: { width: '0%' } });
  const progressBar = el('div', { class: 've-bar-track' }, [progressFill]);
  const listEl = el('div', { class: 've-checklist' });

  const footer = createFooter(
    () => {
      const done = doneSet.size;
      const total = items.length;
      return done === total && total > 0
        ? `全部 ${total} 项已完成`
        : `已完成 ${done} / ${total} 项 · 剩余 ${total - done} 项`;
    },
    () => {
      const remaining = items.filter((i) => !doneSet.has(i.id)).map((i) => i.title);
      const completed = items.filter((i) => doneSet.has(i.id)).map((i) => i.title);
      return {
        label: `清单进度 ${doneSet.size}/${items.length}`,
        text: `[${data.title || '执行清单'}] 已完成 ${completed.length}/${items.length}：${completed.join('、') || '无'}；未完成：${remaining.join('、') || '无'}。`,
        prompt: remaining.length
          ? `我在「${data.title || '执行清单'}」已完成 ${completed.length}/${items.length} 项，还剩：${remaining.join('、')}。请重点协助处理剩余项。`
          : `「${data.title || '执行清单'}」的 ${items.length} 项已全部完成，请给出验证方法或下一步建议。`,
      };
    },
    '反馈进度继续 →',
  );

  function update() {
    const total = items.length || 1;
    const pct = Math.round((doneSet.size / total) * 100);
    progressPill.textContent = `${doneSet.size} / ${items.length}`;
    progressPill.className = doneSet.size === items.length && items.length > 0
      ? 've-pill ve-pill-success'
      : 've-pill ve-pill-primary';
    progressFill.style.width = `${pct}%`;

    const rows = items.map((item) => {
      const isDone = doneSet.has(item.id);
      const copyBtn = item.command
        ? el('button', {
            type: 'button',
            class: 've-copy-btn',
            text: '复制',
            onClick: async (e) => {
              e.stopPropagation();
              try {
                await navigator.clipboard.writeText(item.command);
                copyBtn.textContent = '已复制';
                copyBtn.classList.add('is-copied');
                setTimeout(() => {
                  copyBtn.textContent = '复制';
                  copyBtn.classList.remove('is-copied');
                }, 1500);
              } catch {
                copyBtn.textContent = '请手动复制';
                setTimeout(() => {
                  copyBtn.textContent = '复制';
                }, 1500);
              }
            },
          })
        : null;

      return el(
        'div',
        {
          class: `ve-check-item${isDone ? ' is-done' : ''}`,
          role: 'checkbox',
          'aria-checked': String(isDone),
          onClick: () => {
            if (doneSet.has(item.id)) doneSet.delete(item.id);
            else doneSet.add(item.id);
            update();
          },
        },
        [
          el('div', { class: 've-check-left' }, [
            el('span', { class: 've-check-box', text: isDone ? '✓' : '' }),
            el('div', { class: 've-check-body' }, [
              el('div', { class: 've-check-title-row' }, [
                el('span', { class: 've-check-title', text: item.title }),
                item.tag ? el('span', { class: pillClass(item.tagTone), text: item.tag }) : null,
              ]),
              item.detail ? el('span', { class: 've-check-detail', text: item.detail }) : null,
              item.command
                ? el('div', { class: 've-cmd-row' }, [
                    el('code', { class: 've-cmd', text: item.command }),
                    copyBtn,
                  ])
                : null,
            ]),
          ]),
        ],
      );
    });

    listEl.replaceChildren(...rows);
    footer.updateSummary();
  }

  clearAndMount(header, progressBar, listEl, footer.node);
  update();
}

// 4. Compact Metrics Strip Renderer
function renderMetrics(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  let sortMode = 'default';
  let selectedId = items[0]?.id || '';
  const unit = data.unit || '';
  const lowerIsBetter = Boolean(data.lowerIsBetter);

  const sortWrap = el('div', { class: 've-chips' });
  const header = el('div', { class: 've-header' }, [
    el('div', { class: 've-title-group' }, [
      el('h3', { class: 've-title', text: data.title || '指标对比' }),
      data.subtitle ? el('span', { class: 've-subtitle', text: data.subtitle }) : null,
    ]),
    items.length >= 2 ? sortWrap : null,
  ]);

  const listEl = el('div', { class: 've-metrics' });

  const footer = createFooter(
    () => {
      const sel = items.find((i) => i.id === selectedId);
      return sel
        ? `已选：${sel.label} (${formatNumber(sel.value, data.decimals ?? 0, '', unit)})`
        : '点击条目查看详情或带入追问';
    },
    () => {
      const sel = items.find((i) => i.id === selectedId);
      const name = sel ? sel.label : '未选择';
      const val = sel ? formatNumber(sel.value, data.decimals ?? 0, '', unit) : '';
      return {
        label: `关注指标：${name}`,
        text: `[${data.title || '指标对比'}] 用户关注「${name}」(${val})。`,
        prompt: `针对「${data.title || '指标对比'}」中的「${name}」(${val})，请分析其原因并给出优化建议。`,
      };
    },
    '分析该指标 →',
  );

  function update() {
    const modes = [
      { id: 'default', label: '默认' },
      { id: 'asc', label: '升序' },
      { id: 'desc', label: '降序' },
    ];
    sortWrap.replaceChildren(
      ...modes.map((m) =>
        el('button', {
          type: 'button',
          class: `ve-chip${sortMode === m.id ? ' is-active' : ''}`,
          text: m.label,
          onClick: () => {
            sortMode = m.id;
            update();
          },
        }),
      ),
    );

    const sorted = [...items];
    if (sortMode === 'asc') sorted.sort((a, b) => a.value - b.value);
    else if (sortMode === 'desc') sorted.sort((a, b) => b.value - a.value);

    const vals = items.map((i) => Number(i.value) || 0);
    const maxVal = Math.max(...vals, 1);
    const bestVal = lowerIsBetter ? Math.min(...vals) : Math.max(...vals);

    const rows = sorted.map((item) => {
      const isBest = items.length >= 2 && Number(item.value) === bestVal;
      const isSel = item.id === selectedId;
      const pct = Math.max(4, Math.min(100, Math.round((Math.max(0, Number(item.value) || 0) / maxVal) * 100)));
      const displayVal = item.displayValue || formatNumber(item.value, data.decimals ?? 0, '', unit);

      return el(
        'button',
        {
          type: 'button',
          class: `ve-metric-item${isSel ? ' is-selected' : ''}`,
          onClick: () => {
            selectedId = item.id;
            update();
          },
        },
        [
          el('div', { class: 've-metric-item-top' }, [
            el('div', { class: 've-metric-name-wrap' }, [
              el('span', { class: 've-metric-name', text: item.label }),
              isBest
                ? el('span', { class: 've-pill ve-pill-success', text: lowerIsBetter ? '最低' : '最优' })
                : item.badge
                  ? el('span', { class: pillClass(item.badgeTone), text: item.badge })
                  : null,
            ]),
            el('span', { class: 've-metric-value', text: displayVal }),
          ]),
          el('div', { class: 've-bar-track' }, [
            el('div', {
              class: `ve-bar-fill${isBest ? ' is-success' : isSel ? ' is-primary' : ''}`,
              style: { width: `${pct}%` },
            }),
          ]),
          item.note ? el('span', { class: 've-metric-note', text: item.note }) : null,
        ],
      );
    });

    listEl.replaceChildren(...rows);
    footer.updateSummary();
  }

  clearAndMount(header, listEl, footer.node);
  update();
}

// 5. Overview Cards Renderer
function renderCards(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  const groups = Array.from(new Set(items.map((i) => i.group).filter(Boolean)));
  let activeGroup = 'ALL';
  let selectedId = items[0]?.id || '';

  const filterWrap = el('div', { class: 've-chips' });
  const header = el('div', { class: 've-header' }, [
    el('div', { class: 've-title-group' }, [
      el('h3', { class: 've-title', text: data.title || '要点速览' }),
      data.subtitle ? el('span', { class: 've-subtitle', text: data.subtitle }) : null,
    ]),
    groups.length >= 2 ? filterWrap : null,
  ]);

  const grid = el('div', { class: gridColsClass(items.length) });

  const footer = createFooter(
    () => {
      const sel = items.find((i) => i.id === selectedId);
      return sel ? `已选：${sel.title}` : '点击卡片选择要深入展开的要点';
    },
    () => {
      const sel = items.find((i) => i.id === selectedId);
      const name = sel ? sel.title : '全部要点';
      return {
        label: `展开要点：${name}`,
        text: `[${data.title || '要点速览'}] 用户选择深入展开「${name}」。`,
        prompt: `请针对「${data.title || '要点速览'}」中的「${name}」展开详细说明与实践建议。`,
      };
    },
    '深入展开此项 →',
  );

  function update() {
    if (groups.length >= 2) {
      const tabs = ['ALL', ...groups];
      filterWrap.replaceChildren(
        ...tabs.map((g) =>
          el('button', {
            type: 'button',
            class: `ve-chip${activeGroup === g ? ' is-active' : ''}`,
            text: g === 'ALL' ? '全部' : g,
            onClick: () => {
              activeGroup = g;
              update();
            },
          }),
        ),
      );
    }

    const filtered = activeGroup === 'ALL' ? items : items.filter((i) => i.group === activeGroup);
    grid.className = gridColsClass(filtered.length);
    const cards = filtered.map((item) => {
      const isSel = item.id === selectedId;
      const pills = el('div', { class: 've-pills' });
      for (const t of item.tags || []) {
        if (typeof t === 'string') pills.appendChild(el('span', { class: 've-pill ve-pill-muted', text: t }));
        else pills.appendChild(el('span', { class: pillClass(t.tone), text: t.text }));
      }
      return el(
        'button',
        {
          type: 'button',
          class: `ve-card${isSel ? ' is-selected' : ''}`,
          onClick: () => {
            selectedId = item.id;
            update();
          },
        },
        [
          el('div', { class: 've-card-head' }, [
            el('span', { class: 've-card-title', text: item.title }),
            item.badge ? el('span', { class: pillClass(item.badgeTone || 'primary'), text: item.badge }) : null,
          ]),
          item.summary ? el('p', { class: 've-card-sub', text: item.summary }) : null,
          pills.childNodes.length ? pills : null,
        ],
      );
    });
    grid.replaceChildren(...cards);
    footer.updateSummary();
  }

  clearAndMount(header, grid, footer.node);
  update();
}

function renderPayload(payload) {
  currentPayload = payload;
  if (!payload || !payload.kind) {
    clearAndMount(el('div', { class: 've-empty', text: '暂无可视化数据。' }));
    return;
  }
  switch (payload.kind) {
    case 'comparison':
      renderComparison(payload);
      break;
    case 'calculator':
      renderCalculator(payload);
      break;
    case 'checklist':
      renderChecklist(payload);
      break;
    case 'metrics':
      renderMetrics(payload);
      break;
    case 'cards':
      renderCards(payload);
      break;
    default:
      clearAndMount(el('div', { class: 've-empty', text: `未知组件类型：${payload.kind}` }));
  }
}

// Register handlers BEFORE connect() so no host notification is missed.
app.ontoolinput = ({ arguments: args }) => {
  renderSkeleton(args?.title);
};

app.ontoolresult = (result) => {
  if (result?.structuredContent) {
    renderPayload(result.structuredContent);
  } else {
    clearAndMount(el('div', { class: 've-empty', text: '组件已返回，但未包含结构化数据。' }));
  }
};

app.onhostcontextchanged = (ctx) => {
  applyHostContext(ctx);
};

async function init() {
  renderSkeleton('准备交互组件…');
  try {
    await app.connect();
    hostCaps = app.getHostCapabilities() || {};
    applyHostContext(app.getHostContext());
    if (currentPayload) {
      renderPayload(currentPayload);
    }
  } catch {
    clearAndMount(el('div', { class: 've-empty', text: '无法连接宿主上下文，请在 Antigravity 对话中调用此组件。' }));
  }
}

init();
