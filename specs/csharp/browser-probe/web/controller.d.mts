import type {CInput} from '../../../../scripts/lib/c-browser-input.mjs';

export function probeInput(source: string, input?: CInput): {source: string; stdin: string; args: readonly string[]};
