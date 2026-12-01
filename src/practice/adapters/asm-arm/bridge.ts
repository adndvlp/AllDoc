import {record, counter} from '../../guards.ts';
import {asmIdentity} from '../asm/events.ts';
import {assemblyModuleURLs, connectAssemblyBridge, loadAssemblyBuffers} from '../asm/bridge.ts';
import {asmA64Environment, asmA64Language, asmArmEnvironment, asmArmFile, asmArmSchema, asmArmTargets, type AsmArmTarget} from './environment.ts';
import type {RuntimeEvent, RunRequest} from '../../contracts.ts';

const files = ['blinkenlib.mjs', 'blinkenlib.wasm', 'as.elf', 'unicorn.mjs', 'unicorn.wasm', 'engine.mjs',
  'limits.mjs', 'contract.mjs', 'worker.mjs'] as const;
const toHex = (value: number) => '0x' + value.toString(16).padStart(8, '0');
const word = (value: unknown): value is number => counter(value) && value <= 0xffffffff;
const toHex64 = (value: bigint) => '0x' + value.toString(16).padStart(16, '0');
const largestWord = 0xffffffffffffffffn;

function word64(value: unknown): bigint | undefined {
  if (typeof value !== 'string' || !/^(?:0|[1-9]\d{0,19})$/.test(value)) return undefined;
  const parsed = BigInt(value);
  return parsed <= largestWord ? parsed : undefined;
}

async function loadAssets(signal: AbortSignal, profile: AsmArmTarget) {
  const a64 = profile === 'armv8a-a64';
  const [blink, blinkWasm, asElf, cpu, unicornWasm, engine, limits, contract, worker] =
    await loadAssemblyBuffers(a64 ? 'asm-arm-a64' : 'asm-arm', (a64 ? asmA64Environment : asmArmEnvironment).version, files, signal);
  const decode = new TextDecoder();
  const {moduleURL, dispose} = assemblyModuleURLs();
  const modules: Record<string, string> = {
    blink: moduleURL(blink), cpu: moduleURL(cpu), contract: moduleURL(contract),
    engine: moduleURL(decode.decode(engine).replace("'./asm-browser-limits.mjs'", JSON.stringify(moduleURL(limits)))),
  };
  const workerURL = moduleURL(decode.decode(worker).replace(/'probe:(\w+)'/g, (_, name) => JSON.stringify(modules[name])));
  return {workerURL, parameters: {blinkWasm, asElf, unicornWasm, profile}, dispose};
}

export function armResultEvents(request: RunRequest, outcome: unknown): RuntimeEvent[] {
  if (!record(outcome)) throw new Error('Respuesta incompatible del Worker ARM');
  const identity = asmIdentity(request);
  const a64 = request.files[0]?.languageId === asmA64Language;
  const end = (status: 'success' | 'error'): RuntimeEvent => ({...identity, type: 'end', status, environmentReset: false});
  if (outcome.kind === 'assembly-error' && typeof outcome.message === 'string') {
    const line = outcome.line;
    return [{...identity, type: 'error', message: 'Ensamblado · ' + outcome.message.slice(0, 4000),
      ...(counter(line) && line > 0 && {file: asmArmFile, line})}, end('error')];
  }
  if (outcome.kind === 'load-error' && typeof outcome.message === 'string') {
    return [{...identity, type: 'error', message: 'Carga de imagen · ' + outcome.message.slice(0, 4000)}, end('error')];
  }
  if (outcome.kind === 'instruction-limit' || outcome.kind === 'cpu-error' || outcome.kind === 'setup-error') {
    const message = outcome.kind === 'instruction-limit' ? 'Límite de 100 000 instrucciones'
      : outcome.kind === 'setup-error' ? 'No se pudo preparar la CPU ARM'
      : 'La CPU detuvo la ejecución' + (word(outcome.errorCode) ? ' · código ' + outcome.errorCode : '');
    const pc64 = a64 ? word64(outcome.pc) : undefined;
    const pc = a64 ? pc64 === undefined ? null : toHex64(pc64) : word(outcome.pc) ? toHex(outcome.pc) : null;
    const position = outcome.kind !== 'setup-error' && pc ? ' · PC ' + pc : '';
    return [{...identity, type: 'error', message: message + position}, end('error')];
  }
  if (a64) {
    const names = ['x0', 'x19', 'sp', 'lr', 'pc'];
    if (outcome.kind !== 'returned' || !word(outcome.nzcv) || outcome.nzcv > 15) {
      throw new Error('Registros incompatibles del Worker A64');
    }
    const rows = [...names.map(name => {
      const value = word64(outcome[name]);
      if (value === undefined) throw new Error('Registros incompatibles del Worker A64');
      return [name, value.toString(), BigInt.asIntN(64, value).toString(), toHex64(value)];
    }), ['NZCV', String(outcome.nzcv), String(outcome.nzcv), toHex64(BigInt(outcome.nzcv))]];
    return [{...identity, type: 'table', columns: [
      {name: 'Registro', type: 'text'}, {name: 'Decimal sin signo', type: 'bigint'},
      {name: 'Decimal con signo', type: 'bigint'}, {name: 'Hexadecimal', type: 'text'},
    ], rows, truncated: false}, end('success')];
  }
  if (outcome.kind !== 'returned' || !word(outcome.r0) || !word(outcome.pc) || !word(outcome.nzcv) || outcome.nzcv > 15
    || !word(outcome.r4) || !word(outcome.sp) || !word(outcome.lr)) {
    throw new Error('Registros incompatibles del Worker ARM');
  }
  return [{...identity, type: 'table', columns: [
    {name: 'Registro', type: 'text'}, {name: 'Decimal', type: 'integer'}, {name: 'Hexadecimal', type: 'text'},
  ], rows: ([['r0', outcome.r0], ['r4', outcome.r4], ['sp', outcome.sp], ['lr', outcome.lr],
    ['pc', outcome.pc], ['NZCV', outcome.nzcv]] satisfies [string, number][]).map(([name, value]) => [name, value, toHex(value)]),
  truncated: false}, end('success')];
}

export function connectAsmArmBridge(port: MessagePort, session: string, target: AsmArmTarget) {
  const {environment, language, model} = asmArmTargets[target];
  connectAssemblyBridge(port, session, {environment, schema: asmArmSchema, loadAssets: signal => loadAssets(signal, target),
    languageId: language, command: 'run', executeTimeoutMs: 2_000,
    ready: value => record(value) && value.profile === target && typeof value.gas === 'string' && /GNU assembler.*2\.43\.1/.test(value.gas),
    events(request, outcome) {
      if (!record(outcome) || (!['assembly-error', 'load-error', 'setup-error'].includes(String(outcome.kind)) && outcome.model !== model)) {
        throw new Error('La respuesta no corresponde al modelo de CPU seleccionado');
      }
      return armResultEvents(request, outcome);
    }});
}
