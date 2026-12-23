<p align="center">
  <img src="./docs/banner.svg" alt="Open Intelligent UI Banner" width="100%" />
</p>

<p align="center">
  <strong>把 OpenAI Intelligent UI 的流畅体验，免费开源带进本地 AI Agent 聊天流</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/version-0.2.1-059669.svg" alt="Version 0.2.1" />
  <img src="https://img.shields.io/badge/node-%3E%3D20-339933.svg" alt="Node 20+" />
  <img src="https://img.shields.io/badge/security-zero--eval%20%26%20SVG%20allowlist-f59e0b.svg" alt="Zero eval & SVG allowlist" />
  <img src="https://img.shields.io/badge/platforms-dsh%20%7C%20Antigravity%20%7C%20Pi-6366f1.svg" alt="Platforms" />
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="./README.en.md">English</a> · <a href="#30-秒极速安装">快速安装</a> · <a href="#多平台能力矩阵">多平台支持</a> · <a href="#实测-token-开销">Token 实测</a>
</p>

---

受 [OpenAI Intelligent UI](https://openai.com/index/how-we-built-intelligent-ui/) 启发，**Open Intelligent UI** 采用 **Warm Tactile（温和卡片风）** 设计，让 AI 在回答时**边讲边画、边打字边长出可交互卡片、流程动画与矢量示意图**——不再一口气丢给你一堵纯文字墙，也不必为了画张图去跑脚本碰目录权限。

仓库根目录是 **DeepSeek Harness (`dsh`)** 原生流式插件（可直接用 `dsh plugin add` 一行安装）；同时内置 **Antigravity MCP App** 适配版和 **Pi / 自定义 Agent** 接入指南。

## 为什么做这个项目？

| 维度 | 普通 Markdown 回复 | 跑脚本写 PNG / 整页卡片 | **Open Intelligent UI (`dsh` 原生)** |
| :--- | :--- | :--- | :--- |
| 阅读节奏 | 大段纯文字墙，难扫读 | 要么先甩一墙卡片，要么等脚本跑完 | **正文分段 + 就地穿插轻组件** |
| 流式体验 | 只有文字滚动 | 需等全部生成/执行完毕 | **边吐字边长出卡片**，保住已拖动的滑块状态 |
| 互动性 | 静态只读，想细问要重打字 | 静态图片无法点击 | **逐步演示、滑块重算、全屏缩放、一键带参数追问** |
| 额外工具轮次 | 0 | 2～3 轮（写脚本→报错→看图） | **0 轮额外往返** |
| 失败兜底 | — | 目录权限失败直接报错中断 | **坏 JSON 自动退回普通代码块 + ErrorBoundary** |

## 多平台能力矩阵

不同 Agent 宿主开放的前端能力不同，本项目按平台如实提供最优形态：

| 平台 | 路径 | 状态 | 交互组件与渲染方式 |
| :--- | :--- | :---: | :--- |
| **DeepSeek Harness (`dsh`)** | 仓库根目录 | ✅ 完整支持 | **7 类原生流式 React 18 组件** + 2×2 顺时针 SVG 流程图 + `▶ 逐步演示` + 全屏缩放灯箱 + 左下角 `✦` 一键开关 |
| **Antigravity App** | [`adapters/antigravity/`](./adapters/antigravity/) | ✅ 已内置 | **5 类本地 MCP App 温和卡片**（对比/计算器/清单/指标/速览）+ 柔和色块 Mermaid 微图规范 + 动态 SVG 逃生舱 |
| **Pi / 自定义 Agent 宿主** | [`adapters/pi/`](./adapters/pi/) | 📖 接入指南 | 零框架依赖复用 `src/shared/`（切片器、半截 JSON 补全、零 `eval` 求值、SVG 布局与白名单净化）+ `ui-*` 协议 |

## 7 大内置组件（`dsh` 原生版）

| 代码块标识 | 作用 | 核心交互能力 |
| :--- | :--- | :--- |
| ```` ```ui-flow ```` | **交互式 SVG 流程图** | 分区虚线框、在线状态胶囊、**4 节点横排自动排 2×2 顺时针闭环**、悬停高亮上下游、`▶ 逐步演示`、全屏放大灯箱、点击节点追问 |
| ```` ```ui-svg ```` | **安全内联矢量示意图** | 严格白名单净化（禁脚本/外链/`foreignObject`），自适应明暗主题，**点击图片或「放大」全屏缩放 75%～250%** |
| ```` ```ui-compare ```` | **多视角方案对比卡** | 切换评估视角胶囊（`lenses`）动态改写推荐项与比例条，绿/琥珀语义标签区分优缺点 |
| ```` ```ui-calc ```` | **实时参数估算器** | 滑块 / 开关 / 单选本地零 `eval` 实时重算，满足条件自动亮绿色「推荐」徽章 |
| ```` ```ui-checklist ```` | **可勾选执行清单** | 实时进度条、单行命令一键复制、向 AI 反馈未完成项 |
| ```` ```ui-metrics ```` | **可排序指标对比条** | 默认 / 升序 / 降序切换，`lowerIsBetter` 自动标记最优或最低 |
| ```` ```ui-cards ```` | **平行无序速览卡** | 分组筛选胶囊（仅用于工具/书单/插件等无序集合，**不用于原理解析**） |

> 叙事纪律：**科普与原理解析优先用 `##` 小标题 + 短段落 + 就地穿插 `ui-flow` / `ui-svg` / `ui-calc`**，不会开局先砸一堵分类卡片墙。

## 实测 Token 开销（公开透明）

| 开销项 | 数值（实测参考） | 说明 |
| :--- | :--- | :--- |
| 固定系统提示词 | **~1,430 token**（3,523 字符） | 与 MCP 工具定义方案同档位；多轮对话直接命中 **Prompt Cache**，实际新增极低 |
| 单个 `ui-flow` / `ui-compare` / `ui-checklist` | **~130 ~ 250 token** | 紧凑短字段 JSON，不塞长段落 |
| 单个 `ui-svg`（手写矢量图） | **~400 ~ 600 token** | 仅在流程图无法表达剖面/能量流时按需使用 |
| 额外工具调用往返 | **0 次** | 相比写 Python 脚本画 PNG + 调工具读图，总轮次和耗时更少 |
| 随时零开销关闭 | **0 token** | 点聊天框左下角 **`✦`** 一键停用提示词注入并持久化 |

## 30 秒极速安装

### 1. DeepSeek Harness (`dsh`) — 推荐

> 注意：如曾安装 `dsh-genui`，请先执行 `dsh plugin --profile desktop remove dsh-genui`（两者同占 `assistant-step` 渲染槽位）。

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

完全重启 DeepSeek Harness 桌面端（或刷新网页版），在**新对话**中确认输入框左下角 **`✦`** 已点亮即可使用。

> 升级本地源码后若 pnpm 复用了旧缓存，先执行一次 `dsh plugin --profile desktop remove dsh-intelligent-ui` 再重新 `add`。

### 2. Antigravity App

见 [`adapters/antigravity/README.md`](./adapters/antigravity/README.md)：在 `adapters/antigravity/mcp-app` 执行 `npm install`，将该目录放到 Antigravity 插件目录 `~/.gemini/config/plugins/visual-expression` 即可。

### 3. Pi 或自定义 Agent 平台

见 [`adapters/pi/README.md`](./adapters/pi/README.md)：可直接导入 `src/shared/` 下的零依赖解析器、布局引擎与 SVG 净化器。

## 试着问这 4 个问题

1. **原理解析（正文 + 2×2 循环流程图 + 逐步演示）**
   > 介绍一下空调的运行原理
2. **变量试算（拖动滑块实时切换推荐方案）**
   > 对比云函数和常驻容器，做个能调日请求量的月成本滑块，看看多少流量划得来
3. **多视角选型（切换评估维度动态改推荐）**
   > 对比 SQLite、PostgreSQL 和 DuckDB，帮我按个人项目、中小团队、分析场景分别推荐
4. **排障清单（逐项打勾 + 复制命令 + 反馈剩余项）**
   > 给我一份 Node.js 服务上线前的可勾选检查清单，带上关键命令

## 安全与工程保障

- **零 `eval` / 零 `new Function`**：`ui-calc` 使用自研受限递归下降求值器（[`src/shared/expr.js`](./src/shared/expr.js)），仅允许四则运算、比较、三元与白名单数学函数。
- **严格 SVG 白名单净化**：[`src/shared/sanitize-svg.js`](./src/shared/sanitize-svg.js) 自动剥离 `<script>`、`<style>`、`foreignObject`、事件处理器、`image`/`use`、`data:` 与外链 URL，仅保留安全本地 `#id` 引用。
- **防白屏降级**：`WidgetErrorBoundary` + `AssistantNodeView` 参数判空保护 + 残缺完成态 JSON 自动退回普通 Markdown 代码块。
- **自研布局与自动测试**：`npm test` 覆盖 **24 项单元测试**（公式求值、流式 JSON 补全、切片、SVG 净化、2×2/竖排/回流布局、调试端点与客户端 ModuleLoader 加载检查）。
- **明暗主题自适应**：直接使用 `dsh` 宿主 `--dsw-alias-*` 设计变量，亮色/暗色模式无缝切换。

## 项目结构

```text
open-intelligent-ui/
├── docs/
│   └── banner.svg                # 仓库矢量头图
├── adapters/
│   ├── antigravity/              # Antigravity MCP App 适配版 (visual-expression v3.1.0)
│   └── pi/README.md              # Pi 与自定义 Agent 宿主接入指南
├── lib/
│   ├── index.js                  # dsh Cordis 服务端入口
│   └── client.js                 # dsh 浏览器客户端包（Window ModuleLoader）
├── src/
│   ├── shared/                   # 零框架依赖核心：expr / partial-json / flow-layout / sanitize-svg / split-text
│   ├── server/                   # prompt.js & index.js（提示词开关与调试日志端点）
│   └── client/                   # Warm Tactile 7 类 React 组件 + DiagramLightbox 灯箱
├── test/                         # 24 项 Node 内置测试
├── build.mjs
├── cordis.patch.yml
└── package.json
```

## Roadmap

- [ ] 思考过程渐进可视化（零额外 Token 把流式 `reasoning` 拆成动态步骤条）
- [ ] 首轮精简主干 + 按需展开模式（进一步降低单轮输出 Token）
- [ ] Pi 原生扩展包（欢迎社区 PR）
- [ ] 补充实机演示 GIF 与多分辨率截图

## License

[MIT](./LICENSE) © 2026 CharlieNotBrown

如果这个项目对你有帮助，欢迎点一个 **Star** ⭐，也欢迎在 Issues 里提交你想支持的 Agent 平台或组件想法。
