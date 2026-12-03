export const cFileCountLimit = 32;
export const cFileBytesLimit = 1024 * 1024;
export const cFilePathLimit = 256;
const segment = /^[\p{L}\p{N}_][\p{L}\p{N}_. -]*$/u;

export function isCFilePath(path) {
  return typeof path === 'string' && path.length <= cFilePathLimit && path.split('/').every(part => segment.test(part));
}

export function cFilePath(path) {
  if (typeof path !== 'string' || path.startsWith('/') || path.length > cFilePathLimit) return null;
  const normalized = path.split('/').filter(part => part && part !== '.').join('/');
  return isCFilePath(normalized) ? normalized : null;
}

function validFiles(files, changes) {
  if (!Array.isArray(files) || files.length > cFileCountLimit * (changes ? 2 : 1)) return false;
  const paths = new Set();
  let bytes = 0;
  for (const file of files) {
    if (!file || !isCFilePath(file.path) || paths.has(file.path)) return false;
    if (file.bytes instanceof Uint8Array) bytes += file.bytes.byteLength;
    else if (!(changes && file.bytes === null)) return false;
    if (bytes > cFileBytesLimit) return false;
    paths.add(file.path);
  }
  if (changes) return true;
  return [...paths].every(path => {
    const parts = path.split('/');
    return parts.every((_, index) => index === 0 || !paths.has(parts.slice(0, index).join('/')));
  });
}

export const isCFileSeed = files => validFiles(files, false);
export const isCFileChanges = files => validFiles(files, true);
