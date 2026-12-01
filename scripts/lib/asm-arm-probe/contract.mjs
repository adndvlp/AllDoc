const profiles = new Map([
  ['armv6-a32', {cpu: 'arm1176jzf-s', thumb: false, model: 5, title: 'ARM1176 A32', status: 'a32-browser-passed', report: 'report.json'}],
  ['armv6m-thumb', {cpu: 'cortex-m0', thumb: true, model: 7, title: 'Cortex-M0 Thumb', status: 'thumb-browser-passed', report: 'report-thumb.json'}],
]);
export function armProfile(id) {
  const profile = profiles.get(id);
  if (!profile) throw new Error('Perfil ARM desconocido');
  return profile;
}

export function gasArguments(profile) {
  const {cpu, thumb} = armProfile(profile);
  return [`-mcpu=${cpu}`, ...(thumb ? ['-mthumb'] : []), '-EL', '-o', '/main.o', '/main.s'];
}
export const blinkMemoryLimit = 80 * 1024 ** 2;
export const cpuMemoryLimit = 48 * 1024 ** 2;

export function armText(bytes, profile = 'armv6-a32') {
  const {thumb} = armProfile(profile);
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
    if (name !== '.text' || code || type !== 1 || flags !== 6 || length % (thumb ? 2 : 4) || length > 65_536) {
      throw new Error('Solo se admite .text como sección cargable para el perfil ARM seleccionado');
    }
    code = contents(at);
    textIndex = position;
  }
  if (!code) throw new Error('Falta la sección .text');
  let thumbEntry = false;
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
      if (word(entry + 14) !== textIndex) continue;
      const mapping = /^\$([atd])(?:\.|$)/.exec(nameAt(strings, read(entry)))?.[1];
      if ((!thumb && mapping === 't') || (thumb && mapping === 'a')) {
        throw new Error(thumb ? 'La imagen Thumb contiene código A32' : 'La imagen A32 contiene código Thumb');
      }
      if (thumb && mapping === 't' && read(entry + 4) === 0) thumbEntry = true;
    }
  }
  if (thumb && !thumbEntry) throw new Error('La imagen M0 requiere una entrada Thumb al inicio de .text');
  return code;
}
