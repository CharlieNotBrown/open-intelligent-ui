window.__ModuleLoader__.load({
  id: "dsh-intelligent-ui",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    
(function() {
  var id = "dsh-intelligent-ui/styles.css";
  if (typeof document !== "undefined" && !document.querySelector('style[data-plugin-css="' + id + '"]')) {
    var tag = document.createElement("style");
    tag.dataset.plugin = "dsh-intelligent-ui";
    tag.dataset.pluginCss = id;
    tag.textContent = "/* Open Intelligent UI v0.3 · Studio Dual-Skin Design System */\n/* Skin 1 (default): quiet  — 极简留白 (OpenAI / Dieter Rams) */\n/* Skin 2:           linear — 精密仪器 (Linear / Vercel Geist) */\n/* Adapts seamlessly to host light/dark modes via --dsw-alias-* tokens. */\n\n.diui-root {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  min-width: 0;\n}\n\n.diui-body {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  min-width: 0;\n}\n\n.diui-think {\n  opacity: 0.82;\n  font-size: 0.9em;\n}\n\n.diui-stopped {\n  opacity: 0.7;\n  font-style: italic;\n}\n\n/* =========================================================================\n   Base Tokens — Skin 1: Quiet Canvas (极简留白)\n   ========================================================================= */\n.diui-widget,\n.diui-lightbox-backdrop {\n  --diui-ink: var(--dsw-alias-label-primary, #141413);\n  --diui-ink-2: var(--dsw-alias-label-secondary, #57534e);\n  --diui-ink-3: color-mix(in srgb, var(--diui-ink) 46%, transparent);\n  --diui-surface: color-mix(in srgb, var(--dsw-alias-bg-layer-2, #f7f7f6) 80%, transparent);\n  --diui-surface-elev: var(--dsw-alias-bg-layer-1, #ffffff);\n  --diui-line: var(--dsw-alias-border-l2, rgba(20, 20, 19, 0.1));\n  --diui-line-strong: color-mix(in srgb, var(--diui-ink) 18%, transparent);\n  --diui-accent: var(--diui-ink);\n  --diui-accent-fg: var(--dsw-alias-bg-layer-1, #ffffff);\n  --diui-ok: var(--dsw-alias-state-success-primary, #256f4e);\n  --diui-warn: var(--dsw-alias-state-warn-primary, #b0731e);\n  --diui-danger: var(--dsw-alias-state-error-primary, #c94a38);\n  --diui-primary: var(--dsw-alias-brand-primary, #2563eb);\n  --diui-dot-cool: #2f6db0;\n  --diui-dot-warm: #c97328;\n  --diui-dot-hot: #c94a38;\n  --diui-dot-ok: #256f4e;\n  --diui-dot-ctrl: #b0891e;\n  --diui-ko: var(--dsw-alias-bg-layer-1, #ffffff);\n  --diui-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --diui-mono: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;\n}\n\n/* Skin 2 Token Overrides: Linear Precision (精密仪器) */\n[data-diui-skin=\"linear\"] .diui-widget,\n.diui-lightbox-backdrop[data-diui-skin=\"linear\"] {\n  --diui-accent: #3b5bdb;\n  --diui-accent-fg: #ffffff;\n  --diui-ok: #0d9488;\n  --diui-surface: color-mix(in srgb, var(--diui-ink) 3.5%, var(--dsw-alias-bg-layer-1, #ffffff));\n  --diui-surface-elev: var(--dsw-alias-bg-layer-1, #ffffff);\n  --diui-ko: var(--diui-surface);\n}\n\n[data-theme=\"dark\"] [data-diui-skin=\"linear\"] .diui-widget,\n[data-theme=\"dark\"] .diui-lightbox-backdrop[data-diui-skin=\"linear\"] {\n  --diui-accent: #6c8cff;\n  --diui-accent-fg: #0c0d10;\n  --diui-ok: #2dd4bf;\n  --diui-dot-cool: #65a3e6;\n  --diui-dot-warm: #f0974d;\n  --diui-dot-hot: #f06d59;\n  --diui-dot-ok: #4cc38a;\n  --diui-dot-ctrl: #e2b84a;\n}\n\n[data-theme=\"dark\"] .diui-widget,\n[data-theme=\"dark\"] .diui-lightbox-backdrop {\n  --diui-dot-cool: #65a3e6;\n  --diui-dot-warm: #f0974d;\n  --diui-dot-hot: #f06d59;\n  --diui-dot-ok: #4cc38a;\n  --diui-dot-ctrl: #e2b84a;\n  --diui-ko: var(--dsw-alias-bg-layer-2, #181a1e);\n}\n\n/* =========================================================================\n   Widget Shell — Quiet (open hairline flow) vs Linear (precision instrument)\n   ========================================================================= */\n.diui-widget {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  min-width: 0;\n  margin: 16px 0 20px;\n  padding: 16px 18px 14px;\n  border: 1px solid var(--diui-line);\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--diui-ink) 1.6%, var(--diui-surface-elev));\n  box-shadow: none;\n  color: var(--diui-ink);\n  font-size: 14.5px;\n  line-height: 1.6;\n  isolation: isolate;\n}\n\n[data-diui-skin=\"linear\"] .diui-widget {\n  margin: 14px 0 18px;\n  padding: 16px 18px 14px;\n  border: 1px solid var(--diui-line);\n  border-radius: 12px;\n  background: var(--diui-surface-elev);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n}\n\n.diui-widget *,\n.diui-widget *::before,\n.diui-widget *::after {\n  box-sizing: border-box;\n}\n\n.diui-widget button,\n.diui-widget input {\n  font-family: inherit;\n  color: inherit;\n}\n\n/* Header */\n.diui-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 14px;\n  margin-bottom: 14px;\n  padding: 0;\n  border: none;\n  background: transparent;\n}\n\n.diui-content {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 0;\n  min-width: 0;\n}\n\n.diui-title-group {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 6px 10px;\n  min-width: 0;\n}\n\n.diui-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--diui-ink);\n}\n\n.diui-subtitle {\n  font-size: 12.5px;\n  color: var(--diui-ink-3);\n  font-weight: 400;\n}\n\n.diui-header-right {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.diui-source-icon {\n  appearance: none;\n  font-family: var(--diui-mono);\n  font-size: 11px;\n  line-height: 1;\n  padding: 4px 6px;\n  border-radius: 6px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--diui-ink-3);\n  opacity: 0.4;\n  cursor: pointer;\n  transition: opacity 150ms ease, color 150ms ease, background-color 150ms ease, border-color 150ms ease;\n}\n\n.diui-widget:hover .diui-source-icon,\n.diui-widget:focus-within .diui-source-icon {\n  opacity: 0.78;\n}\n\n.diui-source-icon:hover {\n  opacity: 1;\n  color: var(--diui-ink);\n  border-color: var(--diui-line);\n  background: color-mix(in srgb, var(--diui-ink) 4%, transparent);\n}\n\n[data-diui-skin=\"linear\"] .diui-subtitle {\n  font-family: var(--diui-mono);\n  font-size: 11px;\n}\n\n.diui-live-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11.5px;\n  font-weight: 500;\n  padding: 1px 8px;\n  border-radius: 9999px;\n  color: var(--diui-ink-2);\n  background: color-mix(in srgb, var(--diui-ink) 6%, transparent);\n  white-space: nowrap;\n}\n\n.diui-live-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 9999px;\n  background: var(--diui-accent);\n  animation: diuiPulse 1.2s ease-in-out infinite;\n}\n\n@keyframes diuiPulse {\n  0%, 100% { opacity: 0.3; transform: scale(0.85); }\n  50% { opacity: 1; transform: scale(1.1); }\n}\n\n/* Segmented Control (Comparison Lenses) */\n.diui-seg {\n  display: inline-flex;\n  align-items: center;\n  padding: 2.5px;\n  border-radius: 9px;\n  background: color-mix(in srgb, var(--diui-ink) 5.5%, transparent);\n  border: 1px solid var(--diui-line);\n  gap: 2px;\n}\n\n.diui-seg-btn {\n  appearance: none;\n  border: none;\n  background: transparent;\n  color: var(--diui-ink-2);\n  font-size: 12px;\n  font-weight: 500;\n  padding: 3.5px 11px;\n  border-radius: 6.5px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 150ms ease, color 150ms ease, box-shadow 150ms ease;\n}\n\n.diui-seg-btn:hover {\n  color: var(--diui-ink);\n}\n\n.diui-seg-btn.is-active {\n  background: var(--diui-surface-elev);\n  color: var(--diui-ink);\n  font-weight: 600;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n\n/* Action Chips */\n.diui-chips {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.diui-chip {\n  appearance: none;\n  border: 1px solid var(--diui-line);\n  background: transparent;\n  color: var(--diui-ink-2);\n  font-size: 12px;\n  font-weight: 500;\n  padding: 3.5px 11px;\n  border-radius: 9999px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;\n}\n\n[data-diui-skin=\"linear\"] .diui-chip {\n  border-radius: 7px;\n}\n\n.diui-chip:hover {\n  color: var(--diui-ink);\n  border-color: var(--diui-line-strong);\n}\n\n.diui-chip.is-active {\n  background: var(--diui-accent);\n  color: var(--diui-accent-fg);\n  border-color: var(--diui-accent);\n}\n\n/* Grids */\n.diui-grid {\n  display: grid;\n  gap: 12px;\n  min-width: 0;\n}\n\n.diui-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.diui-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.diui-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n\n/* Quiet comparison/overview cards use clean vertical dividers or subtle borders */\n.diui-card {\n  appearance: none;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: var(--diui-surface);\n  border: 1px solid transparent;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease;\n}\n\n.diui-card:hover {\n  border-color: var(--diui-line-strong);\n}\n\n.diui-card.is-selected {\n  background: var(--diui-surface-elev);\n  border-color: var(--diui-accent);\n  box-shadow: 0 2px 10px -6px rgba(0, 0, 0, 0.14);\n}\n\n[data-diui-skin=\"linear\"] .diui-card {\n  border-radius: 10px;\n  border: 1px solid var(--diui-line);\n  background: var(--diui-surface);\n}\n\n[data-diui-skin=\"linear\"] .diui-card.is-selected {\n  background: var(--diui-surface-elev);\n  border-color: var(--diui-accent);\n  box-shadow: 0 0 0 1px var(--diui-accent);\n}\n\n.diui-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n\n.diui-card-title {\n  font-size: 14.5px;\n  font-weight: 500;\n  line-height: 1.4;\n  color: var(--diui-ink);\n}\n\n.diui-card-sub {\n  margin: 0;\n  font-size: 13px;\n  line-height: 1.55;\n  color: var(--diui-ink-2);\n}\n\n.diui-metric-row {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n\n.diui-metric-big {\n  font-size: 29px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.035em;\n  line-height: 1.08;\n  color: var(--diui-ink);\n  max-width: 100%;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n\n[data-diui-skin=\"linear\"] .diui-metric-big {\n  font-family: var(--diui-mono);\n  font-size: 27px;\n  letter-spacing: -0.04em;\n}\n\n.diui-metric-unit {\n  font-size: 12px;\n  color: var(--diui-ink-3);\n}\n\n/* Minimal Semantic Pills */\n.diui-pills {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.diui-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 550;\n  padding: 2px 8px;\n  border-radius: 9999px;\n  white-space: nowrap;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n[data-diui-skin=\"linear\"] .diui-pill {\n  border-radius: 6px;\n}\n\n.diui-pill-success {\n  color: var(--diui-ok);\n  background: color-mix(in srgb, var(--diui-ok) 11%, transparent);\n}\n\n.diui-pill-warning {\n  color: var(--diui-warn);\n  background: color-mix(in srgb, var(--diui-warn) 11%, transparent);\n}\n\n.diui-pill-primary {\n  color: var(--diui-accent);\n  background: color-mix(in srgb, var(--diui-accent) 10%, transparent);\n}\n\n.diui-pill-danger {\n  color: var(--diui-danger);\n  background: color-mix(in srgb, var(--diui-danger) 11%, transparent);\n}\n\n.diui-pill-muted {\n  color: var(--diui-ink-3);\n  background: color-mix(in srgb, var(--diui-ink) 5%, transparent);\n}\n\n/* Razor-sharp 4px hairline bar */\n.diui-bar-track {\n  height: 4px;\n  width: 100%;\n  border-radius: 9999px;\n  overflow: hidden;\n  background: var(--diui-line);\n}\n\n.diui-bar-fill {\n  height: 100%;\n  border-radius: 9999px;\n  background: var(--diui-ink-3);\n  opacity: 0.42;\n  transition: width 260ms var(--diui-ease), background-color 180ms ease;\n}\n\n.diui-bar-fill.is-success { background: var(--diui-ok); opacity: 1; }\n.diui-bar-fill.is-primary { background: var(--diui-accent); opacity: 1; }\n.diui-bar-fill.is-warning { background: var(--diui-warn); opacity: 1; }\n\n/* Custom Tactile Sliders (Calculator) */\n.diui-controls {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  gap: 16px 24px;\n  padding: 4px 0 8px;\n  border: none;\n  background: transparent;\n}\n\n[data-diui-skin=\"linear\"] .diui-controls {\n  padding: 13px 15px;\n  border-radius: 10px;\n  border: 1px solid var(--diui-line);\n  background: var(--diui-surface);\n}\n\n.diui-control-item {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-width: 0;\n}\n\n.diui-control-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.diui-control-label {\n  font-size: 12.5px;\n  color: var(--diui-ink-2);\n}\n\n.diui-control-val {\n  font-size: 13px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--diui-ink);\n  white-space: nowrap;\n}\n\n[data-diui-skin=\"linear\"] .diui-control-val {\n  font-family: var(--diui-mono);\n  font-size: 12.5px;\n}\n\n.diui-slider {\n  --pct: 50%;\n  -webkit-appearance: none;\n  appearance: none;\n  width: 100%;\n  height: 3px;\n  border-radius: 9999px;\n  background: linear-gradient(\n    to right,\n    var(--diui-accent) 0%,\n    var(--diui-accent) var(--pct),\n    var(--diui-line-strong) var(--pct),\n    var(--diui-line-strong) 100%\n  );\n  outline: none;\n  cursor: pointer;\n  margin: 7px 0;\n}\n\n.diui-slider::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 16px;\n  height: 16px;\n  border-radius: 9999px;\n  background: var(--diui-surface-elev);\n  border: 1.5px solid var(--diui-accent);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.16);\n  transition: transform 140ms ease, box-shadow 140ms ease;\n}\n\n.diui-slider::-webkit-slider-thumb:hover {\n  transform: scale(1.12);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);\n}\n\n.diui-slider::-moz-range-thumb {\n  width: 16px;\n  height: 16px;\n  border-radius: 9999px;\n  background: var(--diui-surface-elev);\n  border: 1.5px solid var(--diui-accent);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.16);\n}\n\n.diui-toggle-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.diui-toggle {\n  appearance: none;\n  border: 1px solid var(--diui-line-strong);\n  background: transparent;\n  color: var(--diui-ink-2);\n  font-size: 12px;\n  font-weight: 500;\n  padding: 3.5px 11px;\n  border-radius: 9999px;\n  cursor: pointer;\n  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;\n}\n\n[data-diui-skin=\"linear\"] .diui-toggle {\n  border-radius: 6px;\n}\n\n.diui-toggle.is-on {\n  background: color-mix(in srgb, var(--diui-ok) 13%, transparent);\n  color: var(--diui-ok);\n  border-color: color-mix(in srgb, var(--diui-ok) 40%, transparent);\n}\n\n/* Checklist — clean hairline rows */\n.diui-checklist {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  border-top: 1px solid var(--diui-line);\n}\n\n[data-diui-skin=\"linear\"] .diui-checklist {\n  gap: 6px;\n  border-top: none;\n}\n\n.diui-check-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px 6px;\n  border-bottom: 1px solid var(--diui-line);\n  background: transparent;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n\n.diui-check-item:hover {\n  background: color-mix(in srgb, var(--diui-ink) 2.2%, transparent);\n}\n\n[data-diui-skin=\"linear\"] .diui-check-item {\n  padding: 10px 13px;\n  border-radius: 9px;\n  border: 1px solid var(--diui-line);\n  background: var(--diui-surface);\n}\n\n[data-diui-skin=\"linear\"] .diui-check-item.is-done {\n  border-color: color-mix(in srgb, var(--diui-ok) 35%, transparent);\n  background: color-mix(in srgb, var(--diui-ok) 5%, var(--diui-surface-elev));\n}\n\n.diui-check-box {\n  width: 17px;\n  height: 17px;\n  border-radius: 5px;\n  border: 1.5px solid var(--diui-line-strong);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  margin-top: 3px;\n  font-size: 11px;\n  font-weight: 700;\n  color: transparent;\n  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;\n}\n\n.diui-check-item.is-done .diui-check-box {\n  background: var(--diui-ok);\n  border-color: var(--diui-ok);\n  color: #ffffff;\n}\n\n.diui-check-body {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n\n.diui-check-title-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 7px;\n}\n\n.diui-check-title {\n  font-size: 14.5px;\n  font-weight: 500;\n  color: var(--diui-ink);\n}\n\n.diui-check-item.is-done .diui-check-title {\n  text-decoration: line-through;\n  color: var(--diui-ink-3);\n}\n\n.diui-check-detail {\n  font-size: 13px;\n  line-height: 1.55;\n  color: var(--diui-ink-2);\n  word-break: break-word;\n}\n\n.diui-cmd-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 3px;\n  max-width: 100%;\n}\n\n.diui-cmd {\n  font-family: var(--diui-mono);\n  font-size: 12px;\n  padding: 2px 8px;\n  border-radius: 6px;\n  background: color-mix(in srgb, var(--diui-ink) 5.5%, transparent);\n  color: var(--diui-ink);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 100%;\n}\n\n.diui-copy-btn {\n  appearance: none;\n  border: 1px solid var(--diui-line);\n  background: transparent;\n  color: var(--diui-ink-2);\n  font-size: 11px;\n  padding: 2px 8px;\n  border-radius: 9999px;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n\n[data-diui-skin=\"linear\"] .diui-copy-btn {\n  border-radius: 6px;\n}\n\n.diui-copy-btn:hover {\n  color: var(--diui-ink);\n  border-color: var(--diui-line-strong);\n}\n\n.diui-copy-btn.is-copied {\n  color: var(--diui-ok);\n  border-color: color-mix(in srgb, var(--diui-ok) 40%, transparent);\n}\n\n/* Metrics — editorial table-strip in Quiet, bordered cards in Linear */\n.diui-metrics {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  border-top: 1px solid var(--diui-line);\n}\n\n[data-diui-skin=\"linear\"] .diui-metrics {\n  gap: 8px;\n  border-top: none;\n}\n\n.diui-metric-item {\n  appearance: none;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  width: 100%;\n  padding: 11px 6px;\n  border-radius: 0;\n  background: transparent;\n  border: none;\n  border-bottom: 1px solid var(--diui-line);\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 150ms ease, background-color 150ms ease, border-radius 150ms ease;\n}\n\n.diui-metric-item:hover {\n  background: color-mix(in srgb, var(--diui-ink) 2.2%, transparent);\n}\n\n.diui-metric-item.is-selected {\n  background: color-mix(in srgb, var(--diui-ink) 3%, transparent);\n  border-radius: 8px;\n}\n\n[data-diui-skin=\"linear\"] .diui-metric-item {\n  padding: 11px 14px;\n  border-radius: 10px;\n  background: var(--diui-surface);\n  border: 1px solid var(--diui-line);\n}\n\n[data-diui-skin=\"linear\"] .diui-metric-item:hover {\n  border-color: var(--diui-line-strong);\n}\n\n[data-diui-skin=\"linear\"] .diui-metric-item.is-selected {\n  background: var(--diui-surface-elev);\n  border-color: var(--diui-accent);\n  border-radius: 10px;\n}\n\n.diui-metric-item-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.diui-metric-name-wrap {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n}\n\n.diui-metric-name {\n  font-size: 14.5px;\n  font-weight: 500;\n  color: var(--diui-ink);\n}\n\n.diui-metric-value {\n  font-size: 14.5px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  color: var(--diui-ink);\n}\n\n[data-diui-skin=\"linear\"] .diui-metric-value {\n  font-family: var(--diui-mono);\n}\n\n.diui-metric-note {\n  font-size: 13px;\n  color: var(--diui-ink-3);\n}\n\n/* =========================================================================\n   Interactive SVG Flowchart (Restrained Studio Anatomy)\n   ========================================================================= */\n.diui-flow-stage {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 100%;\n  padding: 6px 0;\n  border-radius: 10px;\n  background: transparent;\n  overflow-x: auto;\n}\n\n[data-diui-skin=\"linear\"] .diui-flow-stage {\n  padding: 12px 6px;\n  background-color: var(--diui-surface);\n  background-image: radial-gradient(var(--diui-line-strong) 0.9px, transparent 0.9px);\n  background-size: 16px 16px;\n  border: 1px solid var(--diui-line);\n}\n\n.diui-flow-svg {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  height: auto;\n  overflow: visible;\n  font-family: inherit;\n}\n\n.diui-svg-group-rect {\n  fill: transparent;\n  stroke: var(--diui-line-strong);\n  stroke-width: 1;\n  stroke-dasharray: 4 4;\n}\n\n.diui-svg-group-pill {\n  fill: var(--diui-ko);\n}\n\n.diui-svg-group-text {\n  font-family: var(--diui-mono);\n  font-size: 10.5px;\n  font-weight: 600;\n  fill: var(--diui-ink-3);\n  letter-spacing: 0.03em;\n}\n\n.diui-svg-edge {\n  transition: opacity 180ms ease;\n}\n\n.diui-svg-edge.is-dim {\n  opacity: 0.22;\n}\n\n.diui-svg-edge-path {\n  stroke: var(--diui-line-strong);\n  stroke-width: 1.3;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  transition: stroke 180ms ease, stroke-width 180ms ease;\n}\n\n.diui-svg-edge.is-back .diui-svg-edge-path {\n  stroke-dasharray: 4 4;\n}\n\n.diui-svg-edge.is-active .diui-svg-edge-path {\n  stroke: var(--diui-accent);\n  stroke-width: 1.9;\n  stroke-dasharray: none;\n}\n\n.diui-svg-edge-flow {\n  stroke: var(--diui-accent);\n  stroke-width: 2;\n  stroke-dasharray: 5 12;\n  stroke-linecap: round;\n  animation: diuiFlowDash 1.1s linear infinite;\n  pointer-events: none;\n}\n\n@keyframes diuiFlowDash {\n  from { stroke-dashoffset: 17; }\n  to { stroke-dashoffset: 0; }\n}\n\n.diui-svg-arrow-head {\n  fill: var(--diui-line-strong);\n}\n\n.diui-svg-arrow-head.is-active {\n  fill: var(--diui-accent);\n}\n\n/* Frameless edge label knockout */\n.diui-svg-edge-ko {\n  fill: var(--diui-ko);\n}\n\n.diui-svg-edge-text {\n  font-size: 11px;\n  font-weight: 500;\n  fill: var(--diui-ink-3);\n  transition: fill 180ms ease;\n}\n\n.diui-svg-edge.is-active .diui-svg-edge-text {\n  fill: var(--diui-ink);\n  font-weight: 600;\n}\n\n/* Nodes */\n.diui-svg-node {\n  cursor: pointer;\n  outline: none;\n  transition: opacity 180ms ease;\n}\n\n.diui-svg-node.is-dim {\n  opacity: 0.3;\n}\n\n.diui-svg-node-rect {\n  fill: var(--diui-surface-elev);\n  stroke: var(--diui-line);\n  stroke-width: 1;\n  filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.045));\n  transition: stroke 160ms ease, stroke-width 150ms ease, filter 180ms ease;\n}\n\n[data-diui-skin=\"linear\"] .diui-svg-node-rect {\n  rx: 8;\n  ry: 8;\n  stroke: var(--diui-line-strong);\n  filter: none;\n}\n\n.diui-svg-node:hover .diui-svg-node-rect,\n.diui-svg-node:focus-visible .diui-svg-node-rect {\n  stroke: var(--diui-line-strong);\n  filter: drop-shadow(0 4px 14px rgba(0, 0, 0, 0.08));\n}\n\n.diui-svg-node.is-selected .diui-svg-node-rect {\n  stroke: var(--diui-accent);\n  stroke-width: 1.6;\n}\n\n/* Quiet shows 6px semantic dot; Linear shows 3.5px left stripe */\n.diui-svg-node-stripe {\n  display: none;\n}\n\n.diui-svg-node-dot {\n  display: block;\n}\n\n[data-diui-skin=\"linear\"] .diui-svg-node-stripe {\n  display: block;\n}\n\n[data-diui-skin=\"linear\"] .diui-svg-node-dot {\n  display: none;\n}\n\n.diui-svg-node-title {\n  font-size: 14.5px;\n  font-weight: 600;\n  fill: var(--diui-ink);\n  pointer-events: none;\n}\n\n.diui-svg-node-idx {\n  font-family: var(--diui-mono);\n  font-size: 10.5px;\n  font-weight: 500;\n  fill: var(--diui-ink-3);\n  pointer-events: none;\n}\n\n.diui-svg-node-sub {\n  font-size: 12px;\n  fill: var(--diui-ink-2);\n  pointer-events: none;\n}\n\n/* restrained tone markers (dot & left stripe ONLY — never rainbow node backgrounds) */\n.diui-svg-tone-cool .diui-svg-node-dot,\n.diui-svg-tone-cool .diui-svg-node-stripe { fill: var(--diui-dot-cool); }\n.diui-svg-tone-warm .diui-svg-node-dot,\n.diui-svg-tone-warm .diui-svg-node-stripe { fill: var(--diui-dot-warm); }\n.diui-svg-tone-hot .diui-svg-node-dot,\n.diui-svg-tone-hot .diui-svg-node-stripe { fill: var(--diui-dot-hot); }\n.diui-svg-tone-ok .diui-svg-node-dot,\n.diui-svg-tone-ok .diui-svg-node-stripe { fill: var(--diui-dot-ok); }\n.diui-svg-tone-ctrl .diui-svg-node-dot,\n.diui-svg-tone-ctrl .diui-svg-node-stripe { fill: var(--diui-dot-ctrl); }\n\n/* Custom inline SVG Diagram Card (ui-svg) */\n.diui-svg-stage {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px;\n  border-radius: 12px;\n  background: var(--diui-surface);\n  border: 1px solid transparent;\n}\n\n[data-diui-skin=\"linear\"] .diui-svg-stage {\n  border-radius: 10px;\n  border-color: var(--diui-line);\n}\n\n.diui-svg-canvas {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 100%;\n  overflow: hidden;\n  cursor: zoom-in;\n}\n\n.diui-custom-svg {\n  display: block;\n  width: 100%;\n  height: auto;\n  max-height: 440px;\n}\n\n.diui-svg-caption {\n  margin: 0;\n  font-size: 12px;\n  color: var(--diui-ink-3);\n  text-align: center;\n}\n\n.diui-svg-pending {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  align-items: stretch;\n}\n\n.diui-svg-pending-label {\n  font-size: 12px;\n  color: var(--diui-ink-3);\n  text-align: center;\n}\n\n/* Fullscreen Diagram Lightbox */\n.diui-lightbox-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 2000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  background: rgba(12, 13, 16, 0.56);\n  backdrop-filter: blur(5px);\n}\n\n.diui-lightbox-dialog {\n  display: flex;\n  flex-direction: column;\n  width: min(94vw, 1240px);\n  max-height: 92vh;\n  border-radius: 18px;\n  border: 1px solid var(--diui-line);\n  background: var(--diui-surface-elev);\n  color: var(--diui-ink);\n  box-shadow: 0 24px 64px -18px rgba(0, 0, 0, 0.45);\n  overflow: hidden;\n}\n\n.diui-lightbox-backdrop[data-diui-skin=\"linear\"] .diui-lightbox-dialog {\n  border-radius: 14px;\n}\n\n.diui-lightbox-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 14px;\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--diui-line);\n  background: var(--diui-surface-elev);\n  flex-shrink: 0;\n}\n\n.diui-lightbox-tools {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.diui-lightbox-tools .diui-chip:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n\n.diui-lightbox-zoom-val {\n  min-width: 44px;\n  text-align: center;\n  font-family: var(--diui-mono);\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--diui-ink-2);\n}\n\n.diui-lightbox-close {\n  font-weight: 600;\n}\n\n.diui-lightbox-body {\n  flex: 1 1 auto;\n  overflow: auto;\n  padding: 24px;\n  background: var(--diui-surface-elev);\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n}\n\n.diui-lightbox-backdrop[data-diui-skin=\"linear\"] .diui-lightbox-body {\n  background-color: var(--diui-surface);\n  background-image: radial-gradient(var(--diui-line-strong) 0.9px, transparent 0.9px);\n  background-size: 16px 16px;\n}\n\n.diui-lightbox-stage {\n  margin: auto;\n  flex-shrink: 0;\n  transition: width 160ms ease;\n}\n\n.diui-lightbox-svg {\n  cursor: default;\n}\n\n.diui-lightbox-stage .diui-custom-svg,\n.diui-lightbox-stage .diui-flow-svg {\n  width: 100%;\n  height: auto;\n  max-height: none;\n}\n\n.diui-lightbox-caption {\n  padding: 10px 16px;\n  border-top: 1px solid var(--diui-line);\n  font-size: 12.5px;\n  color: var(--diui-ink-2);\n  text-align: center;\n  flex-shrink: 0;\n}\n\n/* Integrated Minimal Footer (recedes until hover/focus) */\n.diui-footer {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 12px;\n  margin-top: 12px;\n  padding: 9px 0 0;\n  min-height: 28px;\n  border-top: 1px solid color-mix(in srgb, var(--diui-line) 60%, transparent);\n  background: transparent;\n  opacity: 0.72;\n  transition: opacity 160ms ease;\n}\n\n.diui-widget:hover .diui-footer,\n.diui-widget:focus-within .diui-footer {\n  opacity: 1;\n}\n\n.diui-summary {\n  font-size: 12px;\n  color: var(--diui-ink-3);\n  font-variant-numeric: tabular-nums;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex: 1 1 180px;\n}\n\n.diui-summary.is-ok {\n  color: var(--diui-ok);\n}\n\n.diui-footer-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n\n.diui-btn {\n  appearance: none;\n  border: none;\n  background: transparent;\n  font-size: 12px;\n  font-weight: 550;\n  padding: 3px 0;\n  border-radius: 6px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: opacity 150ms ease, color 150ms ease, transform 150ms ease;\n}\n\n.diui-btn-ghost {\n  color: var(--diui-ink-3);\n}\n\n.diui-btn-ghost:hover {\n  color: var(--diui-ink);\n}\n\n.diui-btn-primary {\n  color: var(--diui-ink);\n}\n\n[data-diui-skin=\"linear\"] .diui-btn-primary {\n  color: var(--diui-accent);\n}\n\n.diui-btn-primary:hover {\n  opacity: 0.78;\n  transform: translateX(1.5px);\n}\n\n.diui-btn.is-done {\n  color: var(--diui-ok);\n}\n\n/* Loading Skeleton */\n.diui-skeleton {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.diui-skeleton-card {\n  height: 76px;\n  border-radius: 12px;\n  background: linear-gradient(\n    90deg,\n    color-mix(in srgb, var(--diui-ink) 4%, transparent) 25%,\n    color-mix(in srgb, var(--diui-ink) 8%, transparent) 50%,\n    color-mix(in srgb, var(--diui-ink) 4%, transparent) 75%\n  );\n  background-size: 200% 100%;\n  animation: diuiShimmer 1.3s ease infinite;\n}\n\n@keyframes diuiShimmer {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n\n/* Composer toggle buttons (Prompt & Skin) */\n.diui-prompt-toggle {\n  width: 28px;\n  height: 28px;\n  color: var(--dsw-alias-label-secondary, #64748b);\n  cursor: pointer;\n  background: transparent;\n  border: none;\n  border-radius: 14px;\n  justify-content: center;\n  align-items: center;\n  display: inline-flex;\n}\n\n.diui-prompt-toggle:hover:not(:disabled),\n.diui-prompt-toggle:focus-visible {\n  background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.06));\n  color: var(--dsw-alias-label-primary, #111827);\n  outline: none;\n}\n\n.diui-prompt-toggle[aria-disabled=\"true\"] {\n  cursor: not-allowed;\n  opacity: 0.4;\n}\n\n.diui-prompt-toggle[data-active] {\n  background: var(--dsw-alias-button-ghost-active-fill, rgba(37, 99, 235, 0.14));\n  color: var(--dsw-alias-brand-primary, #2563eb);\n  box-shadow: inset 0 0 0 1px var(--dsw-alias-button-ghost-active-border, rgba(37, 99, 235, 0.35));\n}\n\n.diui-tooltip {\n  z-index: 1000;\n  background: var(--dsw-alias-tooltip-bg, #1f2937);\n  width: max-content;\n  max-width: 50vw;\n  color: var(--dsw-static-neutral-bluish-00, #f9fafb);\n  white-space: pre-line;\n  overflow-wrap: break-word;\n  pointer-events: none;\n  border-radius: 8px;\n  padding: 4px 8px;\n  font-size: 12px;\n  line-height: 1.4;\n  position: fixed;\n  transform: translate(-50%, -100%);\n}\n\n/* Responsive */\n@media (max-width: 560px) {\n  .diui-grid-2,\n  .diui-grid-3,\n  .diui-grid-4,\n  .diui-skeleton {\n    grid-template-columns: 1fr;\n  }\n  .diui-controls {\n    grid-template-columns: 1fr;\n  }\n  .diui-footer {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .diui-footer-actions {\n    justify-content: flex-end;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .diui-widget *,\n  .diui-widget *::before,\n  .diui-widget *::after {\n    transition-duration: 0.01ms !important;\n    animation-duration: 0.01ms !important;\n  }\n}\n";
    document.head.appendChild(tag);
  }
})();

    var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/AssistantNodeView.jsx
var import_react12 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/shared/split-text.js
var WIDGET_TYPES = [
  "ui-compare",
  "ui-calc",
  "ui-checklist",
  "ui-metrics",
  "ui-flow",
  "ui-svg",
  "ui-cards"
];
var TYPE_GROUP = WIDGET_TYPES.join("|");
var COMPLETE_FENCE = new RegExp(
  "```(" + TYPE_GROUP + ")[ \\t]*\\r?\\n([\\s\\S]*?)```",
  "g"
);
var OPEN_FENCE = new RegExp(
  "```(" + TYPE_GROUP + ")[ \\t]*\\r?\\n([\\s\\S]*)$"
);
function splitAssistantText(text, streaming = false, interrupted = false) {
  if (typeof text !== "string" || text.length === 0) return [];
  const live = Boolean(streaming || interrupted);
  const segments = [];
  COMPLETE_FENCE.lastIndex = 0;
  let last = 0;
  for (const match of text.matchAll(COMPLETE_FENCE)) {
    const start = match.index ?? 0;
    const full = match[0];
    const end = start + full.length;
    const widgetType = match[1];
    const raw = match[2] ?? "";
    if (start > last) {
      segments.push({ kind: "markdown", text: text.slice(last, start) });
    }
    segments.push({
      kind: "widget",
      widgetType,
      raw,
      complete: true,
      rawFence: full
    });
    last = end;
  }
  const rest = text.slice(last);
  if (rest.length === 0) return segments;
  if (live) {
    const open = OPEN_FENCE.exec(rest);
    if (open !== null && open.index !== void 0) {
      if (open.index > 0) {
        segments.push({ kind: "markdown", text: rest.slice(0, open.index) });
      }
      const widgetType = open[1];
      const raw = open[2] ?? "";
      segments.push({
        kind: "widget",
        widgetType,
        raw,
        complete: false,
        rawFence: open[0] + "\n```"
      });
      return segments;
    }
  }
  segments.push({ kind: "markdown", text: rest });
  return segments;
}

// src/client/UiBlockRenderer.jsx
var import_react11 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/shared/partial-json.js
function stripTrailingCommas(src) {
  let out = "";
  let inStr = false;
  let escaped = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      continue;
    }
    if (ch === ",") {
      let j = i + 1;
      while (j < src.length && (src[j] === " " || src[j] === "	" || src[j] === "\r" || src[j] === "\n")) {
        j++;
      }
      if (j < src.length && (src[j] === "}" || src[j] === "]")) {
        continue;
      }
    }
    out += ch;
  }
  return out;
}
function tryParse(text) {
  try {
    const value = JSON.parse(text);
    if (value !== null && typeof value === "object") {
      return { ok: true, value };
    }
    return { ok: false, value: null };
  } catch {
    return { ok: false, value: null };
  }
}
function repairPartialJson(raw) {
  let s = raw.trim();
  if (!s) return "";
  let inStr = false;
  let escaped = false;
  const stack = [];
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      if (escaped) {
        out += ch;
        escaped = false;
      } else if (ch === "\\") {
        if (i === s.length - 1) break;
        out += ch;
        escaped = true;
      } else if (ch === "\n" || ch === "\r") {
        out += ch === "\n" ? "\\n" : "\\r";
      } else if (ch === '"') {
        out += ch;
        inStr = false;
      } else {
        out += ch;
      }
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
    } else if (ch === "{") {
      stack.push("}");
      out += ch;
    } else if (ch === "[") {
      stack.push("]");
      out += ch;
    } else if (ch === "}" || ch === "]") {
      if (stack.length > 0 && stack[stack.length - 1] === ch) {
        stack.pop();
        out += ch;
      }
    } else {
      out += ch;
    }
  }
  if (inStr) {
    out += '"';
  }
  out = out.trimEnd();
  for (let pass = 0; pass < 6; pass++) {
    const prev = out;
    out = out.replace(/,\s*$/, "");
    out = out.replace(/(?:,|\{)\s*"(?:\\.|[^"\\])*"\s*:\s*$/, (m) => m[0] === "{" ? "{" : "");
    if (stack[stack.length - 1] === "}") {
      out = out.replace(/(?:,|\{)\s*"(?:\\.|[^"\\])*"\s*$/, (m) => m[0] === "{" ? "{" : "");
    }
    out = out.replace(/([:,\[]\s*)(?:t|tr|tru|f|fa|fal|fals|n|nu|nul)\s*$/, "$1null");
    out = out.replace(/([:,\[]\s*)(?:-|\d+\.|\d+[eE][+-]?)\s*$/, "$10");
    out = out.replace(/(?:,|\{)\s*"(?:\\.|[^"\\])*"\s*:\s*$/, (m) => m[0] === "{" ? "{" : "");
    out = out.replace(/,\s*$/, "");
    if (out === prev) break;
  }
  const closeStack = [];
  let strOpen = false;
  let esc = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (strOpen) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') strOpen = false;
      continue;
    }
    if (ch === '"') strOpen = true;
    else if (ch === "{") closeStack.push("}");
    else if (ch === "[") closeStack.push("]");
    else if (ch === "}" || ch === "]") {
      if (closeStack.length > 0 && closeStack[closeStack.length - 1] === ch) {
        closeStack.pop();
      }
    }
  }
  if (strOpen) out += '"';
  out = stripTrailingCommas(out);
  for (let i = closeStack.length - 1; i >= 0; i--) {
    out += closeStack[i];
  }
  return out;
}
function sanitizeBrokenJson(src) {
  const s = src.replace(/^\uFEFF/, "");
  let out = "";
  let inStr = false;
  let escaped = false;
  const n = s.length;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (inStr) {
      if (escaped) {
        out += ch;
        escaped = false;
      } else if (ch === "\\") {
        out += ch;
        escaped = true;
      } else if (ch === "\n") {
        out += "\\n";
      } else if (ch === "\r") {
        out += "\\r";
      } else if (ch === '"') {
        let j = i + 1;
        while (j < n && (s[j] === " " || s[j] === "	" || s[j] === "\r" || s[j] === "\n")) {
          j++;
        }
        const next = j < n ? s[j] : "";
        if (next === "" || next === "," || next === "}" || next === "]" || next === ":") {
          out += '"';
          inStr = false;
        } else {
          out += '\\"';
        }
      } else {
        out += ch;
      }
      continue;
    }
    if (ch === "\xA0") {
      out += " ";
    } else if (ch === '"') {
      inStr = true;
      out += ch;
    } else {
      out += ch;
    }
  }
  return stripTrailingCommas(out);
}
function balanceFinalizedBrackets(src) {
  const s = src.trim();
  if (!s || s[0] !== "{" && s[0] !== "[") return "";
  let out = "";
  let inStr = false;
  let escaped = false;
  let lastNonWs = "";
  const stack = [];
  let changed = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') {
        inStr = false;
        lastNonWs = '"';
      }
      continue;
    }
    if (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
      out += ch;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
    } else if (ch === "{") {
      stack.push("}");
      out += ch;
      lastNonWs = ch;
    } else if (ch === "[") {
      stack.push("]");
      out += ch;
      lastNonWs = ch;
    } else if (ch === "}" || ch === "]") {
      if (stack.length > 0 && stack[stack.length - 1] === ch) {
        stack.pop();
        out += ch;
        lastNonWs = ch;
      } else if (stack.length >= 2 && stack[stack.length - 2] === ch) {
        const missing = stack.pop();
        out += missing;
        stack.pop();
        out += ch;
        lastNonWs = ch;
        changed = true;
      } else {
        return "";
      }
    } else {
      out += ch;
      lastNonWs = ch;
    }
  }
  if (inStr) return "";
  if (stack.length > 0) {
    if (stack.length > 3) return "";
    const trimmedOut = out.trimEnd();
    const isCompleteValueEnd = lastNonWs === "}" || lastNonWs === "]" || lastNonWs === '"' || lastNonWs >= "0" && lastNonWs <= "9" || /(?:true|false|null)$/.test(trimmedOut);
    if (!isCompleteValueEnd) return "";
    for (let i = stack.length - 1; i >= 0; i--) {
      out += stack[i];
    }
    changed = true;
  }
  return changed ? stripTrailingCommas(out) : "";
}
function parsePartialJson(raw, options = {}) {
  const isComplete = Boolean(options.isComplete);
  if (typeof raw !== "string") return { ok: false, value: null, partial: !isComplete };
  const trimmed = raw.replace(/^\uFEFF/, "").trim();
  if (!trimmed) return { ok: false, value: null, partial: !isComplete };
  const strict = tryParse(trimmed);
  if (strict.ok) {
    return { ok: true, value: strict.value, partial: !isComplete };
  }
  const cleaned = stripTrailingCommas(trimmed);
  const gentle = tryParse(cleaned);
  if (gentle.ok) {
    return { ok: true, value: gentle.value, partial: !isComplete };
  }
  const sanitized = sanitizeBrokenJson(trimmed);
  const sanParsed = tryParse(sanitized);
  if (sanParsed.ok) {
    return { ok: true, value: sanParsed.value, partial: !isComplete };
  }
  const balanced = balanceFinalizedBrackets(sanitized);
  if (balanced) {
    const balParsed = tryParse(balanced);
    if (balParsed.ok) {
      return { ok: true, value: balParsed.value, partial: !isComplete };
    }
  }
  if (isComplete) {
    return { ok: false, value: null, partial: false };
  }
  const repaired = repairPartialJson(trimmed);
  if (!repaired) return { ok: false, value: null, partial: true };
  const parsed = tryParse(repaired);
  if (parsed.ok) {
    return { ok: true, value: parsed.value, partial: true };
  }
  return { ok: false, value: null, partial: true };
}

// src/client/components/ComparisonCard.jsx
var import_react2 = __toESM(require("react"), 1);

// src/client/components/WidgetShell.jsx
var import_react = __toESM(require("react"), 1);

// src/shared/format-number.js
function cleanZero(n) {
  return Object.is(n, -0) || n === 0 ? 0 : n;
}
function normalizeDecimals(decimals) {
  if (decimals === void 0 || decimals === null || decimals === "" || typeof decimals === "boolean") {
    return null;
  }
  const d = Number(decimals);
  if (!Number.isFinite(d) || !Number.isInteger(d) || d < 0) {
    return null;
  }
  return Math.min(d, 10);
}
function formatNumber(val, decimals, prefix = "", suffix = "") {
  if (val === null || val === void 0) return "\u672A\u5B9A\u4E49";
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (trimmed === "") return "\u672A\u5B9A\u4E49";
    if (Number.isNaN(Number(trimmed))) {
      return `${prefix}${val}${suffix}`;
    }
  }
  const n = typeof val === "number" ? val : Number(val);
  if (Number.isNaN(n)) return "\u672A\u5B9A\u4E49";
  if (!Number.isFinite(n)) return n > 0 ? "\u221E" : "-\u221E";
  const cleaned = cleanZero(Number(n.toPrecision(12)));
  const fixedDecimals = normalizeDecimals(decimals);
  if (fixedDecimals !== null) {
    const rounded2 = cleanZero(Number(cleaned.toFixed(fixedDecimals)));
    const formatted2 = rounded2.toLocaleString("zh-CN", {
      minimumFractionDigits: fixedDecimals,
      maximumFractionDigits: fixedDecimals
    });
    return `${prefix}${formatted2}${suffix}`;
  }
  if (cleaned === 0) return `${prefix}0${suffix}`;
  const abs = Math.abs(cleaned);
  if (abs < 1e-4 || abs >= 1e12) {
    const sci = cleaned.toExponential(3).replace(/(\.\d*?[1-9])0+e/, "$1e").replace(/\.0+e/, "e").replace(/e\+/, "e");
    return `${prefix}${sci}${suffix}`;
  }
  const rounded = cleanZero(Number(cleaned.toFixed(4)));
  const formatted = rounded.toLocaleString("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4
  });
  return `${prefix}${formatted}${suffix}`;
}

// src/client/components/WidgetShell.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var WidgetMetaContext = import_react.default.createContext(null);
function pillToneClass(tone) {
  if (tone === "success") return "diui-pill diui-pill-success";
  if (tone === "warning") return "diui-pill diui-pill-warning";
  if (tone === "primary") return "diui-pill diui-pill-primary";
  if (tone === "danger") return "diui-pill diui-pill-danger";
  return "diui-pill diui-pill-muted";
}
function gridColsClass(count) {
  if (count >= 4) return "diui-grid diui-grid-4";
  if (count === 3) return "diui-grid diui-grid-3";
  return "diui-grid diui-grid-2";
}
function WidgetShell({
  title,
  subtitle,
  streaming,
  headerRight,
  summaryText,
  followUpText,
  sendLabel = "\u76F4\u63A5\u8FFD\u95EE \u2192",
  inputActions,
  children
}) {
  const [feedback, setFeedback] = (0, import_react.useState)(null);
  const timerRef = (0, import_react.useRef)(null);
  const meta = (0, import_react.useContext)(WidgetMetaContext);
  const onToggleSource = meta?.onToggleSource;
  (0, import_react.useEffect)(() => () => clearTimeout(timerRef.current), []);
  const hasActions = Boolean(
    inputActions && typeof inputActions.setDraft === "function" && followUpText
  );
  const canSubmit = hasActions && typeof inputActions.submit === "function";
  function flash(kind, text) {
    clearTimeout(timerRef.current);
    setFeedback({ kind, text });
    timerRef.current = setTimeout(() => setFeedback(null), 1800);
  }
  function handleFill() {
    if (!hasActions) return;
    inputActions.setDraft(followUpText);
    flash("fill", "\u5DF2\u586B\u5165\u8F93\u5165\u6846 \u2713");
  }
  function handleSend() {
    if (!canSubmit) return;
    inputActions.setDraft(followUpText);
    inputActions.submit();
    flash("send", "\u5DF2\u53D1\u9001\u8FFD\u95EE \u2713");
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diui-widget", "data-diui-streaming": streaming || void 0, children: [
    title || subtitle || streaming || headerRight || onToggleSource ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diui-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diui-title-group", children: [
        title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "diui-title", children: title }) : null,
        subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diui-subtitle", children: subtitle }) : null,
        streaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "diui-live-pill", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diui-live-dot" }),
          "\u751F\u6210\u4E2D"
        ] }) : null
      ] }),
      headerRight || onToggleSource ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diui-header-right", children: [
        headerRight || null,
        onToggleSource ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "diui-source-icon",
            title: "\u67E5\u770B\u6E90\u7801",
            "aria-label": "\u67E5\u770B\u6E90\u7801",
            onClick: onToggleSource,
            children: "</>"
          }
        ) : null
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "diui-content", children }),
    summaryText || hasActions ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diui-footer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `diui-summary${feedback ? " is-ok" : ""}`, children: feedback ? feedback.text : summaryText || "" }),
      hasActions ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diui-footer-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: `diui-btn diui-btn-ghost${feedback?.kind === "fill" ? " is-done" : ""}`,
            onClick: handleFill,
            children: feedback?.kind === "fill" ? "\u5DF2\u586B\u5165 \u2713" : "\u586B\u8FDB\u8F93\u5165\u6846"
          }
        ),
        canSubmit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: `diui-btn diui-btn-primary${feedback?.kind === "send" ? " is-done" : ""}`,
            onClick: handleSend,
            children: feedback?.kind === "send" ? "\u5DF2\u53D1\u9001 \u2713" : sendLabel
          }
        ) : null
      ] }) : null
    ] }) : null
  ] });
}

// src/client/components/ComparisonCard.jsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var normId = (s) => String(s || "").replace(/[-_\s]/g, "").toLowerCase();
function findScore(scoresObj, optId) {
  if (!scoresObj || typeof scoresObj !== "object") return void 0;
  if (scoresObj[optId] !== void 0) return scoresObj[optId];
  const target = normId(optId);
  const key = Object.keys(scoresObj).find((k) => normId(k) === target);
  return key !== void 0 ? scoresObj[key] : void 0;
}
function normalizeTags(val) {
  if (Array.isArray(val)) {
    return val.map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object") return item.text || item.label || item.title || "";
      return "";
    }).filter(Boolean);
  }
  if (typeof val === "string" && val.trim()) return [val.trim()];
  return [];
}
function getOptName(opt) {
  return opt?.name || opt?.title || opt?.label || "";
}
function ComparisonCard({ data, streaming, inputActions }) {
  const options = Array.isArray(data?.options) ? data.options.filter((o) => o && typeof o === "object" && getOptName(o)) : [];
  const lenses = Array.isArray(data?.lenses) ? data.lenses.filter((l) => l && typeof l === "object" && l.label) : [];
  const [activeLensIdx, setActiveLensIdx] = (0, import_react2.useState)(0);
  const [selectedId, setSelectedId] = (0, import_react2.useState)(null);
  const lens = lenses[activeLensIdx] || lenses[0] || null;
  const fallbackRec = options.find((o) => o.recommended)?.id || options[0]?.id || "";
  const recId = lens?.recommendedId || lens?.recommended || fallbackRec;
  const effectiveSelected = options.find((o) => o.id === selectedId)?.id || fallbackRec;
  const selectedOpt = options.find((o) => o.id === effectiveSelected) || null;
  const summaryParts = [];
  if (lens) summaryParts.push(`\u89C6\u89D2\uFF1A${lens.label}`);
  if (selectedOpt) {
    summaryParts.push(
      `\u5DF2\u9009\uFF1A${getOptName(selectedOpt)}${selectedOpt.headline ? ` (${selectedOpt.headline})` : ""}`
    );
  }
  const followUpText = selectedOpt ? `\u5728\u300C${data?.title || "\u65B9\u6848\u5BF9\u6BD4"}\u300D\u4E2D\u6211\u503E\u5411\u300C${getOptName(selectedOpt)}\u300D${lens ? `\uFF08\u4FA7\u91CD\u300C${lens.label}\u300D\uFF09` : ""}\uFF0C\u8BF7\u7ED9\u51FA\u5177\u4F53\u7684\u843D\u5730\u6B65\u9AA4\u4E0E\u5173\u952E\u6CE8\u610F\u70B9\u3002` : "";
  const headerRight = lenses.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "diui-seg", role: "tablist", "aria-label": "\u8BC4\u4F30\u89C6\u89D2", children: lenses.map((l, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": idx === (lenses[activeLensIdx] ? activeLensIdx : 0),
      className: `diui-seg-btn${idx === (lenses[activeLensIdx] ? activeLensIdx : 0) ? " is-active" : ""}`,
      onClick: () => setActiveLensIdx(idx),
      children: l.label
    },
    l.id || idx
  )) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    WidgetShell,
    {
      title: data?.title || "\u65B9\u6848\u5BF9\u6BD4",
      subtitle: data?.subtitle,
      streaming,
      headerRight,
      summaryText: summaryParts.join(" \xB7 "),
      followUpText,
      sendLabel: "\u6DF1\u5165\u5C55\u5F00\u6240\u9009 \u2192",
      inputActions,
      children: options.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: gridColsClass(options.length), children: options.map((opt, idx) => {
        const oid = opt.id || String(idx);
        const isRec = Boolean(recId && (opt.id === recId || normId(opt.id) === normId(recId)));
        const isSel = oid === effectiveSelected || opt.id === effectiveSelected;
        const lensScore = findScore(lens?.scores, opt.id);
        const score = lensScore !== void 0 ? Number(lensScore) : opt.score !== void 0 ? Number(opt.score) : null;
        const pct = score !== null && Number.isFinite(score) ? Math.max(4, Math.min(100, score)) : null;
        const optName = getOptName(opt);
        const pros = normalizeTags(opt.pros);
        const cons = normalizeTags(opt.cons);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            type: "button",
            className: `diui-card${isSel ? " is-selected" : ""}`,
            onClick: () => setSelectedId(opt.id || oid),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "diui-card-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-card-title", children: optName }),
                isRec ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-pill diui-pill-success", children: opt.badge || "\u63A8\u8350" }) : opt.badge ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-pill diui-pill-muted", children: opt.badge }) : null
              ] }),
              opt.headline ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "diui-metric-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-metric-big", children: opt.headline }),
                opt.headlineUnit ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-metric-unit", children: opt.headlineUnit }) : null
              ] }) : null,
              opt.summary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "diui-card-sub", children: opt.summary }) : null,
              pct !== null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "diui-bar-track", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "div",
                {
                  className: `diui-bar-fill${isRec ? " is-success" : ""}`,
                  style: { width: `${pct}%` }
                }
              ) }) : null,
              pros.length || cons.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "diui-pills", children: [
                pros.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-pill diui-pill-success", children: p }, `p-${i}`)),
                cons.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "diui-pill diui-pill-warning", children: c }, `c-${i}`))
              ] }) : null
            ]
          },
          oid
        );
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "diui-skeleton", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "diui-skeleton-card" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "diui-skeleton-card" })
      ] })
    }
  );
}

// src/client/components/CalculatorCard.jsx
var import_react3 = __toESM(require("react"), 1);

// src/shared/expr.js
var SAFE_FUNCS = {
  min: (...args) => Math.min(...args),
  max: (...args) => Math.max(...args),
  round: (x, decimals = 0) => {
    const n = Number(x);
    if (!Number.isFinite(n)) return n;
    const d = Math.max(0, Math.min(12, Math.trunc(Number(decimals) || 0)));
    const p = Math.pow(10, d);
    return Math.round(n * p) / p;
  },
  ceil: (x) => Math.ceil(Number(x)),
  floor: (x) => Math.floor(Number(x)),
  abs: (x) => Math.abs(Number(x)),
  sqrt: (x) => {
    const n = Number(x);
    return n < 0 ? Number.NaN : Math.sqrt(n);
  },
  pow: (a, b) => Math.pow(Number(a), Number(b)),
  clamp: (x, lo, hi) => Math.min(Math.max(Number(x), Number(lo)), Number(hi))
};
var MAX_TOKENS = 256;
var MAX_DEPTH = 32;
function tokenize(src) {
  const tokens = [];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
      i++;
      continue;
    }
    if (ch >= "0" && ch <= "9" || ch === "." && i + 1 < n && src[i + 1] >= "0" && src[i + 1] <= "9") {
      const start = i;
      let seenDot = false;
      while (i < n) {
        const c = src[i];
        if (c >= "0" && c <= "9") i++;
        else if (c === "." && !seenDot) {
          seenDot = true;
          i++;
        } else if ((c === "e" || c === "E") && i > start) {
          i++;
          if (i < n && (src[i] === "+" || src[i] === "-")) i++;
        } else {
          break;
        }
      }
      const val = Number(src.slice(start, i));
      if (!Number.isFinite(val)) throw new Error(`Invalid number literal at ${start}`);
      tokens.push({ type: "num", value: val });
    } else if (ch === '"' || ch === "'") {
      const quote = ch;
      i++;
      let str = "";
      let closed = false;
      while (i < n) {
        const c = src[i++];
        if (c === "\\" && i < n) {
          const esc = src[i++];
          if (esc === "n") str += "\n";
          else if (esc === "t") str += "	";
          else str += esc;
        } else if (c === quote) {
          closed = true;
          break;
        } else {
          str += c;
        }
      }
      if (!closed) throw new Error("Unterminated string literal");
      tokens.push({ type: "str", value: str });
    } else if (ch >= "a" && ch <= "z" || ch >= "A" && ch <= "Z" || ch === "_") {
      const start = i;
      i++;
      while (i < n && (src[i] >= "a" && src[i] <= "z" || src[i] >= "A" && src[i] <= "Z" || src[i] >= "0" && src[i] <= "9" || src[i] === "_")) {
        i++;
      }
      const id = src.slice(start, i);
      if (id === "true") tokens.push({ type: "bool", value: true });
      else if (id === "false") tokens.push({ type: "bool", value: false });
      else tokens.push({ type: "id", value: id });
    } else {
      const two = src.slice(i, i + 2);
      const three = src.slice(i, i + 3);
      if (three === "===" || three === "!==") {
        tokens.push({ type: "op", value: three.slice(0, 2) });
        i += 3;
      } else if (two === "<=" || two === ">=" || two === "==" || two === "!=" || two === "&&" || two === "||") {
        tokens.push({ type: "op", value: two });
        i += 2;
      } else if ("+-*/%^()?:,<>!".includes(ch)) {
        tokens.push({ type: "op", value: ch });
        i++;
      } else {
        throw new Error(`Unexpected character "${ch}" at ${i}`);
      }
    }
    if (tokens.length > MAX_TOKENS) {
      throw new Error("Expression too complex");
    }
  }
  return tokens;
}
function toNum(v) {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v === null || v === void 0 || v === "") return Number.NaN;
  return Number(v);
}
function evaluateExpr(expression, scope = {}) {
  if (typeof expression !== "string" || !expression.trim()) {
    throw new Error("Empty expression");
  }
  const tokens = tokenize(expression);
  let pos = 0;
  let depth = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const matchOp = (op) => {
    const t = peek();
    if (t && t.type === "op" && t.value === op) {
      pos++;
      return true;
    }
    return false;
  };
  const enter = () => {
    depth++;
    if (depth > MAX_DEPTH) throw new Error("Expression nesting too deep");
  };
  const leave = () => {
    depth--;
  };
  function parseTernary() {
    const cond = parseOr();
    if (matchOp("?")) {
      const whenTrue = parseTernary();
      if (!matchOp(":")) throw new Error('Expected ":" in ternary expression');
      const whenFalse = parseTernary();
      return cond ? whenTrue : whenFalse;
    }
    return cond;
  }
  function parseOr() {
    let left = parseAnd();
    while (matchOp("||")) {
      const right = parseAnd();
      left = Boolean(left) || Boolean(right);
    }
    return left;
  }
  function parseAnd() {
    let left = parseEquality();
    while (matchOp("&&")) {
      const right = parseEquality();
      left = Boolean(left) && Boolean(right);
    }
    return left;
  }
  function parseEquality() {
    let left = parseComparison();
    while (true) {
      if (matchOp("==")) {
        const right = parseComparison();
        left = left === right || typeof left === "number" && typeof right === "number" && Math.abs(left - right) < 1e-12;
      } else if (matchOp("!=")) {
        const right = parseComparison();
        left = !(left === right || typeof left === "number" && typeof right === "number" && Math.abs(left - right) < 1e-12);
      } else {
        break;
      }
    }
    return left;
  }
  function parseComparison() {
    let left = parseAdditive();
    while (true) {
      if (matchOp("<")) left = toNum(left) < toNum(parseAdditive());
      else if (matchOp("<=")) left = toNum(left) <= toNum(parseAdditive());
      else if (matchOp(">")) left = toNum(left) > toNum(parseAdditive());
      else if (matchOp(">=")) left = toNum(left) >= toNum(parseAdditive());
      else break;
    }
    return left;
  }
  function parseAdditive() {
    let left = parseMultiplicative();
    while (true) {
      if (matchOp("+")) {
        const right = parseMultiplicative();
        left = typeof left === "string" || typeof right === "string" ? String(left) + String(right) : toNum(left) + toNum(right);
      } else if (matchOp("-")) {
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
      if (matchOp("*")) {
        left = toNum(left) * toNum(parsePower());
      } else if (matchOp("/")) {
        left = toNum(left) / toNum(parsePower());
      } else if (matchOp("%")) {
        left = toNum(left) % toNum(parsePower());
      } else {
        break;
      }
    }
    return left;
  }
  function parsePower() {
    const base = parseUnary();
    if (matchOp("^")) {
      const exp = parsePower();
      return Math.pow(toNum(base), toNum(exp));
    }
    return base;
  }
  function parseUnary() {
    if (matchOp("-")) return -toNum(parseUnary());
    if (matchOp("+")) return toNum(parseUnary());
    if (matchOp("!")) return !parseUnary();
    return parsePrimary();
  }
  function parsePrimary() {
    const t = peek();
    if (!t) throw new Error("Unexpected end of expression");
    if (t.type === "num" || t.type === "str" || t.type === "bool") {
      next();
      return t.value;
    }
    if (t.type === "op" && t.value === "(") {
      next();
      enter();
      const val = parseTernary();
      leave();
      if (!matchOp(")")) throw new Error('Expected ")"');
      return val;
    }
    if (t.type === "id") {
      next();
      const name = t.value;
      if (matchOp("(")) {
        const fn = Object.prototype.hasOwnProperty.call(SAFE_FUNCS, name) ? SAFE_FUNCS[name] : null;
        if (!fn) throw new Error(`Unknown function "${name}"`);
        enter();
        const args = [];
        if (!matchOp(")")) {
          do {
            args.push(parseTernary());
          } while (matchOp(","));
          if (!matchOp(")")) throw new Error(`Expected ")" after arguments of ${name}`);
        }
        leave();
        return fn(...args);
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
  return result;
}

// src/shared/calculator.js
function safeEval(expr, scope, fallback = Number.NaN) {
  if (!expr) return fallback;
  try {
    return evaluateExpr(expr, scope);
  } catch {
    return fallback;
  }
}
function resolveCalculatorState(inputs, overrides = {}) {
  const state = {};
  for (const inp of inputs) {
    if (Object.prototype.hasOwnProperty.call(overrides, inp.id)) {
      state[inp.id] = overrides[inp.id];
    } else if (inp.type === "toggle") {
      state[inp.id] = Boolean(inp.default);
    } else if (inp.type === "select") {
      const first = inp.options?.[0]?.value ?? 0;
      state[inp.id] = inp.default !== void 0 ? inp.default : first;
    } else {
      state[inp.id] = inp.default !== void 0 ? Number(inp.default) : Number(inp.min ?? 0);
    }
  }
  return state;
}
function computeCalculatorOutputs(outputs, state) {
  const scope = { ...state };
  const rawItems = outputs.map((out) => {
    const raw = safeEval(out.formula, scope, Number.NaN);
    scope[out.id] = raw;
    return { out, raw };
  });
  const finiteAbs = rawItems.filter((item) => typeof item.raw === "number" && Number.isFinite(item.raw)).map((item) => Math.abs(item.raw));
  const maxAbs = Math.max(...finiteAbs, 1);
  const hasFiniteBars = rawItems.length >= 2 && finiteAbs.length > 0;
  const computed = rawItems.map(({ out, raw }) => ({
    out,
    id: out.id,
    label: out.label,
    raw,
    display: formatNumber(raw, out.decimals, out.prefix || "", out.suffix || ""),
    isHighlight: out.highlightWhen ? Boolean(safeEval(out.highlightWhen, scope, false)) : false,
    pct: hasFiniteBars && typeof raw === "number" && Number.isFinite(raw) ? Math.max(4, Math.min(100, Math.round(Math.abs(raw) / maxAbs * 100))) : null
  }));
  return { scope, computed, maxAbs };
}

// src/client/components/CalculatorCard.jsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function CalculatorCard({ data, streaming, inputActions }) {
  const inputs = Array.isArray(data?.inputs) ? data.inputs.filter((i) => i && typeof i === "object" && i.id && i.label) : [];
  const outputs = Array.isArray(data?.outputs) ? data.outputs.filter((o) => o && typeof o === "object" && o.id && o.label && o.formula) : [];
  const [overrides, setOverrides] = (0, import_react3.useState)({});
  const [selectedId, setSelectedId] = (0, import_react3.useState)(null);
  const state = resolveCalculatorState(inputs, overrides);
  const { computed } = computeCalculatorOutputs(outputs, state);
  const effectiveSelected = computed.find((c) => c.id === selectedId)?.id || computed[0]?.id || "";
  const paramsText = inputs.map((inp) => {
    if (inp.type === "toggle") return `${inp.label}:${state[inp.id] ? "\u5F00" : "\u5173"}`;
    if (inp.type === "select") {
      const hit = (inp.options || []).find((o) => o.value === state[inp.id]);
      return `${inp.label}:${hit ? hit.label : state[inp.id]}`;
    }
    return `${inp.label}:${state[inp.id]}${inp.unit || ""}`;
  }).join(" \xB7 ");
  const resultsText = computed.map((c) => `${c.label}=${c.display}`).join("\uFF0C");
  const selItem = computed.find((c) => c.id === effectiveSelected);
  const summaryText = selItem ? `${paramsText}${paramsText ? " \xB7 " : ""}\u5DF2\u9009 ${selItem.label} (${selItem.display})` : paramsText;
  const followUpText = resultsText ? `\u6309\u6211\u5728\u300C${data?.title || "\u53C2\u6570\u4F30\u7B97"}\u300D\u91CC\u8C03\u597D\u7684\u53C2\u6570\uFF08${paramsText}\uFF1B\u7ED3\u679C\uFF1A${resultsText}\uFF09\uFF0C\u8BF7\u7ED9\u51FA\u5177\u4F53\u5EFA\u8BAE\u3002` : "";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    WidgetShell,
    {
      title: data?.title || "\u53C2\u6570\u4F30\u7B97\u5668",
      subtitle: data?.subtitle,
      streaming,
      summaryText,
      followUpText,
      sendLabel: "\u5E26\u5165\u53C2\u6570\u7EE7\u7EED \u2192",
      inputActions,
      children: [
        inputs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-controls", children: inputs.map((inp) => {
          if (inp.type === "toggle") {
            const on = Boolean(state[inp.id]);
            return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-control-item", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-toggle-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-control-label", children: inp.label }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  className: `diui-toggle${on ? " is-on" : ""}`,
                  onClick: () => setOverrides((prev) => ({ ...prev, [inp.id]: !on })),
                  children: on ? inp.onLabel || "\u5DF2\u5F00\u542F" : inp.offLabel || "\u672A\u5F00\u542F"
                }
              )
            ] }) }, inp.id);
          }
          if (inp.type === "select") {
            const opts = Array.isArray(inp.options) ? inp.options : [];
            return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-control-item", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-control-label", children: inp.label }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-chips", children: opts.map((o, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  className: `diui-chip${state[inp.id] === o.value ? " is-active" : ""}`,
                  onClick: () => setOverrides((prev) => ({ ...prev, [inp.id]: o.value })),
                  children: o.label
                },
                `${o.value}-${idx}`
              )) })
            ] }, inp.id);
          }
          const min = Number(inp.min ?? 0);
          const max = Number(inp.max ?? 100);
          const step = inp.step ?? 1;
          const pct = max > min ? Math.max(0, Math.min(100, (Number(state[inp.id]) - min) / (max - min) * 100)) : 0;
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-control-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-control-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-control-label", children: inp.label }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "diui-control-val", children: [
                state[inp.id],
                inp.unit ? ` ${inp.unit}` : ""
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "range",
                className: "diui-slider",
                min,
                max,
                step,
                value: state[inp.id],
                style: { "--pct": `${pct}%` },
                onChange: (e) => setOverrides((prev) => ({ ...prev, [inp.id]: Number(e.target.value) }))
              }
            )
          ] }, inp.id);
        }) }) : null,
        computed.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: gridColsClass(computed.length), children: computed.map((item) => {
          const isHighlight = item.isHighlight;
          const isSel = item.id === effectiveSelected;
          const pct = item.pct;
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              className: `diui-card${isSel ? " is-selected" : ""}`,
              onClick: () => setSelectedId(item.id),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-card-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-card-title", children: item.label }),
                  isHighlight ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-pill diui-pill-success", children: item.out.highlightLabel || "\u63A8\u8350" }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-metric-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-metric-big", children: item.display }),
                  item.out.note ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diui-metric-unit", children: item.out.note }) : null
                ] }),
                pct !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-bar-track", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "div",
                  {
                    className: `diui-bar-fill${isHighlight ? " is-success" : ""}`,
                    style: { width: `${pct}%` }
                  }
                ) }) : null,
                item.out.tags?.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-pills", children: item.out.tags.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: pillToneClass(t.tone), children: t.text }, idx)) }) : null
              ]
            },
            item.id
          );
        }) }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diui-skeleton", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-skeleton-card" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diui-skeleton-card" })
        ] })
      ]
    }
  );
}

// src/client/components/ChecklistCard.jsx
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime4 = require("react/jsx-runtime");
function ChecklistCard({ data, streaming, inputActions }) {
  const items = Array.isArray(data?.items) ? data.items.filter((i) => i && typeof i === "object" && i.title) : [];
  const [checkedMap, setCheckedMap] = (0, import_react4.useState)({});
  const [copiedId, setCopiedId] = (0, import_react4.useState)(null);
  const isItemDone = (item, idx) => {
    const key = item.id || String(idx);
    if (Object.prototype.hasOwnProperty.call(checkedMap, key)) return checkedMap[key];
    return Boolean(item.checked);
  };
  const doneCount = items.filter((item, idx) => isItemDone(item, idx)).length;
  const pct = items.length > 0 ? Math.round(doneCount / items.length * 100) : 0;
  const remaining = items.filter((item, idx) => !isItemDone(item, idx)).map((i) => i.title);
  const summaryText = items.length === 0 ? "\u7B49\u5F85\u6E05\u5355\u9879\u2026" : doneCount === items.length ? `\u5168\u90E8 ${items.length} \u9879\u5DF2\u5B8C\u6210` : `\u5DF2\u5B8C\u6210 ${doneCount} / ${items.length} \u9879 \xB7 \u5269\u4F59 ${items.length - doneCount} \u9879`;
  const followUpText = items.length ? remaining.length > 0 ? `\u6211\u5728\u300C${data?.title || "\u6267\u884C\u6E05\u5355"}\u300D\u5DF2\u5B8C\u6210 ${doneCount}/${items.length} \u9879\uFF0C\u8FD8\u5269\uFF1A${remaining.join("\u3001")}\u3002\u8BF7\u91CD\u70B9\u534F\u52A9\u5904\u7406\u5269\u4F59\u9879\u3002` : `\u300C${data?.title || "\u6267\u884C\u6E05\u5355"}\u300D\u7684 ${items.length} \u9879\u5DF2\u5168\u90E8\u5B8C\u6210\uFF0C\u8BF7\u7ED9\u51FA\u9A8C\u8BC1\u65B9\u6CD5\u6216\u4E0B\u4E00\u6B65\u5EFA\u8BAE\u3002` : "";
  const headerRight = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: doneCount === items.length && items.length > 0 ? "diui-pill diui-pill-success" : "diui-pill diui-pill-primary", children: [
    doneCount,
    " / ",
    items.length
  ] });
  async function handleCopy(e, key, cmd) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => prev === key ? null : prev), 1500);
    } catch {
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    WidgetShell,
    {
      title: data?.title || "\u6267\u884C\u6E05\u5355",
      subtitle: data?.subtitle,
      streaming,
      headerRight,
      summaryText,
      followUpText,
      sendLabel: "\u53CD\u9988\u8FDB\u5EA6\u7EE7\u7EED \u2192",
      inputActions,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "diui-bar-track", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "diui-bar-fill is-success", style: { width: `${pct}%` } }) }),
        items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "diui-checklist", children: items.map((item, idx) => {
          const key = item.id || String(idx);
          const done = isItemDone(item, idx);
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "div",
            {
              role: "checkbox",
              "aria-checked": done,
              tabIndex: 0,
              className: `diui-check-item${done ? " is-done" : ""}`,
              onClick: () => setCheckedMap((prev) => ({ ...prev, [key]: !done })),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setCheckedMap((prev) => ({ ...prev, [key]: !done }));
                }
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "diui-check-box", children: done ? "\u2713" : "" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "diui-check-body", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "diui-check-title-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "diui-check-title", children: item.title }),
                    item.tag ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: pillToneClass(item.tagTone), children: item.tag }) : null
                  ] }),
                  item.detail ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "diui-check-detail", children: item.detail }) : null,
                  item.command ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "diui-cmd-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { className: "diui-cmd", children: item.command }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "button",
                      {
                        type: "button",
                        className: `diui-copy-btn${copiedId === key ? " is-copied" : ""}`,
                        onClick: (e) => handleCopy(e, key, item.command),
                        children: copiedId === key ? "\u5DF2\u590D\u5236" : "\u590D\u5236"
                      }
                    )
                  ] }) : null
                ] })
              ]
            },
            key
          );
        }) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "diui-skeleton", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "diui-skeleton-card" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "diui-skeleton-card" })
        ] })
      ]
    }
  );
}

// src/client/components/MetricsCard.jsx
var import_react5 = __toESM(require("react"), 1);
var import_jsx_runtime5 = require("react/jsx-runtime");
function MetricsCard({ data, streaming, inputActions }) {
  const items = Array.isArray(data?.items) ? data.items.filter((i) => i && typeof i === "object" && i.label && Number.isFinite(Number(i.value))) : [];
  const unit = data?.unit || "";
  const decimals = data?.decimals;
  const lowerIsBetter = Boolean(data?.lowerIsBetter);
  const [sortMode, setSortMode] = (0, import_react5.useState)("default");
  const [selectedId, setSelectedId] = (0, import_react5.useState)(null);
  const vals = items.map((i) => Number(i.value));
  const maxVal = Math.max(...vals, 1);
  const bestVal = items.length >= 2 ? lowerIsBetter ? Math.min(...vals) : Math.max(...vals) : null;
  const sorted = [...items];
  if (sortMode === "asc") sorted.sort((a, b) => Number(a.value) - Number(b.value));
  else if (sortMode === "desc") sorted.sort((a, b) => Number(b.value) - Number(a.value));
  const effectiveSelected = items.find((i) => (i.id || i.label) === selectedId) || items[0] || null;
  const selDisplay = effectiveSelected ? effectiveSelected.displayValue || formatNumber(effectiveSelected.value, decimals, "", unit) : "";
  const headerRight = items.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "diui-chips", children: [
    { id: "default", label: "\u9ED8\u8BA4" },
    { id: "asc", label: "\u5347\u5E8F" },
    { id: "desc", label: "\u964D\u5E8F" }
  ].map((m) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "button",
    {
      type: "button",
      className: `diui-chip${sortMode === m.id ? " is-active" : ""}`,
      onClick: () => setSortMode(m.id),
      children: m.label
    },
    m.id
  )) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    WidgetShell,
    {
      title: data?.title || "\u6307\u6807\u5BF9\u6BD4",
      subtitle: data?.subtitle,
      streaming,
      headerRight,
      summaryText: effectiveSelected ? `\u5DF2\u9009\uFF1A${effectiveSelected.label} (${selDisplay})` : "",
      followUpText: effectiveSelected ? `\u9488\u5BF9\u300C${data?.title || "\u6307\u6807\u5BF9\u6BD4"}\u300D\u4E2D\u7684\u300C${effectiveSelected.label}\u300D(${selDisplay})\uFF0C\u8BF7\u5206\u6790\u539F\u56E0\u5E76\u7ED9\u51FA\u4F18\u5316\u5EFA\u8BAE\u3002` : "",
      sendLabel: "\u5206\u6790\u8BE5\u6307\u6807 \u2192",
      inputActions,
      children: sorted.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "diui-metrics", children: sorted.map((item, idx) => {
        const key = item.id || item.label || String(idx);
        const numVal = Number(item.value);
        const isBest = bestVal !== null && numVal === bestVal;
        const isSel = effectiveSelected && (effectiveSelected.id || effectiveSelected.label) === key;
        const pct = Math.max(4, Math.min(100, Math.round(Math.max(0, numVal) / maxVal * 100)));
        const displayVal = item.displayValue || formatNumber(numVal, decimals, "", unit);
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: `diui-metric-item${isSel ? " is-selected" : ""}`,
            onClick: () => setSelectedId(key),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "diui-metric-item-top", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "diui-metric-name-wrap", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "diui-metric-name", children: item.label }),
                  isBest ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "diui-pill diui-pill-success", children: lowerIsBetter ? "\u6700\u4F4E" : "\u6700\u4F18" }) : item.badge ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: pillToneClass(item.badgeTone), children: item.badge }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "diui-metric-value", children: displayVal })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "diui-bar-track", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "div",
                {
                  className: `diui-bar-fill${isBest ? " is-success" : isSel ? " is-primary" : ""}`,
                  style: { width: `${pct}%` }
                }
              ) }),
              item.note ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "diui-metric-note", children: item.note }) : null
            ]
          },
          key
        );
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "diui-skeleton", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "diui-skeleton-card" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "diui-skeleton-card" })
      ] })
    }
  );
}

// src/client/components/FlowDiagramCard.jsx
var import_react8 = __toESM(require("react"), 1);

// src/shared/flow-layout.js
function estimateTextWidth(str, fontSize = 13) {
  const s = String(str ?? "");
  let units = 0;
  for (const ch of s) {
    const code = ch.codePointAt(0) ?? 0;
    if (code > 11903 || code >= 65280 && code <= 65519) {
      units += 1;
    } else {
      units += 0.58;
    }
  }
  return units * fontSize;
}
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
function roundedOrthoPath(points, radius = 12) {
  if (points.length < 2) return "";
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }
  const cmds = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const d1x = curr.x - prev.x;
    const d1y = curr.y - prev.y;
    const d2x = next.x - curr.x;
    const d2y = next.y - curr.y;
    const len1 = Math.hypot(d1x, d1y);
    const len2 = Math.hypot(d2x, d2y);
    if (len1 < 1e-3 || len2 < 1e-3) continue;
    const r = Math.min(radius, len1 / 2, len2 / 2);
    const p1x = curr.x - d1x / len1 * r;
    const p1y = curr.y - d1y / len1 * r;
    const p2x = curr.x + d2x / len2 * r;
    const p2y = curr.y + d2y / len2 * r;
    cmds.push(`L ${p1x.toFixed(1)} ${p1y.toFixed(1)}`);
    cmds.push(`Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`);
  }
  const last = points[points.length - 1];
  cmds.push(`L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`);
  return cmds.join(" ");
}
function cubicPoint(p0, p1, p2, p3, t = 0.5) {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}
function computeFlowLayout({
  nodes: rawNodes = [],
  edges: rawEdges = [],
  groups: rawGroups = [],
  direction = "tb"
} = {}) {
  const nodes = [];
  const seenIds = /* @__PURE__ */ new Set();
  for (const n of Array.isArray(rawNodes) ? rawNodes : []) {
    if (!n || typeof n !== "object" || !n.id || !n.label) continue;
    const id = String(n.id);
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    nodes.push({
      id,
      label: String(n.label),
      sub: n.sub ? String(n.sub) : "",
      group: n.group ? String(n.group) : "",
      tone: n.tone ? String(n.tone) : "cool"
    });
  }
  if (nodes.length === 0) {
    return { width: 320, height: 120, nodes: [], groups: [], edges: [] };
  }
  const orderMap = /* @__PURE__ */ new Map();
  nodes.forEach((n, idx) => orderMap.set(n.id, idx));
  const validGroups = Array.isArray(rawGroups) ? rawGroups.filter((g) => g && typeof g === "object" && g.id && g.label).map((g) => ({ id: String(g.id), label: String(g.label) })) : [];
  const knownGroupIds = new Set(validGroups.map((g) => g.id));
  const edges = (Array.isArray(rawEdges) ? rawEdges : []).filter(
    (e) => e && typeof e === "object" && e.from !== void 0 && e.to !== void 0 && orderMap.has(String(e.from)) && orderMap.has(String(e.to))
  ).map((e, idx) => {
    const from = String(e.from);
    const to = String(e.to);
    const isBack = orderMap.get(to) <= orderMap.get(from);
    const label = e.label ? String(e.label) : "";
    return {
      id: `${from}->${to}#${idx}`,
      from,
      to,
      label,
      isBack
    };
  });
  const forwardEdges = edges.filter((e) => !e.isBack);
  const rankMap = /* @__PURE__ */ new Map();
  nodes.forEach((n) => rankMap.set(n.id, 0));
  if (forwardEdges.length > 0) {
    for (const n of nodes) {
      const uRank = rankMap.get(n.id);
      for (const e of forwardEdges) {
        if (e.from === n.id) {
          const nextRank = Math.max(rankMap.get(e.to), uRank + 1);
          rankMap.set(e.to, nextRank);
        }
      }
    }
    const hasEdge = /* @__PURE__ */ new Set();
    for (const e of edges) {
      hasEdge.add(e.from);
      hasEdge.add(e.to);
    }
    if (hasEdge.size < nodes.length) {
      let maxR = Math.max(...Array.from(rankMap.values()), 0);
      for (const n of nodes) {
        if (!hasEdge.has(n.id)) {
          maxR += 1;
          rankMap.set(n.id, maxR);
        }
      }
    }
  } else {
    nodes.forEach((n, idx) => rankMap.set(n.id, idx));
  }
  const layerMap = /* @__PURE__ */ new Map();
  for (const n of nodes) {
    const r = rankMap.get(n.id);
    if (!layerMap.has(r)) layerMap.set(r, []);
    layerMap.get(r).push(n);
  }
  const sortedRanks = Array.from(layerMap.keys()).sort((a, b) => a - b);
  const layers = sortedRanks.map((r, layerIdx) => {
    const items = layerMap.get(r);
    for (const n of items) n._rank = layerIdx;
    return items;
  });
  const hasSub = nodes.some((n) => n.sub.length > 0);
  const maxLayerSize = Math.max(...layers.map((l) => l.length), 1);
  const requestedLR = direction === "lr";
  const maxTitleW = Math.max(...nodes.map((n) => estimateTextWidth(n.label, 15)), 64);
  const maxSubW = hasSub ? Math.max(...nodes.map((n) => estimateTextWidth(n.sub, 12.5)), 44) : 0;
  const contentW = Math.max(maxTitleW, maxSubW) + 36;
  const nodeH = hasSub ? 66 : 52;
  const shiftAndBuild = (posNodes, grpBoxes, rtEdges, extra = {}) => {
    let bbMinX = Math.min(
      ...posNodes.map((n) => n.x),
      ...grpBoxes.map((g) => g.x)
    );
    let bbMaxX = Math.max(
      ...posNodes.map((n) => n.x + n.w),
      ...grpBoxes.map((g) => g.x + g.w)
    );
    let bbMinY = Math.min(
      ...posNodes.map((n) => n.y),
      ...grpBoxes.map((g) => g.y)
    );
    let bbMaxY = Math.max(
      ...posNodes.map((n) => n.y + n.h),
      ...grpBoxes.map((g) => g.y + g.h)
    );
    for (const re of rtEdges) {
      if (re.label) {
        const halfW = re.labelW / 2;
        const halfH = 13;
        bbMinX = Math.min(bbMinX, re.labelX - halfW);
        bbMaxX = Math.max(bbMaxX, re.labelX + halfW);
        bbMinY = Math.min(bbMinY, re.labelY - halfH);
        bbMaxY = Math.max(bbMaxY, re.labelY + halfH);
      }
      const nums = re.path.match(/-?\d+(?:\.\d+)?/g);
      if (nums) {
        for (let i = 0; i + 1 < nums.length; i += 2) {
          const px = Number(nums[i]);
          const py = Number(nums[i + 1]);
          if (Number.isFinite(px) && Number.isFinite(py)) {
            bbMinX = Math.min(bbMinX, px);
            bbMaxX = Math.max(bbMaxX, px);
            bbMinY = Math.min(bbMinY, py);
            bbMaxY = Math.max(bbMaxY, py);
          }
        }
      }
    }
    const margin = extra.margin ?? 18;
    const shiftX = Math.round(margin - bbMinX);
    const shiftY = Math.round(margin - bbMinY);
    const finalNodes = posNodes.map((n) => ({
      ...n,
      x: Number((n.x + shiftX).toFixed(1)),
      y: Number((n.y + shiftY).toFixed(1)),
      cx: Number((n.cx + shiftX).toFixed(1)),
      cy: Number((n.cy + shiftY).toFixed(1))
    }));
    const finalGroups = grpBoxes.map((g) => ({
      ...g,
      x: Number((g.x + shiftX).toFixed(1)),
      y: Number((g.y + shiftY).toFixed(1))
    }));
    const finalEdges = rtEdges.map((re) => {
      const shiftedPath = re.path.replace(
        /([MLQCT])\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)(?:\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?))?(?:\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?))?/g,
        (_, cmd, x1, y1, x2, y2, x3, y3) => {
          const pair = (x, y) => `${(Number(x) + shiftX).toFixed(1)} ${(Number(y) + shiftY).toFixed(1)}`;
          if (x3 !== void 0) return `${cmd} ${pair(x1, y1)}, ${pair(x2, y2)}, ${pair(x3, y3)}`;
          if (x2 !== void 0) return `${cmd} ${pair(x1, y1)} ${pair(x2, y2)}`;
          return `${cmd} ${pair(x1, y1)}`;
        }
      );
      return {
        ...re,
        path: shiftedPath,
        labelX: Number((re.labelX + shiftX).toFixed(1)),
        labelY: Number((re.labelY + shiftY).toFixed(1))
      };
    });
    const width = Math.ceil(bbMaxX - bbMinX + margin * 2);
    const height = Math.ceil(bbMaxY - bbMinY + margin * 2);
    const result = {
      width: Math.max(width, 200),
      height: Math.max(height, 100),
      nodes: finalNodes,
      groups: finalGroups,
      edges: finalEdges
    };
    if (extra.layoutMode) result.layoutMode = extra.layoutMode;
    return result;
  };
  if (requestedLR && validGroups.length === 0 && nodes.length === 4 && layers.length === 4 && maxLayerSize === 1) {
    const ordered = layers.map((l) => l[0]);
    const idToSlot = /* @__PURE__ */ new Map();
    ordered.forEach((n, idx) => idToSlot.set(n.id, idx));
    const maxHorizEdgeLabelW = edges.reduce((acc, e) => {
      const a = idToSlot.get(e.from);
      const b = idToSlot.get(e.to);
      const isHoriz = a === 0 && b === 1 || a === 1 && b === 0 || a === 2 && b === 3 || a === 3 && b === 2;
      if (!isHoriz || !e.label) return acc;
      return Math.max(acc, Math.round(estimateTextWidth(e.label, 12) + 20));
    }, 0);
    const nodeW2 = clamp(Math.round(contentW), 184, 224);
    const colGap = Math.max(96, maxHorizEdgeLabelW + 28);
    const rowGap = 74;
    const slotCoords = [
      { x: 0, y: 0, rank: 0 },
      { x: nodeW2 + colGap, y: 0, rank: 1 },
      { x: nodeW2 + colGap, y: nodeH + rowGap, rank: 2 },
      { x: 0, y: nodeH + rowGap, rank: 3 }
    ];
    const gridNodes = ordered.map((n, idx) => {
      const c = slotCoords[idx];
      return {
        id: n.id,
        label: n.label,
        sub: n.sub,
        group: n.group,
        tone: n.tone,
        rank: c.rank,
        x: c.x,
        y: c.y,
        w: nodeW2,
        h: nodeH,
        cx: c.x + nodeW2 / 2,
        cy: c.y + nodeH / 2
      };
    });
    const gridById = new Map(gridNodes.map((n) => [n.id, n]));
    const gridEdges = edges.map((e) => {
      const from = gridById.get(e.from);
      const to = gridById.get(e.to);
      const fi = idToSlot.get(e.from);
      const ti = idToSlot.get(e.to);
      const labelW = e.label ? Math.round(estimateTextWidth(e.label, 12) + 20) : 0;
      let path = "";
      let labelX = 0;
      let labelY = 0;
      if (fi === 0 && ti === 1) {
        const x1 = from.x + from.w;
        const x2 = to.x - 5;
        const y = from.cy;
        path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
        labelX = (x1 + x2) / 2;
        labelY = y;
      } else if (fi === 1 && ti === 2) {
        const x = from.cx;
        const y1 = from.y + from.h;
        const y2 = to.y - 5;
        path = `M ${x.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = x;
        labelY = (y1 + y2) / 2;
      } else if (fi === 2 && ti === 3) {
        const x1 = from.x;
        const x2 = to.x + to.w + 5;
        const y = from.cy;
        path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
        labelX = (x1 + x2) / 2;
        labelY = y;
      } else if (fi === 3 && ti === 0) {
        const x = from.cx;
        const y1 = from.y;
        const y2 = to.y + to.h + 5;
        path = `M ${x.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = x;
        labelY = (y1 + y2) / 2;
      } else if (Math.abs(from.cy - to.cy) < 4) {
        const goRight = to.cx > from.cx;
        const x1 = goRight ? from.x + from.w : from.x;
        const x2 = goRight ? to.x - 5 : to.x + to.w + 5;
        const y = from.cy;
        path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
        labelX = (x1 + x2) / 2;
        labelY = y;
      } else if (Math.abs(from.cx - to.cx) < 4) {
        const goDown = to.cy > from.cy;
        const x = from.cx;
        const y1 = goDown ? from.y + from.h : from.y;
        const y2 = goDown ? to.y - 5 : to.y + to.h + 5;
        path = `M ${x.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = x;
        labelY = (y1 + y2) / 2;
      } else {
        const goDown = to.cy > from.cy;
        const x1 = from.cx;
        const y1 = goDown ? from.y + from.h : from.y;
        const x2 = to.cx;
        const y2 = goDown ? to.y - 5 : to.y + to.h + 5;
        const midY = (y1 + y2) / 2;
        path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        labelX = cubicPoint(x1, x1, x2, x2, 0.5);
        labelY = cubicPoint(y1, midY, midY, y2, 0.5);
      }
      return {
        id: e.id,
        from: e.from,
        to: e.to,
        label: e.label,
        isBack: e.isBack,
        path,
        labelX: Number(labelX.toFixed(1)),
        labelY: Number(labelY.toFixed(1)),
        labelW
      };
    });
    return shiftAndBuild(gridNodes, [], gridEdges, { margin: 20, layoutMode: "grid-2x2" });
  }
  const hasBackEdge = edges.some((e) => e.isBack);
  if (!hasBackEdge && nodes.length >= 4 && nodes.length <= 6 && layers.length === nodes.length && maxLayerSize === 1) {
    const ordered = layers.map((l) => l[0]);
    let row1 = null;
    let row2 = null;
    let rowGroups = null;
    if (validGroups.length === 0) {
      const splitIdx = Math.ceil(ordered.length / 2);
      row1 = ordered.slice(0, splitIdx);
      row2 = ordered.slice(splitIdx);
      rowGroups = [];
    } else if (validGroups.length === 2) {
      const g0 = ordered[0].group;
      const g1 = ordered[ordered.length - 1].group;
      if (g0 && g1 && g0 !== g1 && knownGroupIds.has(g0) && knownGroupIds.has(g1)) {
        const firstSwitch = ordered.findIndex((n) => n.group !== g0);
        if (firstSwitch >= 1 && firstSwitch <= 3 && ordered.length - firstSwitch >= 1 && ordered.length - firstSwitch <= 3 && ordered.slice(firstSwitch).every((n) => n.group === g1)) {
          row1 = ordered.slice(0, firstSwitch);
          row2 = ordered.slice(firstSwitch);
          const gMeta0 = validGroups.find((g) => g.id === g0);
          const gMeta1 = validGroups.find((g) => g.id === g1);
          rowGroups = [
            { meta: gMeta0, members: row1 },
            { meta: gMeta1, members: row2 }
          ];
        }
      }
    }
    if (row1 && row2) {
      const rowOfId = /* @__PURE__ */ new Map();
      const idxInRowOfId = /* @__PURE__ */ new Map();
      row1.forEach((n, i) => {
        rowOfId.set(n.id, 0);
        idxInRowOfId.set(n.id, i);
      });
      row2.forEach((n, i) => {
        rowOfId.set(n.id, 1);
        idxInRowOfId.set(n.id, i);
      });
      const maxCols = Math.max(row1.length, row2.length);
      const wrapNodeW = maxCols === 3 ? clamp(Math.round(contentW), 178, 206) : clamp(Math.round(contentW), 210, 268);
      const wrapNodeH = hasSub ? 64 : 50;
      const maxSameRowLabelW = edges.reduce((acc, e) => {
        if (rowOfId.get(e.from) !== rowOfId.get(e.to) || !e.label) return acc;
        return Math.max(acc, Math.round(estimateTextWidth(e.label, 12) + 20));
      }, 0);
      const colGap = maxCols === 3 ? clamp(Math.max(44, maxSameRowLabelW + 18), 44, 72) : clamp(Math.max(60, maxSameRowLabelW + 20), 60, 96);
      const totalW = maxCols * wrapNodeW + (maxCols - 1) * colGap;
      const isGroupedRows = rowGroups.length === 2;
      const gPadX = 18;
      const gPadTop = 30;
      const gPadBottom = 14;
      const row1Y = isGroupedRows ? gPadTop : 0;
      const gutter = isGroupedRows ? 44 : 54;
      const row2Y = isGroupedRows ? row1Y + wrapNodeH + gPadBottom + gutter + gPadTop : row1Y + wrapNodeH + gutter;
      const midY = isGroupedRows ? row1Y + wrapNodeH + gPadBottom + gutter / 2 : row1Y + wrapNodeH + gutter / 2;
      const wrapNodes = [];
      const wrapById = /* @__PURE__ */ new Map();
      const placeRow = (rowItems, y, rankOffset) => {
        const rw = rowItems.length * wrapNodeW + (rowItems.length - 1) * colGap;
        let cx = (totalW - rw) / 2;
        rowItems.forEach((n, i) => {
          const pn = {
            id: n.id,
            label: n.label,
            sub: n.sub,
            group: n.group,
            tone: n.tone,
            rank: rankOffset + i,
            x: cx,
            y,
            w: wrapNodeW,
            h: wrapNodeH,
            cx: cx + wrapNodeW / 2,
            cy: y + wrapNodeH / 2
          };
          wrapNodes.push(pn);
          wrapById.set(pn.id, pn);
          cx += wrapNodeW + colGap;
        });
      };
      placeRow(row1, row1Y, 0);
      placeRow(row2, row2Y, row1.length);
      const wrapGroupBoxes = isGroupedRows ? rowGroups.map(({ meta, members }) => {
        const pMembers = members.map((m) => wrapById.get(m.id));
        const minX = Math.min(...pMembers.map((m) => m.x));
        const maxX = Math.max(...pMembers.map((m) => m.x + m.w));
        const minY = Math.min(...pMembers.map((m) => m.y));
        const maxY = Math.max(...pMembers.map((m) => m.y + m.h));
        const labelW = Math.max(estimateTextWidth(meta.label, 12) + 18, 48);
        const boxW = Math.max(maxX - minX + gPadX * 2, labelW + 16);
        return {
          id: meta.id,
          label: meta.label,
          x: minX - gPadX,
          y: minY - gPadTop,
          w: boxW,
          h: maxY - minY + gPadTop + gPadBottom,
          labelW
        };
      }) : [];
      let skipCount = 0;
      const wrapEdges = edges.map((e) => {
        const from = wrapById.get(e.from);
        const to = wrapById.get(e.to);
        const fr = rowOfId.get(e.from);
        const tr = rowOfId.get(e.to);
        const fi = idxInRowOfId.get(e.from);
        const ti = idxInRowOfId.get(e.to);
        const labelW = e.label ? Math.round(estimateTextWidth(e.label, 12) + 20) : 0;
        let path = "";
        let labelX = 0;
        let labelY = 0;
        if (fr === tr && ti === fi + 1) {
          const x1 = from.x + from.w;
          const x2 = to.x - 5;
          const y = from.cy;
          path = `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
          labelX = (x1 + x2) / 2;
          labelY = y;
        } else if (fr === 0 && tr === 1) {
          const x1 = from.cx;
          const y1 = from.y + from.h;
          const x2 = to.cx;
          const y2 = to.y - 5;
          if (Math.abs(x1 - x2) < 4) {
            path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
            labelX = x1;
            labelY = midY;
          } else {
            const pts = [
              { x: x1, y: y1 },
              { x: x1, y: midY },
              { x: x2, y: midY },
              { x: x2, y: y2 }
            ];
            path = roundedOrthoPath(pts, 12);
            labelX = (x1 + x2) / 2;
            labelY = midY;
          }
        } else if (fr === tr) {
          const laneOffset = 22 + skipCount * 18;
          skipCount += 1;
          const laneY = fr === 0 ? from.y - laneOffset : from.y + from.h + laneOffset;
          const yEdge = fr === 0 ? from.y : from.y + from.h;
          const yEnd = fr === 0 ? to.y - 5 : to.y + to.h + 5;
          const pts = [
            { x: from.cx, y: yEdge },
            { x: from.cx, y: laneY },
            { x: to.cx, y: laneY },
            { x: to.cx, y: yEnd }
          ];
          path = roundedOrthoPath(pts, 10);
          labelX = (from.cx + to.cx) / 2;
          labelY = laneY;
        } else {
          const midX = (from.cx + to.cx) / 2;
          path = `M ${from.cx.toFixed(1)} ${(from.y + from.h).toFixed(1)} C ${midX.toFixed(1)} ${midY.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}, ${to.cx.toFixed(1)} ${(to.y - 5).toFixed(1)}`;
          labelX = midX;
          labelY = midY;
        }
        return {
          id: e.id,
          from: e.from,
          to: e.to,
          label: e.label,
          isBack: e.isBack,
          path,
          labelX: Number(labelX.toFixed(1)),
          labelY: Number(labelY.toFixed(1)),
          labelW
        };
      });
      return shiftAndBuild(wrapNodes, wrapGroupBoxes, wrapEdges, {
        margin: 18,
        layoutMode: "wrapped-rows"
      });
    }
  }
  const isLR = requestedLR && layers.length < 4;
  const maxForwardLabelW = edges.filter((e) => !e.isBack && e.label).reduce((acc, e) => Math.max(acc, Math.round(estimateTextWidth(e.label, 12) + 20)), 0);
  const nodeW = isLR ? clamp(Math.round(contentW), 164, 206) : maxLayerSize === 1 ? clamp(Math.round(contentW), 240, 340) : clamp(Math.round(contentW), 192, maxLayerSize >= 3 ? 196 : 256);
  const padOuter = 24;
  const positionedNodes = [];
  const nodeById = /* @__PURE__ */ new Map();
  const primaryGroupOfLayer = (layer) => {
    for (const n of layer) {
      if (n.group && knownGroupIds.has(n.group)) return n.group;
    }
    return "";
  };
  if (!isLR) {
    const colGap = 28;
    const rowGap = 48;
    const groupSwitchGap = 28;
    const maxLayerW = maxLayerSize * nodeW + (maxLayerSize - 1) * colGap;
    const centerX = padOuter + maxLayerW / 2;
    let curY = padOuter;
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      if (li > 0) {
        const prevG = primaryGroupOfLayer(layers[li - 1]);
        const curG = primaryGroupOfLayer(layer);
        curY += nodeH + rowGap + (prevG !== curG && (prevG || curG) ? groupSwitchGap : 0);
      } else if (primaryGroupOfLayer(layer)) {
        curY += 20;
      }
      const layerW = layer.length * nodeW + (layer.length - 1) * colGap;
      let curX = centerX - layerW / 2;
      for (const n of layer) {
        const pn = {
          id: n.id,
          label: n.label,
          sub: n.sub,
          group: n.group,
          tone: n.tone,
          rank: li,
          x: curX,
          y: curY,
          w: nodeW,
          h: nodeH,
          cx: curX + nodeW / 2,
          cy: curY + nodeH / 2
        };
        positionedNodes.push(pn);
        nodeById.set(pn.id, pn);
        curX += nodeW + colGap;
      }
    }
  } else {
    const colGap = Math.max(88, maxForwardLabelW + 24);
    const rowGap = 24;
    const groupSwitchGap = 32;
    const maxLayerH = maxLayerSize * nodeH + (maxLayerSize - 1) * rowGap;
    const centerY = padOuter + 24 + maxLayerH / 2;
    let curX = padOuter;
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      if (li > 0) {
        const prevG = primaryGroupOfLayer(layers[li - 1]);
        const curG = primaryGroupOfLayer(layer);
        curX += nodeW + colGap + (prevG !== curG && (prevG || curG) ? groupSwitchGap : 0);
      } else if (primaryGroupOfLayer(layer)) {
        curX += 14;
      }
      const layerH = layer.length * nodeH + (layer.length - 1) * rowGap;
      let curY = centerY - layerH / 2;
      for (const n of layer) {
        const pn = {
          id: n.id,
          label: n.label,
          sub: n.sub,
          group: n.group,
          tone: n.tone,
          rank: li,
          x: curX,
          y: curY,
          w: nodeW,
          h: nodeH,
          cx: curX + nodeW / 2,
          cy: curY + nodeH / 2
        };
        positionedNodes.push(pn);
        nodeById.set(pn.id, pn);
        curY += nodeH + rowGap;
      }
    }
  }
  const groupBoxes = [];
  for (const g of validGroups) {
    const members = positionedNodes.filter((n) => n.group === g.id);
    if (members.length === 0) continue;
    const minX = Math.min(...members.map((m) => m.x));
    const maxX = Math.max(...members.map((m) => m.x + m.w));
    const minY = Math.min(...members.map((m) => m.y));
    const maxY = Math.max(...members.map((m) => m.y + m.h));
    const gPadX = isLR ? 18 : 22;
    const gPadTop = isLR ? 30 : 32;
    const gPadBottom = 16;
    const labelW = Math.max(estimateTextWidth(g.label, 12) + 18, 48);
    const boxW = Math.max(maxX - minX + gPadX * 2, labelW + 16);
    const boxX = minX - gPadX;
    groupBoxes.push({
      id: g.id,
      label: g.label,
      x: boxX,
      y: minY - gPadTop,
      w: boxW,
      h: maxY - minY + gPadTop + gPadBottom,
      labelW
    });
  }
  const allMinX = Math.min(
    ...positionedNodes.map((n) => n.x),
    ...groupBoxes.map((g) => g.x)
  );
  const allMaxX = Math.max(
    ...positionedNodes.map((n) => n.x + n.w),
    ...groupBoxes.map((g) => g.x + g.w)
  );
  const allMinY = Math.min(
    ...positionedNodes.map((n) => n.y),
    ...groupBoxes.map((g) => g.y)
  );
  const allMaxY = Math.max(
    ...positionedNodes.map((n) => n.y + n.h),
    ...groupBoxes.map((g) => g.y + g.h)
  );
  const routedEdges = [];
  let backIdx = 0;
  let skipIdx = 0;
  for (const e of edges) {
    const from = nodeById.get(e.from);
    const to = nodeById.get(e.to);
    const labelW = e.label ? Math.round(estimateTextWidth(e.label, 12) + 20) : 0;
    let path = "";
    let labelX = 0;
    let labelY = 0;
    if (!isLR) {
      if (e.isBack) {
        const laneX = allMaxX + 44 + backIdx * 34;
        backIdx += 1;
        const pts = [
          { x: from.x + from.w, y: from.cy },
          { x: laneX, y: from.cy },
          { x: laneX, y: to.cy },
          { x: to.x + to.w + 6, y: to.cy }
        ];
        path = roundedOrthoPath(pts, 14);
        labelX = laneX;
        labelY = (from.cy + to.cy) / 2;
      } else {
        const x1 = from.cx;
        const y1 = from.y + from.h;
        const x2 = to.cx;
        const y2 = to.y - 5;
        if (to.rank === from.rank + 1 && Math.abs(x1 - x2) < 4) {
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = x1;
          labelY = (y1 + y2) / 2;
        } else if (to.rank > from.rank + 1 && Math.abs(x1 - x2) < 4) {
          const laneX = allMinX - 32 - skipIdx * 24;
          skipIdx += 1;
          const pts = [
            { x: from.x, y: from.cy },
            { x: laneX, y: from.cy },
            { x: laneX, y: to.cy },
            { x: to.x - 6, y: to.cy }
          ];
          path = roundedOrthoPath(pts, 14);
          labelX = laneX;
          labelY = (from.cy + to.cy) / 2;
        } else {
          const midY = (y1 + y2) / 2;
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = cubicPoint(x1, x1, x2, x2, 0.5);
          labelY = cubicPoint(y1, midY, midY, y2, 0.5);
        }
      }
    } else {
      if (e.isBack) {
        const laneY = allMaxY + 42 + backIdx * 32;
        backIdx += 1;
        const pts = [
          { x: from.cx, y: from.y + from.h },
          { x: from.cx, y: laneY },
          { x: to.cx, y: laneY },
          { x: to.cx, y: to.y + to.h + 6 }
        ];
        path = roundedOrthoPath(pts, 14);
        labelX = (from.cx + to.cx) / 2;
        labelY = laneY;
      } else {
        const x1 = from.x + from.w;
        const y1 = from.cy;
        const x2 = to.x - 5;
        const y2 = to.cy;
        if (to.rank === from.rank + 1 && Math.abs(y1 - y2) < 4) {
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = (x1 + x2) / 2;
          labelY = y1;
        } else if (to.rank > from.rank + 1 && Math.abs(y1 - y2) < 4) {
          const laneY = allMinY - 30 - skipIdx * 24;
          skipIdx += 1;
          const pts = [
            { x: from.cx, y: from.y },
            { x: from.cx, y: laneY },
            { x: to.cx, y: laneY },
            { x: to.cx, y: to.y - 6 }
          ];
          path = roundedOrthoPath(pts, 14);
          labelX = (from.cx + to.cx) / 2;
          labelY = laneY;
        } else {
          const midX = (x1 + x2) / 2;
          path = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${midX.toFixed(1)} ${y1.toFixed(1)}, ${midX.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          labelX = cubicPoint(x1, midX, midX, x2, 0.5);
          labelY = cubicPoint(y1, y1, y2, y2, 0.5);
        }
      }
    }
    routedEdges.push({
      id: e.id,
      from: e.from,
      to: e.to,
      label: e.label,
      isBack: e.isBack,
      path,
      labelX: Number(labelX.toFixed(1)),
      labelY: Number(labelY.toFixed(1)),
      labelW
    });
  }
  return shiftAndBuild(positionedNodes, groupBoxes, routedEdges, { margin: 18 });
}

// src/client/components/DiagramLightbox.jsx
var import_react7 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/skin.js
var import_react6 = require("react");
var DEFAULT_SKIN = "quiet";
var SKIN_STORAGE_KEY = "diui-skin";
var SKIN_EVENT_NAME = "diui-skin-change";
function normalizeSkin(value) {
  return value === "linear" ? "linear" : DEFAULT_SKIN;
}
function getStoredSkin() {
  try {
    if (typeof document !== "undefined") {
      const ds = document.documentElement?.dataset?.diuiSkin;
      if (ds === "quiet" || ds === "linear") return ds;
    }
    if (typeof localStorage !== "undefined") {
      const saved = localStorage.getItem(SKIN_STORAGE_KEY);
      if (saved === "quiet" || saved === "linear") return saved;
    }
  } catch {
  }
  return DEFAULT_SKIN;
}
function setGlobalSkin(nextSkin) {
  const next = normalizeSkin(nextSkin);
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(SKIN_STORAGE_KEY, next);
    }
  } catch {
  }
  try {
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.dataset.diuiSkin = next;
    }
    if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent(SKIN_EVENT_NAME, { detail: next }));
    }
  } catch {
  }
  return next;
}
function useDiuiSkin() {
  const [skin, setSkinState] = (0, import_react6.useState)(() => getStoredSkin());
  (0, import_react6.useEffect)(() => {
    if (typeof window === "undefined") return void 0;
    const onCustom = (e) => {
      setSkinState(normalizeSkin(e?.detail));
    };
    const onStorage = (e) => {
      if (e?.key === SKIN_STORAGE_KEY) {
        setSkinState(normalizeSkin(e.newValue));
      }
    };
    window.addEventListener(SKIN_EVENT_NAME, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(SKIN_EVENT_NAME, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  const setSkin = (0, import_react6.useCallback)((next) => {
    const normalized = setGlobalSkin(next);
    setSkinState(normalized);
  }, []);
  return [skin, setSkin];
}

// src/client/components/DiagramLightbox.jsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var LightboxPortalContext = (0, import_react7.createContext)(null);
var MIN_ZOOM = 0.75;
var MAX_ZOOM = 2.5;
var ZOOM_STEP = 0.25;
function DiagramLightbox({ open, title, subtitle, caption, onClose, children }) {
  const portalContainer = (0, import_react7.useContext)(LightboxPortalContext);
  const [skin] = useDiuiSkin();
  const [zoom, setZoom] = (0, import_react7.useState)(1);
  (0, import_react7.useEffect)(() => {
    if (!open) return void 0;
    setZoom(1);
    const prevOverflow = typeof document !== "undefined" ? document.body.style.overflow : "";
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden";
    }
    const handleKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      if (typeof document !== "undefined") {
        document.body.style.overflow = prevOverflow;
      }
    };
  }, [open, onClose]);
  const portalTarget = portalContainer || (typeof document !== "undefined" ? document.body : null);
  if (!open || !portalTarget) return null;
  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const zoomReset = () => setZoom(1);
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "div",
      {
        className: "diui-lightbox-backdrop",
        "data-diui-skin": portalContainer ? void 0 : skin,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": title || "\u653E\u5927\u9884\u89C8",
        onClick: () => onClose?.(),
        children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "diui-lightbox-dialog", onClick: (e) => e.stopPropagation(), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "diui-lightbox-header", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "diui-title-group", children: [
              title ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { className: "diui-title", children: title }) : null,
              subtitle ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "diui-subtitle", children: subtitle }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "diui-lightbox-tools", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  className: "diui-chip",
                  onClick: zoomOut,
                  disabled: zoom <= MIN_ZOOM,
                  "aria-label": "\u7F29\u5C0F",
                  children: "\u2212"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "diui-lightbox-zoom-val", children: [
                Math.round(zoom * 100),
                "%"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  className: "diui-chip",
                  onClick: zoomIn,
                  disabled: zoom >= MAX_ZOOM,
                  "aria-label": "\u653E\u5927",
                  children: "+"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "diui-chip", onClick: zoomReset, children: "\u9002\u5E94" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "button",
                {
                  type: "button",
                  className: "diui-chip diui-lightbox-close",
                  onClick: () => onClose?.(),
                  "aria-label": "\u5173\u95ED",
                  children: "\u2715"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "diui-lightbox-body", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "div",
            {
              className: "diui-lightbox-stage",
              style: { width: `${Math.round(zoom * 100)}%` },
              children
            }
          ) }),
          caption ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "diui-lightbox-caption", children: caption }) : null
        ] })
      }
    ),
    portalTarget
  );
}

// src/client/components/FlowDiagramCard.jsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var flowUidCounter = 0;
var TONE_CLASS = {
  cool: "diui-svg-tone-cool",
  warm: "diui-svg-tone-warm",
  hot: "diui-svg-tone-hot",
  ok: "diui-svg-tone-ok",
  ctrl: "diui-svg-tone-ctrl"
};
function truncateForWidth(str, maxWidth, fontSize) {
  const s = String(str ?? "");
  if (!s) return "";
  if (estimateTextWidth(s, fontSize) <= maxWidth) return s;
  let out = "";
  for (const ch of s) {
    if (estimateTextWidth(out + ch + "\u2026", fontSize) > maxWidth) break;
    out += ch;
  }
  return `${out}\u2026`;
}
function FlowDiagramCard({ data, streaming, inputActions }) {
  const uid = (0, import_react8.useRef)(null);
  if (uid.current === null) {
    flowUidCounter += 1;
    uid.current = `diui-f-${flowUidCounter}`;
  }
  const rawNodes = Array.isArray(data?.nodes) ? data.nodes : [];
  const rawEdges = Array.isArray(data?.edges) ? data.edges : [];
  const rawGroups = Array.isArray(data?.groups) ? data.groups : [];
  const direction = data?.direction === "lr" ? "lr" : "tb";
  const layout = (0, import_react8.useMemo)(
    () => computeFlowLayout({
      nodes: rawNodes,
      edges: rawEdges,
      groups: rawGroups,
      direction
    }),
    [rawNodes, rawEdges, rawGroups, direction]
  );
  const [focusId, setFocusId] = (0, import_react8.useState)(null);
  const [selectedId, setSelectedId] = (0, import_react8.useState)(null);
  const [playIdx, setPlayIdx] = (0, import_react8.useState)(null);
  const [playing, setPlaying] = (0, import_react8.useState)(false);
  const [lightboxOpen, setLightboxOpen] = (0, import_react8.useState)(false);
  const hasCycle = (0, import_react8.useMemo)(() => layout.edges.some((e) => e.isBack), [layout.edges]);
  const nodeCount = layout.nodes.length;
  (0, import_react8.useEffect)(() => {
    if (!playing || nodeCount < 2 || streaming) return void 0;
    const timer = setInterval(() => {
      setPlayIdx((prev) => {
        const cur = prev === null ? 0 : prev;
        const next = cur + 1;
        if (next >= nodeCount) {
          if (hasCycle) return 0;
          setPlaying(false);
          return cur;
        }
        return next;
      });
    }, 1700);
    return () => clearInterval(timer);
  }, [playing, nodeCount, hasCycle, streaming]);
  (0, import_react8.useEffect)(() => {
    if (playIdx !== null && playIdx >= nodeCount) {
      setPlayIdx(null);
      setPlaying(false);
    }
  }, [playIdx, nodeCount]);
  const walkNode = playIdx !== null ? layout.nodes[playIdx] || null : null;
  const activeId = focusId || (playing && walkNode ? walkNode.id : null) || selectedId || walkNode?.id || null;
  const connectedNodes = /* @__PURE__ */ new Set();
  const connectedEdgeIds = /* @__PURE__ */ new Set();
  if (activeId) {
    connectedNodes.add(activeId);
    for (const edge of layout.edges) {
      if (playing && walkNode && !focusId) {
        if (edge.from === activeId) {
          connectedEdgeIds.add(edge.id);
          connectedNodes.add(edge.to);
        }
      } else if (edge.from === activeId || edge.to === activeId) {
        connectedEdgeIds.add(edge.id);
        connectedNodes.add(edge.from);
        connectedNodes.add(edge.to);
      }
    }
  }
  const selectedNode = layout.nodes.find((n) => n.id === selectedId) || walkNode || null;
  function togglePlay() {
    if (nodeCount < 2 || streaming) return;
    if (playing) {
      setPlaying(false);
      return;
    }
    setSelectedId(null);
    setPlayIdx((prev) => prev === null || prev >= nodeCount - 1 ? 0 : prev);
    setPlaying(true);
  }
  function resetWalk() {
    setPlaying(false);
    setPlayIdx(null);
    setSelectedId(null);
    setFocusId(null);
  }
  function handleNodeClick(id) {
    setPlaying(false);
    setPlayIdx(null);
    setSelectedId((prev) => prev === id ? null : id);
  }
  function renderSvg(idSuffix = "") {
    const arrowId = `${uid.current}${idSuffix}-arrow`;
    const arrowActiveId = `${uid.current}${idSuffix}-arrow-active`;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "svg",
      {
        className: "diui-flow-svg",
        viewBox: `0 0 ${layout.width} ${layout.height}`,
        style: idSuffix === "" ? { maxWidth: `${layout.width}px` } : void 0,
        role: "img",
        "aria-label": data?.title || "\u6D41\u7A0B\u56FE",
        preserveAspectRatio: "xMidYMid meet",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("defs", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "marker",
              {
                id: arrowId,
                viewBox: "0 0 10 10",
                refX: "8",
                refY: "5",
                markerWidth: "5.2",
                markerHeight: "5.2",
                orient: "auto-start-reverse",
                children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M 1 1.5 L 8.5 5 L 1 8.5 z", className: "diui-svg-arrow-head" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "marker",
              {
                id: arrowActiveId,
                viewBox: "0 0 10 10",
                refX: "8",
                refY: "5",
                markerWidth: "5.6",
                markerHeight: "5.6",
                orient: "auto-start-reverse",
                children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M 1 1.5 L 8.5 5 L 1 8.5 z", className: "diui-svg-arrow-head is-active" })
              }
            )
          ] }),
          layout.groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { className: "diui-svg-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "rect",
              {
                className: "diui-svg-group-rect",
                x: g.x,
                y: g.y,
                width: g.w,
                height: g.h,
                rx: "16",
                ry: "16"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "rect",
              {
                className: "diui-svg-group-pill",
                x: g.x + 10,
                y: g.y + 8,
                width: g.labelW,
                height: "19",
                rx: "9.5",
                ry: "9.5"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "text",
              {
                className: "diui-svg-group-text",
                x: g.x + 10 + g.labelW / 2,
                y: g.y + 17.5,
                textAnchor: "middle",
                dominantBaseline: "central",
                children: g.label
              }
            )
          ] }, g.id)),
          layout.edges.map((edge) => {
            const isActive = connectedEdgeIds.has(edge.id);
            const isDim = Boolean(activeId && !isActive);
            return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "g",
              {
                className: `diui-svg-edge${isActive ? " is-active" : ""}${isDim ? " is-dim" : ""}${edge.isBack ? " is-back" : ""}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "path",
                    {
                      className: "diui-svg-edge-path",
                      d: edge.path,
                      fill: "none",
                      markerEnd: `url(#${isActive ? arrowActiveId : arrowId})`
                    }
                  ),
                  isActive ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { className: "diui-svg-edge-flow", d: edge.path, fill: "none" }) : null,
                  edge.label ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { transform: `translate(${edge.labelX}, ${edge.labelY})`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "rect",
                      {
                        className: "diui-svg-edge-ko",
                        x: -edge.labelW / 2 + 2,
                        y: -10,
                        width: Math.max(24, edge.labelW - 4),
                        height: 20,
                        rx: 4,
                        ry: 4
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "text",
                      {
                        className: "diui-svg-edge-text",
                        x: 0,
                        y: 0,
                        textAnchor: "middle",
                        dominantBaseline: "central",
                        children: edge.label
                      }
                    )
                  ] }) : null
                ]
              },
              edge.id
            );
          }),
          layout.nodes.map((node, idx) => {
            const toneClass = TONE_CLASS[node.tone] || "diui-svg-tone-cool";
            const isDim = Boolean(activeId && !connectedNodes.has(node.id));
            const isSel = selectedId === node.id || walkNode && walkNode.id === node.id;
            const titleText = truncateForWidth(node.label, Math.max(48, node.w - 64), 14.5);
            const subText = node.sub ? truncateForWidth(node.sub, Math.max(48, node.w - 32), 12) : "";
            const stepIdx = String(idx + 1).padStart(2, "0");
            const titleY = subText ? node.y + 24 : node.cy;
            return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "g",
              {
                role: "button",
                tabIndex: 0,
                "aria-label": `${node.label}${node.sub ? " " + node.sub : ""}`,
                className: `diui-svg-node ${toneClass}${isDim ? " is-dim" : ""}${isSel ? " is-selected" : ""}`,
                onMouseEnter: () => setFocusId(node.id),
                onMouseLeave: () => setFocusId(null),
                onClick: () => handleNodeClick(node.id),
                onKeyDown: (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleNodeClick(node.id);
                  }
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "rect",
                    {
                      className: "diui-svg-node-rect",
                      x: node.x,
                      y: node.y,
                      width: node.w,
                      height: node.h,
                      rx: "12",
                      ry: "12"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "rect",
                    {
                      className: "diui-svg-node-stripe",
                      x: node.x,
                      y: node.y + 12,
                      width: "3.5",
                      height: Math.max(20, node.h - 24),
                      rx: "1.75"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "circle",
                    {
                      className: "diui-svg-node-dot",
                      cx: node.x + 18,
                      cy: titleY,
                      r: "3.5"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "text",
                    {
                      className: "diui-svg-node-title",
                      x: node.x + 30,
                      y: titleY,
                      textAnchor: "start",
                      dominantBaseline: "central",
                      children: titleText
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "text",
                    {
                      className: "diui-svg-node-idx",
                      x: node.x + node.w - 14,
                      y: titleY,
                      textAnchor: "end",
                      dominantBaseline: "central",
                      children: stepIdx
                    }
                  ),
                  subText ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    "text",
                    {
                      className: "diui-svg-node-sub",
                      x: node.x + 18,
                      y: node.y + 46,
                      textAnchor: "start",
                      dominantBaseline: "central",
                      children: subText
                    }
                  ) : null
                ]
              },
              node.id
            );
          })
        ]
      }
    );
  }
  const headerRight = nodeCount >= 1 && !streaming ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "diui-chips", children: [
    nodeCount >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "button",
      {
        type: "button",
        className: `diui-chip${playing ? " is-active" : ""}`,
        onClick: togglePlay,
        children: playing ? "\u23F8 \u6682\u505C\u6F14\u793A" : "\u25B6 \u9010\u6B65\u6F14\u793A"
      }
    ) : null,
    playIdx !== null || selectedId !== null ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "diui-chip", onClick: resetWalk, children: "\u91CD\u7F6E" }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "button",
      {
        type: "button",
        className: "diui-chip",
        onClick: () => setLightboxOpen(true),
        children: "\u653E\u5927"
      }
    )
  ] }) : null;
  const summaryText = playIdx !== null && walkNode ? `\u7B2C ${playIdx + 1}/${nodeCount} \u6B65\uFF1A${walkNode.label}${walkNode.sub ? ` \xB7 ${walkNode.sub}` : ""}` : selectedId && selectedNode ? `\u5DF2\u9009\uFF1A${selectedNode.label}${selectedNode.sub ? ` \xB7 ${selectedNode.sub}` : ""}` : "\u60AC\u505C\u67E5\u770B\u6D41\u5411 \xB7 \u70B9\u51FB\u8282\u70B9\u53EF\u8FFD\u95EE";
  const followUpText = selectedNode ? `\u5728\u300C${data?.title || "\u6D41\u7A0B\u56FE"}\u300D\u91CC\uFF0C\u8BF7\u8BE6\u7EC6\u89E3\u91CA\u300C${selectedNode.label}\u300D\u8FD9\u4E00\u73AF\u8282\u7684\u4F5C\u7528\u548C\u5173\u952E\u8FB9\u754C\u3002` : "";
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      WidgetShell,
      {
        title: data?.title || "\u6D41\u7A0B\u56FE",
        subtitle: data?.subtitle,
        streaming,
        headerRight,
        summaryText,
        followUpText,
        sendLabel: "\u5C55\u5F00\u8BE5\u73AF\u8282 \u2192",
        inputActions,
        children: layout.nodes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "diui-skeleton", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "diui-skeleton-card" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "diui-skeleton-card" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "diui-flow-stage", children: renderSvg("") })
      }
    ),
    layout.nodes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      DiagramLightbox,
      {
        open: lightboxOpen,
        title: data?.title || "\u6D41\u7A0B\u56FE",
        subtitle: data?.subtitle,
        onClose: () => setLightboxOpen(false),
        children: renderSvg("-modal")
      }
    ) : null
  ] });
}

// src/client/components/SvgDiagramCard.jsx
var import_react9 = __toESM(require("react"), 1);

// src/shared/sanitize-svg.js
var ALLOWED_TAGS = /* @__PURE__ */ new Set([
  "svg",
  "g",
  "defs",
  "lineargradient",
  "radialgradient",
  "stop",
  "marker",
  "clippath",
  "pattern",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "path",
  "text",
  "tspan",
  "title",
  "desc"
]);
var STRIP_BLOCK_TAGS = [
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
  "style",
  "audio",
  "video",
  "canvas",
  "link",
  "meta"
];
var URL_ATTRS = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "clip-path",
  "marker-end",
  "marker-start",
  "marker-mid",
  "filter",
  "mask"
]);
var DANGEROUS_VALUE_RE = /(javascript:|vbscript:|data:|expression\s*\()/i;
var SAFE_LOCAL_HREF_RE = /^#[a-zA-Z0-9_-]+$/;
var SAFE_LOCAL_URL_RE = /url\(\s*(['"]?)#([a-zA-Z0-9_-]+)\1\s*\)/gi;
function sanitizeStyleValue(raw) {
  let cleaned = String(raw ?? "");
  if (/(expression\s*\(|@import|behavior\s*:)/i.test(cleaned)) {
    return "";
  }
  cleaned = cleaned.replace(/url\s*\(([^)]*)\)/gi, (_, inner) => {
    const trimmed = inner.trim().replace(/^['"]|['"]$/g, "");
    if (SAFE_LOCAL_HREF_RE.test(trimmed)) return `url(${trimmed})`;
    return "none";
  });
  return cleaned;
}
function sanitizeUrlAttr(raw) {
  const val = String(raw ?? "").trim();
  if (!/url\s*\(/i.test(val)) return val;
  const safe = val.replace(/url\s*\(([^)]*)\)/gi, (_, inner) => {
    const trimmed = inner.trim().replace(/^['"]|['"]$/g, "");
    if (SAFE_LOCAL_HREF_RE.test(trimmed)) return `url(${trimmed})`;
    return "none";
  });
  return safe;
}
function sanitizeAttributes(attrString) {
  const result = [];
  const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = attrRe.exec(attrString)) !== null) {
    const name = match[1];
    const lower = name.toLowerCase();
    const rawVal = match[2] ?? match[3] ?? match[4] ?? "";
    if (lower.startsWith("on")) continue;
    if (DANGEROUS_VALUE_RE.test(rawVal)) continue;
    if (lower === "href" || lower === "xlink:href") {
      if (!SAFE_LOCAL_HREF_RE.test(rawVal.trim())) continue;
      result.push(`${name}="${rawVal.trim()}"`);
      continue;
    }
    if (lower === "style") {
      const cleanedStyle = sanitizeStyleValue(rawVal);
      if (cleanedStyle) result.push(`${name}="${cleanedStyle.replace(/"/g, "&quot;")}"`);
      continue;
    }
    if (URL_ATTRS.has(lower)) {
      const cleanedUrl = sanitizeUrlAttr(rawVal);
      if (cleanedUrl) result.push(`${name}="${cleanedUrl.replace(/"/g, "&quot;")}"`);
      continue;
    }
    if (/url\s*\(/i.test(rawVal)) {
      const testWithoutSafe = rawVal.replace(SAFE_LOCAL_URL_RE, "");
      if (/url\s*\(/i.test(testWithoutSafe)) continue;
    }
    result.push(`${name}="${rawVal.replace(/"/g, "&quot;")}"`);
  }
  return result;
}
function parseNumericSize(val) {
  const m = /^(\d+(?:\.\d+)?)(?:px)?$/i.exec(String(val ?? "").trim());
  return m ? Number(m[1]) : null;
}
function normalizeRootSvg(attrs) {
  const filtered = [];
  let hasXmlns = false;
  let viewBox = null;
  let rawW = null;
  let rawH = null;
  for (const attr of attrs) {
    const eq = attr.indexOf("=");
    const name = (eq === -1 ? attr : attr.slice(0, eq)).toLowerCase();
    const val = eq === -1 ? "" : attr.slice(eq + 2, -1);
    if (name === "width") {
      rawW = parseNumericSize(val);
      continue;
    }
    if (name === "height") {
      rawH = parseNumericSize(val);
      continue;
    }
    if (name === "class" || name === "preserveaspectratio") continue;
    if (name === "xmlns") {
      hasXmlns = true;
      filtered.push('xmlns="http://www.w3.org/2000/svg"');
      continue;
    }
    if (name === "viewbox") {
      viewBox = val;
      continue;
    }
    filtered.push(attr);
  }
  if (!hasXmlns) filtered.unshift('xmlns="http://www.w3.org/2000/svg"');
  if (!viewBox) {
    const w = rawW && rawW > 0 ? Math.round(rawW) : 640;
    const h = rawH && rawH > 0 ? Math.round(rawH) : 260;
    viewBox = `0 0 ${w} ${h}`;
  }
  filtered.push(`viewBox="${viewBox}"`);
  filtered.push('preserveAspectRatio="xMidYMid meet"');
  filtered.push('class="diui-custom-svg"');
  return filtered.join(" ");
}
function sanitizeSvg(rawInput) {
  if (typeof rawInput !== "string" || rawInput.trim().length === 0) {
    return { ok: false, reason: "empty" };
  }
  const match = rawInput.match(/<svg\b[\s\S]*?<\/svg\s*>/i);
  if (!match) {
    return { ok: false, reason: "no-svg-element" };
  }
  let work = match[0];
  work = work.replace(/<\?[\s\S]*?\?>/g, "");
  work = work.replace(/<!DOCTYPE[\s\S]*?>/gi, "");
  work = work.replace(/<!--[\s\S]*?-->/g, "");
  work = work.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "");
  for (const tag of STRIP_BLOCK_TAGS) {
    const pairRe = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, "gi");
    work = work.replace(pairRe, "");
    const selfRe = new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi");
    work = work.replace(selfRe, "");
  }
  const cleaned = work.replace(
    /<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)([^>]*?)(\/?)>/g,
    (_, slash, tagName, attrPart, selfClose) => {
      const lower = tagName.toLowerCase();
      if (!ALLOWED_TAGS.has(lower)) return "";
      if (slash) return `</${tagName}>`;
      const attrs = sanitizeAttributes(attrPart);
      if (lower === "svg") {
        return `<svg ${normalizeRootSvg(attrs)}${selfClose ? " /" : ""}>`;
      }
      const attrJoined = attrs.length > 0 ? ` ${attrs.join(" ")}` : "";
      return `<${tagName}${attrJoined}${selfClose ? " /" : ""}>`;
    }
  );
  if (!/^<svg\b/i.test(cleaned.trim()) || !/<\/svg>\s*$/i.test(cleaned.trim())) {
    return { ok: false, reason: "invalid-after-sanitize" };
  }
  return { ok: true, svg: cleaned.trim() };
}

// src/client/components/SvgDiagramCard.jsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function SvgDiagramCard({ data, streaming, inputActions }) {
  const [lightboxOpen, setLightboxOpen] = (0, import_react9.useState)(false);
  const title = data?.title || "\u793A\u610F\u56FE";
  const subtitle = data?.subtitle;
  const caption = data?.caption;
  const sanitized = (0, import_react9.useMemo)(() => sanitizeSvg(data?.svg || ""), [data?.svg]);
  const followUpText = typeof data?.followUpPrompt === "string" && data.followUpPrompt.trim() ? data.followUpPrompt.trim() : `\u8BF7\u7ED3\u5408\u300C${title}\u300D\u8FD9\u5F20\u793A\u610F\u56FE\uFF0C\u8FDB\u4E00\u6B65\u5C55\u5F00\u5173\u952E\u7EC6\u8282\u6216\u5B9E\u9645\u6848\u4F8B\u3002`;
  const headerRight = sanitized.ok ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "button",
    {
      type: "button",
      className: "diui-chip",
      onClick: () => setLightboxOpen(true),
      children: "\u653E\u5927"
    }
  ) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      WidgetShell,
      {
        title,
        subtitle,
        streaming,
        headerRight,
        summaryText: "\u77E2\u91CF\u793A\u610F\u56FE \xB7 \u70B9\u51FB\u300C\u653E\u5927\u300D\u5168\u5C4F\u67E5\u770B",
        followUpText,
        sendLabel: "\u7EE7\u7EED\u8BB2\u89E3 \u2192",
        inputActions,
        children: !sanitized.ok ? streaming ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "diui-svg-pending", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "diui-skeleton-card", style: { height: "140px" } }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "diui-svg-pending-label", children: "\u6B63\u5728\u7ED8\u5236\u793A\u610F\u56FE\u2026" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "diui-card-sub", children: "\u793A\u610F\u56FE\u5185\u5BB9\u4E0D\u5B8C\u6574\uFF0C\u6682\u65E0\u6CD5\u6E32\u67D3\u3002" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "diui-svg-stage", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "div",
            {
              className: "diui-svg-canvas",
              title: "\u70B9\u51FB\u653E\u5927\u67E5\u770B",
              onClick: () => setLightboxOpen(true),
              dangerouslySetInnerHTML: { __html: sanitized.svg }
            }
          ),
          caption ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "diui-svg-caption", children: caption }) : null
        ] })
      }
    ),
    sanitized.ok ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      DiagramLightbox,
      {
        open: lightboxOpen,
        title,
        subtitle,
        caption,
        onClose: () => setLightboxOpen(false),
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "div",
          {
            className: "diui-svg-canvas diui-lightbox-svg",
            dangerouslySetInnerHTML: { __html: sanitized.svg }
          }
        )
      }
    ) : null
  ] });
}

// src/client/components/OverviewCards.jsx
var import_react10 = __toESM(require("react"), 1);
var import_jsx_runtime9 = require("react/jsx-runtime");
function OverviewCards({ data, streaming, inputActions }) {
  const items = Array.isArray(data?.items) ? data.items.filter((i) => i && typeof i === "object" && i.title) : [];
  const groups = Array.from(new Set(items.map((i) => i.group).filter(Boolean)));
  const [activeGroup, setActiveGroup] = (0, import_react10.useState)("ALL");
  const [selectedId, setSelectedId] = (0, import_react10.useState)(null);
  const filtered = activeGroup === "ALL" ? items : items.filter((i) => i.group === activeGroup);
  const selectedItem = items.find((i) => (i.id || i.title) === selectedId) || items[0] || null;
  const headerRight = groups.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "diui-chips", children: ["ALL", ...groups].map((g) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    "button",
    {
      type: "button",
      className: `diui-chip${activeGroup === g ? " is-active" : ""}`,
      onClick: () => setActiveGroup(g),
      children: g === "ALL" ? "\u5168\u90E8" : g
    },
    g
  )) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    WidgetShell,
    {
      title: data?.title || "\u8981\u70B9\u901F\u89C8",
      subtitle: data?.subtitle,
      streaming,
      headerRight,
      summaryText: selectedItem ? `\u5DF2\u9009\uFF1A${selectedItem.title}` : "",
      followUpText: selectedItem ? `\u8BF7\u56F4\u7ED5\u300C${data?.title || "\u8981\u70B9\u901F\u89C8"}\u300D\u91CC\u7684\u300C${selectedItem.title}\u300D\u5C55\u5F00\u8BE6\u7EC6\u8BF4\u660E\u548C\u5B9E\u8DF5\u5EFA\u8BAE\u3002` : "",
      sendLabel: "\u6DF1\u5165\u5C55\u5F00\u6B64\u9879 \u2192",
      inputActions,
      children: filtered.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: gridColsClass(filtered.length), children: filtered.map((item, idx) => {
        const key = item.id || item.title || String(idx);
        const isSel = selectedItem && (selectedItem.id || selectedItem.title) === key;
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "button",
          {
            type: "button",
            className: `diui-card${isSel ? " is-selected" : ""}`,
            onClick: () => setSelectedId(key),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "diui-card-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "diui-card-title", children: item.title }),
                item.badge ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: pillToneClass(item.badgeTone || "primary"), children: item.badge }) : null
              ] }),
              item.summary ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "diui-card-sub", children: item.summary }) : null,
              item.tags?.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "diui-pills", children: item.tags.map(
                (t, ti) => typeof t === "string" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "diui-pill diui-pill-muted", children: t }, ti) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: pillToneClass(t.tone), children: t.text }, ti)
              ) }) : null
            ]
          },
          key
        );
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "diui-skeleton", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "diui-skeleton-card" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "diui-skeleton-card" })
      ] })
    }
  );
}

// src/client/UiBlockRenderer.jsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var TYPE_TITLES = {
  "ui-compare": "\u65B9\u6848\u5BF9\u6BD4",
  "ui-calc": "\u53C2\u6570\u4F30\u7B97",
  "ui-checklist": "\u6267\u884C\u6E05\u5355",
  "ui-metrics": "\u6307\u6807\u5BF9\u6BD4",
  "ui-flow": "\u6D41\u7A0B\u56FE",
  "ui-svg": "\u793A\u610F\u56FE",
  "ui-cards": "\u8981\u70B9\u901F\u89C8"
};
var WidgetErrorBoundary = class extends import_react11.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        import_dsh_client_ui_primitives.MarkdownText,
        {
          text: this.props.rawFence,
          streaming: this.props.streaming,
          labels: this.props.labels
        }
      );
    }
    return this.props.children;
  }
};
function renderByType(widgetType, data, streaming, inputActions) {
  switch (widgetType) {
    case "ui-compare":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ComparisonCard, { data, streaming, inputActions });
    case "ui-calc":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CalculatorCard, { data, streaming, inputActions });
    case "ui-checklist":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChecklistCard, { data, streaming, inputActions });
    case "ui-metrics":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(MetricsCard, { data, streaming, inputActions });
    case "ui-flow":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(FlowDiagramCard, { data, streaming, inputActions });
    case "ui-svg":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SvgDiagramCard, { data, streaming, inputActions });
    case "ui-cards":
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(OverviewCards, { data, streaming, inputActions });
    default:
      return null;
  }
}
function UiBlockRenderer({ widgetType, raw, complete, streaming, rawFence, labels, inputActions }) {
  const isLive = Boolean(streaming && !complete);
  const parsed = (0, import_react11.useMemo)(
    () => parsePartialJson(raw, { isComplete: complete }),
    [raw, complete]
  );
  if (!parsed.ok) {
    if (widgetType === "ui-svg" && typeof raw === "string" && /<svg\b/i.test(raw)) {
      if (complete || /<\/svg\s*>/i.test(raw)) {
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(WidgetErrorBoundary, { rawFence, streaming: isLive, labels, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          SvgDiagramCard,
          {
            data: { title: "\u793A\u610F\u56FE", svg: raw },
            streaming: isLive,
            inputActions
          }
        ) });
      }
      if (isLive) {
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "diui-widget", "aria-busy": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-header", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "diui-title-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "diui-title", children: "\u793A\u610F\u56FE" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "diui-live-pill", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "diui-live-dot" }),
              "\u751F\u6210\u4E2D"
            ] })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-content", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "diui-svg-pending", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-skeleton-card", style: { height: "140px" } }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "diui-svg-pending-label", children: "\u6B63\u5728\u7ED8\u5236\u793A\u610F\u56FE\u2026" })
          ] }) })
        ] });
      }
    }
    if (isLive) {
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "diui-widget", "aria-busy": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-header", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "diui-title-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "diui-title", children: TYPE_TITLES[widgetType] || "\u4EA4\u4E92\u7EC4\u4EF6" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "diui-live-pill", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "diui-live-dot" }),
            "\u751F\u6210\u4E2D"
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-content", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "diui-skeleton", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-skeleton-card" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "diui-skeleton-card" })
        ] }) })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_dsh_client_ui_primitives.MarkdownText, { text: rawFence, streaming: false, labels });
  }
  const content = renderByType(widgetType, parsed.value, isLive, inputActions);
  if (!content) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_dsh_client_ui_primitives.MarkdownText, { text: rawFence, streaming: false, labels });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(WidgetErrorBoundary, { rawFence, streaming: isLive, labels, children: content });
}

// src/client/debug.js
var DEBUG_LOG_URL = "/api/dsh-intelligent-ui/debug";
function reportDebug(event, detail = null) {
  try {
    if (typeof fetch !== "function") return;
    Promise.resolve(
      fetch(DEBUG_LOG_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          event,
          detail,
          time: Date.now()
        })
      })
    ).catch(() => {
    });
  } catch {
  }
}

// src/client/AssistantNodeView.jsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var reportedUiBlocks = /* @__PURE__ */ new Set();
function recordUiBlockRendered(step, idx, widgetType, complete) {
  const key = `${step ?? "unknown"}:${idx}:${widgetType}:${complete ? "done" : "stream"}`;
  if (reportedUiBlocks.has(key)) return;
  if (reportedUiBlocks.size > 200) reportedUiBlocks.clear();
  reportedUiBlocks.add(key);
  reportDebug("ui-block-rendered", { step: step ?? null, widgetType, complete: Boolean(complete) });
}
function blockBelongsToGroupPart(kind, groupPart) {
  if (groupPart === "reasoning") return kind === "reasoning";
  if (groupPart === "response") return kind !== "reasoning";
  return true;
}
function markdownLabels(safeT) {
  return {
    code: {
      copyLabel: safeT("copy"),
      copiedLabel: safeT("copied")
    },
    footnotes: safeT("markdown.footnotes")
  };
}
var MixedTextBody = (0, import_react12.memo)(function MixedTextBody2({
  text,
  step,
  streaming,
  interrupted,
  labels,
  mentions,
  inputActions
}) {
  const safeText = typeof text === "string" ? text : "";
  const segments = (0, import_react12.useMemo)(
    () => splitAssistantText(safeText, streaming, interrupted),
    [safeText, streaming, interrupted]
  );
  (0, import_react12.useEffect)(() => {
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (seg && seg.kind !== "markdown") {
        recordUiBlockRendered(step, i, seg.widgetType, seg.complete);
      }
    }
  }, [segments, step]);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: segments.map((seg, i) => {
    if (seg.kind === "markdown") {
      if (seg.text.trim().length === 0) return null;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        import_dsh_client_ui_primitives2.MarkdownText,
        {
          text: seg.text,
          streaming,
          labels,
          fileMentions: mentions
        },
        `md-${i}`
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      UiBlockRenderer,
      {
        widgetType: seg.widgetType,
        raw: seg.raw,
        complete: seg.complete,
        streaming,
        rawFence: seg.rawFence,
        labels,
        inputActions
      },
      `ui-${i}-${seg.widgetType}`
    );
  }) });
});
var AssistantNodeView = (0, import_react12.memo)(function AssistantNodeView2({
  node,
  renderSlot,
  renderMessageImages,
  loadImage,
  fileMentions,
  t,
  useTurnData,
  openFile,
  turnProcess,
  inputActions,
  groupPart
}) {
  const [skin] = useDiuiSkin();
  const safeT = typeof t === "function" ? t : (k) => k;
  const data = node?.data ?? {};
  const streaming = data.status === "running";
  const interrupted = data.status === "interrupted";
  const locationKind = node?.location?.kind;
  const turn = locationKind === "turn" || locationKind === "step" ? node.location.turn : void 0;
  const tail = typeof useTurnData === "function" ? useTurnData("turn-tail") : void 0;
  const owner = (0, import_react12.useMemo)(() => {
    if (turn?.status !== "closed" || data?.finalNode === void 0) return void 0;
    if (tail?.closing?.finalNode?.seq !== data?.finalNode?.seq) return void 0;
    return { turn, seq: data.finalNode.seq, openFile };
  }, [data?.finalNode, openFile, tail, turn]);
  const mentions = (0, import_react12.useMemo)(
    () => owner === void 0 || typeof fileMentions !== "function" ? void 0 : fileMentions(owner),
    [fileMentions, owner]
  );
  const labels = (0, import_react12.useMemo)(() => markdownLabels(safeT), [safeT]);
  const reasoningHidden = turnProcess !== void 0 && turnProcess.foldable && turnProcess.spec?.answerStep === data.step && turnProcess.spec?.inlineReasoning && !turnProcess.open;
  const blocks = Array.isArray(data?.blocks) ? data.blocks : [];
  const rendered = [];
  const last = blocks.length - 1;
  try {
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (!block) continue;
      if (!blockBelongsToGroupPart(block.kind, groupPart)) continue;
      switch (block.kind) {
        case "text":
          rendered.push(
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              MixedTextBody,
              {
                text: block.text,
                step: data.step,
                streaming,
                interrupted,
                labels,
                mentions,
                inputActions
              },
              i
            )
          );
          break;
        case "reasoning":
          if (reasoningHidden) break;
          rendered.push(
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("details", { className: "diui-think", open: streaming && i === last, children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("summary", { children: safeT("message.think") }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives2.MarkdownText, { text: typeof block.text === "string" ? block.text : "", streaming: streaming && i === last, labels })
            ] }, i)
          );
          break;
        case "image": {
          const start = i;
          const group = [block];
          while (i + 1 < blocks.length && blocks[i + 1]?.kind === "image") {
            group.push(blocks[++i]);
          }
          const images = group.map(({ attachment }) => ({ attachment }));
          let imageNode = null;
          if (typeof renderSlot === "function") {
            imageNode = renderSlot("conversation.chat.message.images", {
              images,
              loadImage,
              align: "start"
            });
          } else if (typeof renderMessageImages === "function") {
            imageNode = renderMessageImages({
              images,
              align: "start"
            });
          }
          if (imageNode !== null && imageNode !== void 0) {
            rendered.push(/* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_react12.Fragment, { children: imageNode }, start));
          }
          break;
        }
        case "tool-call":
          break;
        default:
          rendered.push(
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              import_dsh_client_ui_primitives2.JsonBlock,
              {
                label: safeT("message.unknownBlock"),
                payload: "block" in block ? block.block : block,
                truncatedLabel: (total) => safeT("json.truncated", { total })
              },
              i
            )
          );
      }
    }
  } catch (err) {
    reportDebug("assistant-render-error", {
      message: String(err?.message || err),
      stack: String(err?.stack || "")
    });
    rendered.length = 0;
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (!block || !blockBelongsToGroupPart(block.kind, groupPart)) continue;
      if (block.kind === "text" && typeof block.text === "string") {
        rendered.push(
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            import_dsh_client_ui_primitives2.MarkdownText,
            {
              text: block.text,
              streaming,
              labels,
              fileMentions: mentions
            },
            `fallback-${i}`
          )
        );
      }
    }
  }
  const showStopped = interrupted && groupPart !== "reasoning";
  const legacyStreamingShell = streaming && groupPart === void 0;
  if (rendered.length === 0 && !showStopped && !legacyStreamingShell) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    "div",
    {
      className: "diui-root",
      "data-streaming": streaming || void 0,
      "data-dsh-intelligent-ui": "",
      "data-diui-skin": skin,
      children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "diui-body", children: [
        rendered,
        showStopped ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "diui-stopped", children: safeT("message.stopped") }) : null
      ] })
    }
  );
});

// src/client/PromptToggleButton.jsx
var import_react13 = __toESM(require("react"), 1);
var import_react_dom2 = require("react-dom");
var primitives = __toESM(require("@deepseek-ai/dsh-client-ui-primitives"), 1);
var import_jsx_runtime12 = require("react/jsx-runtime");
var PROMPT_CONTROL_URL = "/api/dsh-intelligent-ui/prompt";
var SPARKLE_EXPORTS = ["IconSparkleRegular", "IconSparkleMedium", "IconSparkle16"];
function pickSparkleIcon() {
  for (const name of SPARKLE_EXPORTS) {
    if (typeof primitives[name] === "function") return primitives[name];
  }
  return null;
}
var SparkleIcon = pickSparkleIcon();
function PromptToggleButton() {
  const [enabled, setEnabled] = (0, import_react13.useState)(false);
  const [available, setAvailable] = (0, import_react13.useState)(false);
  const [busy, setBusy] = (0, import_react13.useState)(false);
  const [tooltipPoint, setTooltipPoint] = (0, import_react13.useState)(null);
  const buttonRef = (0, import_react13.useRef)(null);
  const tooltipTimer = (0, import_react13.useRef)(null);
  (0, import_react13.useEffect)(() => {
    let active = true;
    const controller = new AbortController();
    fetch(PROMPT_CONTROL_URL, { signal: controller.signal }).then(async (res) => {
      if (!res.ok) throw new Error(String(res.status));
      const state = await res.json();
      if (active) {
        setEnabled(state.enabled === true);
        if (state.skin === "quiet" || state.skin === "linear") {
          setGlobalSkin(state.skin);
        }
        setAvailable(true);
      }
    }).catch(() => {
      if (active) setAvailable(false);
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);
  const toggle = (0, import_react13.useCallback)(async () => {
    if (busy) return;
    const next = !enabled;
    setBusy(true);
    setEnabled(next);
    try {
      const res = await fetch(PROMPT_CONTROL_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: next })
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
  const showTooltip = (0, import_react13.useCallback)(() => {
    if (tooltipTimer.current !== null) return;
    tooltipTimer.current = setTimeout(() => {
      tooltipTimer.current = null;
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      setTooltipPoint({ left: rect.left + rect.width / 2, top: rect.top - 8 });
    }, 120);
  }, []);
  const hideTooltip = (0, import_react13.useCallback)(() => {
    if (tooltipTimer.current !== null) {
      clearTimeout(tooltipTimer.current);
      tooltipTimer.current = null;
    }
    setTooltipPoint(null);
  }, []);
  const tooltipOpen = tooltipPoint !== null;
  (0, import_react13.useLayoutEffect)(() => {
    if (!tooltipOpen) return;
    const update = () => {
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      setTooltipPoint({ left: rect.left + rect.width / 2, top: rect.top - 8 });
    };
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [tooltipOpen]);
  (0, import_react13.useEffect)(() => hideTooltip, [hideTooltip]);
  const label = available ? enabled ? "Intelligent UI \u5DF2\u5F00\u542F" : "Intelligent UI \u5DF2\u5173\u95ED" : "Intelligent UI \u72B6\u6001\u4E0D\u53EF\u7528";
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "button",
      {
        ref: buttonRef,
        type: "button",
        className: "diui-prompt-toggle",
        "aria-label": "Intelligent UI prompt",
        "aria-pressed": enabled,
        "aria-disabled": !available,
        "data-active": enabled || void 0,
        onClick: () => {
          if (available && !busy) toggle();
        },
        onMouseDown: (e) => e.preventDefault(),
        onMouseEnter: showTooltip,
        onMouseLeave: hideTooltip,
        onFocus: showTooltip,
        onBlur: hideTooltip,
        children: SparkleIcon ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SparkleIcon, { size: 14 }) : "\u2726"
      }
    ),
    tooltipPoint !== null && typeof document !== "undefined" ? (0, import_react_dom2.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "span",
        {
          className: "diui-tooltip",
          role: "tooltip",
          style: { left: tooltipPoint.left, top: tooltipPoint.top },
          children: label
        }
      ),
      document.body
    ) : null
  ] });
}
function SkinToggleButton() {
  const [skin, setSkin] = useDiuiSkin();
  const [tooltipPoint, setTooltipPoint] = (0, import_react13.useState)(null);
  const buttonRef = (0, import_react13.useRef)(null);
  const tooltipTimer = (0, import_react13.useRef)(null);
  const toggle = (0, import_react13.useCallback)(() => {
    const next = skin === "linear" ? "quiet" : "linear";
    setSkin(next);
    fetch(PROMPT_CONTROL_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ skin: next })
    }).catch(() => {
    });
  }, [skin, setSkin]);
  const showTooltip = (0, import_react13.useCallback)(() => {
    if (tooltipTimer.current !== null) return;
    tooltipTimer.current = setTimeout(() => {
      tooltipTimer.current = null;
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      setTooltipPoint({ left: rect.left + rect.width / 2, top: rect.top - 8 });
    }, 120);
  }, []);
  const hideTooltip = (0, import_react13.useCallback)(() => {
    if (tooltipTimer.current !== null) {
      clearTimeout(tooltipTimer.current);
      tooltipTimer.current = null;
    }
    setTooltipPoint(null);
  }, []);
  (0, import_react13.useEffect)(() => hideTooltip, [hideTooltip]);
  const isLinear = skin === "linear";
  const label = isLinear ? "\u76AE\u80A4\uFF1A\u7CBE\u5BC6\u4EEA\u5668\uFF08\u70B9\u51FB\u5207\u6781\u7B80\u7559\u767D\uFF09" : "\u76AE\u80A4\uFF1A\u6781\u7B80\u7559\u767D\uFF08\u70B9\u51FB\u5207\u7CBE\u5BC6\u4EEA\u5668\uFF09";
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "button",
      {
        ref: buttonRef,
        type: "button",
        className: "diui-prompt-toggle diui-skin-toggle",
        "aria-label": label,
        "aria-pressed": isLinear,
        "data-active": isLinear || void 0,
        onClick: toggle,
        onMouseDown: (e) => e.preventDefault(),
        onMouseEnter: showTooltip,
        onMouseLeave: hideTooltip,
        onFocus: showTooltip,
        onBlur: hideTooltip,
        children: isLinear ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("rect", { x: "2", y: "2", width: "12", height: "12", rx: "3", stroke: "currentColor", strokeWidth: "1.4" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: "5.5", cy: "5.5", r: "1", fill: "currentColor" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: "10.5", cy: "5.5", r: "1", fill: "currentColor" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: "5.5", cy: "10.5", r: "1", fill: "currentColor" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: "10.5", cy: "10.5", r: "1", fill: "currentColor" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M2.5 4.5h11M2.5 11.5h11", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: "5.5", cy: "8", r: "1.4", fill: "currentColor" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M9 8h4.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
        ] })
      }
    ),
    tooltipPoint !== null && typeof document !== "undefined" ? (0, import_react_dom2.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "span",
        {
          className: "diui-tooltip",
          role: "tooltip",
          style: { left: tooltipPoint.left, top: tooltipPoint.top },
          children: label
        }
      ),
      document.body
    ) : null
  ] });
}

// src/client/index.js
var inject = ["slots"];
function apply(ctx) {
  reportDebug("plugin-apply", { hasSlots: Boolean(ctx?.slots) });
  try {
    ctx.slots.inject("conversation.input.left", () => {
      try {
        ctx.slots.register(
          {
            name: "conversation.input.left",
            id: "intelligent-ui-prompt-toggle",
            order: 0
          },
          PromptToggleButton
        );
        ctx.slots.register(
          {
            name: "conversation.input.left",
            id: "intelligent-ui-skin-toggle",
            order: 1
          },
          SkinToggleButton
        );
        reportDebug("registered-toggle", { id: "intelligent-ui-prompt-toggle" });
      } catch (err) {
        reportDebug("slot-register-error", {
          slot: "conversation.input.left",
          message: String(err?.message || err),
          stack: String(err?.stack || "")
        });
      }
    });
  } catch (err) {
    reportDebug("slot-register-error", {
      slot: "conversation.input.left",
      phase: "inject",
      message: String(err?.message || err),
      stack: String(err?.stack || "")
    });
  }
  try {
    ctx.slots.inject("conversation.chat.node", () => {
      try {
        ctx.slots.register(
          {
            name: "conversation.chat.node",
            key: "assistant-step",
            priority: -1,
            locale: "chat"
          },
          AssistantNodeView
        );
        reportDebug("registered-assistant-node", { key: "assistant-step", priority: -1 });
      } catch (err) {
        reportDebug("slot-register-error", {
          slot: "conversation.chat.node",
          message: String(err?.message || err),
          stack: String(err?.stack || "")
        });
      }
    });
  } catch (err) {
    reportDebug("slot-register-error", {
      slot: "conversation.chat.node",
      phase: "inject",
      message: String(err?.message || err),
      stack: String(err?.stack || "")
    });
  }
}

    if (module.exports && typeof module.exports === "object") {
      if (module.exports !== exports && !module.exports[Symbol.toStringTag]) {
        try {
          Object.defineProperty(module.exports, Symbol.toStringTag, { value: "Module" });
        } catch {}
      }
      if (module.exports.apply) exports.apply = module.exports.apply;
      if (module.exports.inject) exports.inject = module.exports.inject;
    }
    return module.exports;
  }
});
