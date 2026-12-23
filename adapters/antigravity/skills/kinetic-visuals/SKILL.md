---
name: kinetic-visuals
description: Design system and motion recipes for Warm Tactile (风格 4 · 温和卡片风) inline <agent-embed> escape-hatch visualizations (topology flows, sequence timelines, custom SVG diagrams). Read this skill whenever building an inline <agent-embed> visualization that cannot be covered by the visual-expression_visual_ui MCP App components.
---

# Warm Tactile Escape-Hatch Visuals — 温和卡片风动态微图指南

当回答需要**空间拓扑、数据流转、异步时序、协议握手或可交互 SVG 原理图**，超出本地 MCP App（`render_comparison` / `render_calculator` / `render_checklist` / `render_metrics` / `render_cards`）的 5 类标准组件范围时，使用本规范创建轻量 `<agent-embed>` 动态微图。

> [!IMPORTANT]
> **优先使用 MCP App，SVG 仅作逃生舱。**
> 常规对比、估算、清单、指标条、要点卡片一律调用 `visual-expression_visual_ui` 工具；本 Skill 只处理需要自定义几何路径或动态流转的机理图。

---

## 1. 视觉底座与约束（100% 双主题自适应）

1. **依赖与嵌入**：
   - `<head>` 仅引入 `<script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>`（禁止其他外部 CDN）。
   - 保存到 Artifact 目录（`UserFacing: true`, `RequestFeedback: false`），正文使用 `<agent-embed src="file:///..."></agent-embed>` 嵌入。
   - **尺寸红线**：高度目标 `180px ~ 360px`（硬上限 `450px`）；严禁顶层出现 `h-screen`、`min-h-screen`、`100vh`、`height: 100%`。字号底线 `12px`（`text-xs`）。
   - **窄屏自适应**：多列网格统一使用 `grid-cols-1 sm:grid-cols-2 min-w-0`，宽 SVG 放入 `w-full overflow-x-auto` 容器，禁止固定高度 `overflow-y-auto` 嵌套滚动条。
2. **严禁硬编码颜色**：
   - 全程使用宿主注入的语义 CSS 变量：`--foreground`、`--muted-foreground`、`--card`、`--card-border`、`--border`、`--primary`、`--accent`、`--success`、`--warning`、`--error`、`--chart-1` ~ `--chart-6`。
   - 严禁写死 `text-white`、`bg-slate-900`、`#000`/`#fff` 纯色底字，严禁在 `:root` 声明变量 fallback。
   - 如使用 `<canvas>`，监听 `window.addEventListener('themechange', draw)` 重绘。
3. **与 MCP App 统一的「温和卡片风（Warm Tactile）」美学**：
   - **去掉冗余点阵底与过度霓虹光晕**，保持干净透明画布融入对话流。
   - **大圆角柔和卡片**：`rounded-2xl`、`bg-[var(--card)]`、`border-[1.5px] border-[var(--card-border)]` 与轻弥散阴影。
   - **语义胶囊标签**：绿（`var(--success)`）、琥珀（`var(--warning)`）、主色（`var(--primary)`），统一用 `color-mix(in srgb, <var> 14%, transparent)` 调出柔和胶囊底色。
   - **克制微动效**：优先柔和流光虚线、低速脉冲节点、悬停高亮聚焦与 `Play / Pause` 控制；过渡曲线 `cubic-bezier(0.22, 1, 0.36, 1)`，兼容 `prefers-reduced-motion`。

---

## 2. 标准 HTML/CSS 骨架（直接复用）

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
    * { box-sizing: border-box; }
    html, body { width: 100%; margin: 0; padding: 0; }

    .wt-surface {
      background: var(--card);
      border: 1.5px solid var(--card-border);
      box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--foreground) 12%, transparent);
    }

    .wt-node {
      background: var(--card);
      border: 1.5px solid var(--card-border);
      border-radius: 16px;
      box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--foreground) 12%, transparent);
      transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
                  opacity 200ms ease,
                  border-color 180ms ease,
                  background-color 180ms ease;
    }
    .wt-node:hover, .wt-node.is-active {
      transform: translateY(-1px);
      background: color-mix(in srgb, var(--primary) 9%, var(--card));
      border-color: color-mix(in srgb, var(--primary) 55%, transparent);
    }

    .has-focus .dimmable { opacity: 0.35; }
    .has-focus .dimmable.is-focus { opacity: 1; }

    @keyframes flowDash {
      from { stroke-dashoffset: 32; }
      to   { stroke-dashoffset: 0; }
    }
    .flow-beam {
      stroke-dasharray: 7 9;
      animation: flowDash 1.5s linear infinite;
    }

    .is-paused * { animation-play-state: paused !important; }
    @media (prefers-reduced-motion: reduce) {
      * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }
  </style>
</head>
<body class="w-full bg-transparent text-[var(--foreground)] antialiased p-0 m-0">
  <div class="w-full py-2 min-w-0 space-y-2.5">
    <!-- 顶部柔和胶囊栏（标题 + 最多 1 个轻控按钮/Play-Pause） -->
    <!-- 主 SVG 画布（包在 .wt-surface rounded-2xl 内，无点阵噪音） -->
    <!-- 底部单行微注条（Hover 节点时切换 ≤16 字短说明，固定高度不跳动） -->
  </div>
</body>
</html>
```

---

## 3. 适用动态机理范式（仅限逃生舱场景）

| 范式 | 适用场景 | 推荐高度 |
| :--- | :--- | :--- |
| **流光信号拓扑** | 请求链路、事件循环、微任务队列、数据管道 | `220~320px` |
| **节拍演进轨道** | 协议握手、状态机跃迁、生命周期时序 | `190~270px` |
| **动态机理对比镜** | 串行 vs 并发流向对比、新旧路径可视化 | `210~300px` |

### 柔和流光路径参考

```xml
<path id="route-main" d="M 80 100 C 160 100, 180 60, 260 60"
      fill="none" stroke="var(--primary)" stroke-width="2" stroke-opacity="0.35" />
<path d="M 80 100 C 160 100, 180 60, 260 60"
      fill="none" stroke="var(--primary)" stroke-width="2" class="flow-beam" />
<circle r="4" fill="var(--primary)">
  <animateMotion dur="2.2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
    <mpath href="#route-main" />
  </animateMotion>
</circle>
```

---

## 4. 发布前自检

- [ ] **是否真需要逃生舱**：该场景是否无法用 `visual-expression_visual_ui` 的 5 个 MCP App 组件表达？
- [ ] **零文字墙**：组件内无大段说明、每条标签/微注 ≤16 字？
- [ ] **温和卡片风一致**：是否使用大圆角（`rounded-2xl`）、柔和语义胶囊、无多余点阵底或厚重霓虹发光？
- [ ] **双主题 & 窄屏安全**：无硬编码纯黑白底字、无 `:root` fallback、无 `100vh`/`h-screen`、高度 ≤`450px`？
