import assert from 'node:assert/strict';
import {test} from 'node:test';
import {CompletionContext, type CompletionSource} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {editorLanguage} from '../src/practice/editor-language.ts';

async function complete(language: string, marked: string, explicit = true) {
  const pos = marked.indexOf('|');
  const doc = marked.slice(0, pos) + marked.slice(pos + 1);
  const extension = await editorLanguage(language, {version: 0, entities: []});
  const state = EditorState.create({doc, extensions: extension});
  const sources = state.languageDataAt<CompletionSource>('autocomplete', pos);
  assert.equal(sources.length, 1, 'El perfil debe ofrecer sugerencias en CodeMirror');
  return sources[0](new CompletionContext(state, pos, explicit));
}

test('ASM ARM: las sugerencias dependen de la CPU y reemplazan solo la palabra activa', async () => {
  const result = await complete('arm-a32', 'ld|r r0, [r1]');
  assert.equal(result?.from, 0);
  assert.equal(result?.to, 3);
  assert.ok(result?.options.some(option => option.label === 'ldr'));
  const labels = async (language: string, source: string) =>
    (await complete(language, source))?.options.map(option => option.label) ?? [];
  assert.ok((await labels('arm-a32', 'cl|')).includes('clz'));
  assert.ok(!(await labels('arm-thumb', 'cl|')).includes('clz'));
  assert.ok(!(await labels('arm-thumb', 'mo|')).includes('movw'));
  assert.ok((await labels('arm-a32', '.gl|')).includes('.global'));
  assert.ok((await labels('arm-thumb', '.th|')).includes('.thumb'));
  assert.ok(!(await labels('arm-thumb', '.ar|')).includes('.arm'));
  const registers = await labels('arm-thumb', 'ldr r0, [r|]');
  assert.ok(registers.includes('r1'));
  assert.ok(!registers.includes('r10'));
});

test('ASM ARM: las sugerencias locales distinguen etiquetas, constantes y comentarios', async () => {
  const source = '.equ TAM, 3\n@ falso:\n/*\ninventado:\n*/\n    b .Lbu|\n.Lbucle:\n    bx lr';
  const labels = (await complete('arm-thumb', source))?.options.map(option => option.label);
  assert.ok(labels?.includes('.Lbucle'));
  assert.ok(!labels?.some(label => ['falso', 'inventado', 'r0'].includes(label)));
  const immediate = await complete('arm-a32', '.equ TAM, 3\ninicio:\nadd r0, r1, #TA|');
  assert.deepEqual(immediate?.options.map(option => option.label), ['TAM']);
  for (const input of ['add r0, r1 @ co|m', '/*\ncl|\n*/', '.ascii "ab|c"', 'add r0, r1, #12|']) {
    assert.equal(await complete('arm-a32', input), null);
  }
  assert.equal(await complete('arm-a32', 'mov r0, r1|', false), null);
});

test('A64 sugiere registros X/W y saltos condicionales propios del perfil', async () => {
  const labels = async (code: string) => (await complete('arm-a64', code))?.options.map(option => option.label) ?? [];
  const registers = await labels('mov x|');
  assert.ok(registers.includes('x0') && registers.includes('x30') && registers.includes('xzr') && registers.includes('w0'));
  assert.ok(!registers.includes('x31') && !registers.includes('r0'));
  const bases = await labels('ldr w0, [|]');
  assert.ok(bases.includes('sp') && bases.includes('x1') && !bases.includes('w1'));
  const mnemonics = await labels('b.|');
  assert.ok(mnemonics.includes('b.eq') && !mnemonics.includes('push') && !mnemonics.includes('svc'));
  assert.deepEqual(await labels('b.eq destino|\ndestino:\n    ret'), ['destino']);
});
