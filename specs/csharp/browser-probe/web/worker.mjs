import {dotnet} from './_framework/dotnet.js';
import {bootResourceLoader} from './resources.mjs';

let resources;
let bridge;
let moduleMemory;

async function prepare() {
  const start = performance.now();
  const bootstrap = new URL('./_framework/dotnet.js', import.meta.url);
  const runtime = await dotnet.withResourceLoader(bootResourceLoader(resources, bootstrap)).create().catch(error => {
    throw new Error('Inicializar .NET. ' + error.message, {cause: error});
  });
  moduleMemory = runtime.Module;
  const exports = await runtime.getAssemblyExports(runtime.getConfig().mainAssemblyName);
  bridge = exports.CSharpBrowserProbe.BrowserBridge;
  const versions = JSON.parse(bridge.Prepare());
  let networkBlocked = false;
  try {await fetch('./manifest.json', {cache: 'no-store', credentials: 'omit'});} catch {networkBlocked = true;}
  if (!networkBlocked) throw new Error('La política de red del Worker no bloqueó la comprobación');
  resources = undefined;
  // Roslyn carga metadatos al consultar miembros y símbolos locales por primera vez.
  const member = 'using System;\nConsole.Wri';
  const local = 'using System;\nint cantidad = 4;\n{ int otra = 9; }\nConsole.WriteLine(cant);';
  bridge.Complete(member, member.length);
  bridge.Complete(local, local.indexOf(');'));
  postMessage({type: 'ready', ...versions, networkBlocked, bootMs: performance.now() - start});
}

function memory() {
  try {return moduleMemory?.HEAPU8?.buffer.byteLength ?? null;}
  catch {return null;}
}

let busy = false;
self.onmessage = async ({data}) => {
  if (data?.type === 'resources' && !bridge && !resources) {resources = new Map(data.entries); return;}
  if (busy) return;
  busy = true;
  try {
    if (data?.type === 'prepare') {await prepare(); return;}
    if (data?.type === 'complete' && bridge) {
      try {
        const result = JSON.parse(bridge.Complete(data.source, data.position));
        postMessage({type: 'completion', id: data.id, result});
      } catch {postMessage({type: 'completion', id: data.id, failed: true});}
      return;
    }
    if (data?.type !== 'run' || !bridge) return;
    const {id, draft} = data;
    const compileStart = performance.now();
    const compiled = JSON.parse(bridge.Compile(draft.source));
    const compileMs = performance.now() - compileStart;
    if (compiled.phase !== 'compiled') {
      postMessage({type: 'result', id, result: {...compiled, stdout: '', stderr: '', exit: null, compileMs, linearMemoryBytes: memory()}});
      return;
    }
    postMessage({type: 'executing', id});
    const executeStart = performance.now();
    const result = JSON.parse(await bridge.Execute(JSON.stringify({stdin: draft.stdin, args: draft.args})));
    postMessage({type: 'result', id, result: {...result, diagnostics: compiled.diagnostics, compileMs,
      executionMs: performance.now() - executeStart, linearMemoryBytes: memory()}});
  } catch (error) {
    postMessage({type: 'error', error: error.message});
    console.error(error.cause ?? error);
  }
  finally {busy = false;}
};
