// Site-adaptive composer bridge for Web Gemini, DeepSeek Web, ChatGPT, and Claude.

const COMPOSER_SELECTORS = [
  'rich-textarea [contenteditable="true"]',
  'div.ql-editor[contenteditable="true"]',
  '#prompt-textarea',
  'div[contenteditable="true"].ProseMirror',
  'textarea#chat-input',
  'textarea',
];

const SEND_SELECTORS = [
  'button.send-button:not([disabled])',
  'button[data-testid="send-button"]:not([disabled])',
  'button[aria-label*="发送" i]:not([disabled])',
  'button[aria-label*="Send message" i]:not([disabled])',
  'button[aria-label*="Send" i]:not([disabled])',
  'div[role="button"][aria-label*="发送" i]',
  'div[role="button"][aria-label*="Send" i]',
];

function isVisible(el) {
  if (!el || typeof el.getBoundingClientRect !== 'function') return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function findComposer() {
  for (const sel of COMPOSER_SELECTORS) {
    const candidates = Array.from(document.querySelectorAll(sel));
    const visible = candidates.filter((el) => isVisible(el) && !el.disabled && !el.readOnly);
    if (visible.length > 0) return visible[visible.length - 1];
  }
  return null;
}

function findSendButton() {
  for (const sel of SEND_SELECTORS) {
    const candidates = Array.from(document.querySelectorAll(sel));
    const visible = candidates.filter(
      (el) => isVisible(el) && el.getAttribute('aria-disabled') !== 'true',
    );
    if (visible.length > 0) return visible[visible.length - 1];
  }
  return null;
}

function writeTextToElement(el, text) {
  el.focus();
  if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
    const proto =
      el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(el, text);
    else el.value = text;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  if (el.isContentEditable) {
    try {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(el);
      sel.removeAllRanges();
      sel.addRange(range);
      const inserted = document.execCommand('insertText', false, text);
      if (inserted) {
        el.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
    } catch {
      // Fallback below
    }

    el.textContent = text;
    el.dispatchEvent(
      new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }),
    );
    return true;
  }

  return false;
}

function copyFallback(text) {
  try {
    navigator.clipboard?.writeText(text).catch(() => {});
  } catch {
    // Ignore clipboard errors in restricted frames
  }
}

export function createWebInputActions() {
  let lastText = '';

  const setDraft = (text) => {
    const next = String(text ?? '');
    lastText = next;
    const composer = findComposer();
    if (!composer || !writeTextToElement(composer, next)) {
      copyFallback(next);
      return false;
    }
    return true;
  };

  const submit = () => {
    setTimeout(() => {
      const btn = findSendButton();
      if (btn) {
        btn.click();
      } else if (lastText) {
        copyFallback(lastText);
      }
    }, 80);
  };

  return { setDraft, submit };
}
