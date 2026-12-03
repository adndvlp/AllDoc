export type CFileSeed = Readonly<{path: string; bytes: Uint8Array}>;
export type CFileChange = Readonly<{path: string; bytes: Uint8Array | null}>;
export const cFileCountLimit: number;
export const cFileBytesLimit: number;
export const cFilePathLimit: number;
export function isCFilePath(path: unknown): path is string;
export function cFilePath(path: unknown): string | null;
export function isCFileSeed(files: unknown): files is readonly CFileSeed[];
export function isCFileChanges(files: unknown): files is readonly CFileChange[];
