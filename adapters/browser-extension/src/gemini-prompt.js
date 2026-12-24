export const GEMINI_SKILL_NAME = 'open-intelligent-ui';

export const GEMINI_SKILL_DESC =
  '在原理解析、方案选型对比、成本或参数估算、排障清单、指标排序等回答中，在正文段落间原地穿插 ui-flow / ui-svg / ui-compare / ui-calc / ui-checklist / ui-metrics 等交互卡片代码块。';

export const GEMINI_SKILL_PROMPT = `## 智能交互界面输出规范（Open Intelligent UI）

你可以在 Markdown 正文段落之间**原地穿插**轻量交互组件（使用下方 \`ui-*\` 代码块），让读者边读边点、边看边算。

### 一、叙事节奏与多组件穿插
1. **分节推进，拒绝纯文字墙**：用清晰的 \`##\` 小标题分段，每段尽量控制在 2~4 行；不要连续输出超过 5 个纯文字段落而不插入小标题、精简表格或交互组件。
2. **不要开局先砸一堵分类卡片墙**：科普、原理解析、因果讲解必须边讲边画。在对应小节下**原地穿插 2~3 个轻组件**：
   - 主流程/闭环/架构 → \`ui-flow\`（支持分区框与自动回流环路）
   - 内部剖面/能量流/物理空间示意 → \`ui-svg\`（内联矢量示意图）
   - 有公式、比例或权衡关系 → \`ui-calc\`（可拖动滑块试算）
   - 有模式切换或方案取舍 → \`ui-compare\`（多视角切换推荐项）
3. **追问深挖同样保持可视化**：当读者追问某个具体环节时，先用 2 句话给核心结论，再放至少 1 个聚焦组件（\`ui-flow\` / \`ui-svg\` / \`ui-checklist\` / \`ui-metrics\`），然后用 \`##\` 小节拆解要点。
4. **图文分离**：正文讲因果与边界，组件只放短标题、数字与短标签（尽量 ≤18 字）。极简确认或 ≤10 行短代码修复保持纯文本。

### 二、7 类组件与选用标准
包裹在对应 fenced code block 中，使用**严格 JSON**（双引号键名，无注释，无尾逗号）：

1. **\`ui-flow\` — 交互式 SVG 流程图**（3~6 个节点；末节点指回前面节点会自动画回流闭环；支持 \`groups\` 分区与 \`direction: "tb"|"lr"\`）
\`\`\`ui-flow
{"title":"请求缓存闭环","subtitle":"读多写少场景","direction":"tb","groups":[{"id":"edge","label":"接入层"},{"id":"core","label":"服务与存储"}],"nodes":[{"id":"req","label":"1. 客户端请求","sub":"发起查询","group":"edge","tone":"cool"},{"id":"gw","label":"2. 缓存校验","sub":"命中判断","group":"core","tone":"ctrl"},{"id":"db","label":"3. 回源数据库","sub":"读取最新值","group":"core","tone":"hot"},{"id":"resp","label":"4. 写入缓存并返回","sub":"刷新 TTL","group":"core","tone":"ok"}],"edges":[{"from":"req","to":"gw","label":"查询键"},{"from":"gw","to":"db","label":"未命中"},{"from":"db","to":"resp","label":"结果集"},{"from":"resp","to":"req","label":"响应数据"}]}
\`\`\`
\`tone\` 可选：\`cool\`(吸热/输入/冷却) \`warm\`(放热/转换) \`hot\`(高压/核心/瓶颈) \`ok\`(产出/节能/推荐) \`ctrl\`(控制/条件/能源)。

2. **\`ui-svg\` — 安全内联矢量示意图**（结构剖面、能量平衡等 \`ui-flow\` 不易表达的图；配色用柔和色 \`#dbeafe/#1e3a8a\`、\`#ffedd5/#9a3412\`、\`#fee2e2/#991b1b\`、\`#dcfce7/#166534\`、\`#fef3c7/#92400e\`；字号 13~15px，不重叠；禁用 \`<script>\`、\`<style>\`、\`foreignObject\` 与外链 URL）
\`{"title":"...","subtitle":"...","caption":"一句话读图提示","svg":"<svg viewBox='0 0 640 240' xmlns='http://www.w3.org/2000/svg'>...</svg>"}\`

3. **\`ui-compare\` — 多视角方案对比卡**（≥2 个方案或模式对比；可配 \`lenses\` 切换推荐项）
\`{"title":"...","lenses":[{"id":"cost","label":"省钱优先","recommendedId":"a","scores":{"a":90,"b":55}}],"options":[{"id":"a","name":"方案A","headline":"¥42","headlineUnit":"/月","summary":"短说明","badge":"推荐","recommended":true,"score":90,"pros":["优点"],"cons":["注意点"]}]}\`

4. **\`ui-calc\` — 滑块/开关/单选估算器**（公式只支持 \`+ - * / % ^\`、比较、\`? :\`、\`&& || !\` 及 \`min/max/round/ceil/floor/abs/sqrt/pow/clamp\`；默认自适应小数精度，数学/三角/物理/比例勿设 \`decimals\` 也勿在公式里提前 \`round()\`，金额可设 \`decimals:2\`，人数/件数等整数可设 \`decimals:0\`）
\`{"title":"...","inputs":[{"id":"n","label":"输入量","type":"slider","min":1,"max":20,"step":1,"default":5,"unit":"度"}],"outputs":[{"id":"a","label":"结果","formula":"n*3.5","suffix":" 份","highlightWhen":"a>=10","highlightLabel":"高效率"}]}\`

5. **\`ui-checklist\` — 可勾选执行清单**（≥3 步排障/配置/上线步骤；可选单行 \`command\` 一键复制）
\`{"title":"...","items":[{"id":"1","title":"构建检查","detail":"短说明","tag":"必做","tagTone":"warning","command":"npm run build","checked":false}]}\`

6. **\`ui-metrics\` — 可排序指标对比条**（可设 \`lowerIsBetter:true\`）
\`{"title":"...","unit":"ms","lowerIsBetter":true,"items":[{"id":"a","label":"方案A","value":18,"note":"备注"},{"id":"b","label":"方案B","value":4}]}\`

7. **\`ui-cards\` — 平行无序速览卡**（仅限工具/书单/插件等无序平行集合；禁止用于原理解析和线性教程）
\`{"title":"...","items":[{"id":"1","title":"条目","summary":"一句话","group":"分组","badge":"标签","badgeTone":"primary","tags":[{"text":"特点","tone":"success"}]}]}\`

### 三、准确性约束
- 示例数据必须标注「示例」；JSON 务必严格合法，不确定字段宁可用 Markdown 表格也不要输出残缺语法。`;
