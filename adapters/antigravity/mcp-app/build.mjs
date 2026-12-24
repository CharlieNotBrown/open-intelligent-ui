import esbuild from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entryFile = path.join(__dirname, 'src', 'app.js');
const cssFile = path.join(__dirname, 'src', 'styles.css');
const outDir = path.join(__dirname, 'dist');
const outHtml = path.join(outDir, 'app.html');

const css = await fs.readFile(cssFile, 'utf-8');
const nodePaths = process.env.NODE_PATH
  ? process.env.NODE_PATH.split(path.delimiter).filter(Boolean)
  : [];

const result = await esbuild.build({
  entryPoints: [entryFile],
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  minify: true,
  write: false,
  platform: 'browser',
  nodePaths,
});

const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const safeCss = css.replace(/<\/style/gi, '<\\/style');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Visual Expression UI</title>
  <style>${safeCss}</style>
</head>
<body>
  <div id="ve-root" class="ve-root"></div>
  <script>${js}</script>
</body>
</html>
`;

await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(outHtml, html, 'utf-8');

const bytes = Buffer.byteLength(html, 'utf-8');
console.log(`Built ${outHtml} (${(bytes / 1024).toFixed(1)} KiB)`);
