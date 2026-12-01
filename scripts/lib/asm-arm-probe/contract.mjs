const profiles = new Map([
  ['armv6-a32', {cpu: 'arm1176jzf-s', thumb: false, model: 5, title: 'ARM1176 A32', status: 'a32-browser-passed', report: 'report.json'}],
  ['armv6m-thumb', {cpu: 'cortex-m0', thumb: true, model: 7, title: 'Cortex-M0 Thumb', status: 'thumb-browser-passed', report: 'report-thumb.json'}],
  ['armv8a-a64', {cpu: 'cortex-a53', a64: true, model: 1, title: 'Cortex-A53 A64', status: 'a64-browser-passed', report: 'report-a64.json'}],
]);
export function armProfile(id) {
  const profile = profiles.get(id);
  if (!profile) throw new Error('Perfil ARM desconocido');
  return profile;
}

export function gasArguments(profile) {
  const {cpu, thumb, a64} = armProfile(profile);
  return [a64 ? '-march=armv8-a' : '-mcpu=' + cpu, ...(thumb ? ['-mthumb'] : []), '-EL', '-o', '/main.o', '/main.s'];
}
export const blinkMemoryLimit = 80 * 1024 ** 2;
export const cpuMemoryLimit = 48 * 1024 ** 2;

export function armText(bytes, profile = 'armv6-a32') {
  const {thumb, a64} = armProfile(profile);
  const elf = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const word = offset => elf.getUint16(offset, true);
  const read = offset => elf.getUint32(offset, true);
  const width = offset => a64 ? elf.getBigUint64(offset, true) : BigInt(read(offset));
  const bounded = (offset, message) => {
    const value = width(offset);
    if (value > BigInt(bytes.length)) throw new Error(message);
    return Number(value);
  };
  const headerSize = a64 ? 64 : 52;
  if (bytes.length < headerSize || elf.getUint32(0) !== 0x7f454c46 || bytes[4] !== (a64 ? 2 : 1) || bytes[5] !== 1
    || word(16) !== 1 || word(18) !== (a64 ? 183 : 40) || read(20) !== 1 || word(a64 ? 52 : 40) !== headerSize
    || (a64 && (width(32) !== 0n || word(56) !== 0))) {
    throw new Error(a64 ? 'Se esperaba un objeto ELF64 AArch64 little-endian' : 'Se esperaba un objeto ELF32 ARM little-endian');
  }
  const sectionError = 'Tabla de secciones ELF inválida';
  const start = bounded(a64 ? 40 : 32, sectionError);
  const size = word(a64 ? 58 : 46), count = word(a64 ? 60 : 48), index = word(a64 ? 62 : 50);
  if (size !== (a64 ? 64 : 40) || !count || !index || index >= count || start < headerSize || start + size * count > bytes.length) {
    throw new Error(sectionError);
  }
  const dataOffset = a64 ? 24 : 16;
  const dataSize = a64 ? 32 : 20;
  function contents(section) {
    const message = 'Contenido de sección truncado';
    const offset = bounded(section + dataOffset, message), length = bounded(section + dataSize, message);
    if (offset + length > bytes.length) throw new Error(message);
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
    const type = read(at + 4), flags = width(at + 8), length = width(at + dataSize);
    if (!length) continue;
    if (type === 4 || type === 9 || type === 19) throw new Error('Objeto con reubicaciones pendientes');
    if (!(flags & 2n)) continue;
    const name = nameAt(names, read(at));
    if (name !== '.text' || code || type !== 1 || flags !== 6n || length % (thumb ? 2n : 4n) || length > 65_536n) {
      throw new Error('Solo se admite .text como sección cargable para el perfil ARM seleccionado');
    }
    code = contents(at);
    textIndex = position;
  }
  if (!code) throw new Error('Falta la sección .text');
  const entryState = a64 ? 'x' : thumb ? 't' : 'a';
  const entrySize = a64 ? 24 : 16;
  let entryFound = false;
  for (let position = 1; position < count; position++) {
    const at = start + position * size;
    if (read(at + 4) !== 2) continue;
    const stringsIndex = read(at + (a64 ? 40 : 24));
    const stringsHeader = start + stringsIndex * size;
    const symbols = contents(at);
    if (!stringsIndex || stringsIndex >= count || read(stringsHeader + 4) !== 3
      || width(at + (a64 ? 56 : 36)) !== BigInt(entrySize) || symbols.length % entrySize) {
      throw new Error('Tabla de símbolos ELF inválida');
    }
    const strings = contents(stringsHeader);
    const symbolsOffset = bounded(at + dataOffset, sectionError);
    for (let entry = symbolsOffset + entrySize; entry < symbolsOffset + symbols.length; entry += entrySize) {
      if (word(entry + (a64 ? 6 : 14)) !== textIndex) continue;
      const mapping = /^\$([atdx])(?:\.|$)/.exec(nameAt(strings, read(entry)))?.[1];
      if (mapping && mapping !== 'd' && mapping !== entryState) {
        throw new Error('La imagen contiene código de otro estado ARM');
      }
      if (mapping === entryState && width(entry + (a64 ? 8 : 4)) === 0n) entryFound = true;
    }
  }
  if ((thumb || a64) && !entryFound) throw new Error('La imagen requiere una entrada ' + (a64 ? 'A64' : 'Thumb') + ' al inicio de .text');
  return code;
}
