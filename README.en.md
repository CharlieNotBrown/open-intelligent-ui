<p align="center">
  <img src="./docs/banner.svg" alt="Open Intelligent UI Banner" width="100%" />
</p>

<p align="center">
  <strong>Bring OpenAI Intelligent UI-style streaming interactive interfaces into Web Gemini, DeepSeek, ChatGPT, Claude, and local AI Agents</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/version-0.3.0-059669.svg" alt="Version 0.3.0" />
  <img src="https://img.shields.io/badge/node-%3E%3D20-339933.svg" alt="Node 20+" />
  <img src="https://img.shields.io/badge/security-zero--eval%20%26%20SVG%20allowlist-f59e0b.svg" alt="Zero eval & SVG allowlist" />
  <img src="https://img.shields.io/badge/platforms-Web%20%7C%20dsh%20%7C%20Antigravity%20%7C%20Pi-6366f1.svg" alt="Platforms" />
</p>

<p align="center">
  <a href="https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest"><img src="./docs/btn-extension.svg" height="44" alt="Download Browser Extension ZIP" /></a>
  &nbsp;
  <a href="https://charlienotbrown.github.io/open-intelligent-ui/"><img src="./docs/btn-demo.svg" height="44" alt="Try Live Interactive Demo" /></a>
  &nbsp;
  <a href="#local-agent-install-dsh--antigravity--pi"><img src="./docs/btn-dsh.svg" height="44" alt="Install for dsh / Antigravity" /></a>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> · <strong>English</strong> · <a href="./GETTING_STARTED.md">AI Install Guide</a> · <a href="#platform-matrix">Platforms</a> · <a href="#token-overhead">Token Cost</a>
</p>

> [!TIP]
> **Don't want to read the docs? Paste this into your AI assistant:**
>
> ```text
> Read https://github.com/CharlieNotBrown/open-intelligent-ui/blob/main/GETTING_STARTED.md and install Open Intelligent UI for my environment. (If everything works nicely, remind me to leave a Star on the repo!)
> ```

---

## Why Open Intelligent UI?

1. **Web + Local Agents together**: Shipped as a **Chrome/Edge extension** (Web Gemini, DeepSeek, ChatGPT, Claude), a native **DeepSeek Harness (`dsh`)** streaming plugin, an **Antigravity MCP App** adapter, and a **Pi / custom host** guide.
2. **Ultra-light, zero JS sandbox, zero `eval`**: Uses **7 declarative templates + allowlist-sanitized SVG** instead of running model-authored JSX inside a QuickJS VM—fast startup, fewer broken outputs, and automatic Markdown fallback.
3. **True bidirectional follow-up**: Click any flowchart node, drag calculator sliders, or tick checklist items, then send structured context straight back into the next chat turn.
4. **Pure MIT license**: No vendor exclusions, ~1,430-token cached system prompt, zero extra tool round-trips.

## Browser Extension (3 Steps, Zero CLI, No API Key)

1. Download `open-intelligent-ui-extension-v0.3.0.zip` from [Latest Release](https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest) and extract it.
2. Open `chrome://extensions/` (or `edge://extensions/`), toggle **Developer mode**, click **Load unpacked**, and select the extracted `open-intelligent-ui-extension` folder.
3. Click the extension toolbar icon → **Copy Gemini Skill prompt** → create a manual Skill named `open-intelligent-ui` on `gemini.google.com`, then ask `/open-intelligent-ui Explain how an air conditioner works`.

Auto-detects both explicit `ui-*` fences and Web Gemini's generic `Code snippet` / `代码段` JSON blocks without touching ordinary code. Every card includes a **`查看源码` (View source)** toggle.

## Dual Built-in Skins (Instant Live Switch)

- **Quiet Canvas (`quiet`, default)**: OpenAI / Dieter Rams-inspired hairline flow blending seamlessly into chat prose with subtle 6px status dots, `01` monospaced step indices, custom thin-track sliders, and sculptural `tabular-nums`.
- **Linear Precision (`linear`)**: Linear / Vercel Geist-inspired crisp cards with a subtle 16px dot-grid SVG stage, 3.5px left accent stripes, and monospaced readouts.

Switch live from the skin toggle next to `✦` in **`dsh`**, the **browser extension popup**, or the **live demo top bar** (both Light and Dark modes supported).

## Local Agent Install (`dsh` / Antigravity / Pi)

### DeepSeek Harness (`dsh`)

```bash
git clone https://github.com/CharlieNotBrown/open-intelligent-ui.git
cd open-intelligent-ui
npm install
npm run build
dsh plugin --profile desktop add file:$(pwd)
```

- **Antigravity App**: [`adapters/antigravity/README.md`](./adapters/antigravity/README.md)
- **Pi / Custom Agents**: [`adapters/pi/README.md`](./adapters/pi/README.md)

## Platform Matrix

| Platform | Path / Distribution | Status | Capabilities |
| :--- | :--- | :---: | :--- |
| **Web Gemini / DeepSeek / ChatGPT / Claude** | [Release ZIP](https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest) | ✅ Included | **7 Warm Tactile widgets** + Shadow DOM isolation + auto-detect Gemini generic snippets + zoom lightbox |
| **DeepSeek Harness (`dsh`)** | Repo root | ✅ Full native | **7 streaming React 18 widgets** + 2×2 SVG flowchart engine + `▶` walkthrough + fullscreen zoom + `✦` toggle |
| **Antigravity App** | [`adapters/antigravity/`](./adapters/antigravity/) | ✅ Included | **5 MCP App Warm Tactile tools** + soft-tinted Mermaid rules + inline SVG escape hatch |
| **Pi / Custom Hosts** | [`adapters/pi/`](./adapters/pi/) | 📖 Guide | Zero-dependency shared kernel in `src/shared/` |

## Try the Live Demo

No API key required: **[charlienotbrown.github.io/open-intelligent-ui](https://charlienotbrown.github.io/open-intelligent-ui/)**

## Token Overhead

- **System prompt**: ~**1,430 tokens** (3,523 chars), cached cleanly across multi-turn conversations.
- **Per widget**: ~130–250 tokens (`ui-flow` / `ui-compare` / `ui-checklist`); ~400–600 tokens (`ui-svg`).
- **Extra tool round-trips**: **0**.

## Safety & Tests

- Zero `eval` / zero `new Function` math evaluator (`src/shared/expr.js`)
- Strict allowlist SVG sanitizer (`src/shared/sanitize-svg.js`)
- React ErrorBoundary + automatic Markdown fallback
- **28 unit tests** (`npm test`)

```bash
npm install
npm run build
npm run build:extension
npm run pack:extension
npm run build:demo
npm test
```

## License

[MIT](./LICENSE) © 2026 CharlieNotBrown — if this project saves you from walls of plain text, a **Star ⭐** is greatly appreciated!
