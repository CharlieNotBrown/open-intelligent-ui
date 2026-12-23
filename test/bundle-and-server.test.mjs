import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { Readable } from 'node:stream';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createPromptControlHandler,
  createDebugHandler,
  PROMPT_CONTROL_URL,
  DEBUG_LOG_URL,
} from '../src/server/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

function makeRes() {
  return {
    status: 0,
    headers: {},
    body: '',
    writeHead(status, headers) {
      this.status = status;
      this.headers = headers;
    },
    end(chunk) {
      this.body = chunk || '';
    },
  };
}

test('server prompt control handler handles GET/POST and rejects invalid input', async () => {
  let state = true;
  const handler = createPromptControlHandler({
    isEnabled: () => state,
    set: (v) => {
      state = v;
      return state;
    },
    persisted: () => true,
  });

  const getRes = makeRes();
  await handler({ method: 'GET' }, getRes);
  assert.equal(getRes.status, 200);
  assert.deepEqual(JSON.parse(getRes.body), { enabled: true, persisted: true });

  const postReq = Readable.from([JSON.stringify({ enabled: false })]);
  postReq.method = 'POST';
  const postRes = makeRes();
  await handler(postReq, postRes);
  assert.equal(postRes.status, 200);
  assert.deepEqual(JSON.parse(postRes.body), { enabled: false });
  assert.equal(state, false);

  const badReq = Readable.from([JSON.stringify({ enabled: 'nope' })]);
  badReq.method = 'POST';
  const badRes = makeRes();
  await handler(badReq, badRes);
  assert.equal(badRes.status, 400);

  const methodRes = makeRes();
  await handler({ method: 'DELETE' }, methodRes);
  assert.equal(methodRes.status, 405);

  assert.equal(PROMPT_CONTROL_URL, '/api/dsh-intelligent-ui/prompt');
});

test('server prompt control handler supports dual-skin GET/POST and rejects invalid skin', async () => {
  let enabled = true;
  let skin = 'quiet';
  const handler = createPromptControlHandler({
    isEnabled: () => enabled,
    set: (v) => {
      enabled = v;
      return enabled;
    },
    getSkin: () => skin,
    setSkin: (s) => {
      skin = s;
      return skin;
    },
    persisted: () => true,
  });

  const getRes = makeRes();
  await handler({ method: 'GET' }, getRes);
  assert.equal(getRes.status, 200);
  assert.deepEqual(JSON.parse(getRes.body), { enabled: true, skin: 'quiet', persisted: true });

  const skinReq = Readable.from([JSON.stringify({ skin: 'linear' })]);
  skinReq.method = 'POST';
  const skinRes = makeRes();
  await handler(skinReq, skinRes);
  assert.equal(skinRes.status, 200);
  assert.deepEqual(JSON.parse(skinRes.body), { enabled: true, skin: 'linear' });
  assert.equal(skin, 'linear');

  const badSkinReq = Readable.from([JSON.stringify({ skin: 'rainbow' })]);
  badSkinReq.method = 'POST';
  const badSkinRes = makeRes();
  await handler(badSkinReq, badSkinRes);
  assert.equal(badSkinRes.status, 400);

  const emptyReq = Readable.from([JSON.stringify({})]);
  emptyReq.method = 'POST';
  const emptyRes = makeRes();
  await handler(emptyReq, emptyRes);
  assert.equal(emptyRes.status, 400);
});

test('server debug handler handles POST/GET, invalid input, and log rotation', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'diui-debug-'));
  const logPath = path.join(tmpDir, 'debug.log');
  try {
    const handler = createDebugHandler({ logPath, maxEntries: 3, maxBytes: 400 });

    const post1 = Readable.from([JSON.stringify({ event: 'plugin-apply', detail: { ok: true }, time: 1 })]);
    post1.method = 'POST';
    const post1Res = makeRes();
    await handler(post1, post1Res);
    assert.equal(post1Res.status, 200);
    assert.deepEqual(JSON.parse(post1Res.body), { ok: true });

    const getRes = makeRes();
    await handler({ method: 'GET' }, getRes);
    assert.equal(getRes.status, 200);
    const parsed = JSON.parse(getRes.body);
    assert.equal(parsed.entries.length, 1);
    assert.equal(parsed.entries[0].event, 'plugin-apply');

    const badReq = Readable.from(['not-json']);
    badReq.method = 'POST';
    const badRes = makeRes();
    await handler(badReq, badRes);
    assert.equal(badRes.status, 400);

    const methodRes = makeRes();
    await handler({ method: 'PUT' }, methodRes);
    assert.equal(methodRes.status, 405);

    for (let i = 0; i < 6; i++) {
      const req = Readable.from([
        JSON.stringify({ event: `evt-${i}`, detail: { pad: 'x'.repeat(80) }, time: i + 10 }),
      ]);
      req.method = 'POST';
      await handler(req, makeRes());
    }

    const getAfter = makeRes();
    await handler({ method: 'GET' }, getAfter);
    const entries = JSON.parse(getAfter.body).entries;
    assert.equal(entries.length, 3);
    assert.equal(entries[2].event, 'evt-5');

    const logStat = await fs.stat(logPath);
    assert.ok(logStat.size <= 400, `expected rotated log <= 400 bytes, got ${logStat.size}`);
    assert.equal(DEBUG_LOG_URL, '/api/dsh-intelligent-ui/debug');
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('built client bundle loads in dsh ModuleLoader and registers both slots', async () => {
  const code = await fs.readFile(path.join(rootDir, 'lib', 'client.js'), 'utf-8');
  assert.ok(code.includes('Symbol.toStringTag'), 'Client bundle should define Symbol.toStringTag');
  assert.ok(!code.includes('eval('), 'Client bundle must not use eval(');
  assert.ok(!code.includes('new Function'), 'Client bundle must not use new Function');
  let registeredModule = null;
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(spec) {
          registeredModule = spec;
        },
      },
    },
    console,
    setTimeout,
    clearTimeout,
  };

  vm.runInNewContext(code, sandbox);
  assert.ok(registeredModule, 'ModuleLoader.load was not invoked');
  assert.equal(registeredModule.id, 'dsh-intelligent-ui');

  const fakeReact = {
    createElement: () => null,
    memo: (fn) => fn,
    Component: class {},
    Fragment: Symbol('Fragment'),
    useState: () => [null, () => {}],
    useEffect: () => {},
    useLayoutEffect: () => {},
    useCallback: (fn) => fn,
    useMemo: (fn) => fn(),
    useRef: () => ({ current: null }),
    createContext: (def) => ({ _def: def }),
    useContext: (ctx) => ctx?._def ?? null,
  };

  const exportsObj = registeredModule.factory((id) => {
    if (id === 'react') return fakeReact;
    if (id === 'react/jsx-runtime') return { jsx: () => null, jsxs: () => null, Fragment: fakeReact.Fragment };
    if (id === 'react-dom') return { createPortal: (x) => x };
    if (id === '@deepseek-ai/dsh-client-ui-primitives') {
      return { MarkdownText: () => null, JsonBlock: () => null, IconSparkleRegular: () => null };
    }
    throw new Error(`Unexpected require: ${id}`);
  });

  assert.deepEqual(Array.from(exportsObj.inject), ['slots']);
  assert.equal(exportsObj[Symbol.toStringTag], 'Module');
  const injected = [];
  const registered = [];
  exportsObj.apply({
    slots: {
      inject(slotName, fn) {
        injected.push(slotName);
        fn();
      },
      register(meta, comp) {
        registered.push({ meta, comp });
      },
    },
  });

  assert.deepEqual(Array.from(injected), ['conversation.input.left', 'conversation.chat.node']);
  assert.equal(registered.length, 3);
  assert.equal(registered[0].meta.id, 'intelligent-ui-prompt-toggle');
  assert.equal(registered[1].meta.id, 'intelligent-ui-skin-toggle');
  assert.equal(registered[2].meta.key, 'assistant-step');
  assert.equal(registered[2].meta.priority, -1);
});

test('built server bundle is valid ESM with expected exports', async () => {
  const code = await fs.readFile(path.join(rootDir, 'lib', 'index.js'), 'utf-8');
  assert.match(code, /export\s*\{[\s\S]*apply[\s\S]*\}/);
  assert.match(code, /export\s*\{[\s\S]*Config[\s\S]*\}/);
  assert.match(code, /export\s*\{[\s\S]*createDebugHandler[\s\S]*\}/);
  assert.ok(!code.includes('new Function'), 'Server bundle must not use new Function');
});
