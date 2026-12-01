import {record, counter} from '../../guards.ts';
import {asmIdentity} from '../asm/events.ts';
import {assemblyModuleURLs, connectAssemblyBridge, loadAssemblyBuffers} from '../asm/bridge.ts';
import {asmArmEnvironment, asmArmFile, asmArmLanguage, asmArmSchema} from './environment.ts';
import type {RuntimeEvent, RunRequest} from '../../contracts.ts';

const files = ['blinkenlib.mjs', 'blinkenlib.wasm', 'as.elf', 'unicorn.mjs', 'unicorn.wasm', 'engine.mjs',
  'limits.mjs', 'contract.mjs', 'worker.mjs'] as const;
const toHex = (value: number) => '0x' + value.toString(16).padStart(8, '0');
const word = (value: unknown): value is number => counter(value) && value <= 0xffffffff;

async function loadAssets(signal: AbortSignal) {
  const [blink, blinkWasm, asElf, cpu, unicornWasm, engine, limits, contract, worker] =
    await loadAssemblyBuffers('asm-arm', asmArmEnvironment.version, files, signal);
  const decode = new TextDecoder();
  const {moduleURL, dispose} = assemblyModuleURLs();
  const modules: Record<string, string> = {
    blink: moduleURL(blink), cpu: moduleURL(cpu), contract: moduleURL(contract),
    engine: moduleURL(decode.decode(engine).replace("'./asm-browser-limits.mjs'", JSON.stringify(moduleURL(limits)))),
  };
  const workerURL = moduleURL(decode.decode(worker).replace(/'probe:(\w+)'/g, (_, name) => JSON.stringify(modules[name])));
  return {workerURL, parameters: {blinkWasm, asElf, unicornWasm}, dispose};
}

export function armResultEvents(request: RunRequest, outcome: unknown): RuntimeEvent[] {
  if (!record(outcome)) throw new Error('Respuesta incompatible del Worker A32');
  const identity = asmIdentity(request);
  const end = (status: 'success' | 'error'): RuntimeEvent => ({...identity, type: 'end', status, environmentReset: false});
  if (outcome.kind === 'assembly-error' && typeof outcome.message === 'string') {
    const line = outcome.line;
    return [{...identity, type: 'error', message: 'Ensamblado · ' + outcome.message.slice(0, 4000),
      ...(counter(line) && line > 0 && {file: asmArmFile, line})}, end('error')];
  }
  if (outcome.kind === 'instruction-limit' || outcome.kind === 'cpu-error' || outcome.kind === 'setup-error') {
    const message = outcome.kind === 'instruction-limit' ? 'Límite de 100 000 instrucciones'
      : outcome.kind === 'setup-error' ? 'No se pudo preparar la CPU ARM1176'
      : 'La CPU detuvo la ejecución' + (word(outcome.errorCode) ? ' · código ' + outcome.errorCode : '');
    return [{...identity, type: 'error', message}, end('error')];
  }
  if (outcome.kind !== 'returned' || !word(outcome.r0) || !word(outcome.pc) || !word(outcome.nzcv) || outcome.nzcv > 15) {
    throw new Error('Registros incompatibles del Worker A32');
  }
  return [{...identity, type: 'table', columns: [
    {name: 'Registro', type: 'text'}, {name: 'Decimal', type: 'integer'}, {name: 'Hexadecimal', type: 'text'},
  ], rows: [['r0', outcome.r0, toHex(outcome.r0)], ['pc', outcome.pc, toHex(outcome.pc)], ['NZCV', outcome.nzcv, toHex(outcome.nzcv)]],
  truncated: false}, end('success')];
}

export function connectAsmArmBridge(port: MessagePort, session: string) {
  connectAssemblyBridge(port, session, {environment: asmArmEnvironment, schema: asmArmSchema, loadAssets,
    languageId: asmArmLanguage, command: 'run', executeTimeoutMs: 2_000,
    ready: value => record(value) && typeof value.gas === 'string' && /GNU assembler.*2\.43\.1/.test(value.gas),
    events: armResultEvents});
}
