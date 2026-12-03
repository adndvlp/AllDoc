export type CSourceFile = {readonly path: string; readonly content: string};
export const cEntryFile: 'main.c';
export const cProjectFileLimit: number;
export const cProjectUnitLimit: number;
export const cProjectByteLimit: number;
export function isCProject(files: unknown): files is readonly CSourceFile[];
