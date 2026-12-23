# Browser Extension Adapter (`Open Intelligent UI` · Chrome / Edge)

将 **Open Intelligent UI** 的 7 类 Warm Tactile 交互卡片（2×2 流程图逐步演示、安全矢量图 + 全屏缩放灯箱、滑块计算器、多视角对比卡、可勾选清单、排序指标条、速览卡）直接带进网页版 **Gemini**、**DeepSeek**、**ChatGPT** 与 **Claude**。

- **无需 API Key**，无需启动本地后台服务
- **自动识别网页版 Gemini 的通用 `代码段` / `Code snippet` / `json` 块**（精准匹配 schema，不误伤普通代码和配置 JSON）
- **Shadow DOM 样式隔离**，自适应宿主浅色 / 深色主题，不影响原网页排版
- 每张卡片右下角支持 **`查看源码`** 随时切回原始代码块

## 30 秒安装（Chrome / Edge）

1. 在仓库根目录构建扩展（如果 `dist/` 已存在可跳过）：
   ```bash
   npm install
   npm run build:extension
   ```
2. 打开浏览器扩展页：
   - Chrome：`chrome://extensions/`
   - Edge：`edge://extensions/`
3. 打开右上角 **「开发者模式」**
4. 点击 **「加载已解压的扩展程序」**，选择：
   `adapters/browser-extension/dist`

## 在网页版 Gemini 里使用

1. 点击浏览器工具栏的 **Open Intelligent UI** 图标 → 点 **「复制 Gemini Skill 完整指令」**。
2. 在 [gemini.google.com](https://gemini.google.com) 左侧进入 **自定义 → Skill → 手动创建**：
   - 名称：`open-intelligent-ui`
   - 描述：点扩展弹窗里的 **「复制 Skill 名称与触发描述」**
   - 指令：粘贴完整指令
3. 回到任意对话发送：`/open-intelligent-ui 介绍一下空调的运行原理`（**之前已经生成过 `代码段` 的旧对话，装完扩展直接刷新页面也会自动变成卡片！**）。
