import {sourceLimit} from './c-browser-contract.mjs';

export const cEntryFile = 'main.c';
export const cppEntryFile = 'main.cpp';
export const cProjectFileLimit = 8;
export const cProjectUnitLimit = 4;
export const cProjectByteLimit = 256 * 1024;
const sourcePath = /^(?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_.-]*\.(?:c|h)$/;
const encoder = new TextEncoder();

export function isCProject(files, standard = 'c17') {
  if (!Array.isArray(files) || !files.length || files.length > cProjectFileLimit) return false;
  if (standard === 'c++20') {
    const file = files[0];
    return files.length === 1 && file?.path === cppEntryFile && typeof file.content === 'string'
      && file.content.length <= sourceLimit && encoder.encode(file.content).length <= sourceLimit;
  }
  if (standard !== 'c17') return false;
  const paths = new Set();
  let bytes = 0;
  let units = 0;
  for (const file of files) {
    if (!file || typeof file.path !== 'string' || file.path.length > 256 || !sourcePath.test(file.path)
      || paths.has(file.path) || typeof file.content !== 'string' || file.content.length > sourceLimit) return false;
    const size = encoder.encode(file.content).byteLength;
    bytes += size;
    if (file.path.endsWith('.c')) units++;
    if (size > sourceLimit || bytes > cProjectByteLimit || units > cProjectUnitLimit) return false;
    paths.add(file.path);
  }
  return paths.has(cEntryFile);
}
