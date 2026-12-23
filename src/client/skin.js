import { useEffect, useState, useCallback } from 'react';

export const SKINS = ['quiet', 'linear'];
export const DEFAULT_SKIN = 'quiet';
export const SKIN_STORAGE_KEY = 'diui-skin';
export const SKIN_EVENT_NAME = 'diui-skin-change';

export function normalizeSkin(value) {
  return value === 'linear' ? 'linear' : DEFAULT_SKIN;
}

export function getStoredSkin() {
  try {
    if (typeof document !== 'undefined') {
      const ds = document.documentElement?.dataset?.diuiSkin;
      if (ds === 'quiet' || ds === 'linear') return ds;
    }
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(SKIN_STORAGE_KEY);
      if (saved === 'quiet' || saved === 'linear') return saved;
    }
  } catch {
    // Storage may be blocked in sandboxed frames
  }
  return DEFAULT_SKIN;
}

export function setGlobalSkin(nextSkin) {
  const next = normalizeSkin(nextSkin);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SKIN_STORAGE_KEY, next);
    }
  } catch {
    // Ignore storage errors
  }
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.dataset.diuiSkin = next;
    }
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent(SKIN_EVENT_NAME, { detail: next }));
    }
  } catch {
    // Ignore event dispatch errors in minimal environments
  }
  return next;
}

export function useDiuiSkin() {
  const [skin, setSkinState] = useState(() => getStoredSkin());

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onCustom = (e) => {
      setSkinState(normalizeSkin(e?.detail));
    };
    const onStorage = (e) => {
      if (e?.key === SKIN_STORAGE_KEY) {
        setSkinState(normalizeSkin(e.newValue));
      }
    };
    window.addEventListener(SKIN_EVENT_NAME, onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(SKIN_EVENT_NAME, onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setSkin = useCallback((next) => {
    const normalized = setGlobalSkin(next);
    setSkinState(normalized);
  }, []);

  return [skin, setSkin];
}
