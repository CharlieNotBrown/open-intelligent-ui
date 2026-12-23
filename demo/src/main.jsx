import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { FlowDiagramCard } from '../../src/client/components/FlowDiagramCard.jsx';
import { CalculatorCard } from '../../src/client/components/CalculatorCard.jsx';
import { ComparisonCard } from '../../src/client/components/ComparisonCard.jsx';
import { SvgDiagramCard } from '../../src/client/components/SvgDiagramCard.jsx';
import { ChecklistCard } from '../../src/client/components/ChecklistCard.jsx';
import { LightboxPortalContext } from '../../src/client/components/DiagramLightbox.jsx';

const REPO_URL = 'https://github.com/CharlieNotBrown/open-intelligent-ui';
const RELEASE_URL = 'https://github.com/CharlieNotBrown/open-intelligent-ui/releases/latest';

const DEMO_FLOW_GRID = {
  title: '三问的取证链',
  subtitle: '4 节点横排自动排成 2×2 顺时针闭环',
  direction: 'lr',
  nodes: [
    { id: 'power', label: '谁有权定规则', sub: '正式权限 + 实际否决点', tone: 'cool' },
    { id: 'exec', label: '规则怎么落地', sub: '条文、口径、例外', tone: 'ctrl' },
    { id: 'inc', label: '激励怎么设', sub: '成本收益与相对价格', tone: 'warm' },
    { id: 'cost', label: '谁承担代价', sub: '直接、转嫁、最终归宿', tone: 'hot' },
  ],
  edges: [
    { from: 'power', to: 'exec', label: '授权与约束' },
    { from: 'exec', to: 'inc', label: '改变账本' },
    { from: 'inc', to: 'cost', label: '行为与分配' },
    { from: 'cost', to: 'power', label: '受损者再动员' },
  ],
};

const DEMO_FLOW_AC = {
  title: '空调制冷循环闭环',
  subtitle: '室内外分区 + 右侧回流闭环箭头',
  direction: 'tb',
  groups: [
    { id: 'out', label: '室外机' },
    { id: 'in', label: '室内机' },
  ],
  nodes: [
    { id: 'c', label: '1. 压缩机', sub: '升压升温', group: 'out', tone: 'hot' },
    { id: 'd', label: '2. 冷凝器', sub: '向室外放热液化', group: 'out', tone: 'warm' },
    { id: 'e', label: '3. 节流阀', sub: '降压降温成两相', group: 'out', tone: 'ctrl' },
    { id: 'v', label: '4. 蒸发器', sub: '吸热汽化制冷除湿', group: 'in', tone: 'cool' },
  ],
  edges: [
    { from: 'c', to: 'd', label: '高温高压气' },
    { from: 'd', to: 'e', label: '高压液' },
    { from: 'e', to: 'v', label: '低温低压两相' },
    { from: 'v', to: 'c', label: '低温低压气体回流' },
  ],
};

const DEMO_CALC = {
  title: '空调能效 COP 与电费估算（示例）',
  subtitle: '拖动滑块本地零 eval 实时重算',
  inputs: [
    { id: 'kwh', label: '日耗电量', type: 'slider', min: 1, max: 20, step: 1, default: 6, unit: '度/日' },
    { id: 'cop', label: '综合能效比 COP', type: 'slider', min: 2, max: 5, step: 0.5, default: 3.5, unit: '倍' },
    { id: 'price', label: '电价', type: 'slider', min: 0.3, max: 1.2, step: 0.1, default: 0.6, unit: '元/度' },
  ],
  outputs: [
    {
      id: 'moved',
      label: '搬运总热量（制冷量）',
      formula: 'round(kwh * cop, 1)',
      suffix: ' 度当量',
      note: '高于电暖器 1:1',
      highlightWhen: 'cop >= 3.5',
      highlightLabel: '高能效',
    },
    {
      id: 'cost',
      label: '预估 30 天电费',
      formula: 'round(kwh * price * 30, 1)',
      prefix: '¥',
      suffix: ' / 月',
      note: '按每日连续计',
    },
  ],
};

const DEMO_COMPARE = {
  title: '定频空调 vs 变频空调',
  subtitle: '切换上方视角胶囊动态更新推荐',
  lenses: [
    { id: 'comfort', label: '舒适与省电优先', recommendedId: 'inv', scores: { fix: 58, inv: 93 } },
    { id: 'budget', label: '购机预算优先', recommendedId: 'fix', scores: { fix: 88, inv: 64 } },
  ],
  options: [
    {
      id: 'inv',
      name: '变频空调',
      headline: '更省电',
      summary: '压缩机随温差无级调速，减少频繁启停损耗。',
      badge: '推荐',
      recommended: true,
      score: 93,
      pros: ['温控波动小', '长期运行省电'],
      cons: ['购机与维修成本较高'],
    },
    {
      id: 'fix',
      name: '定频空调',
      headline: '更实惠',
      summary: '通过开—停循环控温，结构简单易维护。',
      badge: '高性价比',
      score: 58,
      pros: ['初购门槛低', '维修件便宜'],
      cons: ['启停耗电高', '室温起伏大'],
    },
  ],
};

const DEMO_SVG = {
  title: '能量搬运与 COP 平衡示意',
  subtitle: '点击图面或「放大」体验全屏无级缩放',
  caption: '排到室外的总热量 = 从室内搬走的热量 + 压缩机消耗的电能（COP = 搬运热量 ÷ 电能）',
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 220">
    <defs>
      <marker id="darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="24" y="42" width="166" height="84" rx="16" fill="#dbeafe" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="107" y="76" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">室内吸热 Qin</text>
    <text x="107" y="102" text-anchor="middle" font-size="13" fill="#1d4ed8">约 3.5 份热量</text>

    <rect x="256" y="34" width="168" height="100" rx="16" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="340" y="74" text-anchor="middle" font-size="15" font-weight="700" fill="#92400e">压缩机做功 W</text>
    <text x="340" y="100" text-anchor="middle" font-size="13" fill="#b45309">消耗 1 份电能</text>
    <text x="340" y="121" text-anchor="middle" font-size="11.5" fill="#92400e">COP ≈ 3.5</text>

    <rect x="490" y="42" width="166" height="84" rx="16" fill="#ffedd5" stroke="#fdba74" stroke-width="1.5"/>
    <text x="573" y="76" text-anchor="middle" font-size="15" font-weight="700" fill="#9a3412">室外放热 Qout</text>
    <text x="573" y="102" text-anchor="middle" font-size="13" fill="#c2410c">共 4.5 份热量</text>

    <line x1="191" y1="84" x2="249" y2="84" stroke="#475569" stroke-width="2" marker-end="url(#darr)"/>
    <line x1="425" y1="84" x2="483" y2="84" stroke="#475569" stroke-width="2" marker-end="url(#darr)"/>

    <rect x="148" y="158" width="384" height="36" rx="18" fill="#dcfce7" stroke="#86efac" stroke-width="1.2"/>
    <text x="340" y="181" text-anchor="middle" font-size="13.5" font-weight="600" fill="#166534">能量守恒：Qout (4.5) = Qin (3.5) + W (1.0)</text>
  </svg>`,
};

const DEMO_CHECKLIST = {
  title: '30 秒上手体验清单',
  subtitle: '可勾选进度条 + 单行命令一键复制',
  items: [
    {
      id: 'ext',
      title: '网页端（Gemini / DeepSeek / ChatGPT / Claude）',
      detail: '下载 Release ZIP 解压后，在 chrome://extensions 加载即可，零命令行',
      tag: '推荐',
      tagTone: 'success',
      checked: false,
    },
    {
      id: 'dsh',
      title: 'DeepSeek Harness (dsh) 原生插件',
      detail: '克隆构建后一行命令安装，左下角 ✦ 随时一键开关',
      command: 'dsh plugin --profile desktop add file:$(pwd)',
      tag: '完整 7 组件',
      tagTone: 'primary',
      checked: false,
    },
    {
      id: 'star',
      title: '觉得顺手的话去 GitHub 点个 Star ⭐',
      detail: '支持开源持续更新与更多 Agent 平台适配',
      tag: '感谢支持',
      tagTone: 'warning',
      checked: false,
    },
  ],
};

function DemoApp() {
  const [dark, setDark] = useState(false);
  const [skin, setSkin] = useState('quiet');
  const [draft, setDraft] = useState('');
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.documentElement.setAttribute('data-diui-skin', skin);
  }, [skin]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  };

  const inputActions = useMemo(
    () => ({
      setDraft: (text) => {
        setDraft(text);
        showToast('已把上下文追问词填入下方模拟输入框 ✓');
      },
      submit: () => {
        showToast('已模拟发送到 AI 下一轮对话 ✓');
      },
    }),
    [],
  );

  return (
    <LightboxPortalContext.Provider value={null}>
      <div className="demo-page">
        <header className="demo-topbar">
          <div className="demo-brand">
            <span className="demo-logo" aria-hidden="true">✦</span>
            <div>
              <div className="demo-brand-title">Open Intelligent UI</div>
              <div className="demo-brand-sub">免 API Key 双皮肤体验（v0.3.0）</div>
            </div>
          </div>
          <div className="demo-nav">
            <div className="diui-seg" role="tablist" aria-label="切换皮肤">
              <button
                type="button"
                className={`diui-seg-btn${skin === 'quiet' ? ' is-active' : ''}`}
                onClick={() => setSkin('quiet')}
              >
                极简留白
              </button>
              <button
                type="button"
                className={`diui-seg-btn${skin === 'linear' ? ' is-active' : ''}`}
                onClick={() => setSkin('linear')}
              >
                精密仪器
              </button>
            </div>
            <button type="button" className="demo-nav-btn" onClick={() => setDark((d) => !d)}>
              {dark ? '☀️ 浅色' : '🌙 深色'}
            </button>
            <a className="demo-nav-btn primary" href={RELEASE_URL} target="_blank" rel="noreferrer">
              下载扩展 ZIP
            </a>
            <a className="demo-nav-btn star" href={REPO_URL} target="_blank" rel="noreferrer">
              ⭐ Star
            </a>
          </div>
        </header>

        <main className="demo-stream">
          <section className="demo-intro">
            <h1>边聊边长出可点的界面，告别纯文字墙</h1>
            <p>
              下方全部是真实可交互组件——没有接后端 API，你可以直接点
              <strong>「▶ 逐步演示」</strong>、<strong>「放大」</strong>、拖动滑块、切换对比视角，
              再点卡片底部的追问按钮体验<strong>双向回传</strong>。
            </p>
          </section>

          <section className="demo-section">
            <h2>一、4 节点横排循环自动排成 2×2 大卡片</h2>
            <p>不再拉成细条把字缩成蚂蚁。点击任意节点，底部就会生成带上下文的追问指令。</p>
            <FlowDiagramCard data={DEMO_FLOW_GRID} streaming={false} inputActions={inputActions} />
          </section>

          <section className="demo-section">
            <h2>二、分区循环流程图（带右侧回流闭环箭头）</h2>
            <p>讲空调、网络请求或编译流水线时，自动按分区套上虚线框，首尾循环绕出侧边箭头。</p>
            <FlowDiagramCard data={DEMO_FLOW_AC} streaming={false} inputActions={inputActions} />
          </section>

          <section className="demo-section">
            <h2>三、实时滑块估算器（零 eval 安全求值）</h2>
            <p>拖动滑块立即重算，不发任何请求；调好参数后可一键带入下一轮让 AI 给建议。</p>
            <CalculatorCard data={DEMO_CALC} streaming={false} inputActions={inputActions} />
          </section>

          <section className="demo-section">
            <h2>四、多视角方案对比卡</h2>
            <p>点击右上角视角胶囊，推荐徽章和比例条实时跟着切换。</p>
            <ComparisonCard data={DEMO_COMPARE} streaming={false} inputActions={inputActions} />
          </section>

          <section className="demo-section">
            <h2>五、安全矢量示意图 + 全屏缩放灯箱</h2>
            <p>点右上角「放大」或直接点图面，打开居中全屏灯箱支持 75%～250% 缩放查看细节。</p>
            <SvgDiagramCard data={DEMO_SVG} streaming={false} inputActions={inputActions} />
          </section>

          <section className="demo-section">
            <h2>六、可勾选执行清单</h2>
            <p>排障、部署或上手步骤逐项打勾，单行命令一键复制。</p>
            <ChecklistCard data={DEMO_CHECKLIST} streaming={false} inputActions={inputActions} />
          </section>
        </main>

        <footer className="demo-composer">
          {toast ? <div className="demo-toast">{toast}</div> : null}
          <div className="demo-composer-inner">
            <span className="demo-composer-tag">模拟输入框</span>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="点击上方任意卡片的「填进输入框」或「直接追问」，这里会实时收到上下文…"
            />
            {draft ? (
              <button type="button" className="demo-clear-btn" onClick={() => setDraft('')}>
                清空
              </button>
            ) : null}
          </div>
        </footer>
      </div>
    </LightboxPortalContext.Provider>
  );
}

createRoot(document.getElementById('root')).render(<DemoApp />);
