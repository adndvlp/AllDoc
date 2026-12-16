import {createCourseArchive, fence, parseCourse, parseRelatedNotes} from './course-notes.mjs';
import {validCArgs, validCStdin} from './c-browser-input.mjs';

const blocks = new RegExp('^' + fence + '(c|cpp|go|java|cmake|makefile|bash|text)(?: ([^\\n]+))?\\n([\\s\\S]*?)\\n' + fence + '(?=\\n|$)', 'gm');
const fixtureBlock = new RegExp('^' + fence + 'json\\n([\\s\\S]*?)\\n' + fence + '$', 'm');
const filePath = value => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]*(?:\/[a-z0-9][a-z0-9._-]*)*$/.test(value);
const compiledFilename = /^`((?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_-]*\.(?:c|cpp|go))`$/;
const cFormat = {tool: 'c', label: 'C', profiles: new Set([
  'c99-hosted', 'c11-hosted', 'c17-hosted', 'c23-hosted', 'c11-threads',
  'c17-posix', 'c17-win32', 'c17-glib', 'c17-freestanding', 'c17-wasm32',
])};

function jsonField(fields, key) {
  try {return JSON.parse(fields.get(key));} catch {return undefined;}
}

function validFiles(files, allowAbsent = false) {
  return files && typeof files === 'object' && !Array.isArray(files)
    && Object.entries(files).every(([path, bytes]) => filePath(path)
      && ((bytes === null && allowAbsent) || typeof bytes === 'string'
        || (Array.isArray(bytes) && bytes.every(byte => Number.isInteger(byte) && byte >= 0 && byte <= 255))));
}

function parseFixtures(section, label) {
  const fixtures = JSON.parse(fixtureBlock.exec(section)?.[1] ?? 'null');
  if (!validFiles(fixtures)) throw new Error(`Datos compartidos de ${label} inválidos`);
  return fixtures;
}

function parseFiles(fields, id) {
  const result = {};
  if (fields.has('Archivos de entrada')) {
    const paths = jsonField(fields, 'Archivos de entrada');
    if (!Array.isArray(paths) || !paths.length || !paths.every(filePath) || new Set(paths).size !== paths.length) {
      throw new Error('Archivos de entrada inválidos en ' + id);
    }
    result.inputFiles = paths;
  }
  if (fields.has('Archivos esperados')) {
    const files = jsonField(fields, 'Archivos esperados');
    if (!validFiles(files, true) || !Object.keys(files).length) throw new Error('Archivos esperados inválidos en ' + id);
    result.expectedFiles = files;
  }
  return result;
}

function parseInput(fields, id) {
  const input = {};
  if (fields.has('Entrada')) {
    const stdin = jsonField(fields, 'Entrada');
    if (!validCStdin(stdin)) {
      throw new Error('Entrada estándar inválida en ' + id);
    }
    input.stdin = stdin;
  }
  if (fields.has('Argumentos')) {
    const args = jsonField(fields, 'Argumentos');
    if (!validCArgs(args)) {
      throw new Error('Argumentos inválidos en ' + id);
    }
    input.args = args;
  }
  return input;
}

function parseSources(blocks, main, id, tool) {
  const used = new Set([main]);
  return blocks.map(([, language, path, code]) => {
    if (tool === 'java') {
      const source = /^(?:[A-Za-z_]\w*\/)*(?:[A-Za-z_]\w*|module-info)\.java$/.test(path)
        || /^(?:src\/[a-z]\w*(?:\.[a-z]\w*)+\/)(?:[A-Za-z_]\w*\/)*(?:[A-Za-z_]\w*|module-info)\.java$/.test(path);
      const valid = path === 'pom.xml' ? language === 'text' : source && language === 'java';
      if (!valid || used.has(path) || !code.trim()) throw new Error('Archivo de proyecto inválido en ' + id);
      used.add(path);
      return {path, language, code};
    }
    if (tool === 'go') {
      const manifest = /^(?:[a-z0-9][a-z0-9_-]*\/)*go\.(?:mod|sum|work(?:\.sum)?)$/.test(path);
      const source = /^(?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_-]*\.(?:go|c|h|html|mjs)$/.test(path);
      const expected = /\.go$/.test(path) ? 'go' : /\.[ch]$/.test(path) ? 'c' : 'text';
      if ((!manifest && !source) || language !== expected || !code.trim()
        || [...used].some(name => name === path || name.startsWith(path + '/') || path.startsWith(name + '/'))) {
        throw new Error('Archivo de proyecto inválido en ' + id);
      }
      used.add(path);
      return {path, language, code};
    }
    const cmake = path === 'CMakeLists.txt' || /^(?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_.-]*\.cmake$/.test(path);
    const expected = cmake ? 'cmake' : path === 'Makefile' ? 'makefile' : /\.(?:cppm?|hpp)$/.test(path) ? 'cpp' : 'c';
    const source = /^(?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_.-]*\.(?:c|h|cppm?|hpp)$/.test(path);
    if (!path || used.has(path) || !code.trim() || language !== expected
      || ((cmake || /\.(?:cppm|hpp)$/.test(path)) && tool !== 'cpp') || (!cmake && !source && path !== 'Makefile')) {
      throw new Error('Archivo de proyecto inválido en ' + id);
    }
    used.add(path);
    return {path, language, code};
  });
}

function parseCompiledExample(part, numberedId, {
  tool, label, profiles, standards, filenamePattern = compiledFilename, readExampleMetadata,
}) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const content = lines.join('\n');
  const fenced = [...content.matchAll(blocks)];
  const [, language, mainInfo, code] = fenced.shift() ?? [];
  const [, shell, shellInfo, commands] = fenced.pop() ?? [];
  const fields = new Map();
  const prose = content.replace(blocks, '').replace(/^\*\*([^*]+)\*\* ([^\n]+)$/gm, (_, name, value) => {
    if (fields.has(name)) throw new Error('Campo repetido ' + name + ' en ' + numberedId);
    fields.set(name, value.trim());
    return '';
  });
  const key = /^`([a-z0-9]+(?:-[a-z0-9]+)*)`$/.exec(fields.get('Clave') ?? '')?.[1];
  const filename = filenamePattern.exec(fields.get('Archivo') ?? '')?.[1];
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const requirements = fields.get('Requisitos');
  const profile = /^`([a-z0-9-]+)`$/.exec(fields.get('Perfil') ?? '')?.[1];
  const resultKind = /^`(salida|diagnostico)`$/.exec(fields.get('Tipo de resultado') ?? '')?.[1];
  if (!key || !filename?.endsWith('.' + tool) || !title || !instructions || !requirements || prose.trim() || mainInfo || shellInfo
    || language !== tool || shell !== 'bash' || !code?.trim() || !commands?.trim()
    || !profiles.has(profile) || !resultKind) {
    throw new Error(`Receta de ${label} incompleta en ${numberedId}`);
  }
  const id = numberedId.slice(0, numberedId.lastIndexOf('/') + 1) + key;
  const requiredModes = standards?.[profile];
  if (requiredModes) {
    const modes = new Set([...commands.matchAll(/(?:^|\s)(-std=|\/std:|-DCMAKE_CXX_STANDARD=)([^\s]+)/g)]
      .map(([, option, mode]) => option === '-DCMAKE_CXX_STANDARD=' ? 'c++' + mode : mode));
    if (modes.size !== requiredModes.length || requiredModes.some(mode => !modes.has(mode))) {
      throw new Error('Estándar de compilación incompatible en ' + id);
    }
  }
  const sourceFiles = parseSources(fenced, filename, id, tool);
  const archive = 'proyectos/' + id.slice(tool.length + 1) + '.zip';
  const expected = jsonField(fields, 'Resultado esperado');
  const libraries = fields.has('Bibliotecas') ? jsonField(fields, 'Bibliotecas') : [];
  if (!Array.isArray(libraries) || libraries.length > 1 || !libraries.every(name => name === 'm')) {
    throw new Error('Bibliotecas inválidas en ' + id);
  }
  const metadata = {id, title, language, code, filename, commands, instructions, requirements, profile,
    external: true, resultKind, expected, ...(libraries.length && {libraries}), ...(sourceFiles.length && {sourceFiles, archive}),
    ...readExampleMetadata?.({fields, id, filename, commands, sourceFiles, resultKind, expected})};
  if (resultKind === 'diagnostico') {
    if (['Entrada', 'Argumentos', 'Archivos de entrada', 'Archivos esperados'].some(key => fields.has(key))) {
      throw new Error('Un diagnóstico de compilación no recibe datos: ' + id);
    }
    const location = Number.isInteger(expected?.line) && expected.line >= 1 && expected.line <= code.split('\n').length;
    const phase = ['enlace', 'advertencia', 'ejecucion'].includes(expected?.phase)
      || (tool === 'go' && expected?.phase === 'compilacion');
    if (!expected || Object.keys(expected).length !== 2 || (!location && !phase) || typeof expected.fragment !== 'string'
      || !expected.fragment.trim() || /[\r\n]/.test(expected.fragment)) {
      throw new Error('Diagnóstico esperado inválido en ' + id);
    }
    return {...metadata, textOutput: expected.fragment, resultLabel: 'Ver diagnóstico esperado'};
  }
  if (!expected || Object.keys(expected).length !== 3 || typeof expected.stdout !== 'string'
    || typeof expected.stderr !== 'string' || !Number.isInteger(expected.status) || expected.status < 0 || expected.status > 255) {
    throw new Error('Resultado esperado inválido en ' + id);
  }
  return {...metadata, ...parseInput(fields, id), ...parseFiles(fields, id),
    textOutput: expected.stdout, resultLabel: 'Ver salida esperada'};
}

export function parseCompiledSource(markdown, format) {
  const {tool, label, allowRelatedOnly, parseNote = parseRelatedNotes,
    parseExample = (part, id) => parseCompiledExample(part, id, format)} = format;
  const course = parseCourse(markdown, tool, parseExample,
    undefined, section => parseFixtures(section, label),
    {areaId: 'lenguajes', dataRequired: false, parseNote, allowRelatedOnly});
  if (!course.groups.length) throw new Error(`Faltan fichas de ${label}`);
  const notes = course.groups.flatMap(group => group.children);
  const ids = new Set(notes.map(({meta}) => meta.id));
  for (const group of course.groups) {
    if (group.children[0].meta.id !== `lenguajes/${tool}/${group.key}/definicion`) {
      throw new Error('Clave de Definición inválida en ' + group.key);
    }
  }
  for (const {meta, body: {id, examples, related = []}} of notes) {
    meta.label = meta.label.replace(/`([^`]+)`/g, '$1');
    if (new Set(examples.map(example => example.id)).size !== examples.length) throw new Error(`Receta de ${label} duplicada en ${id}`);
    for (const example of examples) {
      const sources = [example.filename, ...(example.sourceFiles ?? []).map(file => file.path)];
      for (const path of example.inputFiles ?? []) {
        if (!Object.hasOwn(course.bootstrap ?? {}, path)) throw new Error(`Archivo de entrada de ${label} sin datos en ${example.id}: ${path}`);
        if (example.archive && sources.some(source => source === path || source.startsWith(path + '/') || path.startsWith(source + '/'))) {
          throw new Error(`Archivo de entrada de ${label} en conflicto con el proyecto en ${example.id}: ${path}`);
        }
      }
    }
    for (const target of related) {
      if (target === id || !ids.has(target)) throw new Error(`Enlace de ${label} sin destino distinto en ${id}: ${target}`);
    }
  }
  const downloads = Object.fromEntries(Object.entries(course.bootstrap ?? {}).map(([path, bytes]) => [path, Buffer.from(bytes)]));
  return {...course, downloads};
}

export async function prepareCompiledArchives(course) {
  for (const {children} of course.groups) {
    for (const {body} of children) {
      for (const example of body.examples) {
        if (!example.archive) continue;
        const files = Object.fromEntries([[example.filename, example.code],
          ...example.sourceFiles.map(({path, code}) => [path, code]),
          ...(example.inputFiles ?? []).map(path => [path, course.downloads[path]])]);
        course.downloads[example.archive] = await createCourseArchive(example.id.split('/').at(-1), files);
      }
    }
  }
  return course;
}

export const prepareCompiledSource = (markdown, format) => prepareCompiledArchives(parseCompiledSource(markdown, format));

export const parseCSource = markdown => parseCompiledSource(markdown, cFormat);
export const prepareCSource = markdown => prepareCompiledSource(markdown, cFormat);
