import assert from 'node:assert/strict';
import {test} from 'node:test';
import {armProfile, armText} from '../scripts/lib/asm-arm-probe/contract.mjs';
import {armFixtures, fixturesForProfile, thumbFixtures} from '../scripts/lib/asm-arm-probe/fixtures.mjs';
import {createHash} from 'node:crypto';
import {assertArmPreviewEvidence} from '../scripts/lib/asm-arm-preview-assets.mjs';
import {asmArmExample, asmArmExercises} from '../src/practice/adapters/asm-arm/environment.ts';

function elf({relocation = false, machine = 40, extraSection = false} = {}) {
  const bytes = new Uint8Array(260);
  const view = new DataView(bytes.buffer);
  bytes.set([0x7f, 69, 76, 70, 1, 1, 1]);
  view.setUint16(16, 1, true);
  view.setUint16(18, machine, true);
  view.setUint32(20, 1, true);
  view.setUint32(32, 52, true);
  view.setUint16(40, 52, true);
  view.setUint16(46, 40, true);
  view.setUint16(48, 4, true);
  view.setUint16(50, 2, true);
  // .text, .shstrtab y una sección opcional.
  for (const [offset, value] of [[92, 1], [96, 1], [100, 6], [108, 212], [112, 4],
    [132, 7], [136, 3], [148, 216], [152, 17]]) view.setUint32(offset, value, true);
  view.setUint32(176, relocation ? 9 : 1, true);
  view.setUint32(180, extraSection ? 2 : 0, true);
  view.setUint32(188, 236, true);
  view.setUint32(192, relocation || extraSection ? 8 : 0, true);
  bytes.set([0x1e, 0xff, 0x2f, 0xe1], 212);
  bytes.set(new TextEncoder().encode('\0.text\0.shstrtab\0'), 216);
  return bytes;
}

test('la carga A32 usa solo los bytes ejecutables de un objeto ARM autocontenido', () => {
  assert.deepEqual(armText(elf()), Uint8Array.of(0x1e, 0xff, 0x2f, 0xe1));
  assert.throws(() => armText(elf({machine: 62})), /ELF32 ARM/);
  assert.throws(() => armText(elf().subarray(0, 160)), /secciones/);
  assert.throws(() => armText(elf({relocation: true})), /reubicaciones/);
  assert.throws(() => armText(elf({extraSection: true})), /sección cargable/);
});

test('la imagen M0 requiere una entrada Thumb y un perfil conocido', () => {
  assert.throws(() => armText(elf(), 'armv6m-thumb'), /entrada Thumb/);
  assert.throws(() => armText(elf(), 'cortex-m3'), /Perfil ARM/);
});

test('la prueba del perfil distingue revisiones, diagnósticos y estado real de la CPU', () => {
  assert.notEqual(armFixtures.baseline.source, armFixtures.edited.source);
  assert.equal(asmArmExample.code, armFixtures.baseline.source);
  assert.equal(armFixtures.baseline.expect.r0, 12);
  assert.equal(armFixtures.edited.expect.r0, 16);
  assert.equal(armFixtures.diagnostic.expect.kind, 'assembly-error');
  assert.equal(armFixtures.loop.expect.kind, 'instruction-limit');
});

test('la vista previa exige el mismo fuente, perfil y binarios aprobados en tres navegadores', () => {
  const bytes = Buffer.from('binario de prueba');
  const assets = new Map([['as.elf', bytes]]);
  const hash = input => createHash('sha256').update(input).digest('hex');
  for (const profile of ['armv6-a32', 'armv6m-thumb']) {
    const {model, status} = armProfile(profile);
    const cases = Object.fromEntries(Object.entries(fixturesForProfile(profile)).map(([id, fixture]) =>
      [id, {outcome: {...fixture.expect, model, sourceSha256: hash(fixture.source)}}]));
    const sample = {passed: true, cases, cancelled: {outcome: {kind: 'cancelled'}}, recovered: {outcome: {r0: 16}}};
    const browsers = ['chromium', 'firefox', 'webkit'].map(name => ({name, samples: [sample, sample, sample]}));
    const report = {profile, status, browsers, assets: [{name: 'as.elf', bytes: bytes.length, sha256: hash(bytes)}]};
    const needProof = /Falta el ensayo/;
    assert.doesNotThrow(() => assertArmPreviewEvidence(report, assets, profile));
    assert.throws(() => assertArmPreviewEvidence({...report, status: 'partial'}, assets, profile), needProof);
    assert.throws(() => assertArmPreviewEvidence({...report, browsers: browsers.slice(0, 2)}, assets, profile), needProof);
    assert.throws(() => assertArmPreviewEvidence(report, new Map([['as.elf', Buffer.from('otro')]]), profile), /no corresponde al recurso/);
    const tampered = structuredClone(report);
    tampered.browsers[0].samples[0].cases.baseline.outcome.model = 11;
    assert.throws(() => assertArmPreviewEvidence(tampered, assets, profile), needProof);
    const unbalanced = structuredClone(report);
    unbalanced.browsers[0].samples[0].cases.nested.outcome.sp = 0x30ff8;
    assert.throws(() => assertArmPreviewEvidence(unbalanced, assets, profile), needProof);
    cases.baseline.outcome.sourceSha256 = hash('otro fuente');
    assert.throws(() => assertArmPreviewEvidence(report, assets, profile), needProof);
  }
});

test('cada ficha habilitable usa exactamente un fuente del ensayo de su CPU y un borrador propio', () => {
  assert.equal(new Set(asmArmExercises.map(({profile}) => profile.id)).size, asmArmExercises.length);
  for (const {example, target} of asmArmExercises) {
    assert.ok(Object.values(fixturesForProfile(target)).some(testCase =>
      testCase.source === example.code && testCase.expect.kind === 'returned'), example.id);
  }
  assert.equal(thumbFixtures.rawDivide.expect.kind, 'cpu-error');
  assert.deepEqual(thumbFixtures.fresh.expect, {kind: 'returned', r0: 0, stackWord: 0});
});
