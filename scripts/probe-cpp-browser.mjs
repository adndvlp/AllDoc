import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {arch, cpus, platform, release, totalmem} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
import {createCEngine} from './lib/c-browser-engine.mjs';
import {cppDirectory} from './lib/c-browser-assets.mjs';
import {edited, exerciseCpp, expectOutput, stats, unexpectedImport} from './lib/cpp-probe-cases.mjs';
import {useNodeWorkers} from './lib/cpp-probe-node.mjs';
import {probeBrowsers} from './lib/cpp-probe-browser.mjs';
import {cppDist, stageCppProbe} from './lib/cpp-probe-stage.mjs';

async function probeInNode(base) {
  const requests = [];
  const cold = [];
  const builds = [];
  const runtime = useNodeWorkers(base, requests);
  const engine = createCEngine(base, 'c++20');
  let versions;
  try {
    for (let i = 0; i < 5; i++) {
      const start = performance.now();
      versions = await engine.prepare(AbortSignal.timeout(60_000));
      cold.push(performance.now() - start);
      assert.deepEqual(versions, {clang: '20.1.2', lld: '20.1.2'});
      for (let j = 0; j < 2; j++) {
        const start = performance.now();
        expectOutput(await engine.run(edited), '10\n');
        builds.push(performance.now() - start);
      }
      if (i !== 4) engine.dispose();
    }
    const guest = await WebAssembly.compile(Uint8Array.from(unexpectedImport));
    const worker = new Worker(new URL('c-browser-guest.mjs', base));
    let timer;
    try {
      const refused = await new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error('Worker WASI sin respuesta')), 5000);
        worker.onerror = reject;
        worker.onmessage = ({data}) => {
          if (data.phase === 'ready') worker.postMessage({action: 'execute', guest, input: {}});
          else resolve(data);
        };
      });
      assert.equal(refused.exit, null);
      assert.match(refused.error, /Importación WASI fuera del perfil: host\.net/);
    } finally {clearTimeout(timer); worker.terminate();}
    let atOffline;
    const results = await exerciseCpp((source, input) => engine.run(source, undefined, input), () => {
      atOffline = requests.length;
      runtime.offline();
    }, async (source, target) => {
      let scheduled;
      const result = await engine.run(source, phase => {
        if (phase === target) scheduled = delay(150).then(engine.cancel);
      });
      await scheduled;
      return result;
    });
    assert.equal(requests.length, atOffline);
    return {versions, cold: stats(cold), builds: stats(builds), requests, results, maxRssKiB: process.resourceUsage().maxRSS};
  } finally {engine.dispose(); runtime.close();}
}

const report = {
  nodeVersion: process.version, platform: platform(), release: release(), arch: arch(), cpu: cpus()[0]?.model,
  ram: totalmem(), browsers: [], errors: [],
};
const [mode, appOrigin, runtimeOrigin, ...extra] = process.argv.slice(2);
const onlyNode = mode === '--node';
const staging = mode === '--stage' && appOrigin && runtimeOrigin && !extra.length;
const output = join(cppDirectory, onlyNode ? 'report-node.json' : 'report.json');
try {
  if (mode && !staging && !(onlyNode && !appOrigin)) {
    throw new Error('Usa --node o --stage con los dos orígenes HTTPS');
  }
  const {manifest} = await stageCppProbe('http://127.0.0.1:4173', 'http://localhost:4174');
  report.manifest = manifest;
  if (onlyNode) {
    report.node = await probeInNode(pathToFileURL(cppDist + '/'));
    console.log('Workers de Node · preparación p95 ' + report.node.cold.p95 + ' ms · compilación y ejecución p95 '
      + report.node.builds.p95 + ' ms');
  } else {
    if (staging) report.staging = {appOrigin, runtimeOrigin};
    await probeBrowsers(report, report.staging);
    if (report.browsers.length !== 4) throw new Error('Falta evidencia de la matriz de navegadores');
  }
} catch (error) {
  report.errors.push({message: error.message});
  console.error(error);
}
await mkdir(cppDirectory, {recursive: true});
await writeFile(output, JSON.stringify(report, null, 2) + '\n');
console.log('Informe: ' + output);
if (report.errors.length) process.exitCode = 1;
