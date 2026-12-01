import {a32Source, a64Source, armPrograms, thumbSource} from '../../../src/practice/adapters/asm-arm/programs.ts';
import {armProfile} from './contract.mjs';

const result = (source, r0, registers = {}) => ({source, expect: {kind: 'returned', r0, ...registers}});
const returns = (code, r0, registers) => result(a32Source(code + '\nbx lr'), r0, registers);
const thumbReturns = (code, r0, registers) => result(thumbSource(code + '\nbx lr'), r0, registers);

function abiFixtures(nested, recursion, thumb) {
  const restored = {sp: 0x31000, lr: 0x20000 | Number(thumb)};
  const withCount = count => recursion.replace('movs r0, #3', 'movs r0, #' + count);
  return {
    nested: result(nested, 12, {...restored, r4: 77}),
    nestedEdited: result(nested.replace('movs r4, #5', 'movs r4, #9'), 16, {...restored, r4: 77}),
    lostR4: result(nested.replace('pop {r4}', 'pop {r1}'), 12, {...restored, r4: 5}),
    lostSP: result(nested.replace('add sp, sp, #8', 'nop'), 12, {...restored, sp: 0x30ff8, r4: 77}),
    lostLR: {source: nested.replace('mov lr, r3', 'nop'), expect: {kind: 'cpu-error', errorCode: 6}},
    misaligned: result(nested.replaceAll('sp, sp, #8', 'sp, sp, #4'), 0, {...restored, r4: 77}),
    recursion: result(recursion, 6, {...restored, r4: 0}),
    recursionEdited: result(withCount(4), 10, {...restored, r4: 0}),
    recursionEmpty: result(withCount(0), 0, {...restored, r4: 0}),
    recursionBound: result(withCount(9), 0, {...restored, r4: 0}),
  };
}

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
  completionOpcodes: returns('.global entrada\n.equ TAM, 1\nentrada:\nmovs r0, #TAM\nclz r0, r0', 31),
  ...abiFixtures(armPrograms.a32Call, armPrograms.a32Recursion, false),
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
  noClz: {source: thumbSource('clz r0, r0'), expect: {kind: 'assembly-error', line: 4}},
  noMovw: {source: thumbSource('movw r0, #7'), expect: {kind: 'assembly-error', line: 4}},
  guard: {source: thumbSource('ldr r0, [sp]\nbx lr'), expect: {kind: 'cpu-error', errorCode: 6}},
  loop: {source: thumbSource('b .'), expect: {kind: 'instruction-limit'}},
  ...abiFixtures(armPrograms.thumbCall, armPrograms.thumbRecursion, true),
};

const result64 = (source, x0, registers = {}) => ({source, expect: {kind: 'returned', x0: String(x0), ...registers}});
const a64Returns = (code, x0, registers) => result64(a64Source(code + '\nret'), x0, registers);
export const a64Fixtures = {
  baseline: result64(armPrograms.a64Add, 12),
  edited: result64(armPrograms.a64Add.replace('#5', '#9'), 16),
  wide: result64(armPrograms.a64Wide, 9007199254741005n, {x19: '5'}),
  wideEdited: result64(armPrograms.a64Wide.replace('#13', '#15'), 9007199254741007n, {x19: '5'}),
  keepTop: result64(armPrograms.a64Wide.replace('mov w19, #5', 'movk x19, #5'),
    9007199254741005n, {x19: '9007199254740997'}),
  signed: a64Returns('mov x0, #-1', 0xffffffffffffffffn),
  carry: a64Returns('mov x0, #-1\nadds x0, x0, #1', 0, {nzcv: 6}),
  overflow: a64Returns('movz x0, #0x8000, lsl #48\nsubs x0, x0, #1', 0x7fffffffffffffffn, {nzcv: 3}),
  branch: a64Returns('mov x1, #7\ncmp x1, #7\nb.ne .Lerror\nmov x0, #12\nret\n.Lerror:\nmov x0, #1', 12),
  loadSigned: result64(a64Source('ldrsw x0, dato\nret\ndato:\n.word -3'), 0xfffffffffffffffdn),
  stack: result64(armPrograms.a64Stack, 12, {x19: String(0x123400000000004dn), sp: '200704', lr: '131072'}),
  stackEdited: result64(armPrograms.a64Stack.replace('mov x19, #5', 'mov x19, #9'),
    16, {x19: String(0x123400000000004dn), sp: '200704', lr: '131072'}),
  dirty: a64Returns('sub sp, sp, #16\nmov x0, #12\nstr x0, [sp, #8]\nadd sp, sp, #16', 12, {stackWord: '12'}),
  fresh: a64Returns('sub sp, sp, #16\nldr x0, [sp, #8]\nadd sp, sp, #16', 0, {stackWord: '0'}),
  diagnostic: {source: a64Source('add x0, x31, #5'), expect: {kind: 'assembly-error', line: 3}},
  wrongIsa: {source: a64Source('mov z0.b, #1'), expect: {kind: 'assembly-error', line: 3}},
  relocation: {source: a64Source('bl externo\nret'), expect: {kind: 'load-error'}},
  syscall: {source: a64Source('mov x8, #93\nsvc #0'), expect: {kind: 'cpu-error', errorCode: 21}},
  guard: {source: a64Source('ldr x0, [sp]\nret'), expect: {kind: 'cpu-error', errorCode: 6}},
  readOnly: {source: a64Source('adr x1, .Lretorno\nstr x0, [x1]\n.Lretorno:\nret'), expect: {kind: 'cpu-error', errorCode: 12}},
  loop: {source: a64Source('b .'), expect: {kind: 'instruction-limit'}},
};

export function fixturesForProfile(id) {
  const profile = armProfile(id);
  return profile.a64 ? a64Fixtures : profile.thumb ? thumbFixtures : armFixtures;
}
