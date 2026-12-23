import {
  GEMINI_SKILL_NAME,
  GEMINI_SKILL_DESC,
  GEMINI_SKILL_PROMPT,
} from './gemini-prompt.js';

/* global chrome */

const toggleEl = document.getElementById('toggle-enabled');
const skinButtons = Array.from(document.querySelectorAll('[data-skin]'));
const copyPromptBtn = document.getElementById('copy-prompt');
const copyMetaBtn = document.getElementById('copy-meta');
const copyTestBtn = document.getElementById('copy-test');
const statusEl = document.getElementById('copy-status');

function setActiveSkinBtn(skin) {
  const norm = skin === 'linear' ? 'linear' : 'quiet';
  for (const btn of skinButtons) {
    btn.classList.toggle('is-active', btn.dataset.skin === norm);
  }
}

let statusTimer = null;

function flash(msg, isError = false) {
  clearTimeout(statusTimer);
  statusEl.textContent = msg;
  statusEl.style.color = isError ? '#dc2626' : '#059669';
  statusTimer = setTimeout(() => {
    statusEl.textContent = '';
  }, 2200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    flash(successMsg);
  } catch {
    flash('复制失败，请检查浏览器剪贴板权限', true);
  }
}

if (typeof chrome !== 'undefined' && chrome.storage?.local) {
  chrome.storage.local.get({ enabled: true, skin: 'quiet' }, (res) => {
    toggleEl.checked = res?.enabled !== false;
    setActiveSkinBtn(res?.skin);
  });

  toggleEl.addEventListener('change', () => {
    chrome.storage.local.set({ enabled: toggleEl.checked });
    flash(toggleEl.checked ? '已开启网页卡片渲染' : '已暂停网页卡片渲染');
  });

  for (const btn of skinButtons) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.skin === 'linear' ? 'linear' : 'quiet';
      setActiveSkinBtn(next);
      chrome.storage.local.set({ skin: next });
      flash(next === 'linear' ? '已切换：精密仪器' : '已切换：极简留白');
    });
  }
}

copyPromptBtn.addEventListener('click', () => {
  copyText(GEMINI_SKILL_PROMPT, '已复制完整指令 ✓');
});

copyMetaBtn.addEventListener('click', () => {
  const meta = `名称：${GEMINI_SKILL_NAME}\n描述：${GEMINI_SKILL_DESC}`;
  copyText(meta, '已复制名称与触发描述 ✓');
});

copyTestBtn?.addEventListener('click', () => {
  copyText('/open-intelligent-ui 介绍一下空调的运行原理', '已复制测试提问 ✓');
});
