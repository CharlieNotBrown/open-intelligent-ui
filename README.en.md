<p align="center">
  <img src="./docs/banner.svg" alt="Open Intelligent UI Banner" width="100%" />
</p>

<p align="center">
  <strong>Bring OpenAI Intelligent UI-style streaming interactive interfaces into open AI Agent chat streams</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/version-0.2.1-059669.svg" alt="Version 0.2.1" />
  <img src="https://img.shields.io/badge/node-%3E%3D20-339933.svg" alt="Node 20+" />
  <img src="https://img.shields.io/badge/security-zero--eval%20%26%20SVG%20allowlist-f59e0b.svg" alt="Zero eval & SVG allowlist" />
  <img src="https://img.shields.io/badge/platforms-dsh%20%7C%20Antigravity%20%7C%20Pi-6366f1.svg" alt="Platforms" />
</p>

<p align="center">
  <a href="./README.md">简体中文</a> · <strong>English</strong> · <a href="#quick-start">Quick Start</a> · <a href="#platform-matrix">Platforms</a> · <a href="#token-overhead">Token Cost</a>
</p>

---

Inspired by [OpenAI Intelligent UI](https://openai.com/index/how-we-built-intelligent-ui/), **Open Intelligent UI** delivers **Warm Tactile** inline widgets that grow progressively right inside assistant replies—no more plain-text walls, no fragile Python-to-PNG disk scripts, and zero extra tool round-trips.

The repository root is a ready-to-install **DeepSeek Harness (`dsh`)** native streaming plugin. It also ships an **Antigravity MCP App** adapter and a **Pi / custom Agent** integration guide.

## Why Open Intelligent UI?

| Aspect | Plain Markdown | Disk PNG Scripts / All-or-Nothing Cards | **Open Intelligent UI (`dsh` native)** |
| :--- | :--- | :--- | :--- |
| Reading rhythm | Dense walls of text | Card dumps or waiting on scripts | **Narrative prose interleaved with micro-widgets** |
| Streaming | Text only | Waits for full completion | **Progressive partial-JSON rendering** preserving user state |
| Interactivity | Static read-only | Static images | **Step walkthrough, live sliders, zoom lightbox, 1-click follow-up** |
| Extra tool turns | 0 | 2–3 turns | **0 extra round-trips** |
| Failure fallback | — | Permission/ACL crashes | **Automatic Markdown fallback + ErrorBoundary** |

## Platform Matrix

| Platform | Path | Status | Capabilities |
| :--- | :--- | :---: | :--- |
| **DeepSeek Harness (`dsh`)** | Repo root | ✅ Full native | **7 streaming React 18 widgets** + 2×2 SVG flowchart engine + `▶` step walkthrough + fullscreen zoom lightbox + composer `✦` toggle |
| **Antigravity App** | [`adapters/antigravity/`](./adapters/antigravity/) | ✅ Included | **5 local MCP App Warm Tactile tools** + soft-tinted Mermaid rules + inline SVG escape hatch |
| **Pi / Custom Agents** | [`adapters/pi/`](./adapters/pi/) | 📖 Guide | Zero-dependency shared kernel in `src/shared/` (`split-text`, `partial-json`, `expr`, `flow-layout`, `sanitize-svg`) |

## 7 Built-in Widgets (`dsh` native)

| Fence | Purpose | Interactive Features |
| :--- | :--- | :--- |
| ```` ```ui-flow ```` | **Interactive SVG flowchart** | Group frames, inline arrow pills, **auto 2×2 clockwise layout for 4-node horizontal cycles**, hover highlight, `▶` walkthrough, fullscreen zoom, click-to-ask |
| ```` ```ui-svg ```` | **Safe inline vector diagram** | Strict allowlist sanitizer (no `<script>`, `<style>`, `foreignObject`, or external URLs) + **fullscreen lightbox zoom (75%–250%)** |
| ```` ```ui-compare ```` | **Multi-lens comparison** | Switch evaluation lenses (`lenses`) to dynamically update winner badges and bars |
| ```` ```ui-calc ```` | **Live calculator** | Sliders / toggles / selects evaluated safely without `eval`, with conditional winner badges |
| ```` ```ui-checklist ```` | **Actionable checklist** | Progress bar, one-line command copy, remaining-items feedback |
| ```` ```ui-metrics ```` | **Sortable metric bars** | Default / ascending / descending sort with `lowerIsBetter` highlight |
| ```` ```ui-cards ```` | **Overview card grid** | Filterable parallel collections only (never for step-by-step principle walkthroughs) |

## Token Overhead

- **System prompt**: ~**1,430 tokens** (3,523 chars), cached cleanly across multi-turn conversations via prompt caching.
- **Per widget**: ~130–250 tokens for `ui-flow`, `ui-compare`, and `ui-checklist`; ~400–600 tokens for `ui-svg`.
- **Tool turns**: **0** extra round-trips.
- **Zero-cost off switch**: Click the **`✦`** sparkle button on the left of the composer anytime to disable prompt injection (persisted).

## Quick Start

### DeepSeek Harness (`dsh`)

> Remove `dsh-genui` first if installed, since both occupy the `conversation.chat.node` (`assistant-step`) slot.

```bash
git clone https://github.com/CharlieNotBrown/open-intelligent-ui.git
cd open-intelligent-ui
npm install
npm run build

dsh plugin --profile desktop add file:$(pwd)
# or for web:
dsh plugin --profile web add file:$(pwd)
```

Restart DeepSeek Harness Desktop (or reload Web UI), open a **new conversation**, ensure **`✦`** is enabled, and ask:
- `Explain how an air conditioner works`
- `Compare serverless vs always-on containers with a monthly traffic slider`
- `Compare SQLite, PostgreSQL, and DuckDB across personal, team, and analytics lenses`

### Antigravity App

See [`adapters/antigravity/README.md`](./adapters/antigravity/README.md).

### Pi / Custom Agent Hosts

See [`adapters/pi/README.md`](./adapters/pi/README.md).

## Safety & Tests

- **Zero `eval` / `new Function`**: `src/shared/expr.js` implements a bounded recursive-descent evaluator.
- **Strict SVG sanitizer**: `src/shared/sanitize-svg.js` enforces a strict element/attribute allowlist and strips scripts, event handlers, `foreignObject`, `data:` URLs, and external references.
- **Graceful degradation**: `WidgetErrorBoundary`, defensive host prop guards, and finalized malformed JSON fallback to standard Markdown.
- **Automated tests**: `npm test` runs **24 unit tests** covering layout, sanitization, partial JSON, math evaluation, server endpoints, and ModuleLoader loading.

## License

[MIT](./LICENSE) © 2026 CharlieNotBrown
