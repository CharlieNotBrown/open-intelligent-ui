// Detect Open Intelligent UI widgets from explicit ui-* code fences OR
// generic code blocks (e.g. Web Gemini's "代码段" / "Code snippet" / "json" blocks).

import { WIDGET_TYPES } from './split-text.js';
import { parsePartialJson } from './partial-json.js';

const EXPLICIT_TYPES = new Set(WIDGET_TYPES);
const GENERIC_LANGS = new Set([
  '',
  'json',
  'text',
  'plaintext',
  'plain',
  'code',
  'snippet',
  'code snippet',
  '代码段',
  '代码块',
  '纯文本',
]);

function normalizeLang(lang) {
  return String(lang ?? '')
    .trim()
    .toLowerCase()
    .replace(/^language-/, '')
    .trim();
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function inferWidgetType(obj, complete) {
  if (!isPlainObject(obj)) return null;
  if (typeof obj.title !== 'string' || obj.title.trim().length === 0) return null;

  // 1. ui-svg
  if (typeof obj.svg === 'string' && /<svg\b/i.test(obj.svg)) {
    return 'ui-svg';
  }

  // 2. ui-flow
  if (
    Array.isArray(obj.nodes) &&
    obj.nodes.some((n) => isPlainObject(n) && n.id && n.label) &&
    (Array.isArray(obj.edges) ||
      Array.isArray(obj.groups) ||
      obj.direction === 'tb' ||
      obj.direction === 'lr' ||
      obj.nodes.some((n) => isPlainObject(n) && typeof n.tone === 'string'))
  ) {
    return 'ui-flow';
  }

  // 3. ui-calc
  if (
    Array.isArray(obj.inputs) &&
    obj.inputs.some(
      (i) =>
        isPlainObject(i) &&
        i.id &&
        i.label &&
        ['slider', 'toggle', 'select'].includes(i.type),
    ) &&
    (!complete || (Array.isArray(obj.outputs) && obj.outputs.some((o) => isPlainObject(o) && o.formula)))
  ) {
    return 'ui-calc';
  }

  // 4. ui-compare
  if (
    (Array.isArray(obj.options) &&
      obj.options.some(
        (o) =>
          isPlainObject(o) &&
          o.name &&
          (Array.isArray(o.pros) ||
            Array.isArray(o.cons) ||
            typeof o.summary === 'string' ||
            typeof o.headline === 'string' ||
            typeof o.recommended === 'boolean'),
      )) ||
    (Array.isArray(obj.lenses) &&
      obj.lenses.some((l) => isPlainObject(l) && l.label && l.recommendedId) &&
      (!complete || Array.isArray(obj.options)))
  ) {
    return 'ui-compare';
  }

  // 5. ui-checklist
  if (
    Array.isArray(obj.items) &&
    obj.items.some(
      (i) =>
        isPlainObject(i) &&
        i.title &&
        (typeof i.checked === 'boolean' ||
          typeof i.command === 'string' ||
          typeof i.detail === 'string'),
    )
  ) {
    return 'ui-checklist';
  }

  // 6. ui-metrics
  if (
    Array.isArray(obj.items) &&
    obj.items.some(
      (i) => isPlainObject(i) && i.label && Number.isFinite(Number(i.value)),
    ) &&
    (typeof obj.unit === 'string' ||
      typeof obj.lowerIsBetter === 'boolean' ||
      obj.items.some((i) => isPlainObject(i) && typeof i.note === 'string'))
  ) {
    return 'ui-metrics';
  }

  // 7. ui-cards
  if (
    Array.isArray(obj.items) &&
    obj.items.some(
      (i) =>
        isPlainObject(i) &&
        i.title &&
        (typeof i.summary === 'string' ||
          Array.isArray(i.tags) ||
          typeof i.badge === 'string'),
    )
  ) {
    return 'ui-cards';
  }

  return null;
}

export function detectWidgetFromCodeBlock({ lang = '', raw = '', complete = true } = {}) {
  const normLang = normalizeLang(lang);
  const safeRaw = typeof raw === 'string' ? raw : '';

  if (EXPLICIT_TYPES.has(normLang)) {
    const parsed = parsePartialJson(safeRaw, { isComplete: complete });
    if (normLang === 'ui-svg' && !parsed.ok && /<svg\b/i.test(safeRaw)) {
      return {
        matched: true,
        widgetType: 'ui-svg',
        data: { title: '示意图', svg: safeRaw },
        parsedOk: true,
        explicit: true,
      };
    }
    return {
      matched: true,
      widgetType: normLang,
      data: parsed.ok ? parsed.value : null,
      parsedOk: parsed.ok,
      explicit: true,
    };
  }

  if (!GENERIC_LANGS.has(normLang)) {
    return { matched: false };
  }

  const trimmed = safeRaw.trim();
  if (!trimmed.startsWith('{')) {
    return { matched: false };
  }

  const parsed = parsePartialJson(trimmed, { isComplete: complete });
  if (!parsed.ok || !isPlainObject(parsed.value)) {
    return { matched: false };
  }

  const inferred = inferWidgetType(parsed.value, complete);
  if (!inferred) {
    return { matched: false };
  }

  return {
    matched: true,
    widgetType: inferred,
    data: parsed.value,
    parsedOk: true,
    explicit: false,
  };
}
