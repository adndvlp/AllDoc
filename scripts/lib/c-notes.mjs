import {fence, parseCourse, parseRelatedNotes} from './course-notes.mjs';

const blocks = new RegExp('^' + fence + '(c|bash)\\n([\\s\\S]*?)\\n' + fence + '(?=\\n|$)', 'gm');

function jsonField(fields, key) {
  try {return JSON.parse(fields.get(key));} catch {return undefined;}
}

function parseInput(fields, id) {
  const input = {};
  if (fields.has('Entrada')) {
    const stdin = jsonField(fields, 'Entrada');
    if (typeof stdin !== 'string' || Buffer.byteLength(stdin) > 32 * 1024) {
      throw new Error('Entrada estándar inválida en ' + id);
    }
    input.stdin = stdin;
  }
  if (fields.has('Argumentos')) {
    const args = jsonField(fields, 'Argumentos');
    if (!Array.isArray(args) || args.length > 32 || !args.every(arg => typeof arg === 'string' && !arg.includes('\0'))
      || args.reduce((bytes, arg) => bytes + Buffer.byteLength(arg) + 1, 0) > 8 * 1024) {
      throw new Error('Argumentos inválidos en ' + id);
    }
    input.args = args;
  }
  return input;
}

function parseCExample(part, numberedId) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const content = lines.join('\n');
  const [[, language, code] = [], [, shell, commands] = [], ...extra] = content.matchAll(blocks);
  const fields = new Map();
  const prose = content.replace(blocks, '').replace(/^\*\*([^*]+)\*\* ([^\n]+)$/gm, (_, name, value) => {
    if (fields.has(name)) throw new Error('Campo repetido ' + name + ' en ' + numberedId);
    fields.set(name, value.trim());
    return '';
  });
  const key = /^`([a-z0-9]+(?:-[a-z0-9]+)*)`$/.exec(fields.get('Clave') ?? '')?.[1];
  const filename = /^`([a-z0-9][a-z0-9_-]*\.c)`$/.exec(fields.get('Archivo') ?? '')?.[1];
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const requirements = fields.get('Requisitos');
  const resultKind = /^`(salida|diagnostico)`$/.exec(fields.get('Tipo de resultado') ?? '')?.[1];
  if (!key || !filename || !title || !instructions || !requirements || prose.trim() || extra.length
    || language !== 'c' || shell !== 'bash' || !code?.trim() || !commands?.trim()
    || fields.get('Perfil') !== '`c17-hosted`' || !resultKind) {
    throw new Error('Receta C17 incompleta en ' + numberedId);
  }
  const id = numberedId.slice(0, numberedId.lastIndexOf('/') + 1) + key;
  const expected = jsonField(fields, 'Resultado esperado');
  const metadata = {id, title, language, code, filename, commands, instructions, requirements, profile: 'c17-hosted',
    external: true, resultKind, expected};
  if (resultKind === 'diagnostico') {
    if (fields.has('Entrada') || fields.has('Argumentos')) throw new Error('Un diagnóstico de compilación no recibe datos: ' + id);
    if (!expected || Object.keys(expected).length !== 2 || !Number.isInteger(expected.line)
      || expected.line < 1 || expected.line > code.split('\n').length || typeof expected.fragment !== 'string'
      || !expected.fragment.trim() || /[\r\n]/.test(expected.fragment)) {
      throw new Error('Diagnóstico esperado inválido en ' + id);
    }
    return {...metadata, textOutput: expected.fragment, resultLabel: 'Ver diagnóstico esperado'};
  }
  if (!expected || Object.keys(expected).length !== 3 || typeof expected.stdout !== 'string'
    || typeof expected.stderr !== 'string' || !Number.isInteger(expected.status) || expected.status < 0 || expected.status > 255) {
    throw new Error('Resultado esperado inválido en ' + id);
  }
  return {...metadata, ...parseInput(fields, id), textOutput: expected.stdout, resultLabel: 'Ver salida esperada'};
}

export function parseCSource(markdown) {
  const course = parseCourse(markdown, 'c', parseCExample, undefined, () => undefined,
    {areaId: 'lenguajes', dataRequired: false, parseNote: parseRelatedNotes});
  if (!course.groups.length) throw new Error('Faltan fichas de C');
  const notes = course.groups.flatMap(group => group.children);
  const ids = new Set(notes.map(({meta}) => meta.id));
  for (const group of course.groups) {
    if (group.children[0].meta.id !== `lenguajes/c/${group.key}/definicion`) {
      throw new Error('Clave de Definición inválida en ' + group.key);
    }
  }
  for (const {meta, body: {id, examples, related = []}} of notes) {
    meta.label = meta.label.replace(/`([^`]+)`/g, '$1');
    if (new Set(examples.map(example => example.id)).size !== examples.length) throw new Error('Receta de C duplicada en ' + id);
    for (const target of related) {
      if (target === id || !ids.has(target)) throw new Error('Enlace de C sin destino distinto en ' + id + ': ' + target);
    }
  }
  return course;
}
