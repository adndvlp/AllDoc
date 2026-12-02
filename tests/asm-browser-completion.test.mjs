import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {transformFileSync} from '@babel/core';
import {getBabelOptions} from '@docusaurus/babel';
import {CompletionContext} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';

function browserModule(path) {
  const url = new URL(path, import.meta.url);
  const {code} = transformFileSync(fileURLToPath(url), {
    ...getBabelOptions({isServer: false}),
    plugins: ['@babel/plugin-transform-modules-commonjs'],
  });
  const exports = {};
  new Function('require', 'exports', code)(createRequire(url), exports);
  return exports;
}

function labels(complete, marked) {
  const pos = marked.indexOf('|');
  const state = EditorState.create({doc: marked.replace('|', '')});
  const result = complete(new CompletionContext(state, pos, true));
  assert.ok(result);
  const options = result.options.map(option => option.label);
  assert.ok(options.every(label => typeof label === 'string'), 'CodeMirror requiere etiquetas de texto');
  return options;
}

test('el build para navegador de NASM propone MOV y símbolos como etiquetas de texto', () => {
  const {nasmSuggestions} = browserModule('../src/practice/adapters/asm/language.ts');
  assert.ok(labels(nasmSuggestions, 'mo|').includes('mov'));
  const options = labels(nasmSuggestions, 'inicio:\n.local:\n    jmp .lo|');
  assert.ok(options.includes('inicio'));
  assert.ok(options.includes('.local'));
});

test('el build para navegador de ASM ARM ofrece etiquetas y constantes con la configuración de Babel de Docusaurus', () => {
  const {armSuggestions} = browserModule('../src/practice/adapters/asm-arm/completion.ts');
  assert.deepEqual(labels(armSuggestions('thumb'), '    b des|\ndestino:\n    bx lr'), ['destino']);
  assert.deepEqual(labels(armSuggestions('a64'), '.equ TAM, 3\n    add x0, x0, #TA|'), ['TAM']);
});
