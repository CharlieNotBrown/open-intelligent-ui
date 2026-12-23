import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives';
import { setGlobalSkin, useDiuiSkin } from './skin.js';

const PROMPT_CONTROL_URL = '/api/dsh-intelligent-ui/prompt';
const SPARKLE_EXPORTS = ['IconSparkleRegular', 'IconSparkleMedium', 'IconSparkle16'];

function pickSparkleIcon() {
  for (const name of SPARKLE_EXPORTS) {
    if (typeof primitives[name] === 'function') return primitives[name];
  }
  return null;
}

const SparkleIcon = pickSparkleIcon();

export function PromptToggleButton() {
  const [enabled, setEnabled] = useState(false);
  const [available, setAvailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [tooltipPoint, setTooltipPoint] = useState(null);
  const buttonRef = useRef(null);
  const tooltipTimer = useRef(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    fetch(PROMPT_CONTROL_URL, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        const state = await res.json();
        if (active) {
          setEnabled(state.enabled === true);
          if (state.skin === 'quiet' || state.skin === 'linear') {
            setGlobalSkin(state.skin);
          }
          setAvailable(true);
        }
      })
      .catch(() => {
        if (active) setAvailable(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const toggle = useCallback(async () => {
    if (busy) return;
    const next = !enabled;
    setBusy(true);
    setEnabled(next);
    try {
      const res = await fetch(PROMPT_CONTROL_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ enabled: next }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const state = await res.json();
      setEnabled(state.enabled === true);
      setAvailable(true);
    } catch {
      setEnabled(!next);
      setAvailable(false);
    } finally {
      setBusy(false);
    }
  }, [busy, enabled]);

  const showTooltip = useCallback(() => {
    if (tooltipTimer.current !== null) return;
    tooltipTimer.current = setTimeout(() => {
      tooltipTimer.current = null;
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      setTooltipPoint({ left: rect.left + rect.width / 2, top: rect.top - 8 });
    }, 120);
  }, []);

  const hideTooltip = useCallback(() => {
    if (tooltipTimer.current !== null) {
      clearTimeout(tooltipTimer.current);
      tooltipTimer.current = null;
    }
    setTooltipPoint(null);
  }, []);

  const tooltipOpen = tooltipPoint !== null;
  useLayoutEffect(() => {
    if (!tooltipOpen) return;
    const update = () => {
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      setTooltipPoint({ left: rect.left + rect.width / 2, top: rect.top - 8 });
    };
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [tooltipOpen]);

  useEffect(() => hideTooltip, [hideTooltip]);

  const label = available
    ? enabled
      ? 'Intelligent UI 已开启'
      : 'Intelligent UI 已关闭'
    : 'Intelligent UI 状态不可用';

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="diui-prompt-toggle"
        aria-label="Intelligent UI prompt"
        aria-pressed={enabled}
        aria-disabled={!available}
        data-active={enabled || undefined}
        onClick={() => {
          if (available && !busy) toggle();
        }}
        onMouseDown={(e) => e.preventDefault()}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
      >
        {SparkleIcon ? <SparkleIcon size={14} /> : '✦'}
      </button>
      {tooltipPoint !== null && typeof document !== 'undefined'
        ? createPortal(
            <span
              className="diui-tooltip"
              role="tooltip"
              style={{ left: tooltipPoint.left, top: tooltipPoint.top }}
            >
              {label}
            </span>,
            document.body,
          )
        : null}
    </>
  );
}

export function SkinToggleButton() {
  const [skin, setSkin] = useDiuiSkin();
  const [tooltipPoint, setTooltipPoint] = useState(null);
  const buttonRef = useRef(null);
  const tooltipTimer = useRef(null);

  const toggle = useCallback(() => {
    const next = skin === 'linear' ? 'quiet' : 'linear';
    setSkin(next);
    fetch(PROMPT_CONTROL_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ skin: next }),
    }).catch(() => {});
  }, [skin, setSkin]);

  const showTooltip = useCallback(() => {
    if (tooltipTimer.current !== null) return;
    tooltipTimer.current = setTimeout(() => {
      tooltipTimer.current = null;
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      setTooltipPoint({ left: rect.left + rect.width / 2, top: rect.top - 8 });
    }, 120);
  }, []);

  const hideTooltip = useCallback(() => {
    if (tooltipTimer.current !== null) {
      clearTimeout(tooltipTimer.current);
      tooltipTimer.current = null;
    }
    setTooltipPoint(null);
  }, []);

  useEffect(() => hideTooltip, [hideTooltip]);

  const isLinear = skin === 'linear';
  const label = isLinear
    ? '皮肤：精密仪器（点击切极简留白）'
    : '皮肤：极简留白（点击切精密仪器）';

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="diui-prompt-toggle diui-skin-toggle"
        aria-label={label}
        aria-pressed={isLinear}
        data-active={isLinear || undefined}
        onClick={toggle}
        onMouseDown={(e) => e.preventDefault()}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
      >
        {isLinear ? (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="5.5" cy="5.5" r="1" fill="currentColor" />
            <circle cx="10.5" cy="5.5" r="1" fill="currentColor" />
            <circle cx="5.5" cy="10.5" r="1" fill="currentColor" />
            <circle cx="10.5" cy="10.5" r="1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 4.5h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="5.5" cy="8" r="1.4" fill="currentColor" />
            <path d="M9 8h4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}
      </button>
      {tooltipPoint !== null && typeof document !== 'undefined'
        ? createPortal(
            <span
              className="diui-tooltip"
              role="tooltip"
              style={{ left: tooltipPoint.left, top: tooltipPoint.top }}
            >
              {label}
            </span>,
            document.body,
          )
        : null}
    </>
  );
}
