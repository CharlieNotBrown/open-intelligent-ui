import esbuild from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const libDir = path.join(__dirname, 'lib');
await fs.mkdir(libDir, { recursive: true });

// 1. Build server bundle (Node ESM)
await esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'server', 'index.js')],
  outfile: path.join(libDir, 'index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  external: ['@deepseek-ai/schemastery', '@deepseek-ai/cordis'],
  logLevel: 'info',
});

// 2. Build client bundle wrapped in dsh's window.__ModuleLoader__.load format
const cssRaw = await fs.readFile(path.join(__dirname, 'src', 'client', 'styles.css'), 'utf-8');
const cssInjector = `
(function() {
  var id = "dsh-intelligent-ui/styles.css";
  if (typeof document !== "undefined" && !document.querySelector('style[data-plugin-css="' + id + '"]')) {
    var tag = document.createElement("style");
    tag.dataset.plugin = "dsh-intelligent-ui";
    tag.dataset.pluginCss = id;
    tag.textContent = ${JSON.stringify(cssRaw)};
    document.head.appendChild(tag);
  }
})();
`;

const clientResult = await esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'client', 'index.js')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  jsx: 'automatic',
  write: false,
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom',
    '@deepseek-ai/dsh-client-ui-primitives',
  ],
});

const clientBody = clientResult.outputFiles[0].text;
const wrappedClient = `window.__ModuleLoader__.load({
  id: "dsh-intelligent-ui",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    ${cssInjector}
    ${clientBody}
    if (module.exports && typeof module.exports === "object") {
      if (module.exports !== exports && !module.exports[Symbol.toStringTag]) {
        try {
          Object.defineProperty(module.exports, Symbol.toStringTag, { value: "Module" });
        } catch {}
      }
      if (module.exports.apply) exports.apply = module.exports.apply;
      if (module.exports.inject) exports.inject = module.exports.inject;
    }
    return module.exports;
  }
});
`;

await fs.writeFile(path.join(libDir, 'client.js'), wrappedClient, 'utf-8');

const serverStat = await fs.stat(path.join(libDir, 'index.js'));
const clientStat = await fs.stat(path.join(libDir, 'client.js'));
console.log(
  `Built lib/index.js (${(serverStat.size / 1024).toFixed(1)} KiB) and lib/client.js (${(clientStat.size / 1024).toFixed(1)} KiB)`,
);
