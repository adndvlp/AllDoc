// Dibuja en el servidor la vista de un bloque, como lo hace Docusaurus, sin construir el sitio.
import {existsSync, readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

const require = createRequire(import.meta.url);
const {transformSync} = require('@babel/core');
// Un módulo CSS se sustituye por sus nombres de clase.
const css = new Proxy({}, {get: (_, key) => key === '__esModule' ? undefined : String(key)});
const cache = new Map<string, unknown>();

function load(filename: string): any {
  if (cache.has(filename)) return cache.get(filename);
  const {code} = transformSync(readFileSync(filename, 'utf8'), {
    filename, babelrc: false, configFile: false, envName: 'production', caller: {name: 'client'},
    presets: [require.resolve('@docusaurus/babel/preset')],
    plugins: [require.resolve('@babel/plugin-transform-modules-commonjs')],
  });
  const module = {exports: {}};
  cache.set(filename, module.exports);
  const local = createRequire(filename);
  const lookup = (id: string) => {
    if (id.endsWith('.css')) return css;
    if (!id.startsWith('.')) return local(id);
    const base = resolve(dirname(filename), id);
    const file = [base, base + '.ts', base + '.tsx', base + '/index.ts'].find(path => existsSync(path) && !path.endsWith('/'));
    if (!file) throw Error('Módulo no encontrado: ' + id);
    return load(file);
  };
  new Function('require', 'exports', 'module', code)(lookup, module.exports, module);
  cache.set(filename, module.exports);
  return module.exports;
}

export function render(block: string, datos: unknown): string {
  const View = load(fileURLToPath(new URL(`../../../src/content/blocks/${block}/View.tsx`, import.meta.url))).default;
  return renderToStaticMarkup(createElement(View, {datos}));
}

// Texto que se ve en pantalla: quita lo reservado a lectores de pantalla y las etiquetas.
export function visibleText(html: string): string {
  let text = html;
  for (;;) {
    const start = text.search(/<(\w+)[^>]*class="[^"]*\bsr-only\b[^"]*"/);
    if (start < 0) break;
    const tag = /<(\w+)/.exec(text.slice(start))![1];
    let depth = 0, at = start;
    const pattern = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
    pattern.lastIndex = start;
    for (let match; (match = pattern.exec(text));) {
      depth += match[0].startsWith('</') ? -1 : 1;
      if (!depth) { at = pattern.lastIndex; break; }
    }
    text = text.slice(0, start) + text.slice(at);
  }
  return text.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}
