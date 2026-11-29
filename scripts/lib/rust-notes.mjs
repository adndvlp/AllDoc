import {rustAreaId, rustCurriculum, rustEdition, rustToolId} from '../../src/content/rust/curriculum.ts';
import {fence, parseCourse} from './course-notes.mjs';
import {createHash} from 'node:crypto';
import verifiedExamples from '../../specs/rust/wasip1-examples.json' with {type: 'json'};

const sourceBlock = new RegExp('^(?:\\*\\*Archivo\\*\\* `([^`\\n]+)`\\n+)?'
  + fence + '(rust|bash|toml|text|c)\\n([\\s\\S]*?)\\n' + fence + '(?=\\n|$)', 'gm');
const resultFields = /^\*\*(Tipo de resultado|Resultado esperado|Código de error|Canal|Pruebas esperadas)\*\*(?:[ \t]+([^\n]*))?$/gm;
const resultKinds = new Set(['salida', 'error-compilacion', 'error-ejecucion', 'prueba', 'procedimiento']);
const relativeFile = /^[a-zA-Z0-9][\w.-]*(?:\/[a-zA-Z0-9][\w.-]*)*$/;
const groupLabels = new Map(rustCurriculum.map(group => [group.key, group.label]));
const concepts = new Map(rustCurriculum.flatMap(group => group.children)
  .map(({id, label}, order) => [id, {label, order}]));

export function rustWasiFingerprint({resultKind, code, expected, channel, diagnosticCode}) {
  return createHash('sha256').update(JSON.stringify([resultKind, code, expected, channel, diagnosticCode])).digest('hex');
}

export function rustWasiCandidate(example) {
  return example.files.length === 1 && example.files[0].path === 'main.rs' && !example.commands
    && (example.resultKind === 'error-compilacion' ? Boolean(example.diagnosticCode) : example.expected !== undefined);
}

function parseRustExample(part, id) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const blocks = [];
  const prose = lines.join('\n').replace(sourceBlock, (_, path, language, code) => {
    blocks.push({path, language, code});
    return '';
  });
  const title = heading.slice(5).trim();
  if (!title || !blocks.length || blocks.some(block => !block.code.trim()) || /^(?:`{3}|~{3}|\*\*Archivo\*\*)/m.test(prose)) {
    throw new Error('Ejemplo sin título o bloque de código válido en ' + id);
  }

  const fields = new Map();
  for (const [, key, value] of prose.matchAll(resultFields)) {
    if (fields.has(key)) throw new Error(key + ' repetido en ' + id);
    fields.set(key, (value ?? '').trim());
  }
  const resultKind = fields.get('Tipo de resultado');
  const reference = fields.get('Resultado esperado');
  if (!resultKinds.has(resultKind)) throw new Error('Tipo de resultado inválido en ' + id);
  if (!reference) throw new Error('Falta el Resultado esperado en ' + id);
  const channel = fields.get('Canal') ?? (resultKind === 'error-ejecucion' ? 'stderr' : 'stdout');
  if (fields.has('Canal') && (resultKind !== 'salida' || !['stdout', 'stderr'].includes(channel))) {
    throw new Error('Canal inválido en ' + id);
  }
  let expected;
  if (['salida', 'error-ejecucion'].includes(resultKind) && reference.startsWith('"')) {
    try {
      expected = JSON.parse(reference);
    } catch {
      throw new Error('Resultado esperado debe ser una cadena JSON válida en ' + id);
    }
    if (typeof expected !== 'string') throw new Error('Resultado esperado inválido en ' + id);
  }
  const diagnosticCode = /^`(E\d{4})`$/.exec(fields.get('Código de error') ?? '')?.[1];
  if (fields.has('Código de error') && (!diagnosticCode || resultKind !== 'error-compilacion')) {
    throw new Error('Código de error inválido en ' + id);
  }

  const terminal = blocks.filter(block => block.language === 'bash');
  if (terminal.length > 1 || terminal[0]?.path) throw new Error('Usa un solo bloque de comandos sin nombre de archivo en ' + id);
  const commands = terminal[0]?.code;
  const sources = blocks.filter(block => block.language !== 'bash');
  const entry = sources.find(file => file.language === 'rust');
  if (!entry && resultKind !== 'procedimiento') throw new Error('El ejemplo necesita código Rust en ' + id);
  const isProject = sources.length > 1 || sources.some(file => file.path || file.language !== 'rust');
  if (isProject && !commands) throw new Error('Falta el comando para reproducir el proyecto en ' + id);

  const paths = new Set();
  const files = sources.map(({path, language, code}) => {
    const target = isProject ? path : 'main.rs';
    if (!target || !relativeFile.test(target)) throw new Error('Archivo inválido en ' + id);
    if (paths.has(target)) throw new Error('Archivo repetido en ' + id + ': ' + target);
    paths.add(target);
    return {path: target, language, code};
  });
  const hasManifest = paths.has('Cargo.toml');
  const testsWithCargo = hasManifest && /^cargo test(?: |$)/m.test(commands ?? '');
  const declaredTests = fields.get('Pruebas esperadas');
  const testCount = Number(declaredTests);
  if (resultKind === 'prueba' || testsWithCargo || declaredTests !== undefined) {
    const validKind = resultKind === 'prueba' ? !hasManifest || testsWithCargo : resultKind === 'salida' && testsWithCargo;
    if (!validKind || !/^[1-9][0-9]*$/.test(declaredTests ?? '') || !Number.isSafeInteger(testCount)) {
      throw new Error('Pruebas esperadas requiere un recuento positivo y un ejemplo de pruebas en ' + id);
    }
  }
  const primary = entry ?? blocks[0];

  const example = {
    id, title, language: primary.language, code: primary.code, files,
    ...(commands && {commands}), resultKind, textOutput: expected ?? reference,
    ...(expected !== undefined && {expected, channel, verbatimOutput: true}),
    ...(diagnosticCode && {diagnosticCode}),
    ...(declaredTests !== undefined && {testCount}),
    hint: prose.replace(resultFields, '').trim(),
    resultLabel: resultKind === 'error-compilacion' ? 'Ver diagnóstico de compilación esperado'
      : resultKind === 'error-ejecucion' ? 'Ver error de ejecución esperado'
      : resultKind === 'prueba' ? 'Ver pruebas esperadas'
      : expected === undefined ? 'Ver resultado esperado' : `Ver salida esperada (${channel})`,
  };
  return {...example, external: !rustWasiCandidate(example)
    || verifiedExamples[example.id] !== rustWasiFingerprint(example)};
}

export function parseRustSource(markdown) {
  const parsed = parseCourse(markdown, rustToolId, parseRustExample, undefined,
    section => section.slice('## Datos compartidos\n'.length).trim(),
    {areaId: rustAreaId, dataRequired: false});
  if (!parsed.groups.length) throw new Error('Faltan fichas de Rust');
  let lastOrder = -1;
  for (const group of parsed.groups) {
    if (groupLabels.get(group.key) !== group.label) throw new Error('Grupo fuera del árbol de Rust: ' + group.key);
    for (const {meta} of group.children) {
      const planned = concepts.get(meta.id);
      if (!planned || planned.label !== meta.label) throw new Error('Ficha fuera del árbol de Rust: ' + meta.id);
      if (planned.order <= lastOrder) throw new Error('Orden del temario de Rust inválido en ' + meta.id);
      lastOrder = planned.order;
    }
  }
  return {...parsed, edition: rustEdition};
}
