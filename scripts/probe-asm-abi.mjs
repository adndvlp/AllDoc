import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {prepareAssets, probeDirectory} from './lib/asm-browser-assets.mjs';
import {createEngine} from './lib/asm-browser-engine.mjs';
import {asmFamilyCases, editAsmSource} from './lib/asm-family-cases.ts';
import {parseAsmSource} from './lib/asm-notes.mjs';

const linker = process.env.ASM_PROBE_LINKER ?? 'ld';
const native = process.platform === 'linux' && process.arch === 'x64';
const assets = join(probeDirectory, 'assets');
const toolchain = await prepareAssets(assets, {includeLinker: false, fetchMissing: false});
globalThis.importScripts = () => {throw new Error('Red bloqueada');};
const {default: createBlink} = await import(pathToFileURL(join(assets, 'blinkenlib.mjs')).href);
const [wasm, nasm] = await Promise.all(['blinkenlib.wasm', 'nasm.elf'].map(name => readFile(join(assets, name))));
const {groups} = parseAsmSource(await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8'));
const examples = new Map(groups.flatMap(group => group.children).flatMap(({body}) => body.examples.map(example => [example.id, example])));
const directory = await mkdtemp(join(tmpdir(), 'alldoc-asm-abi-'));
const reportPath = join(probeDirectory, 'abi-report.json');
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const initialEngine = () => createEngine(createBlink, wasm, nasm);

function processResult(command, args, allowUnsupportedFormat = false) {
  const result = spawnSync(command, args, {cwd: directory, encoding: 'utf8', timeout: 10_000});
  if (allowUnsupportedFormat && (result.error?.errno === -8
      || (result.status === 126 && /exec format error/i.test(result.stderr)))) {
    return {status: 'kernel-rejected-elf32'};
  }
  if (result.error) throw result.error;
  assert.equal(result.signal, null);
  return {code: result.status, stdout: result.stdout, stderr: result.stderr};
}

function resultOf(result) {
  assert.equal(result.event.kind, 'exit', JSON.stringify(result));
  return {code: result.event.code, stdout: result.stdout, stderr: result.stderr};
}

function checkElf(bytes, type, bits) {
  assert.equal(bytes.subarray(0, 4).toString('hex'), '7f454c46');
  assert.equal(bytes[4], bits === 32 ? 1 : 2);
  assert.equal(bytes[5], 1);
  assert.equal(bytes.readUInt16LE(16), type);
  assert.equal(bytes.readUInt16LE(18), bits === 32 ? 3 : 62);
}

async function checkRevision(source, bits, expected) {
  const engine = await initialEngine();
  const assembled = await engine.assemble(source, bits === 32 ? 'elf32' : 'elf64');
  assert.equal(resultOf(assembled.result).code, 0, assembled.result.stderr);
  const object = Buffer.from(assembled.bytes);
  checkElf(object, 1, bits);
  await writeFile(join(directory, 'main.o'), object);
  const linked = processResult(linker, ['-m', bits === 32 ? 'elf_i386' : 'elf_x86_64', '-o', 'main', 'main.o']);
  assert.equal(linked.code, 0, linked.stderr);
  const elf = await readFile(join(directory, 'main'));
  checkElf(elf, 2, bits);
  const oracle = {...expected, stderr: ''};
  const nativeResult = native ? processResult('./main', [], bits === 32) : null;
  if (nativeResult && 'code' in nativeResult) assert.deepEqual(nativeResult, oracle);

  let blink;
  try {
    blink = resultOf(await engine.runElf(elf));
  } catch (error) {
    if (bits !== 32 || error?.name !== 'ExitStatus' || error.status !== 127) throw error;
    blink = {code: 127, diagnostic: error.message};
  }
  const loadRejected = bits === 32 && blink.code === 127 && !blink.stdout;
  if (!loadRejected) assert.deepEqual(blink, oracle);
  return {sourceSha256: sha256(source), objectSha256: sha256(object), elfSha256: sha256(elf),
    native: nativeResult, blink, status: loadRejected ? 'load-rejected' : 'executed'};
}

async function checkCase(id, edits, bits, before, after) {
  const example = examples.get(id);
  assert.ok(example, id);
  const edited = editAsmSource(example.code, edits);
  const initial = await checkRevision(example.code, bits, before);
  const modified = await checkRevision(edited, bits, after);
  assert.notEqual(initial.sourceSha256, modified.sourceSha256);
  assert.notEqual(initial.objectSha256, modified.objectSha256);
  assert.notEqual(initial.elfSha256, modified.elfSha256);
  return {id, bits, initial, modified};
}

const report = {platform: process.platform, arch: process.arch, node: process.version, toolchain, linker: '', cases: []};
try {
  const version = processResult(linker, ['--version']);
  assert.equal(version.code, 0, version.stderr);
  report.linker = version.stdout.split('\n')[0];
  for (const {note, example, edits, before, after} of asmFamilyCases) {
    report.cases.push(await checkCase(`asm/${note}/${example}`, edits, 64, before, after));
  }
  report.cases.push(await checkCase('asm/entrada-salida/int-80/hola-elf32',
    [["db 'Hola, ASM'", "db 'Hola, i386'"]], 32,
    {code: 0, stdout: 'Hola, ASM\n'}, {code: 0, stdout: 'Hola, i386\n'}));
  const i386 = report.cases.at(-1);
  console.log(`ELF64: ${asmFamilyCases.length * 2} revisiones ejecutadas. ELF32: ${i386.initial.status}, ${i386.modified.status}.`);
} finally {
  await rm(directory, {recursive: true, force: true});
  await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log('Informe: ' + reportPath);
}
