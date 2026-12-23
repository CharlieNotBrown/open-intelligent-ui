// Split streaming or completed assistant markdown text into ordered prose and
// inline Warm Tactile UI widget segments.

export const WIDGET_TYPES = [
  'ui-compare',
  'ui-calc',
  'ui-checklist',
  'ui-metrics',
  'ui-flow',
  'ui-svg',
  'ui-cards',
];

const TYPE_GROUP = WIDGET_TYPES.join('|');
const COMPLETE_FENCE = new RegExp(
  '```(' + TYPE_GROUP + ')[ \\t]*\\r?\\n([\\s\\S]*?)```',
  'g',
);
const OPEN_FENCE = new RegExp(
  '```(' + TYPE_GROUP + ')[ \\t]*\\r?\\n([\\s\\S]*)$',
);

/**
 * Split assistant text into interleaved markdown and UI widget segments.
 * @param {string} text
 * @param {boolean} [streaming=false]
 * @param {boolean} [interrupted=false]
 * @returns {Array<
 *   | { kind: 'markdown', text: string }
 *   | { kind: 'widget', widgetType: string, raw: string, complete: boolean, rawFence: string }
 * >}
 */
export function splitAssistantText(text, streaming = false, interrupted = false) {
  if (typeof text !== 'string' || text.length === 0) return [];
  const live = Boolean(streaming || interrupted);
  const segments = [];

  COMPLETE_FENCE.lastIndex = 0;
  let last = 0;
  for (const match of text.matchAll(COMPLETE_FENCE)) {
    const start = match.index ?? 0;
    const full = match[0];
    const end = start + full.length;
    const widgetType = match[1];
    const raw = match[2] ?? '';

    if (start > last) {
      segments.push({ kind: 'markdown', text: text.slice(last, start) });
    }
    segments.push({
      kind: 'widget',
      widgetType,
      raw,
      complete: true,
      rawFence: full,
    });
    last = end;
  }

  const rest = text.slice(last);
  if (rest.length === 0) return segments;

  if (live) {
    const open = OPEN_FENCE.exec(rest);
    if (open !== null && open.index !== undefined) {
      if (open.index > 0) {
        segments.push({ kind: 'markdown', text: rest.slice(0, open.index) });
      }
      const widgetType = open[1];
      const raw = open[2] ?? '';
      segments.push({
        kind: 'widget',
        widgetType,
        raw,
        complete: false,
        rawFence: open[0] + '\n```',
      });
      return segments;
    }
  }

  segments.push({ kind: 'markdown', text: rest });
  return segments;
}
