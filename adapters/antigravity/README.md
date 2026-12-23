# Antigravity Adapter (`visual-expression` v3.1.0)

本目录是 **Open Intelligent UI** 的 **Antigravity** 适配版（基于 MCP App 协议的 `visual_ui` 本地交互卡片服务），保留了 Warm Tactile（温和卡片风）视觉语言和「叙事节奏优先 + 就地微图微表」规则。

## 与 DeepSeek Harness (`dsh`) 原生版的差异

| 能力 | `dsh` 原生插件（仓库根目录） | Antigravity 适配版（本目录） |
| :--- | :---: | :---: |
| 交互组件数量 | **7 类**（含真 SVG 流程图与白名单 `ui-svg`） | **5 类**（MCP App 独立渲染） |
| 正文流式边打字边渲染 | ✅ 原生 `partial-json` 渐进长出 | 依赖工具调用完成后展示卡片 |
| 额外工具调用往返 | 0 次 | 每次出卡 1 次 MCP 工具调用 |
| 可读流程图 / 示意图 | 原生 `ui-flow`（2×2 / 逐步演示 / 放大）+ `ui-svg` | 柔和色块 Mermaid 微图 + `<agent-embed>` 逃生舱 |
| 双向追问回传 | ✅ `setDraft` / `submit` 一键回传 | ✅ 卡片底部轻量回传至下轮对话 |

## 安装方法

1. 在 `mcp-app/` 目录安装依赖（产物 `dist/app.html` 已预构建）：
   ```bash
   cd adapters/antigravity/mcp-app
   npm install
   ```
   如需修改卡片样式或逻辑后重新构建：
   ```bash
   npm run build
   ```
2. 将本目录链接或复制到 Antigravity 插件目录：
   - Windows: `%USERPROFILE%\.gemini\config\plugins\visual-expression`
   - macOS / Linux: `~/.gemini/config/plugins/visual-expression`
3. 重启 Antigravity 或刷新插件列表，确认 `visual-expression` 已启用。

## 包含的 5 个 MCP App 工具

| 工具名 | 适用场景 |
| :--- | :--- |
| `render_comparison` | ≥2 个方案/产品/架构的多视角选型对比（支持切换 `lenses`） |
| `render_calculator` | 含滑块/开关/单选的成本、容量、阈值实时试算器 |
| `render_checklist` | ≥3 步排障/配置/上线清单（进度条 + 单行命令一键复制） |
| `render_metrics` | 多组数值指标排序对比与最优绿胶囊标记 |
| `render_cards` | 平行无序条目总览（仅限工具/书单/插件等集合，不用于原理解析） |
