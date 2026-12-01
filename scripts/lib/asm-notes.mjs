import {fence, parseCourse} from './course-notes.mjs';

const profiles = {
  'nasm-linux-x64': 'NASM · GNU ld · Linux x86-64 (ELF64)',
  'nasm-linux-i386': 'NASM · GNU ld · Linux i386 (ELF32)',
};
const results = {
  estado: 'Ver estado esperado',
  salida: 'Ver salida esperada',
  'error-ensamblado': 'Ver diagnóstico de ensamblado esperado',
  'error-ejecucion': 'Ver error de ejecución esperado',
};
const blocks = new RegExp('^' + fence + '(nasm|c|bash)\\n([\\s\\S]*?)\\n' + fence + '$', 'gm');

function parseAsmExample(part, generatedId) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const codeBlocks = [...lines.join('\n').matchAll(blocks)];
  const [source, cBlock] = codeBlocks;
  const shell = codeBlocks.at(-1);
  const fields = new Map();
  const prose = lines.join('\n').replace(blocks, '');
  for (const [, name, value] of prose.matchAll(/^\*\*([^*]+)\*\* (.+)$/gm)) {
    if (fields.has(name)) throw new Error(`Campo repetido ${name} en ${generatedId}`);
    fields.set(name, value.trim());
  }
  const key = name => /^`([a-z0-9]+(?:[-.][a-z0-9]+)*)`$/.exec(fields.get(name) ?? '')?.[1];
  const exampleKey = key('Clave');
  const profile = key('Perfil');
  const filename = key('Archivo');
  const cFilename = key('Archivo C');
  const resultKind = key('Tipo de resultado');
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const textOutput = fields.get('Resultado esperado');
  if (!exampleKey || exampleKey.includes('.') || !title || !instructions || !textOutput
    || !Object.hasOwn(profiles, profile) || !filename?.endsWith('.asm') || !Object.hasOwn(results, resultKind)
    || (fields.has('Archivo C') && !cFilename?.endsWith('.c'))
    || codeBlocks.length !== (cFilename ? 3 : 2) || source[1] !== 'nasm' || shell[1] !== 'bash'
    || (cFilename && (cBlock[1] !== 'c' || !cBlock[2].trim()))
    || !source[2].trim() || !shell[2].trim()) {
    throw new Error('Ejemplo ASM incompleto en ' + generatedId);
  }
  const id = generatedId.slice(0, generatedId.lastIndexOf('/') + 1) + exampleKey;
  const requirements = [profiles[profile], fields.get('Requisitos adicionales')].filter(Boolean).join('. ');
  return {id, title, instructions, code: source[2], filename, commands: shell[2], language: 'nasm',
    ...(cFilename ? {cSource: {filename: cFilename, code: cBlock[2]}} : {}),
    profile, requirements, resultKind, textOutput, resultLabel: results[resultKind],
    hint: fields.get('Evidencia') ?? '', external: id !== 'asm/herramientas/primer-programa/hola-asm-elf64'};
}

export function parseAsmSource(markdown) {
  const parsed = parseCourse(markdown, 'asm', parseAsmExample, undefined, undefined,
    {areaId: 'lenguajes', dataRequired: false});
  if (!parsed.groups.length) throw new Error('Faltan fichas de ASM');
  for (const group of parsed.groups) {
    if (!group.children[0].meta.id.endsWith('/definicion')) throw new Error('Clave de Definición inválida en ' + group.key);
    for (const {body} of group.children) {
      if (new Set(body.examples.map(example => example.id)).size !== body.examples.length) {
        throw new Error('Ejemplo ASM duplicado en ' + body.id);
      }
    }
  }
  return parsed;
}
