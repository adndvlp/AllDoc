import {fence, parseCourse, parseRelatedNotes} from './course-notes.mjs';

const profiles = new Map([
  ['armv6-a32', ['cpu', 'linux-eabi', 'raspi-bcm2835']],
  ['armv6m-thumb', ['cpu', 'qtarmsim']],
  ['armv7m-thumb', ['cpu', 'stellaris-lm3s6965', 'arduino-due']],
  ['armv8a-a64', ['cpu', 'linux-aarch64']],
  ['armv7a-a32', ['cpu', 'linux-eabi']],
]);
const fences = new RegExp('^' + fence + '([\\w+-]+)(?: ([^\\n]+))?\\n([\\s\\S]*?)\\n' + fence + '$', 'gm');
const resultLabels = {estado: 'Ver estado esperado', salida: 'Ver salida esperada', inspeccion: 'Ver resultado esperado',
  'error-ensamblado': 'Ver diagnóstico de ensamblado esperado', 'error-enlace': 'Ver diagnóstico de enlace esperado',
  'error-ejecucion': 'Ver error de ejecución esperado'};
const auxiliaryNames = {
  asm: /^[a-z][a-z0-9_.-]*\.(?:[sS]|inc)$/,
  c: /^[a-z][a-z0-9_.-]*\.c$/,
  ld: /^[a-z][a-z0-9_.-]*\.ld$/,
  markdown: /^README\.md$/,
  text: /^config\.txt$/,
  makefile: /^Makefile$/,
};
const linkerFiles = {'stellaris-lm3s6965': 'memoria.ld', 'raspi-bcm2835': 'memory.ld', 'arduino-due': 'memory.ld'};
const sourceModes = new Map([
  ['armv6-a32', {cpu: 'arm1176jzf-s', state: 'arm', width: '32'}],
  ['armv6m-thumb', {cpu: 'cortex-m0', state: 'thumb', width: '16'}],
  ['armv7m-thumb', {cpu: 'cortex-m3', state: 'thumb', width: '16'}],
]);

function validateSourceMode(code, profile, id) {
  if (profile === 'armv8a-a64') {
    const directives = [...code.matchAll(/^\s*\.(arch|arch_extension|cpu|arm|thumb|code)\b[ \t]*([^\n]*)/gm)];
    if (directives.length !== 1 || directives[0][1] !== 'arch' || directives[0][2].trim() !== 'armv8-a') {
      throw new Error('Directivas de ensamblado incompatibles con el perfil en ' + id);
    }
    return;
  }
  const mode = sourceModes.get(profile);
  if (!mode) return;
  const cpus = [...code.matchAll(/^\s*\.cpu[ \t]+([\w-]+)/gm)].map(match => match[1]);
  const states = [...code.matchAll(/^\s*\.(?:(arm|thumb)\b|code[ \t]+(\d+))/gm)];
  if (cpus.length !== 1 || cpus[0] !== mode.cpu || !states.length
    || states.some(([, state, width]) => state ? state !== mode.state : width !== mode.width)) {
    throw new Error('Directivas de ensamblado incompatibles con el perfil en ' + id);
  }
}

function expectedLinuxResult(fields, environment, resultKind, id) {
  const status = fields.get('Estado Linux');
  const output = fields.get('Salida Linux');
  const input = fields.get('Entrada Linux');
  const runsInLinux = environment.startsWith('linux-') && (resultKind === 'estado' || resultKind === 'salida');
  if (!runsInLinux && status === undefined && output === undefined && input === undefined) return undefined;
  if (!runsInLinux || !/^(?:0|[1-9]\d{0,2})$/.test(status ?? '') || Number(status) > 255) {
    throw new Error('Estado Linux inválido o ausente en ' + id);
  }
  function parseBytes(value, field) {
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed === 'string') return parsed;
    } catch {
      // El campo debe ser una cadena JSON.
    }
    throw new Error(field + ' Linux inválida en ' + id);
  }
  return {status: Number(status), stdout: output === undefined ? '' : parseBytes(output, 'Salida'),
    ...(input !== undefined && {input: parseBytes(input, 'Entrada')})};
}

function parseFiles(blocks, filename, profile, id) {
  const names = new Set([filename.toLowerCase()]);
  return blocks.map(([, language, name, code]) => {
    if (!Object.hasOwn(auxiliaryNames, language) || !auxiliaryNames[language].test(name ?? '') || !code.trim()) {
      throw new Error('Archivo auxiliar inválido en ' + id);
    }
    if (names.has(name.toLowerCase())) throw new Error('Archivo repetido en ' + id + ': ' + name);
    names.add(name.toLowerCase());
    if (language === 'asm' && !name.endsWith('.inc')) validateSourceMode(code, profile, `${id}/${name}`);
    return {filename: name, language, code};
  });
}

function parseArmExample(part, generatedId) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const body = lines.join('\n');
  const blocks = [...body.matchAll(fences)];
  const source = blocks.shift();
  const shell = blocks.pop();
  const fields = new Map();
  for (const [, label, value] of body.replace(fences, '').matchAll(/^\*\*([^*]+)\*\* (.+)$/gm)) {
    if (fields.has(label)) throw new Error(`Campo repetido ${label} en ${generatedId}`);
    fields.set(label, value.trim());
  }
  const codeField = label => /^`([a-z0-9][\w.-]*)`$/i.exec(fields.get(label) ?? '')?.[1];
  const key = codeField('Clave');
  const profile = codeField('Perfil');
  const environment = codeField('Entorno');
  const filename = codeField('Archivo');
  const archive = codeField('Paquete');
  const resultKind = codeField('Tipo de resultado');
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const requirements = fields.get('Requisitos');
  const output = fields.get('Resultado esperado');
  const evidence = fields.get('Evidencia');
  if (!key || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key) || !title || !instructions || !requirements || !output || !evidence
    || !profiles.get(profile)?.includes(environment) || !filename || !/^[a-z0-9][a-z0-9_.-]*\.[sS]$/i.test(filename)
    || !Object.hasOwn(resultLabels, resultKind) || source?.[1] !== 'asm' || shell?.[1] !== 'bash'
    || source[2] || shell[2] || !source[3].trim() || !shell[3].trim()) {
    throw new Error('Ejemplo ARM incompleto o perfil incompatible en ' + generatedId);
  }
  const id = generatedId.slice(0, generatedId.lastIndexOf('/') + 1) + key;
  validateSourceMode(source[3], profile, id);
  const files = parseFiles(blocks, filename, profile, id);
  if (fields.has('Paquete') && (!files.length || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.zip$/.test(archive ?? ''))) {
    throw new Error('Paquete inválido en ' + id);
  }
  const linker = linkerFiles[environment];
  if (archive && linker && !files.some(file => file.filename === linker)) {
    throw new Error('Falta ' + linker + ' en ' + id);
  }
  const expectedLinux = expectedLinuxResult(fields, environment, resultKind, id);
  return {id, title, instructions, code: source[3], filename, commands: shell[3], language: 'asm',
    ...(files.length && {files}), ...(archive && {archive}),
    profile, environment, requirements: `${profile} · ${environment}. ${requirements}`,
    ...(expectedLinux && {expectedLinux}), resultKind, textOutput: output, resultLabel: resultLabels[resultKind], hint: evidence, external: true};
}

export function parseAsmArmSource(markdown) {
  const course = parseCourse(markdown, 'asm-arm', parseArmExample, undefined, undefined,
    {areaId: 'lenguajes', dataRequired: false, parseNote: parseRelatedNotes});
  if (!course.groups.length) throw new Error('Faltan fichas de ASM ARM');
  const noteIds = new Set(course.groups.flatMap(group => group.children.map(({meta}) => meta.id)));
  for (const group of course.groups) {
    if (group.children[0].meta.id !== `lenguajes/asm-arm/${group.key}/definicion`) throw new Error('Clave de Definición inválida en ' + group.key);
    for (const {body} of group.children) {
      if (new Set(body.examples.map(example => example.id)).size !== body.examples.length) throw new Error('Ejemplo ARM duplicado en ' + body.id);
      for (const id of body.related ?? []) {
        if (!noteIds.has(id) || id === body.id) throw new Error('Enlace ASM sin destino distinto en ' + body.id + ': ' + id);
      }
    }
  }
  return course;
}
