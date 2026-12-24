// Streaming partial JSON parser with graceful repair.
// Never throws. Allows live UI cards to render progressively while tokens stream in.

function stripTrailingCommas(src) {
  let out = '';
  let inStr = false;
  let escaped = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      continue;
    }
    if (ch === ',') {
      let j = i + 1;
      while (j < src.length && (src[j] === ' ' || src[j] === '\t' || src[j] === '\r' || src[j] === '\n')) {
        j++;
      }
      if (j < src.length && (src[j] === '}' || src[j] === ']')) {
        continue;
      }
    }
    out += ch;
  }
  return out;
}

function tryParse(text) {
  try {
    const value = JSON.parse(text);
    if (value !== null && typeof value === 'object') {
      return { ok: true, value };
    }
    return { ok: false, value: null };
  } catch {
    return { ok: false, value: null };
  }
}

/**
 * Repair an incomplete JSON object/array string received mid-stream.
 * Strips dangling partial keys, trailing colons/commas, half-written literals,
 * closes unterminated strings and unmatched brackets in LIFO order.
 */
function repairPartialJson(raw) {
  let s = raw.trim();
  if (!s) return '';

  // Remove a trailing backslash escape if stream stopped right after '\'
  let inStr = false;
  let escaped = false;
  const stack = [];
  let out = '';

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      if (escaped) {
        out += ch;
        escaped = false;
      } else if (ch === '\\') {
        // Defer trailing backslash if it's the very last character
        if (i === s.length - 1) break;
        out += ch;
        escaped = true;
      } else if (ch === '\n' || ch === '\r') {
        // Escape raw control newlines inside incomplete string literals
        out += ch === '\n' ? '\\n' : '\\r';
      } else if (ch === '"') {
        out += ch;
        inStr = false;
      } else {
        out += ch;
      }
      continue;
    }

    if (ch === '"') {
      inStr = true;
      out += ch;
    } else if (ch === '{') {
      stack.push('}');
      out += ch;
    } else if (ch === '[') {
      stack.push(']');
      out += ch;
    } else if (ch === '}' || ch === ']') {
      if (stack.length > 0 && stack[stack.length - 1] === ch) {
        stack.pop();
        out += ch;
      }
    } else {
      out += ch;
    }
  }

  // If still inside a string literal, close it first.
  if (inStr) {
    out += '"';
  }

  // Trim trailing whitespace and incomplete object/array fragments iteratively.
  out = out.trimEnd();

  for (let pass = 0; pass < 6; pass++) {
    const prev = out;
    // Drop trailing dangling comma
    out = out.replace(/,\s*$/, '');
    // Drop trailing dangling colon after a key, along with that key
    out = out.replace(/(?:,|\{)\s*"(?:\\.|[^"\\])*"\s*:\s*$/, (m) => (m[0] === '{' ? '{' : ''));
    // Drop trailing bare key with no colon yet inside an object: `{ "foo"` or `, "foo"`
    if (stack[stack.length - 1] === '}') {
      out = out.replace(/(?:,|\{)\s*"(?:\\.|[^"\\])*"\s*$/, (m) => (m[0] === '{' ? '{' : ''));
    }
    // Drop trailing partial literals like `tr`, `tru`, `fal`, `nu`, `nul`
    out = out.replace(/([:,\[]\s*)(?:t|tr|tru|f|fa|fal|fals|n|nu|nul)\s*$/, '$1null');
    // Drop dangling trailing number sign/dot/exponent like `12.` or `-` or `1e`
    out = out.replace(/([:,\[]\s*)(?:-|\d+\.|\d+[eE][+-]?)\s*$/, '$10');
    // Clean dangling colon left over if value was removed
    out = out.replace(/(?:,|\{)\s*"(?:\\.|[^"\\])*"\s*:\s*$/, (m) => (m[0] === '{' ? '{' : ''));
    out = out.replace(/,\s*$/, '');
    if (out === prev) break;
  }

  // Re-run stack balancing cleanly after trimming
  const closeStack = [];
  let strOpen = false;
  let esc = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (strOpen) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') strOpen = false;
      continue;
    }
    if (ch === '"') strOpen = true;
    else if (ch === '{') closeStack.push('}');
    else if (ch === '[') closeStack.push(']');
    else if (ch === '}' || ch === ']') {
      if (closeStack.length > 0 && closeStack[closeStack.length - 1] === ch) {
        closeStack.pop();
      }
    }
  }

  if (strOpen) out += '"';
  out = stripTrailingCommas(out);
  for (let i = closeStack.length - 1; i >= 0; i--) {
    out += closeStack[i];
  }
  return out;
}

/**
 * Sanitize common LLM typos in complete JSON strings:
 * - Strips UTF-8 BOM and replaces non-breaking spaces outside strings.
 * - Escapes raw newlines/CR inside string literals.
 * - Escapes unescaped ASCII double quotes embedded inside string values
 *   when the next non-whitespace char is not a structural JSON delimiter.
 */
function sanitizeBrokenJson(src) {
  const s = src.replace(/^\uFEFF/, '');
  let out = '';
  let inStr = false;
  let escaped = false;
  const n = s.length;

  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (inStr) {
      if (escaped) {
        out += ch;
        escaped = false;
      } else if (ch === '\\') {
        out += ch;
        escaped = true;
      } else if (ch === '\n') {
        out += '\\n';
      } else if (ch === '\r') {
        out += '\\r';
      } else if (ch === '"') {
        let j = i + 1;
        while (j < n && (s[j] === ' ' || s[j] === '\t' || s[j] === '\r' || s[j] === '\n')) {
          j++;
        }
        const next = j < n ? s[j] : '';
        if (next === '' || next === ',' || next === '}' || next === ']' || next === ':') {
          out += '"';
          inStr = false;
        } else {
          out += '\\"';
        }
      } else {
        out += ch;
      }
      continue;
    }

    if (ch === '\u00A0') {
      out += ' ';
    } else if (ch === '"') {
      inStr = true;
      out += ch;
    } else {
      out += ch;
    }
  }

  return stripTrailingCommas(out);
}

/**
 * Safely repair missing/mismatched closing brackets in finalized JSON where the
 * model dropped 1-3 trailing `]`/`}` or omitted `]` right before a closing `}`.
 * Rejects truncated strings and incomplete key/value fragments.
 */
function balanceFinalizedBrackets(src) {
  const s = src.trim();
  if (!s || (s[0] !== '{' && s[0] !== '[')) return '';

  let out = '';
  let inStr = false;
  let escaped = false;
  let lastNonWs = '';
  const stack = [];
  let changed = false;

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') {
        inStr = false;
        lastNonWs = '"';
      }
      continue;
    }

    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      out += ch;
      continue;
    }

    if (ch === '"') {
      inStr = true;
      out += ch;
    } else if (ch === '{') {
      stack.push('}');
      out += ch;
      lastNonWs = ch;
    } else if (ch === '[') {
      stack.push(']');
      out += ch;
      lastNonWs = ch;
    } else if (ch === '}' || ch === ']') {
      if (stack.length > 0 && stack[stack.length - 1] === ch) {
        stack.pop();
        out += ch;
        lastNonWs = ch;
      } else if (stack.length >= 2 && stack[stack.length - 2] === ch) {
        const missing = stack.pop();
        out += missing;
        stack.pop();
        out += ch;
        lastNonWs = ch;
        changed = true;
      } else {
        return '';
      }
    } else {
      out += ch;
      lastNonWs = ch;
    }
  }

  if (inStr) return '';

  if (stack.length > 0) {
    if (stack.length > 3) return '';
    const trimmedOut = out.trimEnd();
    const isCompleteValueEnd =
      lastNonWs === '}' ||
      lastNonWs === ']' ||
      lastNonWs === '"' ||
      (lastNonWs >= '0' && lastNonWs <= '9') ||
      /(?:true|false|null)$/.test(trimmedOut);
    if (!isCompleteValueEnd) return '';
    for (let i = stack.length - 1; i >= 0; i--) {
      out += stack[i];
    }
    changed = true;
  }

  return changed ? stripTrailingCommas(out) : '';
}

/**
 * Parse a widget JSON payload in either streaming or completed mode.
 * @param {string} raw
 * @param {{ isComplete?: boolean }} [options]
 * @returns {{ ok: boolean, value: object | null, partial: boolean }}
 */
export function parsePartialJson(raw, options = {}) {
  const isComplete = Boolean(options.isComplete);
  if (typeof raw !== 'string') return { ok: false, value: null, partial: !isComplete };
  const trimmed = raw.replace(/^\uFEFF/, '').trim();
  if (!trimmed) return { ok: false, value: null, partial: !isComplete };

  // Fast path: strict JSON parse
  const strict = tryParse(trimmed);
  if (strict.ok) {
    return { ok: true, value: strict.value, partial: !isComplete };
  }

  // Gentle cleanup for trailing commas
  const cleaned = stripTrailingCommas(trimmed);
  const gentle = tryParse(cleaned);
  if (gentle.ok) {
    return { ok: true, value: gentle.value, partial: !isComplete };
  }

  // Repair unescaped inner quotes / raw newlines inside strings
  const sanitized = sanitizeBrokenJson(trimmed);
  const sanParsed = tryParse(sanitized);
  if (sanParsed.ok) {
    return { ok: true, value: sanParsed.value, partial: !isComplete };
  }

  // Safe structural bracket-balance fix (handles missing `]` before `}` or dropped trailing `]}`)
  const balanced = balanceFinalizedBrackets(sanitized);
  if (balanced) {
    const balParsed = tryParse(balanced);
    if (balParsed.ok) {
      return { ok: true, value: balParsed.value, partial: !isComplete };
    }
  }

  // Finalized broken/truncated JSON degrades cleanly without aggressive repair.
  if (isComplete) {
    return { ok: false, value: null, partial: false };
  }

  const repaired = repairPartialJson(trimmed);
  if (!repaired) return { ok: false, value: null, partial: true };
  const parsed = tryParse(repaired);
  if (parsed.ok) {
    return { ok: true, value: parsed.value, partial: true };
  }
  return { ok: false, value: null, partial: true };
}
