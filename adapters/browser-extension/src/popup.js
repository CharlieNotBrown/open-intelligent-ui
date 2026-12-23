import {
  GEMINI_SKILL_NAME,
  GEMINI_SKILL_DESC,
  GEMINI_SKILL_PROMPT,
} from './gemini-prompt.js';

/* global chrome */

const toggleEl = document.getElementById('toggle-enabled');
const copyPromptBtn = document.getElementById('copy-prompt');
const copyMetaBtn = document.getElementById('copy-meta');
const copyTestBtn = document.getElementById('copy-test');
const statusEl = document.getElementById('copy-status');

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
  chrome.storage.local.get({ enabled: true }, (res) => {
    toggleEl.checked = res?.enabled !== false;
  });

  toggleEl.addEventListener('change', () => {
    chrome.storage.local.set({ enabled: toggleEl.checked });
    flash(toggleEl.checked ? '已开启网页卡片渲染' : '已暂停网页卡片渲染');
  });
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
