import assert from 'node:assert/strict';
import {test} from 'node:test';
import {armText, armFixtures} from '../scripts/lib/asm-arm-probe/contract.mjs';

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

test('la prueba del perfil distingue revisiones, diagnósticos y estado real de la CPU', () => {
  assert.notEqual(armFixtures.baseline.source, armFixtures.edited.source);
  assert.equal(armFixtures.baseline.expect.r0, 12);
  assert.equal(armFixtures.edited.expect.r0, 16);
  assert.equal(armFixtures.diagnostic.expect.kind, 'assembly-error');
  assert.equal(armFixtures.loop.expect.kind, 'instruction-limit');
});
