import {readFile, writeFile, copyFile} from 'node:fs/promises';
import {join} from 'node:path';
import {once} from 'node:events';
import {isMainThread, parentPort, workerData, Worker} from 'node:worker_threads';
import {pathToFileURL} from 'node:url';
import {parseRustSource, rustWasiCandidate, rustWasiFingerprint} from './lib/rust-notes.mjs';
import {evidenceDirectory, sha256} from './lib/rust-browser-assets.mjs';
import {webLingsEngine} from './lib/rust-browser-output.mjs';

const dist = join(evidenceDirectory, 'dist');
async function load(asset) {
  const pieces = await Promise.all(asset.parts.map(part => readFile(join(dist, part.path))));
  const bytes = Buffer.concat(pieces);
  if (bytes.length !== asset.bytes || sha256(bytes) !== asset.sha256) throw new Error('Asset de Rust alterado');
  return Uint8Array.from(bytes);
}

function matches(example, result) {
  if (example.resultKind === 'error-compilacion') {
    return Boolean(result.compileFailed && result.diagnostics.some(d => d.level === 'error' && d.code === example.diagnosticCode));
  }
  if (example.resultKind === 'error-ejecucion') {
    return !result.ok && !result.compileFailed && result.stderr.includes(example.expected.trim());
  }
  return result.ok && !result.truncated && result[example.channel] === example.expected;
}

if (!isMainThread) {
  const {assets} = JSON.parse(await readFile(join(dist, 'manifest.json'), 'utf8'));
  const {initEngine, runJob} = await import(pathToFileURL(join(dist, 'weblings/engine.mjs')).href);
  await initEngine({module: await WebAssembly.compile(await load(assets[0])), bundle: (await load(assets[1])).buffer});
  parentPort.on('message', async example => {
    try {parentPort.postMessage(matches(example, await runJob({source: example.code}, () => {})));}
    catch (error) {parentPort.postMessage(false);}
  });
  parentPort.postMessage('ready');
} else {
  const {groups} = parseRustSource(await readFile(new URL('../specs/rust.md', import.meta.url), 'utf8'));
  const examples = groups.flatMap(group => group.children.flatMap(note => note.body.examples)).filter(rustWasiCandidate);
  const source = await readFile(join(dist, 'weblings/worker.js'), 'utf8');
  await copyFile(new URL('./lib/rust-browser-output.mjs', import.meta.url), join(dist, 'output.mjs'));
  await writeFile(join(dist, 'weblings/engine.mjs'), webLingsEngine(source));
  const results = {};
  const unavailable = [];
  const worker = new Worker(new URL(import.meta.url), {workerData: null, stdout: true});
  worker.stdout.resume();
  try {
    await once(worker, 'message', {signal: AbortSignal.timeout(30_000)});
    for (const example of examples) {
      const response = once(worker, 'message', {signal: AbortSignal.timeout(10_000)});
      worker.postMessage(example);
      const [pass] = await response;
      if (pass) results[example.id] = rustWasiFingerprint(example);
      else unavailable.push(example.id);
    }
  } finally {await worker.terminate();}
  const manifest = JSON.stringify(results, null, 2) + '\n';
  const target = new URL('../specs/rust/wasip1-examples.json', import.meta.url);
  if (process.argv.includes('--update')) await writeFile(target, manifest);
  else if (manifest !== await readFile(target, 'utf8')) throw new Error('Cambió la cobertura de Rust WASI. Revisa los resultados antes de actualizar la matriz.');
  console.log(`Rust WASI: ${Object.keys(results).length} de ${examples.length} candidatos coinciden con el resultado del apunte.`);
  if (unavailable.length) console.log('Entorno local: ' + unavailable.join(', '));
}
