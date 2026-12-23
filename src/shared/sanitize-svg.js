// Strict allowlist SVG sanitizer for safe inline ui-svg rendering without scripts,
// event handlers, foreignObject, or external network references.

const ALLOWED_TAGS = new Set([
  'svg',
  'g',
  'defs',
  'lineargradient',
  'radialgradient',
  'stop',
  'marker',
  'clippath',
  'pattern',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'path',
  'text',
  'tspan',
  'title',
  'desc',
]);

const STRIP_BLOCK_TAGS = [
  'script',
  'foreignobject',
  'iframe',
  'object',
  'embed',
  'style',
  'audio',
  'video',
  'canvas',
  'link',
  'meta',
];

const URL_ATTRS = new Set([
  'fill',
  'stroke',
  'clip-path',
  'marker-end',
  'marker-start',
  'marker-mid',
  'filter',
  'mask',
]);

const DANGEROUS_VALUE_RE = /(javascript:|vbscript:|data:|expression\s*\()/i;
const SAFE_LOCAL_HREF_RE = /^#[a-zA-Z0-9_-]+$/;
const SAFE_LOCAL_URL_RE = /url\(\s*(['"]?)#([a-zA-Z0-9_-]+)\1\s*\)/gi;

function sanitizeStyleValue(raw) {
  let cleaned = String(raw ?? '');
  if (/(expression\s*\(|@import|behavior\s*:)/i.test(cleaned)) {
    return '';
  }
  cleaned = cleaned.replace(/url\s*\(([^)]*)\)/gi, (_, inner) => {
    const trimmed = inner.trim().replace(/^['"]|['"]$/g, '');
    if (SAFE_LOCAL_HREF_RE.test(trimmed)) return `url(${trimmed})`;
    return 'none';
  });
  return cleaned;
}

function sanitizeUrlAttr(raw) {
  const val = String(raw ?? '').trim();
  if (!/url\s*\(/i.test(val)) return val;
  const safe = val.replace(/url\s*\(([^)]*)\)/gi, (_, inner) => {
    const trimmed = inner.trim().replace(/^['"]|['"]$/g, '');
    if (SAFE_LOCAL_HREF_RE.test(trimmed)) return `url(${trimmed})`;
    return 'none';
  });
  return safe;
}

function sanitizeAttributes(attrString) {
  const result = [];
  const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = attrRe.exec(attrString)) !== null) {
    const name = match[1];
    const lower = name.toLowerCase();
    const rawVal = match[2] ?? match[3] ?? match[4] ?? '';

    if (lower.startsWith('on')) continue;
    if (DANGEROUS_VALUE_RE.test(rawVal)) continue;

    if (lower === 'href' || lower === 'xlink:href') {
      if (!SAFE_LOCAL_HREF_RE.test(rawVal.trim())) continue;
      result.push(`${name}="${rawVal.trim()}"`);
      continue;
    }

    if (lower === 'style') {
      const cleanedStyle = sanitizeStyleValue(rawVal);
      if (cleanedStyle) result.push(`${name}="${cleanedStyle.replace(/"/g, '&quot;')}"`);
      continue;
    }

    if (URL_ATTRS.has(lower)) {
      const cleanedUrl = sanitizeUrlAttr(rawVal);
      if (cleanedUrl) result.push(`${name}="${cleanedUrl.replace(/"/g, '&quot;')}"`);
      continue;
    }

    // Reject external url() in any other attribute just in case
    if (/url\s*\(/i.test(rawVal)) {
      const testWithoutSafe = rawVal.replace(SAFE_LOCAL_URL_RE, '');
      if (/url\s*\(/i.test(testWithoutSafe)) continue;
    }

    result.push(`${name}="${rawVal.replace(/"/g, '&quot;')}"`);
  }
  return result;
}

function parseNumericSize(val) {
  const m = /^(\d+(?:\.\d+)?)(?:px)?$/i.exec(String(val ?? '').trim());
  return m ? Number(m[1]) : null;
}

function normalizeRootSvg(attrs) {
  const filtered = [];
  let hasXmlns = false;
  let viewBox = null;
  let rawW = null;
  let rawH = null;

  for (const attr of attrs) {
    const eq = attr.indexOf('=');
    const name = (eq === -1 ? attr : attr.slice(0, eq)).toLowerCase();
    const val = eq === -1 ? '' : attr.slice(eq + 2, -1);

    if (name === 'width') {
      rawW = parseNumericSize(val);
      continue;
    }
    if (name === 'height') {
      rawH = parseNumericSize(val);
      continue;
    }
    if (name === 'class' || name === 'preserveaspectratio') continue;
    if (name === 'xmlns') {
      hasXmlns = true;
      filtered.push('xmlns="http://www.w3.org/2000/svg"');
      continue;
    }
    if (name === 'viewbox') {
      viewBox = val;
      continue;
    }
    filtered.push(attr);
  }

  if (!hasXmlns) filtered.unshift('xmlns="http://www.w3.org/2000/svg"');
  if (!viewBox) {
    const w = rawW && rawW > 0 ? Math.round(rawW) : 640;
    const h = rawH && rawH > 0 ? Math.round(rawH) : 260;
    viewBox = `0 0 ${w} ${h}`;
  }
  filtered.push(`viewBox="${viewBox}"`);
  filtered.push('preserveAspectRatio="xMidYMid meet"');
  filtered.push('class="diui-custom-svg"');
  return filtered.join(' ');
}

export function sanitizeSvg(rawInput) {
  if (typeof rawInput !== 'string' || rawInput.trim().length === 0) {
    return { ok: false, reason: 'empty' };
  }

  // Extract outermost <svg>...</svg>
  const match = rawInput.match(/<svg\b[\s\S]*?<\/svg\s*>/i);
  if (!match) {
    return { ok: false, reason: 'no-svg-element' };
  }

  let work = match[0];

  // Strip XML prologs, DOCTYPE, comments, CDATA
  work = work.replace(/<\?[\s\S]*?\?>/g, '');
  work = work.replace(/<!DOCTYPE[\s\S]*?>/gi, '');
  work = work.replace(/<!--[\s\S]*?-->/g, '');
  work = work.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');

  // Strip dangerous container elements along with their inner content
  for (const tag of STRIP_BLOCK_TAGS) {
    const pairRe = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, 'gi');
    work = work.replace(pairRe, '');
    const selfRe = new RegExp(`<${tag}\\b[^>]*\\/?>`, 'gi');
    work = work.replace(selfRe, '');
  }

  // Walk tags against strict allowlist
  const cleaned = work.replace(
    /<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)([^>]*?)(\/?)>/g,
    (_, slash, tagName, attrPart, selfClose) => {
      const lower = tagName.toLowerCase();
      if (!ALLOWED_TAGS.has(lower)) return '';
      if (slash) return `</${tagName}>`;

      const attrs = sanitizeAttributes(attrPart);
      if (lower === 'svg') {
        return `<svg ${normalizeRootSvg(attrs)}${selfClose ? ' /' : ''}>`;
      }
      const attrJoined = attrs.length > 0 ? ` ${attrs.join(' ')}` : '';
      return `<${tagName}${attrJoined}${selfClose ? ' /' : ''}>`;
    },
  );

  if (!/^<svg\b/i.test(cleaned.trim()) || !/<\/svg>\s*$/i.test(cleaned.trim())) {
    return { ok: false, reason: 'invalid-after-sanitize' };
  }

  return { ok: true, svg: cleaned.trim() };
}
