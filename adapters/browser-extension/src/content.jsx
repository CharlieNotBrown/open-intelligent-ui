import React from 'react';
import { createRoot } from 'react-dom/client';
import { detectWidgetFromCodeBlock } from '../../../src/shared/detect-widget.js';
import { LightboxPortalContext } from '../../../src/client/components/DiagramLightbox.jsx';
import { ExtensionWidget } from './ExtensionWidget.jsx';
import { createWebInputActions } from './composer.js';

/* global __OIUI_CSS__, chrome */

const EXT_CSS = typeof __OIUI_CSS__ === 'string' ? __OIUI_CSS__ : '';
const STREAM_SETTLE_MS = 900;
const SCAN_DEBOUNCE_MS = 150;

let isEnabled = true;
let globalLightboxHost = null;
let globalPortalRoot = null;
let scanTimer = null;
let settleTimer = null;
let currentTheme = 'light';
let currentSkin = 'quiet';

const blockStates = new WeakMap();
const activeWrappers = new Set();
const inputActions = createWebInputActions();

function detectHostTheme() {
  try {
    const html = document.documentElement;
    const body = document.body;
    const attrTheme = (html.getAttribute('data-theme') || body?.getAttribute('data-theme') || '').toLowerCase();
    if (attrTheme.includes('dark')) return 'dark';
    if (attrTheme.includes('light')) return 'light';
    if (
      html.classList.contains('dark') ||
      html.classList.contains('dark-theme') ||
      body?.classList.contains('dark') ||
      body?.classList.contains('dark-theme')
    ) {
      return 'dark';
    }
    const bg = body ? getComputedStyle(body).backgroundColor : '';
    const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (m) {
      const alpha = m[4] === undefined ? 1 : Number(m[4]);
      if (alpha > 0.2) {
        const lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
        return lum < 0.45 ? 'dark' : 'light';
      }
    }
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // Fallback light
  }
  return 'light';
}

function applyThemeToHost(host, theme, skin = currentSkin) {
  if (!host) return;
  host.setAttribute('data-theme', theme);
  host.setAttribute('data-diui-skin', skin);
  const inner = host.shadowRoot?.querySelector('.oiui-shadow-root');
  if (inner) {
    inner.setAttribute('data-theme', theme);
    inner.setAttribute('data-diui-skin', skin);
  }
}

function syncSkinAll() {
  applyThemeToHost(globalLightboxHost, currentTheme, currentSkin);
  for (const wrapper of activeWrappers) {
    const st = blockStates.get(wrapper);
    if (st?.host) applyThemeToHost(st.host, currentTheme, currentSkin);
  }
}

function ensureGlobalLightboxHost() {
  if (globalLightboxHost && document.documentElement.contains(globalLightboxHost)) {
    applyThemeToHost(globalLightboxHost, currentTheme);
    return globalPortalRoot;
  }
  const host = document.createElement('div');
  host.id = 'oiui-global-lightbox-host';
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;';
  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = EXT_CSS;
  shadow.appendChild(style);

  const root = document.createElement('div');
  root.className = 'oiui-shadow-root oiui-portal-root';
  root.setAttribute('data-theme', currentTheme);
  root.setAttribute('data-diui-skin', currentSkin);
  shadow.appendChild(root);

  document.documentElement.appendChild(host);
  globalLightboxHost = host;
  globalPortalRoot = root;
  return root;
}

function syncThemeAll() {
  const next = detectHostTheme();
  if (next === currentTheme) return;
  currentTheme = next;
  applyThemeToHost(globalLightboxHost, currentTheme);
  for (const wrapper of activeWrappers) {
    const st = blockStates.get(wrapper);
    if (st?.host) applyThemeToHost(st.host, currentTheme);
  }
}

function resolveWrapper(codeEl) {
  const geminiBlock = codeEl.closest('code-block');
  if (geminiBlock) return geminiBlock;
  const dsBlock = codeEl.closest('.md-code-block');
  if (dsBlock) return dsBlock;
  const pre = codeEl.closest('pre');
  return pre || null;
}

function extractLang(codeEl, wrapper) {
  const classSources = [codeEl.className, codeEl.closest('pre')?.className];
  for (const cls of classSources) {
    if (typeof cls === 'string') {
      const m = cls.match(/language-([a-z0-9_-]+)/i);
      if (m) return m[1];
    }
  }
  const headerSelectors = [
    '.code-block-decoration span',
    '.md-code-block-infostring',
    '[class*="code-block-header"] span',
    '.code-block-header span',
  ];
  for (const sel of headerSelectors) {
    const el = wrapper?.querySelector?.(sel);
    const txt = el?.textContent?.trim();
    if (txt && txt.length <= 24) return txt;
  }
  return '';
}

function unmountWrapper(wrapper) {
  const st = blockStates.get(wrapper);
  if (!st) return;
  if (st.root) {
    try {
      st.root.unmount();
    } catch {
      // Ignore unmount errors
    }
    st.root = null;
  }
  if (st.host?.parentNode) {
    st.host.parentNode.removeChild(st.host);
  }
  st.host = null;
  st.showingSource = false;
  if (wrapper.dataset.oiuiHidden === '1') {
    wrapper.style.display = st.prevDisplay ?? '';
    delete wrapper.dataset.oiuiHidden;
  }
  activeWrappers.delete(wrapper);
}

function ensureMount(wrapper, st) {
  if (st.host && st.root && st.host.isConnected) return st;
  const host = document.createElement('div');
  host.className = 'oiui-ext-host';
  host.setAttribute('data-theme', currentTheme);

  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = EXT_CSS;
  shadow.appendChild(style);

  const mountNode = document.createElement('div');
  mountNode.className = 'oiui-shadow-root';
  mountNode.setAttribute('data-theme', currentTheme);
  mountNode.setAttribute('data-diui-skin', currentSkin);
  shadow.appendChild(mountNode);

  wrapper.parentNode?.insertBefore(host, wrapper.nextSibling);
  st.host = host;
  st.root = createRoot(mountNode);
  activeWrappers.add(wrapper);
  return st;
}

function renderWrapper(wrapper, st, detection, streaming) {
  const portalRoot = ensureGlobalLightboxHost();
  ensureMount(wrapper, st);
  applyThemeToHost(st.host, currentTheme);

  if (st.showingSource) {
    if (wrapper.dataset.oiuiHidden === '1') {
      wrapper.style.display = st.prevDisplay ?? '';
      delete wrapper.dataset.oiuiHidden;
    }
  } else if (wrapper.dataset.oiuiHidden !== '1') {
    st.prevDisplay = wrapper.style.display;
    wrapper.style.display = 'none';
    wrapper.dataset.oiuiHidden = '1';
  }

  st.root.render(
    <LightboxPortalContext.Provider value={portalRoot}>
      <ExtensionWidget
        widgetType={detection.widgetType}
        data={detection.data}
        parsedOk={detection.parsedOk}
        streaming={streaming}
        showingSource={st.showingSource}
        inputActions={inputActions}
        onToggleSource={() => {
          st.showingSource = !st.showingSource;
          renderWrapper(wrapper, st, detection, streaming);
        }}
        onCrash={() => {
          st.crashed = true;
          unmountWrapper(wrapper);
        }}
      />
    </LightboxPortalContext.Provider>,
  );
}

function scheduleSettleScan() {
  if (settleTimer !== null) return;
  settleTimer = setTimeout(() => {
    settleTimer = null;
    scanDocument();
  }, STREAM_SETTLE_MS + 60);
}

function scanDocument() {
  if (!isEnabled) return;
  syncThemeAll();

  const seenWrappers = new Set();
  const codeEls = document.querySelectorAll('pre code, code-block code');
  const now = Date.now();
  let anyStreaming = false;

  for (const codeEl of codeEls) {
    const wrapper = resolveWrapper(codeEl);
    if (!wrapper || seenWrappers.has(wrapper)) continue;
    if (wrapper.closest('#oiui-global-lightbox-host') || wrapper.closest('.oiui-ext-host')) continue;
    seenWrappers.add(wrapper);

    const raw = codeEl.textContent || '';
    const lang = extractLang(codeEl, wrapper);

    let st = blockStates.get(wrapper);
    if (!st) {
      st = {
        lastRaw: raw,
        lastChangedAt: 0, // Assume already-settled blocks on initial load
        showingSource: false,
        prevDisplay: wrapper.style.display,
        host: null,
        root: null,
        crashed: false,
      };
      blockStates.set(wrapper, st);
    } else if (raw !== st.lastRaw) {
      st.lastRaw = raw;
      st.lastChangedAt = now;
      st.crashed = false;
    }

    if (st.crashed) continue;

    const streaming = st.lastChangedAt > 0 && now - st.lastChangedAt < STREAM_SETTLE_MS;
    if (streaming) anyStreaming = true;
    const complete = !streaming;

    const detection = detectWidgetFromCodeBlock({ lang, raw, complete });
    if (!detection.matched) {
      if (st.host && complete) {
        unmountWrapper(wrapper);
      }
      continue;
    }

    renderWrapper(wrapper, st, detection, streaming);
  }

  // Clean up detached wrappers
  for (const wrapper of Array.from(activeWrappers)) {
    if (!wrapper.isConnected) {
      unmountWrapper(wrapper);
    }
  }

  if (anyStreaming) {
    scheduleSettleScan();
  }
}

function scheduleScan() {
  if (scanTimer !== null) clearTimeout(scanTimer);
  scanTimer = setTimeout(() => {
    scanTimer = null;
    scanDocument();
  }, SCAN_DEBOUNCE_MS);
}

function disableAll() {
  for (const wrapper of Array.from(activeWrappers)) {
    unmountWrapper(wrapper);
  }
}

function start() {
  currentTheme = detectHostTheme();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      const target = m.target;
      if (
        target === globalLightboxHost ||
        (target instanceof Element && target.closest('.oiui-ext-host'))
      ) {
        continue;
      }
      if (m.type === 'attributes' && (target === document.documentElement || target === document.body)) {
        syncThemeAll();
        continue;
      }
      scheduleScan();
      break;
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class', 'data-theme'],
  });

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.get({ enabled: true, skin: 'quiet' }, (res) => {
      isEnabled = res?.enabled !== false;
      currentSkin = res?.skin === 'linear' ? 'linear' : 'quiet';
      syncSkinAll();
      if (isEnabled) scanDocument();
    });
    chrome.storage.onChanged?.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes.skin) {
        currentSkin = changes.skin.newValue === 'linear' ? 'linear' : 'quiet';
        syncSkinAll();
      }
      if (changes.enabled) {
        isEnabled = changes.enabled.newValue !== false;
        if (isEnabled) scanDocument();
        else disableAll();
      }
    });
  } else {
    scanDocument();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
