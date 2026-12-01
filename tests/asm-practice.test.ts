import assert from 'node:assert/strict';
import {test} from 'node:test';
import {CompletionContext, type CompletionResult} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {resolvePracticeContext} from '../src/practice/context.ts';
import {editorBootstrap} from '../src/practice/editor-bootstrap.ts';
import {isRunRequest, isRuntimeContext} from '../src/practice/isolation/messages.ts';
import {asmEvents} from '../src/practice/adapters/asm/events.ts';
import {nasmSuggestions} from '../src/practice/adapters/asm/language.ts';
import {practiceRegistry} from '../src/practice/profiles.ts';

const hello = '/apuntes/lenguajes/asm/herramientas/primer-programa';
const request = {runId: 'asm-1', workspaceId: 'hello64', generation: 1, revision: 2,
  entryFile: 'main.asm', files: [{path: 'main.asm', languageId: 'nasm', content: 'bits 64'}]};

test('Hello64 usa el editor real con su fuente y deja MOV y el ejemplo i386 en el entorno local', async () => {
  const context = resolvePracticeContext(hello);
  assert.equal(context?.profile.runtimeId, 'asm-blink-x64');
  const {workspace, schema, environment} = await editorBootstrap(context!);
  assert.equal(workspace.activeFile, 'main.asm');
  assert.match(workspace.files[0].content, /msg db 'Hola, ASM'/);
  assert.deepEqual(schema.entities, []);
  const providers = await practiceRegistry.loadProviders(context!.profile.id);
  const dataset = await providers.createDataset().materialize(workspace.dataset, context!.profile.runtimeId, new AbortController().signal);
  assert.ok(isRuntimeContext({profile: context!.profile, environment, dataset}));
  assert.equal(resolvePracticeContext('/apuntes/lenguajes/asm/transferencia/mov'), null);
  assert.equal(resolvePracticeContext('/apuntes/lenguajes/asm/entrada-salida/hello-elf32'), null);
});

test('las cuatro recetas ELF64 tienen semilla propia y borradores independientes', async () => {
  const paths = [
    ['entrada-salida/write', 'limitar-longitud', /mov edx, 4/],
    ['modulos/macro', 'sumar-inmediato', /sumar edi, 5/],
    ['simd/definicion', 'sumar-cuatro-carriles', /paddd xmm0/],
    ['ejercicios/estadisticas', 'informe-elf64', /%define CASO 0/],
  ] as const;
  const keys = new Set([resolvePracticeContext(hello)!.workspaceKey]);
  for (const [path, example, seed] of paths) {
    const context = resolvePracticeContext('/apuntes/lenguajes/asm/' + path);
    assert.equal(context?.profile.runtimeId, 'asm-blink-x64', path);
    const {workspace} = await editorBootstrap(context!);
    assert.equal(workspace.activeFile, 'main.asm');
    assert.match(workspace.files[0].content, seed);
    assert.equal(keys.has(workspace.id), false, example);
    keys.add(workspace.id);
  }
  assert.equal(resolvePracticeContext('/apuntes/lenguajes/asm/ejercicios/comparacion'), null);
  assert.equal(resolvePracticeContext('/apuntes/lenguajes/asm/entrada-salida/read'), null);
  assert.equal(resolvePracticeContext('/apuntes/lenguajes/asm/simd/despacho-avx2'), null);
});

test('la salida y los diagnósticos de ASM pertenecen a la revisión ejecutada', () => {
  const events = asmEvents(request, {phase: 'assembly', event: {kind: 'exit', code: 1},
    stdout: '', stderr: 'main.asm:5: error', truncated: false, diagnostic: {file: 'main.asm', line: 5, message: 'operandos inválidos'}});
  assert.deepEqual(events.map(event => event.type), ['stream', 'error', 'end']);
  assert.ok(events.every(event => event.runId === request.runId && event.revision === request.revision));
  assert.deepEqual(events[1], {protocolVersion: 1, runId: 'asm-1', generation: 1, revision: 2,
    type: 'error', file: 'main.asm', line: 5, message: 'Ensamblado · código de salida 1 · operandos inválidos'});
  const timeout = asmEvents(request, {phase: 'execution', event: {kind: 'timeout'}, stdout: '', stderr: '', truncated: false}).at(-1);
  assert.equal(timeout?.type === 'end' && timeout.status, 'timeout');
});

test('NASM completa desde el prefijo y solo propone las etiquetas locales del ámbito actual', async () => {
  async function suggest(doc: string, pos = doc.length) {
    return await nasmSuggestions(new CompletionContext(EditorState.create({doc}), pos, true)) as CompletionResult | null;
  }
  const instruction = await suggest('   mo');
  assert.equal(instruction?.from, 3);
  assert.ok(instruction?.options.some(option => option.label === 'mov'));
  const labels = 'msg db "Hola"\nuno:\n.soloUno:\ndos:\n    lea rsi, [rel ms\n.soloDos:';
  const location = labels.indexOf('ms\n') + 2;
  const symbols = await suggest(labels, location);
  assert.equal(symbols?.from, location - 2);
  assert.ok(symbols?.options.some(option => option.label === 'r10'));
  assert.ok(symbols?.options.some(option => option.label === 'msg'));
  assert.ok(symbols?.options.some(option => option.label === '.soloDos'));
  assert.ok(!symbols?.options.some(option => option.label === '.soloUno'));
  assert.equal(await suggest('msg db "mo'), null);
  assert.equal(await suggest('nop ; r10'), null);
});

test('el protocolo admite un main.asm completo, y rechaza selecciones, otros archivos y más de 64 KiB', () => {
  assert.ok(isRunRequest(request));
  assert.equal(isRunRequest({...request, selection: {from: 0, to: 4}}), false);
  assert.equal(isRunRequest({...request, entryFile: 'otro.asm', files: [{...request.files[0], path: 'otro.asm'}]}), false);
  assert.equal(isRunRequest({...request, files: [...request.files, {path: 'datos.inc', languageId: 'nasm', content: ''}]}), false);
  assert.equal(isRunRequest({...request, files: [{...request.files[0], content: 'é'.repeat(32_769)}]}), false);
});
