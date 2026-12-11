import assert from 'node:assert/strict';
import {test} from 'node:test';
import {CompletionContext, type CompletionSource} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {editorLanguage} from '../src/practice/editor-language.ts';

async function ask(marked: string, explicit = true) {
  const cursor = marked.indexOf('¦');
  const doc = marked.replace('¦', '');
  const state = EditorState.create({doc, extensions: await editorLanguage('csharp', {version: 0, entities: []})});
  const [source] = state.languageDataAt<CompletionSource>('autocomplete', cursor);
  assert.ok(source);
  return source(new CompletionContext(state, cursor, explicit));
}

test('C# léxico reemplaza la palabra completa y respeta el prefijo y el receptor', async () => {
  const source = '// 🧪\nSystem.Console.Wri¦teline(4);';
  const result = await ask(source);
  assert.equal(result?.from, source.indexOf('Wri'));
  assert.equal(result?.to, source.indexOf('(') - 1);
  assert.deepEqual(result?.options.map(item => item.label), ['Write', 'WriteLine']);
  assert.equal(await ask('otra .\n Wri¦'), null);
  assert.equal(await ask('var café = 4; ca¦fé'), null);
});

test('C# léxico evita comentarios, cadenas, literales crudos y selecciones parciales', async () => {
  for (const source of ['// Cons¦ole', '/* Cons¦ole */', '"Cons¦ole"', '@"a\nCons¦ole"',
    '"""\na\nCons¦ole\n"""', 'var a = @"texto"; // Cons¦ole']) {
    assert.equal(await ask(source), null, source);
  }
  assert.ok((await ask('if¦'))?.options.some(item => item.detail === 'Bloque if'));
});
