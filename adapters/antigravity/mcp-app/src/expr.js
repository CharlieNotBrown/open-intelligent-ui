// Zero-eval safe expression evaluator for MCP App CSP (default-src 'none').
// Supports: numbers, strings, booleans, identifiers, + - * / % ^, comparisons,
// logical && || !, ternary ? :, parentheses, and safe math helpers.

const SAFE_FUNCS = {
  min: (...args) => Math.min(...args),
  max: (...args) => Math.max(...args),
  round: (x, decimals = 0) => {
    const p = Math.pow(10, Number(decimals) || 0);
    return Math.round(Number(x) * p) / p;
  },
  ceil: (x) => Math.ceil(Number(x)),
  floor: (x) => Math.floor(Number(x)),
  abs: (x) => Math.abs(Number(x)),
  sqrt: (x) => Math.sqrt(Math.max(0, Number(x))),
  pow: (a, b) => Math.pow(Number(a), Number(b)),
  clamp: (x, lo, hi) => Math.min(Math.max(Number(x), Number(lo)), Number(hi)),
};

const MAX_TOKENS = 256;
const MAX_DEPTH = 32;

function tokenize(src) {
  const tokens = [];
  let i = 0;
  const n = src.length;

  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      i++;
      continue;
    }

    // Number literal (supports decimals and scientific notation)
    if ((ch >= '0' && ch <= '9') || (ch === '.' && i + 1 < n && src[i + 1] >= '0' && src[i + 1] <= '9')) {
      let start = i;
      let seenDot = false;
      while (i < n) {
        const c = src[i];
        if (c >= '0' && c <= '9') {
          i++;
        } else if (c === '.' && !seenDot) {
          seenDot = true;
          i++;
        } else if ((c === 'e' || c === 'E') && i > start) {
          i++;
          if (i < n && (src[i] === '+' || src[i] === '-')) i++;
        } else {
          break;
        }
      }
      const val = Number(src.slice(start, i));
      if (!Number.isFinite(val)) {
        throw new Error(`Invalid number literal at ${start}`);
      }
      tokens.push({ type: 'num', value: val });
    } else if (ch === '"' || ch === "'") {
      const quote = ch;
      i++;
      let str = '';
      let closed = false;
      while (i < n) {
        const c = src[i++];
        if (c === '\\' && i < n) {
          const esc = src[i++];
          if (esc === 'n') str += '\n';
          else if (esc === 't') str += '\t';
          else str += esc;
        } else if (c === quote) {
          closed = true;
          break;
        } else {
          str += c;
        }
      }
      if (!closed) throw new Error('Unterminated string literal');
      tokens.push({ type: 'str', value: str });
    } else if (
      (ch >= 'a' && ch <= 'z') ||
      (ch >= 'A' && ch <= 'Z') ||
      ch === '_'
    ) {
      let start = i;
      i++;
      while (
        i < n &&
        ((src[i] >= 'a' && src[i] <= 'z') ||
          (src[i] >= 'A' && src[i] <= 'Z') ||
          (src[i] >= '0' && src[i] <= '9') ||
          src[i] === '_')
      ) {
        i++;
      }
      const id = src.slice(start, i);
      if (id === 'true') tokens.push({ type: 'bool', value: true });
      else if (id === 'false') tokens.push({ type: 'bool', value: false });
      else tokens.push({ type: 'id', value: id });
    } else {
      const two = src.slice(i, i + 2);
      const three = src.slice(i, i + 3);
      if (three === '===' || three === '!==') {
        tokens.push({ type: 'op', value: three.slice(0, 2) });
        i += 3;
      } else if (
        two === '<=' ||
        two === '>=' ||
        two === '==' ||
        two === '!=' ||
        two === '&&' ||
        two === '||'
      ) {
        tokens.push({ type: 'op', value: two });
        i += 2;
      } else if ('+-*/%^()?:,<>!'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i++;
      } else {
        throw new Error(`Unexpected character "${ch}" at ${i}`);
      }
    }

    if (tokens.length > MAX_TOKENS) {
      throw new Error('Expression too complex');
    }
  }
  return tokens;
}

function toNum(v) {
  const num = Number(v);
  return Number.isFinite(num) ? num : 0;
}

export function evaluateExpr(expression, scope = {}) {
  if (typeof expression !== 'string' || !expression.trim()) {
    throw new Error('Empty expression');
  }
  const tokens = tokenize(expression);
  let pos = 0;
  let depth = 0;

  function peek() {
    return tokens[pos];
  }
  function next() {
    return tokens[pos++];
  }
  function matchOp(op) {
    const t = peek();
    if (t && t.type === 'op' && t.value === op) {
      pos++;
      return true;
    }
    return false;
  }
  function enter() {
    depth++;
    if (depth > MAX_DEPTH) throw new Error('Expression nesting too deep');
  }
  function leave() {
    depth--;
  }

  function parseTernary() {
    const cond = parseOr();
    if (matchOp('?')) {
      const whenTrue = parseTernary();
      if (!matchOp(':')) throw new Error('Expected ":" in ternary expression');
      const whenFalse = parseTernary();
      return cond ? whenTrue : whenFalse;
    }
    return cond;
  }

  function parseOr() {
    let left = parseAnd();
    while (matchOp('||')) {
      const right = parseAnd();
      left = Boolean(left) || Boolean(right);
    }
    return left;
  }

  function parseAnd() {
    let left = parseEquality();
    while (matchOp('&&')) {
      const right = parseEquality();
      left = Boolean(left) && Boolean(right);
    }
    return left;
  }

  function parseEquality() {
    let left = parseComparison();
    while (true) {
      if (matchOp('==')) {
        const right = parseComparison();
        left = left === right || (typeof left === 'number' && typeof right === 'number' && Math.abs(left - right) < 1e-12);
      } else if (matchOp('!=')) {
        const right = parseComparison();
        left = !(left === right || (typeof left === 'number' && typeof right === 'number' && Math.abs(left - right) < 1e-12));
      } else {
        break;
      }
    }
    return left;
  }

  function parseComparison() {
    let left = parseAdditive();
    while (true) {
      if (matchOp('<')) left = toNum(left) < toNum(parseAdditive());
      else if (matchOp('<=')) left = toNum(left) <= toNum(parseAdditive());
      else if (matchOp('>')) left = toNum(left) > toNum(parseAdditive());
      else if (matchOp('>=')) left = toNum(left) >= toNum(parseAdditive());
      else break;
    }
    return left;
  }

  function parseAdditive() {
    let left = parseMultiplicative();
    while (true) {
      if (matchOp('+')) {
        const right = parseMultiplicative();
        left = typeof left === 'string' || typeof right === 'string'
          ? String(left) + String(right)
          : toNum(left) + toNum(right);
      } else if (matchOp('-')) {
        left = toNum(left) - toNum(parseMultiplicative());
      } else {
        break;
      }
    }
    return left;
  }

  function parseMultiplicative() {
    let left = parsePower();
    while (true) {
      if (matchOp('*')) {
        left = toNum(left) * toNum(parsePower());
      } else if (matchOp('/')) {
        const right = toNum(parsePower());
        left = right === 0 ? 0 : toNum(left) / right;
      } else if (matchOp('%')) {
        const right = toNum(parsePower());
        left = right === 0 ? 0 : toNum(left) % right;
      } else {
        break;
      }
    }
    return left;
  }

  function parsePower() {
    const base = parseUnary();
    if (matchOp('^')) {
      const exp = parsePower();
      const res = Math.pow(toNum(base), toNum(exp));
      return Number.isFinite(res) ? res : 0;
    }
    return base;
  }

  function parseUnary() {
    if (matchOp('-')) return -toNum(parseUnary());
    if (matchOp('+')) return toNum(parseUnary());
    if (matchOp('!')) return !parseUnary();
    return parsePrimary();
  }

  function parsePrimary() {
    const t = peek();
    if (!t) throw new Error('Unexpected end of expression');

    if (t.type === 'num' || t.type === 'str' || t.type === 'bool') {
      next();
      return t.value;
    }

    if (t.type === 'op' && t.value === '(') {
      next();
      enter();
      const val = parseTernary();
      leave();
      if (!matchOp(')')) throw new Error('Expected ")"');
      return val;
    }

    if (t.type === 'id') {
      next();
      const name = t.value;
      if (matchOp('(')) {
        const fn = Object.prototype.hasOwnProperty.call(SAFE_FUNCS, name)
          ? SAFE_FUNCS[name]
          : null;
        if (!fn) throw new Error(`Unknown function "${name}"`);
        enter();
        const args = [];
        if (!matchOp(')')) {
          do {
            args.push(parseTernary());
          } while (matchOp(','));
          if (!matchOp(')')) throw new Error(`Expected ")" after arguments of ${name}`);
        }
        leave();
        const out = fn(...args);
        return typeof out === 'number' && !Number.isFinite(out) ? 0 : out;
      }
      if (Object.prototype.hasOwnProperty.call(scope, name)) {
        return scope[name];
      }
      throw new Error(`Unknown identifier "${name}"`);
    }

    throw new Error(`Unexpected token "${t.value}"`);
  }

  const result = parseTernary();
  if (pos < tokens.length) {
    throw new Error(`Unexpected trailing token "${tokens[pos].value}"`);
  }
  if (typeof result === 'number' && !Number.isFinite(result)) {
    return 0;
  }
  return result;
}
