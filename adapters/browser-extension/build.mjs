import esbuild from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, '..', '..');
const distDir = path.join(__dirname, 'dist');
const iconsDir = path.join(distDir, 'icons');

await fs.mkdir(iconsDir, { recursive: true });

// Minimal pure-Node PNG encoder (zero external image dependencies)
const CRC_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tbl[n] = c >>> 0;
  }
  return tbl;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function renderSparkleIconPng(size) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const rCorner = size * 0.24;
  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const starR = size * 0.34;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 4);
    raw[rowStart] = 0; // filter: None
    for (let x = 0; x < size; x++) {
      // Rounded square SDF
      const dx = Math.max(Math.abs(x - cx) - (size / 2 - rCorner - 0.5), 0);
      const dy = Math.max(Math.abs(y - cy) - (size / 2 - rCorner - 0.5), 0);
      const dist = Math.hypot(dx, dy);
      const bgAlpha = Math.max(0, Math.min(1, rCorner + 0.5 - dist));

      const px = rowStart + 1 + x * 4;
      if (bgAlpha <= 0) {
        raw[px] = 0;
        raw[px + 1] = 0;
        raw[px + 2] = 0;
        raw[px + 3] = 0;
        continue;
      }

      // Soft royal-blue diagonal gradient
      const t = (x + y) / (2 * Math.max(1, size - 1));
      let r = Math.round(37 + t * 24);
      let g = Math.round(99 + t * 38);
      let b = Math.round(235 + t * 14);

      // 4-point sparkle (astroid-like curve)
      const nx = Math.abs(x - cx) / starR;
      const ny = Math.abs(y - cy) / starR;
      const starDist = Math.pow(nx, 0.55) + Math.pow(ny, 0.55);
      const starAlpha = Math.max(0, Math.min(1, (1.0 - starDist) * (size * 0.14) + 0.5));

      if (starAlpha > 0) {
        r = Math.round(r * (1 - starAlpha) + 255 * starAlpha);
        g = Math.round(g * (1 - starAlpha) + 255 * starAlpha);
        b = Math.round(b * (1 - starAlpha) + 255 * starAlpha);
      }

      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = Math.round(bgAlpha * 255);
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

// Compose Shadow DOM stylesheet from core styles.css + extension tokens
const coreCss = await fs.readFile(path.join(repoRoot, 'src', 'client', 'styles.css'), 'utf-8');
const extCss = `
:host {
  display: block;
  width: 100%;
  font-family: system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  line-height: 1.5;
  text-size-adjust: 100%;
}

.oiui-shadow-root {
  --dsw-alias-bg-layer-2: #f8fafc;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-label-primary: #111827;
  --dsw-alias-label-secondary: #64748b;
  --dsw-alias-border-l2: rgba(15, 23, 42, 0.11);
  --dsw-alias-brand-primary: #2563eb;
  --dsw-alias-state-success-primary: #059669;
  --dsw-alias-state-warn-primary: #d97706;
  --dsw-alias-state-error-primary: #dc2626;
  font-family: system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  color: var(--dsw-alias-label-primary);
}

.oiui-shadow-root[data-theme="dark"] {
  --dsw-alias-bg-layer-2: #1e2430;
  --dsw-alias-bg-layer-1: #262e3d;
  --dsw-alias-label-primary: #f1f5f9;
  --dsw-alias-label-secondary: #94a3b8;
  --dsw-alias-border-l2: rgba(226, 232, 240, 0.16);
  --dsw-alias-brand-primary: #60a5fa;
  --dsw-alias-state-success-primary: #34d399;
  --dsw-alias-state-warn-primary: #fbbf24;
  --dsw-alias-state-error-primary: #f87171;
}

.oiui-shadow-root[data-theme="dark"] .diui-widget {
  --diui-surface: #181a1e;
  --diui-surface-elev: #202328;
  --diui-ko: #181a1e;
}

.oiui-shadow-root[data-theme="dark"] .diui-lightbox-backdrop {
  --diui-surface: #181a1e;
  --diui-surface-elev: #202328;
  --diui-ko: #202328;
}

.oiui-shadow-root[data-diui-skin="quiet"] .diui-widget {
  --diui-ko: #ffffff;
}

.oiui-shadow-root[data-theme="dark"][data-diui-skin="quiet"] .diui-widget {
  --diui-ko: #1a1b1e;
}

.oiui-shadow-root[data-diui-skin="linear"] .diui-widget {
  --diui-ko: #f4f4f5;
}

.oiui-shadow-root[data-theme="dark"][data-diui-skin="linear"] .diui-widget {
  --diui-ko: #181a1e;
}

.oiui-portal-root {
  pointer-events: none;
}

.oiui-portal-root .diui-lightbox-backdrop {
  pointer-events: auto;
}

.oiui-ext-wrap {
  margin: 10px 0 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.oiui-ext-meta {
  display: flex;
  justify-content: flex-end;
  padding: 0 6px;
}

.oiui-source-toggle {
  appearance: none;
  background: transparent;
  border: none;
  padding: 2px 6px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  border-radius: 6px;
  opacity: 0.72;
  transition: opacity 150ms ease, background-color 150ms ease;
}

.oiui-source-toggle:hover {
  opacity: 1;
  background: rgba(100, 116, 139, 0.12);
}

.oiui-source-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 10px 0 4px;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
}

.oiui-source-label {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}

${coreCss}
`;

// 1. Bundle content script (React 18 included, Shadow DOM isolated)
await esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'content.jsx')],
  outfile: path.join(distDir, 'content.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome114', 'edge114'],
  jsx: 'automatic',
  minify: true,
  define: {
    'process.env.NODE_ENV': '"production"',
    __OIUI_CSS__: JSON.stringify(extCss),
  },
});

// 2. Bundle popup script
await esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'popup.js')],
  outfile: path.join(distDir, 'popup.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome114', 'edge114'],
  minify: true,
});

// 3. Copy manifest & popup assets
await fs.copyFile(path.join(__dirname, 'manifest.json'), path.join(distDir, 'manifest.json'));
await fs.copyFile(path.join(__dirname, 'src', 'popup.html'), path.join(distDir, 'popup.html'));
await fs.copyFile(path.join(__dirname, 'src', 'popup.css'), path.join(distDir, 'popup.css'));

// 4. Generate extension icons
for (const size of [16, 48, 128]) {
  await fs.writeFile(path.join(iconsDir, `icon${size}.png`), renderSparkleIconPng(size));
}

const contentStat = await fs.stat(path.join(distDir, 'content.js'));
const popupStat = await fs.stat(path.join(distDir, 'popup.js'));
console.log(
  `Built extension dist/content.js (${(contentStat.size / 1024).toFixed(1)} KiB), dist/popup.js (${(popupStat.size / 1024).toFixed(1)} KiB), manifest.json, and icons.`,
);
