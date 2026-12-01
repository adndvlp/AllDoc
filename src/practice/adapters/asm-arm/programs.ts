export const a32Source = (body: string) => '.syntax unified\n.arm\n.text\n' + body + '\n';
export const thumbSource = (body: string) => '.syntax unified\n.thumb\n.text\n' + body + '\n';

export const armPrograms = {
  add: a32Source('mov r0, #7\nadd r0, r0, #5\nbx lr'),
  flags: a32Source('mvn r0, #0\nadds r0, r0, #1\nbx lr'),
  endian: a32Source('adr r1, literal\nldrb r0, [r1]\nbx lr\nliteral:\n    .word 0x12345678'),
  vector: a32Source([
    '    mov r0, #0',
    '    adr r1, vector',
    '    mov r2, #3',
    '    cmp r2, #3',
    '    bhi fin',
    '    cmp r2, #0',
    '    beq fin',
    'sumar:',
    '    ldrb r3, [r1], #1',
    '    add r0, r0, r3',
    '    subs r2, r2, #1',
    '    bne sumar',
    'fin:',
    '    bx lr',
    'vector:',
    '    .byte 7, 3, 2, 0',
  ].join('\n')),
  thumbAdd: thumbSource('movs r0, #7\nadds r0, #5\nbx lr'),
};
