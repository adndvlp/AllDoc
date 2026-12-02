export type CInput = Readonly<{stdin?: string; args?: readonly string[]}>;
export const cStdinLimit: number;
export const cArgLimit: number;
export const cArgBytes: number;
export function validCStdin(stdin: unknown): stdin is string;
export function validCArgs(args: unknown): args is readonly string[];
export function readCInput(value: unknown): CInput;
