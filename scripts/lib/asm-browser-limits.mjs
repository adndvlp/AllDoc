const PAGE_BYTES = 65536;

function readU32(bytes, at) {
  let value = 0;
  for (let shift = 0; shift <= 28; shift += 7) {
    const byte = bytes[at++];
    if (byte === undefined || (shift === 28 && byte > 15)) break;
    value += (byte & 127) * 2 ** shift;
    if (!(byte & 128)) return [value, at];
  }
  throw new Error('Entero Wasm inválido');
}

function encodeU32(value) {
  const bytes = [];
  while (value >= 128) {
    bytes.push((value & 127) | 128);
    value >>>= 7;
  }
  bytes.push(value);
  return bytes;
}

// La sección de memoria de Blink declara una única memoria wasm32 sin importar.
export function capLinearMemory(source, maxPages) {
  if (!Number.isInteger(maxPages) || maxPages < 1 || maxPages > 65536) throw new Error('Límite Wasm inválido');
  const bytes = source instanceof Uint8Array ? source : new Uint8Array(source);
  if (bytes.length < 8 || new DataView(bytes.buffer, bytes.byteOffset, 8).getUint32(0, true) !== 0x6d736100) {
    throw new Error('Cabecera Wasm inválida');
  }
  for (let start = 8; start < bytes.length;) {
    const id = bytes[start];
    const [size, body] = readU32(bytes, start + 1);
    const end = body + size;
    if (end > bytes.length) throw new Error('Sección Wasm incompleta');
    if (id !== 5) {
      start = end;
      continue;
    }
    const [count, flagsAt] = readU32(bytes, body);
    const flags = bytes[flagsAt];
    if (count !== 1 || (flags !== 0 && flags !== 1)) throw new Error('Se requiere una memoria wasm32 privada');
    const [initial, afterMin] = readU32(bytes, flagsAt + 1);
    const [originalMax, afterMax] = flags === 1 ? readU32(bytes, afterMin) : [65536, afterMin];
    const maximum = Math.min(originalMax, maxPages);
    if (initial > maximum || afterMax !== end) throw new Error('Memoria inicial de Blink supera el presupuesto');
    const memory = [1, 1, ...encodeU32(initial), ...encodeU32(maximum)];
    const section = [5, ...encodeU32(memory.length), ...memory];
    const result = new Uint8Array(start + section.length + bytes.length - end);
    result.set(bytes.subarray(0, start));
    result.set(section, start);
    result.set(bytes.subarray(end), start + section.length);
    return result;
  }
  throw new Error('Blink carece de una sección de memoria propia');
}

export function createScratchBudget(limit) {
  const reserves = new WeakMap();
  let used = 0;
  return {
    reserve(node, capacity) {
      const previous = reserves.get(node) ?? 0;
      if (!Number.isSafeInteger(capacity) || capacity < 0 || capacity > limit - used + previous) return false;
      if (capacity > previous) {
        reserves.set(node, capacity);
        used += capacity - previous;
      }
      return true;
    },
    used: () => used,
  };
}

export function restrictScratch(fs, limit, protectedPaths) {
  const memfs = fs.root.mount.type;
  const {file, dir} = memfs.ops_table;
  const immutable = new Set(protectedPaths.map(path => fs.lookupPath(path).node));
  const quota = createScratchBudget(limit);
  const noAccess = () => {throw new fs.ErrnoError(2);};
  let rejected = 0;
  let created = 0;
  function exhausted() {
    rejected++;
    throw new fs.ErrnoError(51);
  }
  function writable(node) {
    if (immutable.has(node)) noAccess();
  }
  function reserve(node, size) {
    writable(node);
    if (!quota.reserve(node, size)) exhausted();
  }
  function validName(parent, name) {
    return (parent === fs.root || parent === tmp)
      && /^[a-z0-9][a-z0-9_.-]{0,127}$/i.test(name) && !Object.hasOwn(Object.prototype, name);
  }
  const tmp = fs.lookupPath('/tmp').node;
  const oldCreate = dir.node.mknod;
  dir.node.mknod = (parent, name, mode, dev) => {
    if (!validName(parent, name) || !fs.isFile(mode)) noAccess();
    if (created >= 128) exhausted();
    created++;
    return oldCreate(parent, name, mode, dev);
  };
  const oldRename = dir.node.rename;
  dir.node.rename = (node, parent, name) => {
    if (!fs.isFile(node.mode) || !validName(parent, name)) noAccess();
    writable(node);
    if (parent.contents[name]) writable(parent.contents[name]);
    return oldRename(node, parent, name);
  };
  const oldUnlink = dir.node.unlink;
  dir.node.unlink = (parent, name) => {
    writable(fs.lookupNode(parent, name));
    return oldUnlink(parent, name);
  };
  dir.node.symlink = noAccess;

  const oldWrite = file.stream.write;
  const write = (stream, buffer, offset, length, position, canOwn) => {
    reserve(stream.node, position + length);
    return oldWrite(stream, buffer, offset, length, position, canOwn);
  };
  // msync llama al objeto MEMFS original, mientras los streams usan una copia.
  file.stream.write = memfs.stream_ops.write = write;
  const oldExpand = memfs.expandFileStorage;
  memfs.expandFileStorage = (node, requested) => {
    const current = node.contents?.length ?? 0;
    if (requested <= current) return;
    // Coincide con el crecimiento geométrico de la revisión fijada de Emscripten.
    const capacity = Math.max(requested, (current * (current < 1024 ** 2 ? 2 : 1.125)) >>> 0, current ? 256 : 0);
    reserve(node, capacity);
    return oldExpand(node, requested);
  };
  const oldResize = memfs.resizeFileStorage;
  memfs.resizeFileStorage = (node, size) => {
    reserve(node, size);
    return oldResize(node, size);
  };
  const oldSetAttr = file.node.setattr;
  file.node.setattr = (node, attr) => {
    writable(node);
    return oldSetAttr(node, attr);
  };
  const oldAllocate = file.stream.allocate;
  file.stream.allocate = (stream, offset, length) => {
    reserve(stream.node, offset + length);
    return oldAllocate(stream, offset, length);
  };
  return () => ({bytes: quota.used(), rejected, filesCreated: created});
}

export const wasmPageBytes = PAGE_BYTES;
