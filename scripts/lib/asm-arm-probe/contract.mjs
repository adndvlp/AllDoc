export const gasArguments = ['-mcpu=arm1176jzf-s', '-EL', '-o', '/main.o', '/main.s'];
export const blinkMemoryLimit = 80 * 1024 ** 2;
export const cpuMemoryLimit = 48 * 1024 ** 2;
export const armSource = body => '.syntax unified\n.arm\n.text\n' + body + '\n';

const returns = (code, r0, registers = {}) => ({source: armSource(code + '\nbx lr'), expect: {kind: 'returned', r0, ...registers}});
export const armFixtures = {
  baseline: returns('mov r0, #7\nadd r0, r0, #5', 12),
  edited: returns('mov r0, #7\nadd r0, r0, #9', 16),
  carry: returns('mvn r0, #0\nadds r0, r0, #1', 0, {nzcv: 0b0110}),
  overflow: returns('mvn r0, #0x80000000\nadds r0, r0, #1', 0x80000000, {nzcv: 0b1001}),
  memory: returns('mov r0, #12\nstr r0, [sp, #-4]\nldr r0, [sp, #-4]', 12, {stackWord: 12}),
  fresh: returns('ldr r0, [sp, #-4]', 0, {stackWord: 0}),
  paddingSeed: {source: armSource('mov r0, #0\nbx lr\n.space 32, 0xa7'), expect: {kind: 'returned', r0: 0}},
  paddingFresh: returns('ldr r0, [pc, #12]', 0),
  diagnostic: {source: armSource('add r0, r16, #5'), expect: {kind: 'assembly-error', line: 4}},
  wrongIsa: {source: armSource('udiv r0, r0, r1'), expect: {kind: 'assembly-error', line: 4}},
  guard: {source: armSource('ldr r0, [sp]\nbx lr'), expect: {kind: 'cpu-error', errorCode: 6}},
  readOnly: {source: armSource('str r0, [pc, #-8]\nbx lr'), expect: {kind: 'cpu-error', errorCode: 12}},
  loop: {source: armSource('b .'), expect: {kind: 'instruction-limit'}},
};

export function armText(bytes) {
  const elf = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const word = offset => elf.getUint16(offset, true);
  const read = offset => elf.getUint32(offset, true);
  if (bytes.length < 52 || elf.getUint32(0) !== 0x7f454c46 || bytes[4] !== 1 || bytes[5] !== 1
    || word(16) !== 1 || word(18) !== 40 || read(20) !== 1 || word(40) !== 52) {
    throw new Error('Se esperaba un objeto ELF32 ARM little-endian');
  }
  const start = read(32), size = word(46), count = word(48), index = word(50);
  if (size !== 40 || !count || !index || index >= count || start < 52 || start + size * count > bytes.length) {
    throw new Error('Tabla de secciones ELF inválida');
  }
  function contents(section) {
    const offset = read(section + 16), length = read(section + 20);
    if (offset + length > bytes.length) throw new Error('Contenido de sección truncado');
    return bytes.subarray(offset, offset + length);
  }
  const namesHeader = start + size * index;
  if (read(namesHeader + 4) !== 3) throw new Error('Tabla de nombres ELF inválida');
  const names = contents(namesHeader), decoder = new TextDecoder();
  function nameAt(strings, offset) {
    const end = strings.indexOf(0, offset);
    if (end < 0) throw new Error('Nombre ELF inválido');
    return decoder.decode(strings.subarray(offset, end));
  }
  let code, textIndex;
  for (let position = 1; position < count; position++) {
    const at = start + position * size;
    const type = read(at + 4), flags = read(at + 8), length = read(at + 20);
    if (!length) continue;
    if (type === 4 || type === 9) throw new Error('Objeto con reubicaciones pendientes');
    if (!(flags & 2)) continue;
    const name = nameAt(names, read(at));
    if (name !== '.text' || code || type !== 1 || flags !== 6 || length % 4 || length > 65_536) {
      throw new Error('Solo se admite .text A32 como sección cargable');
    }
    code = contents(at);
    textIndex = position;
  }
  if (!code) throw new Error('Falta la sección .text');
  for (let position = 1; position < count; position++) {
    const at = start + position * size;
    if (read(at + 4) !== 2) continue;
    const stringsIndex = read(at + 24);
    const stringsHeader = start + stringsIndex * size;
    const symbols = contents(at);
    if (!stringsIndex || stringsIndex >= count || read(stringsHeader + 4) !== 3
      || read(at + 36) !== 16 || symbols.length % 16) {
      throw new Error('Tabla de símbolos ELF inválida');
    }
    const strings = contents(stringsHeader);
    const symbolsOffset = read(at + 16);
    for (let entry = symbolsOffset + 16; entry < symbolsOffset + symbols.length; entry += 16) {
      if (word(entry + 14) === textIndex && /^\$t(?:\.|$)/.test(nameAt(strings, read(entry)))) {
        throw new Error('La imagen A32 contiene código Thumb');
      }
    }
  }
  return code;
}
