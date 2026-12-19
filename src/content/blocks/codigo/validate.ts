import type {BlockContext} from '../../authoring/contracts.ts';

export const languages = new Set([
  'text', 'python', 'sql', 'html', 'css', 'javascript', 'typescript', 'jsx', 'tsx', 'json', 'yaml', 'xml',
  'bash', 'dockerfile', 'shell', 'markdown', 'r', 'rust', 'java', 'go', 'c', 'cpp', 'csharp', 'asm', 'excel', 'dax', 'vba', 'powerquery',
]);

export function validate(raw: {language: string; code: string; probar: boolean; exampleId?: string; exampleTitle?: string; practiceCode?: string}, context?: BlockContext) {
  if (!(context?.languages ?? languages).has(raw.language) || !raw.code.trim()) throw Error('Escribe código e indica su lenguaje o usa text.');
  return raw;
}

// No cuenta como apoyo visual: el lector lo lee como texto (specs/contenido/07-didactica.md §6).
export const visual = false;
