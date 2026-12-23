import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import z from '@deepseek-ai/schemastery';
import { INTELLIGENT_UI_PROMPT } from './prompt.js';

export const name = 'dsh-intelligent-ui';
export const inject = ['systemPrompt', 'webServer'];

export const PROMPT_CONTROL_URL = '/api/dsh-intelligent-ui/prompt';
export const DEBUG_LOG_URL = '/api/dsh-intelligent-ui/debug';
const PROMPT_ENTRY_PREFERENCE = ['intelligent-ui', 'dsh-intelligent-ui'];
const DEBUG_MAX_ENTRIES = 50;
const DEBUG_FILE_MAX_BYTES = 32 * 1024;
const DEBUG_BODY_MAX_BYTES = 16 * 1024;

export const Config = z.object({
  sectionOrder: z.number().default(80),
  sectionName: z.string().default('intelligent-ui:prompt'),
  promptEnabled: z.boolean().default(true).extra('volatile', true),
  skin: z.string().default('quiet'),
});

export const PromptSettings = z.object({
  enabled: z.boolean().default(true),
  skin: z.string().default('quiet'),
});

const VALID_SKINS = new Set(['quiet', 'linear']);

function normalizeSkin(value) {
  return VALID_SKINS.has(value) ? value : 'quiet';
}

function mentionsPromptEnabled(descriptor) {
  const value = descriptor?.value;
  if (value !== null && typeof value === 'object' && 'promptEnabled' in value) return true;
  try {
    return JSON.stringify(descriptor?.schema ?? null).includes('"promptEnabled"');
  } catch {
    return false;
  }
}

function findPromptSettingsEntry(descriptors) {
  const matches = descriptors.filter(mentionsPromptEnabled);
  for (const id of PROMPT_ENTRY_PREFERENCE) {
    if (matches.some((d) => d.ns === id)) return id;
  }
  return matches.length === 1 ? matches[0]?.ns : undefined;
}

function openPromptSettings(settings, { configEnabled, configSkin, schema }) {
  if (typeof settings.register === 'function') {
    return settings.register('dsh-intelligent-ui', schema);
  }
  if (typeof settings.update !== 'function') return undefined;
  const update = settings.update.bind(settings);
  return {
    get: () => ({ enabled: configEnabled, skin: normalizeSkin(configSkin) }),
    update(patch) {
      const descriptors = typeof settings.describe === 'function' ? settings.describe() : [];
      const ns = findPromptSettingsEntry(descriptors) ?? 'intelligent-ui';
      const nextPatch = {};
      if (typeof patch.enabled === 'boolean') nextPatch.promptEnabled = patch.enabled;
      if (typeof patch.skin === 'string' && VALID_SKINS.has(patch.skin)) nextPatch.skin = patch.skin;
      return update(ns, nextPatch);
    },
  };
}

function createPromptControl(section, systemPrompt, initialSkin = 'quiet') {
  let disposer;
  let skin = normalizeSkin(initialSkin);
  return {
    isEnabled: () => disposer !== undefined,
    set(enabled) {
      if (enabled === (disposer !== undefined)) return enabled;
      if (enabled) {
        disposer = systemPrompt.section(section);
      } else {
        disposer?.();
        disposer = undefined;
      }
      return enabled;
    },
    getSkin: () => skin,
    setSkin(next) {
      skin = normalizeSkin(next);
      return skin;
    },
  };
}

function createPersistedPromptControl(control, settings, initialEnabled, initialSkin, onError) {
  const stored = settings.get();
  control.set(typeof stored?.enabled === 'boolean' ? stored.enabled : initialEnabled);
  control.setSkin(VALID_SKINS.has(stored?.skin) ? stored.skin : initialSkin);
  return {
    isEnabled: control.isEnabled,
    getSkin: control.getSkin,
    set(enabled) {
      const next = control.set(enabled);
      Promise.resolve(settings.update({ enabled: next, skin: control.getSkin() })).catch((err) => onError?.(err));
      return next;
    },
    setSkin(nextSkin) {
      const next = control.setSkin(nextSkin);
      Promise.resolve(settings.update({ enabled: control.isEnabled(), skin: next })).catch((err) => onError?.(err));
      return next;
    },
  };
}

async function readJsonObject(req, maxBytes = 256) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buffer.length;
    if (total > maxBytes) throw new Error('body-too-large');
    chunks.push(buffer);
  }
  if (chunks.length === 0) return {};
  const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('body-must-be-object');
  }
  return parsed;
}

async function appendDebugLogLine(logPath, line, maxBytes) {
  try {
    await fs.mkdir(path.dirname(logPath), { recursive: true });
    await fs.appendFile(logPath, line, 'utf8');
    const stat = await fs.stat(logPath);
    if (stat.size > maxBytes) {
      const content = await fs.readFile(logPath);
      let sliceStart = content.length - maxBytes;
      const newlineIdx = content.indexOf(0x0a, sliceStart);
      if (newlineIdx !== -1 && newlineIdx + 1 < content.length) {
        sliceStart = newlineIdx + 1;
      }
      await fs.writeFile(logPath, content.subarray(sliceStart));
    }
  } catch {
    // Debug persistence must never break the web server.
  }
}

export function createDebugHandler(options = {}) {
  const logPath =
    options.logPath ?? path.join(os.homedir(), '.dsh', 'intelligent-ui-debug.log');
  const maxEntries = options.maxEntries ?? DEBUG_MAX_ENTRIES;
  const maxBytes = options.maxBytes ?? DEBUG_FILE_MAX_BYTES;
  const buffer = [];

  return async (req, res) => {
    if (req.method === 'GET') {
      respond(res, 200, { entries: buffer });
      return;
    }
    if (req.method !== 'POST') {
      respond(res, 405, { error: 'method-not-allowed' });
      return;
    }
    try {
      const payload = await readJsonObject(req, DEBUG_BODY_MAX_BYTES);
      const entry = {
        time: typeof payload.time === 'number' ? payload.time : Date.now(),
        event: String(payload.event ?? 'unknown').slice(0, 120),
        detail: payload.detail ?? null,
      };
      buffer.push(entry);
      if (buffer.length > maxEntries) {
        buffer.splice(0, buffer.length - maxEntries);
      }
      await appendDebugLogLine(logPath, `${JSON.stringify(entry)}\n`, maxBytes);
      respond(res, 200, { ok: true });
    } catch {
      respond(res, 400, { error: 'invalid-json' });
    }
  };
}

function respond(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  res.end(JSON.stringify(body));
}

export function createPromptControlHandler(control) {
  return async (req, res) => {
    if (req.method === 'GET') {
      respond(res, 200, {
        enabled: control.isEnabled(),
        ...(typeof control.getSkin === 'function' ? { skin: control.getSkin() } : {}),
        ...(control.persisted === undefined ? {} : { persisted: control.persisted() }),
      });
      return;
    }
    if (req.method !== 'POST') {
      respond(res, 405, { error: 'method-not-allowed' });
      return;
    }
    try {
      const payload = await readJsonObject(req);
      const hasEnabled = Object.prototype.hasOwnProperty.call(payload, 'enabled');
      const hasSkin = Object.prototype.hasOwnProperty.call(payload, 'skin');
      if (!hasEnabled && !hasSkin) {
        respond(res, 400, { error: 'enabled-or-skin-required' });
        return;
      }
      if (hasEnabled && typeof payload.enabled !== 'boolean') {
        respond(res, 400, { error: 'enabled-must-be-boolean' });
        return;
      }
      if (hasSkin && !VALID_SKINS.has(payload.skin)) {
        respond(res, 400, { error: 'invalid-skin' });
        return;
      }
      const enabled = hasEnabled ? control.set(payload.enabled) : control.isEnabled();
      const body = { enabled };
      if (hasSkin) {
        body.skin = typeof control.setSkin === 'function' ? control.setSkin(payload.skin) : payload.skin;
      }
      respond(res, 200, body);
    } catch {
      respond(res, 400, { error: 'invalid-json' });
    }
  };
}

export function apply(ctx, config = {}) {
  const sectionOrder = config.sectionOrder ?? 80;
  const sectionName = config.sectionName ?? 'intelligent-ui:prompt';
  const initialEnabled = config.promptEnabled !== false;
  const initialSkin = normalizeSkin(config.skin);

  const promptControl = createPromptControl(
    {
      name: sectionName,
      order: sectionOrder,
      text: INTELLIGENT_UI_PROMPT,
    },
    ctx.systemPrompt,
    initialSkin,
  );

  let currentControl = promptControl;
  let persistedAttached = false;

  const endpointControl = {
    isEnabled: () => currentControl.isEnabled(),
    set: (enabled) => currentControl.set(enabled),
    getSkin: () => currentControl.getSkin(),
    setSkin: (skin) => currentControl.setSkin(skin),
    persisted: () => persistedAttached,
  };

  ctx.effect(() => {
    promptControl.set(initialEnabled);
    promptControl.setSkin(initialSkin);
    return () => promptControl.set(false);
  }, 'dsh-intelligent-ui: prompt toggle state');

  if (typeof ctx.inject === 'function') {
    ctx.inject(['settings'], (settingsCtx) => {
      const scope = openPromptSettings(settingsCtx.settings, {
        configEnabled: initialEnabled,
        configSkin: initialSkin,
        schema: PromptSettings,
      });
      if (!scope) {
        ctx.logger?.warn?.('dsh-intelligent-ui: prompt toggle will not persist');
        return;
      }
      settingsCtx.effect(() => {
        currentControl = createPersistedPromptControl(
          promptControl,
          scope,
          initialEnabled,
          initialSkin,
          (error) => ctx.logger?.warn?.('dsh-intelligent-ui: failed to persist prompt state', error),
        );
        persistedAttached = true;
        return () => {
          currentControl = promptControl;
          persistedAttached = false;
        };
      }, 'dsh-intelligent-ui: persisted prompt control');
    });
  }

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: PROMPT_CONTROL_URL,
        handler: createPromptControlHandler(endpointControl),
      }),
    'dsh-intelligent-ui: prompt control endpoint',
  );

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: DEBUG_LOG_URL,
        handler: createDebugHandler(),
      }),
    'dsh-intelligent-ui: debug log endpoint',
  );
}
