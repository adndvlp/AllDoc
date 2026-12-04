import {copyFile, mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {cppDirectory, cEngineFiles} from './c-browser-assets.mjs';
import {partLimit} from './c-browser-contract.mjs';
import {sha256} from './rust-browser-assets.mjs';
import {cRuntimeCSP, cWorkerCSP, validateRuntimeLocation} from '../../src/practice/isolation/policy.ts';

export const cppDist = join(cppDirectory, 'dist');
export const cppWorkers = ['c-browser-compiler.mjs', 'c-browser-guest.mjs'];
const appScript = "document.querySelector('button').addEventListener('click', () => {\n"
  + "  const frame = document.querySelector('iframe');\n"
  + "  frame.src = frame.dataset.src;\n"
  + "  frame.hidden = false;\n"
  + "}, {once: true});\n";
const frame = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Prototipo C++20</title>'
  + '<label for="source">main.cpp</label><textarea id="source" rows="5" cols="28">'
  + '#include &lt;iostream&gt;\n#include &lt;vector&gt;\n'
  + "int main() { std::vector&lt;int&gt; v{2,3}; std::cout &lt;&lt; v[0]+v[1] &lt;&lt; '\\n'; }\n</textarea>"
  + '<button id="run">Ejecutar</button><button id="stop" disabled>Cancelar</button>'
  + '<output></output><script type="module" src="cpp-probe-frame.mjs"></script>\n';

export async function stageCppProbe(app, runtime) {
  const location = validateRuntimeLocation(app, runtime);
  const manifest = JSON.parse(await readFile(join(cppDist, 'manifest.json'), 'utf8'));
  if (manifest.standard !== 'c++20') throw new Error('Se requiere preparar C++20');
  const parts = manifest.assets.flatMap(asset => asset.parts);
  const pinned = [...parts, ...manifest.scripts, ...manifest.shim, manifest.license];
  for (const file of pinned) {
    const bytes = await readFile(join(cppDist, file.path));
    if (bytes.length > partLimit || bytes.length !== file.bytes || sha256(bytes) !== file.sha256) {
      throw new Error('Integridad de recurso incorrecta: ' + file.path);
    }
  }
  const scripts = [...cEngineFiles, 'cpp-probe-frame.mjs'];
  for (const name of scripts) {
    await copyFile(new URL('./' + name, import.meta.url), join(cppDist, name));
  }
  await writeFile(join(cppDist, 'frame.html'), frame);
  const runtimeCsp = cRuntimeCSP(location);
  const parentCsp = "default-src 'none'; script-src 'self'; frame-src " + location.runtimeOrigin + "; base-uri 'none'";
  const markup = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Verificación C++20</title>'
    + '<button>Abrir práctica</button><iframe title="Práctica C++20" hidden sandbox="allow-scripts allow-same-origin"'
    + ' data-src="' + location.runtimeOrigin + '/frame.html"></iframe><script src="/open.js" defer></script>\n';
  const workerHeaders = Object.fromEntries(cppWorkers.map(file => [file, cWorkerCSP]));
  const runtimeHeaders = '/*\n  Content-Security-Policy: ' + runtimeCsp + '\n  X-Content-Type-Options: nosniff\n'
    + '  Referrer-Policy: no-referrer\n'
    + cppWorkers.map(file => '\n/' + file + '\n  ! Content-Security-Policy\n  Content-Security-Policy: ' + cWorkerCSP + '\n').join('')
    + ['frame.html', 'manifest.json'].map(file => '\n/' + file + '\n  Cache-Control: no-store\n').join('')
    + parts.map(({path}) => '\n/' + path + '\n  Content-Type: application/octet-stream\n'
      + '  Cache-Control: public, max-age=31536000, immutable\n').join('');
  const appDist = join(cppDirectory, 'app');
  await mkdir(appDist, {recursive: true});
  await Promise.all([
    writeFile(join(appDist, 'index.html'), markup),
    writeFile(join(appDist, 'open.js'), appScript),
    writeFile(join(appDist, '_headers'), '/*\n  Content-Security-Policy: ' + parentCsp + '\n'),
    writeFile(join(cppDist, '_headers'), runtimeHeaders),
  ]);
  return {...location, manifest, appDist, parentCsp, runtimeCsp, workerHeaders, parts,
    files: ['frame.html', 'manifest.json', ...scripts, ...pinned.map(file => file.path)]};
}
