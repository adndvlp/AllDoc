import assert from 'node:assert/strict';
import {test} from 'node:test';
import {armResultEvents} from '../src/practice/adapters/asm-arm/bridge.ts';
import {asmArmEnvironment, asmArmExample, asmArmExercises, asmArmFile, asmArmLanguage, asmArmProfile,
  asmArmSchema, asmArmTargets} from '../src/practice/adapters/asm-arm/environment.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';
import type {RunRequest} from '../src/practice/contracts.ts';
import {isRuntimeContext, isRunRequest} from '../src/practice/isolation/messages.ts';
import {validateLocalPreview} from '../src/practice/isolation/policy.ts';
import {isRuntimeEvent} from '../src/practice/protocol.ts';

const source = {path: asmArmFile, languageId: asmArmLanguage, content: asmArmExample.code};
const request: RunRequest = {runId: 'run-1', workspaceId: 'a32', generation: 5, revision: 3,
  files: [source], entryFile: asmArmFile};

test('ASM ARM de prueba mantiene la ruta pública local y exige un origen de loopback', () => {
  for (const {concept} of asmArmExercises) assert.equal(resolvePracticeContext('/apuntes/' + concept), null);
  assert.doesNotThrow(() => validateLocalPreview('http://127.0.0.1:4183', 'http://localhost:4184'));
  assert.throws(() => validateLocalPreview('https://alldoc.example', 'http://localhost:4184'), /orígenes locales/);
  assert.throws(() => validateLocalPreview('http://127.0.0.1:4183', 'https://runtime.example'), /orígenes locales/);
});

test('A32 y Thumb validan el archivo completo y su par de lenguaje y runtime', () => {
  const context = {profile: asmArmProfile, environment: asmArmEnvironment,
    dataset: {reference: asmArmProfile.defaultDataset, bootstrap: '', files: [], schema: asmArmSchema}};
  assert.ok(isRuntimeContext(context));
  assert.equal(isRuntimeContext({...context, dataset: {...context.dataset, bootstrap: 'otro programa'}}), false);
  assert.equal(isRuntimeContext({...context, profile: {...asmArmProfile, languageId: 'nasm'}}), false);
  assert.ok(isRunRequest(request));
  assert.equal(isRunRequest({...request, selection: {from: 0, to: 1}}), false);
  assert.equal(isRunRequest({...request, files: [source, {...source, path: 'otra.s'}]}), false);
  assert.equal(isRunRequest({...request, entryFile: 'otro.s', files: [{...source, path: 'otro.s'}]}), false);
  assert.equal(isRunRequest({...request, files: [{...source, content: 'á'.repeat(32_769)}]}), false);
  const thumb = asmArmExercises.find(exercise => exercise.target === 'armv6m-thumb')!;
  const target = asmArmTargets[thumb.target];
  const thumbContext = {profile: thumb.profile, environment: target.environment,
    dataset: {...context.dataset, reference: thumb.profile.defaultDataset}};
  const thumbRequest = {...request, files: [{...source, languageId: target.language, content: thumb.example.code}]};
  assert.ok(isRuntimeContext(thumbContext));
  assert.equal(isRuntimeContext({...thumbContext, profile: {...thumb.profile, languageId: asmArmLanguage}}), false);
  assert.ok(isRunRequest(thumbRequest));
  assert.equal(isRunRequest({...thumbRequest, selection: {from: 0, to: 1}}), false);
});

test('A32 traduce el resultado real a registros y conserva revisión y ubicación del diagnóstico', () => {
  const returned = armResultEvents(request, {kind: 'returned', r0: 16, pc: 0x20000, nzcv: 0,
    r4: 77, sp: 0x31000, lr: 0x20000});
  assert.ok(returned.every(event => isRuntimeEvent(event, request)));
  assert.equal(returned[0].type, 'table');
  assert.deepEqual(returned[0].rows[0], ['r0', 16, '0x00000010']);
  assert.ok(returned[0].rows.some(row => row[0] === 'r4' && row[1] === 77));
  assert.ok(returned[0].rows.some(row => row[0] === 'sp' && row[1] === 0x31000));
  assert.ok(returned[0].rows.some(row => row[0] === 'lr' && row[1] === 0x20000));
  assert.equal(returned[1].type, 'end');
  assert.equal(returned[1].status, 'success');
  const diagnostic = armResultEvents(request, {kind: 'assembly-error', message: 'registro inválido', line: 4});
  assert.equal(diagnostic[0].type, 'error');
  assert.equal(diagnostic[0].file, asmArmFile);
  assert.equal(diagnostic[0].line, 4);
  assert.equal(diagnostic[0].revision, 3);
  const loadError = armResultEvents(request, {kind: 'load-error', message: 'Objeto con reubicaciones pendientes'});
  assert.equal(loadError[0].type, 'error');
  assert.match(loadError[0].message, /^Carga de imagen/);
  assert.equal(loadError[0].line, undefined);
  const cpuError = armResultEvents(request, {kind: 'cpu-error', errorCode: 6, pc: 0x10018});
  assert.equal(cpuError[0].type, 'error');
  assert.match(cpuError[0].message, /PC 0x00010018/);
  assert.equal(cpuError[0].line, undefined);
  assert.throws(() => armResultEvents(request, {kind: 'returned', r0: -1, pc: 0, nzcv: 0}), /Registros incompatibles/);
});
