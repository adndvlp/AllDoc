import {a32Source, armPrograms, thumbSource} from '../../../src/practice/adapters/asm-arm/programs.ts';
import {armProfile} from './contract.mjs';

const result = (source, r0, registers = {}) => ({source, expect: {kind: 'returned', r0, ...registers}});
const returns = (code, r0, registers) => result(a32Source(code + '\nbx lr'), r0, registers);
const thumbReturns = (code, r0, registers) => result(thumbSource(code + '\nbx lr'), r0, registers);

export const armFixtures = {
  baseline: result(armPrograms.add, 12),
  edited: returns('mov r0, #7\nadd r0, r0, #9', 16),
  carry: result(armPrograms.flags, 0, {nzcv: 0b0110}),
  overflow: returns('mvn r0, #0x80000000\nadds r0, r0, #1', 0x80000000, {nzcv: 0b1001}),
  endian: result(armPrograms.endian, 0x78),
  sign: result(a32Source('adr r1, dato\nldrsb r0, [r1]\nbx lr\ndato:\n.word 0x000000ff'), 0xffffffff),
  vector: result(armPrograms.vector, 12),
  vectorEdited: result(armPrograms.vector.replace('#3\n    cmp', '#2\n    cmp'), 10),
  vectorEmpty: result(armPrograms.vector.replace('#3\n    cmp', '#0\n    cmp'), 0),
  vectorOutside: result(armPrograms.vector.replace('#3\n    cmp', '#4\n    cmp'), 0),
  memory: returns('mov r0, #12\nstr r0, [sp, #-4]\nldr r0, [sp, #-4]', 12, {stackWord: 12}),
  fresh: returns('ldr r0, [sp, #-4]', 0, {stackWord: 0}),
  paddingSeed: result(a32Source('mov r0, #0\nbx lr\n.space 32, 0xa7'), 0),
  paddingFresh: returns('ldr r0, [pc, #12]', 0),
  diagnostic: {source: a32Source('add r0, r16, #5'), expect: {kind: 'assembly-error', line: 4}},
  wrongIsa: {source: a32Source('udiv r0, r0, r1'), expect: {kind: 'assembly-error', line: 4}},
  guard: {source: a32Source('ldr r0, [sp]\nbx lr'), expect: {kind: 'cpu-error', errorCode: 6}},
  readOnly: {source: a32Source('str r0, [pc, #-8]\nbx lr'), expect: {kind: 'cpu-error', errorCode: 12}},
  loop: {source: a32Source('b .'), expect: {kind: 'instruction-limit'}},
};

const branch = 'movs r0, #3\ncmp r0, #3\nbne distinto\nmovs r0, #12\nbx lr\ndistinto:\nmovs r0, #16';
export const thumbFixtures = {
  baseline: result(armPrograms.thumbAdd, 12),
  edited: thumbReturns('movs r0, #7\nadds r0, #9', 16),
  carry: thumbReturns('movs r0, #0\nmvns r0, r0\nadds r0, #1', 0, {nzcv: 0b0110}),
  overflow: result(thumbSource('ldr r0, literal\nadds r0, #1\nbx lr\n.balign 4\nliteral:\n.word 0x7fffffff'), 0x80000000, {nzcv: 0b1001}),
  endian: result(thumbSource('adr r1, literal\nldrb r0, [r1]\nbx lr\n.balign 4\nliteral:\n.word 0x12345678'), 0x78),
  sign: result(thumbSource('adr r1, dato\nmovs r2, #0\nldrsb r0, [r1, r2]\nbx lr\n.balign 4\ndato:\n.word 0x000000ff'), 0xffffffff),
  branch: thumbReturns(branch, 12),
  branchEdited: thumbReturns(branch.replace('movs r0, #3', 'movs r0, #4'), 16),
  branchLink: result(thumbSource('mov r2, lr\nmovs r0, #7\nbl .Lsumar\nmov lr, r2\nbx lr\n.Lsumar:\nadds r0, #5\nbx lr'), 12),
  memory: thumbReturns('sub sp, #4\nmovs r0, #12\nstr r0, [sp]\nldr r0, [sp]\nadd sp, #4', 12, {stackWord: 12}),
  fresh: thumbReturns('sub sp, #4\nldr r0, [sp]\nadd sp, #4', 0, {stackWord: 0}),
  diagnostic: {source: thumbSource('adds r0, r8, #5'), expect: {kind: 'assembly-error', line: 4}},
  wrongIsa: {source: thumbSource('udiv r0, r0, r1'), expect: {kind: 'assembly-error', line: 4}},
  rawDivide: {source: thumbSource('.inst.w 0xfbb0f0f1\nbx lr'), expect: {kind: 'cpu-error', errorCode: 10}},
  guard: {source: thumbSource('ldr r0, [sp]\nbx lr'), expect: {kind: 'cpu-error', errorCode: 6}},
  loop: {source: thumbSource('b .'), expect: {kind: 'instruction-limit'}},
};

export const fixturesForProfile = id => armProfile(id).thumb ? thumbFixtures : armFixtures;
