import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives';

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
