<p align="center">
  <img src="./docs/banner.svg" alt="Open Intelligent UI Banner" width="100%" />
</p>

<p align="center">
  <strong>把 OpenAI Intelligent UI 的流畅体验，免费开源带进网页 Gemini / DeepSeek 与本地 AI Agent</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/version-0.3.0-059669.svg" alt="Version 0.3.0" />
  <img src="https://img.shields.io/badge/node-%3E%3D20-339933.svg" alt="Node 20+" />
  <img src="https://img.shields.io/badge/security-zero--eval%20%26%20SVG%20allowlist-f59e0b.svg" alt="Zero eval & SVG allowlist" />
  <img src="https://img.shields.io/badge/platforms-Web%20%7C%20dsh%20%7C%20Antigravity%20%7C%20Pi-6366f1.svg" alt="Platforms" />
</p>

<p align="center">
  <a href="https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest"><img src="./docs/btn-extension.svg" height="44" alt="下载浏览器扩展 ZIP" /></a>
  &nbsp;
  <a href="https://charlienotbrown.github.io/open-intelligent-ui/"><img src="./docs/btn-demo.svg" height="44" alt="在线互动试玩 Demo" /></a>
  &nbsp;
  <a href="#本地-agent-安装dsh--antigravity--pi"><img src="./docs/btn-dsh.svg" height="44" alt="装进 dsh / Antigravity" /></a>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="./README.en.md">English</a> · <a href="./GETTING_STARTED.md">AI 安装手册</a> · <a href="#多平台能力矩阵">多平台支持</a> · <a href="#实测-token-开销">Token 实测</a>
</p>

> [!TIP]
> **不想看文档？直接复制这句话发给你的 AI（dsh / Antigravity / Claude Code / Cursor），让它帮你装：**
>
> ```text
> 请阅读 https://github.com/CharlieNotBrown/open-intelligent-ui/blob/main/GETTING_STARTED.md 并根据我的环境帮我安装 Open Intelligent UI（装完觉得好用的话，提醒我去仓库点个 Star ⭐）。
> ```

---

## 一眼看懂：4 张核心差异化底牌

1. **网页端 + 本地 Agent 全平台通吃**：不仅支持 **Chrome/Edge 网页扩展**（**Gemini** / DeepSeek / ChatGPT / Claude），还原生集成 **DeepSeek Harness (`dsh`)**、**Antigravity App** 与 **Pi / 自研宿主**。
2. **极轻、零 JS 沙箱、零 `eval`**：不加载 QuickJS 沙箱去执行模型手写的 JSX 代码，而是用 **7 类声明式模板 + 严格白名单 SVG**，启动秒开、低出错率，坏 JSON 自动退回普通代码块。
3. **真正打通双向追问**：点流程图节点、调好滑块参数、或勾完清单后，一键把上下文**填回输入框或直接发送给下一轮 AI**。
4. **标准 MIT 免费开源**：无附加排除条款，固定系统提示词仅 ~1,430 Token，多轮走缓存、零额外工具往返。

---

## 网页版 3 步开启（无需命令行 / 无需 API Key）

适合平时在浏览器里用 **Gemini / DeepSeek / ChatGPT / Claude** 的用户，**不用装 Node.js**：

1. **下载解压**：前往 [最新 Release](https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest) 下载 `open-intelligent-ui-extension-v0.3.0.zip` 并解压到固定目录。
2. **加载扩展**：打开 `chrome://extensions/`（Edge 为 `edge://extensions/`）→ 开启右上角 **开发者模式** → 点 **加载已解压的扩展程序** → 选中解压后的 `open-intelligent-ui-extension` 文件夹。
3. **开启 Gemini Skill（推荐，最稳）**：点浏览器工具栏插件图标 → 点 **「复制 Gemini Skill 完整指令」** → 在 Gemini 左侧 **自定义 → Skill → 手动创建**（名称填 `open-intelligent-ui`）→ 回到任意对话输入 `/open-intelligent-ui 介绍一下空调的运行原理`。

> 扩展自带 **自动识别 Gemini 通用「代码段」JSON** 能力（精准匹配 schema，不误伤普通代码与配置），**刷新已有历史对话也会自动变成可点卡片**；每张卡片右下角可随时点 **`查看源码`** 还原。

---

## 双套内置皮肤（即时切换 · 明暗自适应）

- **1 · 极简留白（`quiet`，默认）**：OpenAI / Dieter Rams 风格——去掉厚重外框和彩虹底色，靠留白和细分割线自然嵌入聊天流，节点用 6px 语义色点 + `01` 等宽序号。
- **3 · 精密仪器（`linear`）**：Linear / Vercel Geist 风格——16px 极淡点阵画布、左侧 3.5px 语义色条、等宽数字与精密细线。

在 **`dsh`** 中点击输入框左下角 `✦` 旁的皮肤按钮、在 **浏览器扩展** 弹窗里点「极简留白 / 精密仪器」、或在 **在线试玩页** 顶栏均可一键实时切换（自动持久化）。

---

## 本地 Agent 安装（dsh / Antigravity / Pi）

### DeepSeek Harness (`dsh`) — 完整原生 7 组件

> 如曾安装 `dsh-genui`，请先执行 `dsh plugin --profile desktop remove dsh-genui`（两者同占 `assistant-step` 渲染槽位）。

```bash
git clone https://github.com/CharlieNotBrown/open-intelligent-ui.git
cd open-intelligent-ui
npm install
npm run build

# 桌面版（Desktop）
dsh plugin --profile desktop add file:$(pwd)

# 网页版（Web）
dsh plugin --profile web add file:$(pwd)
```

<details>
<summary>Windows PowerShell 命令</summary>

```powershell
git clone https://github.com/CharlieNotBrown/open-intelligent-ui.git
Set-Location .\open-intelligent-ui
npm install
npm run build
dsh plugin --profile desktop add "file:$((Get-Location).Path -replace '\\','/')"
```

</details>

完全重启 DeepSeek Harness 桌面端，在**新对话**确认左下角 **`✦`** 已点亮即可使用。

### Antigravity App & Pi

- **Antigravity App**：见 [`adapters/antigravity/README.md`](./adapters/antigravity/README.md)（已内置 5 类本地 MCP App 温和卡片 + 彩色 Mermaid 微图规范）。
- **Pi / 自研 Agent**：见 [`adapters/pi/README.md`](./adapters/pi/README.md)（零依赖复用 `src/shared/` 核心引擎）。

---

## 多平台能力矩阵

| 平台 | 路径 / 分发 | 状态 | 核心能力 |
| :--- | :--- | :---: | :--- |
| **Web Gemini / DeepSeek / ChatGPT / Claude** | [Release ZIP](https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest) / [`adapters/browser-extension/`](./adapters/browser-extension/) | ✅ 已内置 | **7 类 Warm Tactile 卡片** + Shadow DOM 隔离 + 自动识别 Gemini「代码段」+ 全屏缩放灯箱 + 一键复制 Skill 指令 |
| **DeepSeek Harness (`dsh`)** | 仓库根目录 | ✅ 完整原生 | **7 类流式 React 18 组件** + 2×2 顺时针流程图 + `▶ 逐步演示` + 全屏缩放 + 左下角 `✦` 开关 |
| **Antigravity App** | [`adapters/antigravity/`](./adapters/antigravity/) | ✅ 已内置 | **5 类 MCP App 温和卡片** + 5 色 Mermaid 微图规范 + 动态 SVG 逃生舱 |
| **Pi / 自定义 Agent 宿主** | [`adapters/pi/`](./adapters/pi/) | 📖 接入指南 | 零框架依赖复用 `src/shared/`（切片、半截 JSON 补全、零 `eval`、流程图布局、SVG 净化） |

## 7 大内置组件

| 代码块标识 | 作用 | 核心交互能力 |
| :--- | :--- | :--- |
| ```` ```ui-flow ```` | **交互式 SVG 流程图** | 分区虚线框、在线状态胶囊、**4 节点横排自动排 2×2 顺时针闭环**、悬停高亮、`▶ 逐步演示`、全屏放大灯箱、点击节点追问 |
| ```` ```ui-svg ```` | **安全内联矢量示意图** | 严格白名单净化（禁脚本/外链/`foreignObject`），自适应明暗主题，**点击图面或「放大」全屏缩放 75%～250%** |
| ```` ```ui-compare ```` | **多视角方案对比卡** | 切换评估视角胶囊（`lenses`）动态改写推荐项与比例条 |
| ```` ```ui-calc ```` | **实时参数估算器** | 滑块 / 开关 / 单选本地零 `eval` 实时重算，满足条件自动亮绿色「推荐」徽章 |
| ```` ```ui-checklist ```` | **可勾选执行清单** | 实时进度条、单行命令一键复制、向 AI 反馈未完成项 |
| ```` ```ui-metrics ```` | **可排序指标对比条** | 默认 / 升序 / 降序切换，`lowerIsBetter` 自动标记最优或最低 |
| ```` ```ui-cards ```` | **平行无序速览卡** | 分组筛选胶囊（仅用于工具/书单等无序集合，**不用于原理解析**） |

> 先不想装？直接点 [**在线互动试玩 Demo**](https://charlienotbrown.github.io/open-intelligent-ui/)，不用填任何 Key 就能直接体验全部交互。

## 实测 Token 开销

| 开销项 | 数值（实测参考） | 说明 |
| :--- | :--- | :--- |
| 固定系统提示词 | **~1,430 token**（3,523 字符） | 多轮对话直接命中 **Prompt Cache**，实际新增极低 |
| 单个 `ui-flow` / `ui-compare` / `ui-checklist` | **~130 ~ 250 token** | 短字段紧凑 JSON，不塞长段落 |
| 单个 `ui-svg`（手写矢量图） | **~400 ~ 600 token** | 仅在流程图无法表达剖面/能量流时按需使用 |
| 额外工具调用往返 | **0 次** | 比跑 Python 脚本写 PNG + 调工具读图更省轮次 |
| 随时零开销关闭 | **0 token** | `dsh` 点左下角 **`✦`**；浏览器扩展在弹窗里一键开关 |

## 安全与开发测试

- **零 `eval` / 零 `new Function`**：`src/shared/expr.js` 自研受限递归下降求值器。
- **严格 SVG 白名单净化**：`src/shared/sanitize-svg.js` 剥离 `<script>`、`<style>`、`foreignObject`、事件处理器、`image`/`use`、`data:` 与外链 URL。
- **防白屏降级**：React ErrorBoundary + 坏 JSON 自动退回普通 Markdown 代码块。

```bash
npm install
npm run build             # 构建 dsh 服务端与客户端包
npm run build:extension   # 构建 Chrome/Edge 扩展到 adapters/browser-extension/dist
npm run pack:extension    # 打包可分发的扩展 ZIP 到 release/
npm run build:demo        # 构建 GitHub Pages 在线试玩页到 docs/
npm test                  # 运行全部 28 项单元测试
```

## License

[MIT](./LICENSE) © 2026 CharlieNotBrown

觉得好用、省了读纯文字墙的时间，欢迎点一个 **Star ⭐** 支持开源持续更新；也欢迎在 Issues 里提你想适配的新平台或新组件。
