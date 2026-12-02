export const sourceLimit = 64 * 1024;
export const outputLimit = 64 * 1024;
export const partLimit = 16 * 1024 ** 2;
export const memoryLimit = 64 * 1024 ** 2;

const utf8 = new TextEncoder();
const hashPattern = /^[a-f\d]{64}$/;
const hex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
const checksum = async bytes => hex(await crypto.subtle.digest('SHA-256', bytes));

export function validateSource(value) {
  if (typeof value !== 'string') throw new Error('Se requiere el texto fuente de main.c');
  const source = utf8.encode(value);
  if (source.length > sourceLimit) throw new Error('main.c supera 64 KiB');
  return source;
}

export function isSysrootPath(path) {
  return typeof path === 'string' && /^(?:include|lib)\/(?:[\w.+-]+\/)*[\w.+-]+$/.test(path)
    && path.split('/').every(segment => segment !== '.' && segment !== '..');
}

export function readSysroot(bytes) {
  if (bytes.byteLength < 4) throw new Error('Cabecera del sysroot incompleta');
  const indexBytes = new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0, true);
  let offset = 4 + indexBytes;
  if (offset > bytes.byteLength) throw new Error('Índice del sysroot incompleto');
  const index = JSON.parse(new TextDecoder().decode(bytes.subarray(4, offset)));
  if (!Array.isArray(index)) throw new Error('Índice del sysroot inválido');
  const files = new Map();
  for (const [path, length] of index) {
    if (!isSysrootPath(path) || files.has(path) || !Number.isSafeInteger(length)
      || length < 0 || length > bytes.byteLength - offset) throw new Error('Entrada del sysroot inválida');
    files.set(path, bytes.subarray(offset, offset + length));
    offset += length;
  }
  if (offset !== bytes.byteLength) throw new Error('Longitud del sysroot inválida');
  return files;
}

export function boundedOutput(limit = outputLimit) {
  let bytes = 0;
  let truncated = false;
  const stdout = new TextDecoder();
  const stderr = new TextDecoder();
  const decoders = {stdout, stderr};
  const text = {stdout: '', stderr: ''};
  return {
    write(channel, chunk) {
      const content = chunk.subarray(0, limit - bytes);
      bytes += content.length;
      truncated ||= content.length !== chunk.length;
      text[channel] += decoders[channel].decode(content, {stream: true});
    },
    read() {
      const ends = truncated ? {stdout: '', stderr: ''} : {stdout: stdout.decode(), stderr: stderr.decode()};
      return {stdout: text.stdout + ends.stdout, stderr: text.stderr + ends.stderr, bytes, truncated};
    },
  };
}

export async function readAsset(asset, fetchPart) {
  const {name, bytes, sha256, compressedBytes, parts} = asset;
  if (!/^[a-z]+$/.test(name) || !hashPattern.test(sha256) || !Number.isSafeInteger(bytes) || bytes < 1 || bytes > 128 * 1024 ** 2
    || !Number.isSafeInteger(compressedBytes) || compressedBytes < 1 || compressedBytes > bytes + 1024
    || !Array.isArray(parts) || parts.length < 1 || parts.length > 32) throw new Error('Manifiesto C inválido');
  let compressedOffset = 0;
  const compressed = new Uint8Array(compressedBytes);
  for (const [index, part] of parts.entries()) {
    if (!hashPattern.test(part.sha256) || part.path !== `${name}-${part.sha256}.gz.part-${index}`
      || !Number.isSafeInteger(part.bytes) || part.bytes < 1 || part.bytes > partLimit
      || part.bytes > compressedBytes - compressedOffset) throw new Error('Parte inválida de ' + name);
    const response = await fetchPart(part.path);
    if (!response.ok) throw new Error('HTTP ' + response.status + ' al preparar ' + name);
    const downloaded = new Uint8Array(await response.arrayBuffer());
    if (downloaded.length !== part.bytes || await checksum(downloaded) !== part.sha256) {
      throw new Error('Integridad incorrecta de ' + part.path);
    }
    compressed.set(downloaded, compressedOffset);
    compressedOffset += downloaded.length;
  }
  if (compressedOffset !== compressed.length) throw new Error('Tamaño comprimido incorrecto de ' + name);
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const unpacked = new Uint8Array(bytes);
  let offset = 0;
  try {
    for (;;) {
      const {done, value} = await stream.read();
      if (done) break;
      if (value.length > bytes - offset) throw new Error('Tamaño descomprimido excedido de ' + name);
      unpacked.set(value, offset);
      offset += value.length;
    }
    if (offset !== unpacked.length || await checksum(unpacked) !== sha256) throw new Error('Integridad incorrecta de ' + name);
    return unpacked;
  } finally {
    await stream.cancel();
  }
}
