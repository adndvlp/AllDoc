export type CSourceFile = {readonly path: string; readonly content: string};
export const cEntryFile: 'main.c';
export const cppEntryFile: 'main.cpp';
export const cProjectFileLimit: number;
export const cProjectUnitLimit: number;
export const cProjectByteLimit: number;
export function isCProject(files: unknown, standard?: 'c17' | 'c++20'): files is readonly CSourceFile[];
