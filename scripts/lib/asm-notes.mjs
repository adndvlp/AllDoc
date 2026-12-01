import {fence, parseCourse} from './course-notes.mjs';
import {asmPracticeExample} from '../../src/practice/adapters/asm/examples.ts';

const profiles = {
  'nasm-linux-x64': {language: 'nasm', extension: '.asm', shell: 'bash', requirements: 'NASM · GNU ld · Linux x86-64 (ELF64)'},
  'nasm-linux-i386': {language: 'nasm', extension: '.asm', shell: 'bash', requirements: 'NASM · GNU ld · Linux i386 (ELF32)'},
  'nasm-x64-objetos': {language: 'nasm', extension: '.asm', shell: 'bash', requirements: 'NASM · objetos x86-64'},
  'gas-linux-x64': {language: 'asm', extension: '.s', shell: 'bash', requirements: 'GNU as · GNU ld · Linux x86-64 (ELF64)'},
  'masm-windows-x64': {language: 'asm', extension: '.asm', shell: 'batch', requirements: 'MASM (ml64) · Developer Command Prompt x64 · Windows (COFF/PE32+)'},
};
const results = {
  estado: 'Ver estado esperado',
  salida: 'Ver salida esperada',
  inspeccion: 'Ver inspección esperada',
  'error-ensamblado': 'Ver diagnóstico de ensamblado esperado',
  'error-enlace': 'Ver diagnóstico de enlace esperado',
  'error-ejecucion': 'Ver error de ejecución esperado',
};
const blocks = new RegExp('^' + fence + '([\\w+-]+)(?: ([^\\n]+))?\\n([\\s\\S]*?)\\n' + fence + '$', 'gm');
const paths = {
  nasm: /^(?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_-]*\.(?:asm|inc)$/,
  asm: /^[a-z0-9][a-z0-9_-]*\.s$/,
  c: /^[a-z0-9][a-z0-9_-]*\.c$/,
  cpp: /^[a-z0-9][a-z0-9_-]*\.cpp$/,
  makefile: /^Makefile$/,
};

function parseAuxiliaryFiles(blocks, existing, id) {
  const names = existing.map(name => name.toLowerCase());
  return blocks.map(([, language, filename, code]) => {
    if (!Object.hasOwn(paths, language) || !paths[language].test(filename ?? '') || !code.trim()) {
      throw new Error('Archivo auxiliar inválido en ' + id);
    }
    const name = filename.toLowerCase();
    if (names.some(path => path === name || path.startsWith(name + '/') || name.startsWith(path + '/'))) {
      throw new Error('Archivo repetido o en conflicto en ' + id + ': ' + filename);
    }
    names.push(name);
    return {filename, language, code};
  });
}

function parseAsmExample(part, generatedId) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const codeBlocks = [...lines.join('\n').matchAll(blocks)];
  const source = codeBlocks.shift();
  const shell = codeBlocks.pop();
  const fields = new Map();
  const prose = lines.join('\n').replace(blocks, '');
  for (const [, name, value] of prose.matchAll(/^\*\*([^*]+)\*\* (.+)$/gm)) {
    if (fields.has(name)) throw new Error(`Campo repetido ${name} en ${generatedId}`);
    fields.set(name, value.trim());
  }
  const key = name => /^`([a-z0-9]+(?:[-.][a-z0-9]+)*)`$/.exec(fields.get(name) ?? '')?.[1];
  const exampleKey = key('Clave');
  const profile = key('Perfil');
  const target = Object.hasOwn(profiles, profile) ? profiles[profile] : undefined;
  const filename = key('Archivo');
  const cFilename = key('Archivo C');
  const cBlock = cFilename ? codeBlocks.shift() : undefined;
  const archive = key('Paquete');
  const resultKind = key('Tipo de resultado');
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const textOutput = fields.get('Resultado esperado');
  if (!exampleKey || exampleKey.includes('.') || !title || !instructions || !textOutput
    || !target || !filename?.endsWith(target.extension) || !Object.hasOwn(results, resultKind)
    || (fields.has('Archivo C') && !cFilename?.endsWith('.c'))
    || source?.[1] !== target.language || shell?.[1] !== target.shell || source[2] || shell[2] || codeBlocks.some(block => !block[2])
    || (cFilename && (cBlock?.[1] !== 'c' || cBlock[2] || !cBlock[3].trim()))
    || !source[3].trim() || !shell[3].trim()) {
    throw new Error('Ejemplo ASM incompleto en ' + generatedId);
  }
  const id = generatedId.slice(0, generatedId.lastIndexOf('/') + 1) + exampleKey;
  const files = parseAuxiliaryFiles(codeBlocks, cFilename ? [filename, cFilename] : [filename], id);
  if (fields.has('Paquete') && (!files.length || cFilename || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.zip$/.test(archive ?? ''))) {
    throw new Error('Paquete inválido en ' + id);
  }
  const requirements = [target.requirements, fields.get('Requisitos adicionales')].filter(Boolean).join('. ');
  const conceptId = 'lenguajes/' + id.slice(0, id.lastIndexOf('/'));
  const external = asmPracticeExample(conceptId) !== id;
  if (!external && (profile !== 'nasm-linux-x64' || filename !== 'main.asm' || cFilename || files.length
    || fields.has('Requisitos adicionales') || !['estado', 'salida'].includes(resultKind))) {
    throw new Error('La receta web debe ser un programa NASM ELF64 en main.asm: ' + id);
  }
  return {id, title, instructions, code: source[3], filename, commands: shell[3], language: target.language,
    ...(target.shell !== 'bash' && {commandsLanguage: target.shell}),
    ...(cFilename ? {cSource: {filename: cFilename, code: cBlock[3]}} : {}),
    ...(files.length && {files}), ...(archive && {archive}),
    profile, requirements, resultKind, textOutput, resultLabel: results[resultKind],
    hint: fields.get('Evidencia') ?? '', external};
}

function parseRelatedNotes(summary, noteId) {
  const fields = [...summary.matchAll(/^\*\*Ver también\*\*(.*)$/gm)];
  if (!fields.length) return {};
  const targets = fields[0][1].trim().split(/,\s*/);
  const segment = '[a-z0-9]+(?:-[a-z0-9]+)*';
  const pattern = new RegExp('^`(' + segment + '/' + segment + ')`$');
  const related = targets.map(target => target.match(pattern)?.[1]);
  if (fields.length !== 1 || related.includes(undefined) || new Set(related).size !== related.length) {
    throw new Error('Enlaces ASM inválidos en ' + noteId);
  }
  return {related: related.map(target => 'lenguajes/asm/' + target)};
}

export function parseAsmSource(markdown) {
  const parsed = parseCourse(markdown, 'asm', parseAsmExample, undefined, undefined,
    {areaId: 'lenguajes', dataRequired: false, parseNote: parseRelatedNotes});
  if (!parsed.groups.length) throw new Error('Faltan fichas de ASM');
  const noteIds = new Set(parsed.groups.flatMap(group => group.children.map(({meta}) => meta.id)));
  for (const group of parsed.groups) {
    if (!group.children[0].meta.id.endsWith('/definicion')) throw new Error('Clave de Definición inválida en ' + group.key);
    for (const {body} of group.children) {
      if (new Set(body.examples.map(example => example.id)).size !== body.examples.length) {
        throw new Error('Ejemplo ASM duplicado en ' + body.id);
      }
      const seed = asmPracticeExample(body.id);
      if (seed && !body.examples.some(example => example.id === seed)) {
        throw new Error('Falta la receta web de ASM ' + seed);
      }
      for (const id of body.related ?? []) {
        if (!noteIds.has(id) || id === body.id) throw new Error('Enlace ASM sin destino distinto en ' + body.id + ': ' + id);
      }
    }
  }
  return parsed;
}
