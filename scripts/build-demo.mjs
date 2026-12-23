import esbuild from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, '..');
const docsDir = path.join(repoRoot, 'docs');
await fs.mkdir(docsDir, { recursive: true });

// 1. Bundle interactive demo
await esbuild.build({
  entryPoints: [path.join(repoRoot, 'demo', 'src', 'main.jsx')],
  outfile: path.join(docsDir, 'demo.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'automatic',
  minify: true,
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

// 2. Embed Warm Tactile styles + theme variables into docs/index.html
const coreCss = await fs.readFile(path.join(repoRoot, 'src', 'client', 'styles.css'), 'utf-8');
const demoCss = `
:root {
  --dsw-alias-bg-layer-2: #f4f4f5;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-label-primary: #141413;
  --dsw-alias-label-secondary: #57534e;
  --dsw-alias-border-l2: rgba(20, 20, 19, 0.09);
  --dsw-alias-brand-primary: #2563eb;
  --dsw-alias-state-success-primary: #256f4e;
  --dsw-alias-state-warn-primary: #b0731e;
  --dsw-alias-state-error-primary: #c94a38;
  --page-bg: #ffffff;
}
:root[data-theme="dark"] {
  --dsw-alias-bg-layer-2: #181a1e;
  --dsw-alias-bg-layer-1: #202328;
  --dsw-alias-label-primary: #f3f2ef;
  --dsw-alias-label-secondary: #a8a6a1;
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.1);
  --dsw-alias-brand-primary: #6c8cff;
  --dsw-alias-state-success-primary: #4cc38a;
  --dsw-alias-state-warn-primary: #fbbf24;
  --dsw-alias-state-error-primary: #f06d59;
  --page-bg: #111214;
}
:root[data-diui-skin="quiet"] .diui-widget {
  --diui-ko: var(--page-bg);
}
:root[data-diui-skin="linear"] .diui-widget {
  --diui-ko: var(--dsw-alias-bg-layer-2);
}
:root[data-theme="dark"] .diui-widget,
:root[data-theme="dark"] .diui-lightbox-backdrop {
  --diui-surface: #181a1e;
  --diui-surface-elev: #202328;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: var(--page-bg);
  color: var(--dsw-alias-label-primary);
  line-height: 1.6;
}
.demo-page {
  min-height: 100vh;
  padding-bottom: 108px;
}
.demo-topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 12px 20px;
  background: color-mix(in srgb, var(--page-bg) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.demo-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.demo-logo {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: #fff;
  font-size: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.demo-brand-title { font-size: 15px; font-weight: 700; }
.demo-brand-sub { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.demo-nav { display: flex; flex-wrap: wrap; gap: 8px; }
.demo-nav-btn {
  appearance: none;
  text-decoration: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 600;
  padding: 6px 13px;
  border-radius: 9999px;
  cursor: pointer;
}
.demo-nav-btn.primary { background: #2563eb; border-color: #2563eb; color: #fff; }
.demo-nav-btn.star { background: #fef3c7; border-color: #fcd34d; color: #92400e; }
.demo-stream {
  max-width: 820px;
  margin: 0 auto;
  padding: 28px 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.demo-intro h1 {
  margin: 0 0 10px;
  font-size: clamp(24px, 4vw, 34px);
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.demo-intro p {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 15px;
}
.demo-section h2 {
  margin: 0 0 6px;
  font-size: 18px;
}
.demo-section > p {
  margin: 0 0 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
}
.demo-composer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  padding: 12px 16px;
  background: color-mix(in srgb, var(--page-bg) 90%, transparent);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--dsw-alias-border-l2);
}
.demo-toast {
  max-width: 820px;
  margin: 0 auto 8px;
  padding: 6px 12px;
  border-radius: 10px;
  background: #dcfce7;
  color: #166534;
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
}
.demo-composer-inner {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1.5px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  padding: 7px 10px;
}
.demo-composer-tag {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
  color: var(--dsw-alias-brand-primary);
  white-space: nowrap;
}
.demo-composer-inner input {
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 13.5px;
  outline: none;
}
.demo-clear-btn {
  appearance: none;
  border: none;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 9999px;
  cursor: pointer;
}
`;

const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Open Intelligent UI — 在线互动体验</title>
    <meta name="description" content="Zero-API-key interactive Warm Tactile demo for Open Intelligent UI: 2x2 SVG flowcharts, live calculators, multi-lens comparison cards, fullscreen zoom lightbox, and checklists." />
    <style>${demoCss}\n${coreCss}</style>
  </head>
  <body>
    <div id="root"></div>
    <script src="./demo.js"></script>
  </body>
</html>
`;

await fs.writeFile(path.join(docsDir, 'index.html'), html, 'utf-8');
await fs.writeFile(path.join(docsDir, '.nojekyll'), '', 'utf-8');

const jsStat = await fs.stat(path.join(docsDir, 'demo.js'));
const htmlStat = await fs.stat(path.join(docsDir, 'index.html'));
console.log(
  `Built live demo docs/demo.js (${(jsStat.size / 1024).toFixed(1)} KiB) and docs/index.html (${(htmlStat.size / 1024).toFixed(1)} KiB)`,
);
