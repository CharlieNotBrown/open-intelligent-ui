# Pi & Custom Agent Host Integration Guide

**Open Intelligent UI** 的核心解析与布局引擎位于仓库根目录 `src/shared/`，**完全零框架依赖**，可直接复用到 **Pi** 或任何支持自定义 Markdown / 消息渲染器的 AI Agent 平台。

## 可直接复用的零依赖核心模块

| 模块 | 路径 | 职责 |
| :--- | :--- | :--- |
| 切片器 | `src/shared/split-text.js` | 将流式或已完成的助手文本切分为 Markdown 与 `ui-*` 组件块 |
| 半截 JSON 补全 | `src/shared/partial-json.js` | 在模型未输出完代码块时容错补全括号与引号，实现渐进式渲染 |
| 安全公式求值 | `src/shared/expr.js` | 零 `eval` / 零 `new Function` 数学表达式求值器（用于 `ui-calc`） |
| 流程图布局引擎 | `src/shared/flow-layout.js` | 计算分层、分组框、2×2 顺时针循环、回流闭环与防裁切 `viewBox` |
| SVG 白名单净化 | `src/shared/sanitize-svg.js` | 剥离 `<script>` / `<style>` / `foreignObject` / 事件与外链，仅保留安全矢量图 |

## 3 步接入思路

1. **注入输出协议**：把 `src/server/prompt.js` 中的 `INTELLIGENT_UI_PROMPT` 追加到宿主 Agent 的系统提示词（固定约 1.4K token，支持 Prompt Cache）。
2. **拦截助手消息流**：在你的前端消息渲染器中调用：
   ```js
   import { splitAssistantText } from './src/shared/split-text.js';
   import { parsePartialJson } from './src/shared/partial-json.js';

   const segments = splitAssistantText(markdownText, isStreaming, isInterrupted);
   for (const seg of segments) {
     if (seg.kind === 'markdown') {
       renderMarkdown(seg.text);
     } else {
       const parsed = parsePartialJson(seg.raw, { isComplete: seg.complete });
       if (parsed.ok) renderWidget(seg.widgetType, parsed.value, seg.complete);
     }
   }
   ```
3. **接入组件与状态回传**：
   - React 18 宿主可直接复用 `src/client/components/` 与 `src/client/styles.css`；
   - 其他框架可按 `ui-flow` / `ui-svg` / `ui-compare` / `ui-calc` / `ui-checklist` / `ui-metrics` / `ui-cards` 的 JSON 结构渲染，并把底部「填入输入框 / 直接追问」回调绑定到你的会话输入 API。

> 欢迎提交 PR 贡献 Pi 或其他 Agent 平台的完整适配器！
