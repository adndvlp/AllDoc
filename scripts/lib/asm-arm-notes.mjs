import {fence, parseCourse} from './course-notes.mjs';

const profiles = new Map([
  ['armv6-a32', ['cpu', 'linux-eabi', 'raspi-bcm2835']],
  ['armv6m-thumb', ['cpu', 'qtarmsim']],
  ['armv7m-thumb', ['cpu', 'arduino-due']],
  ['armv8a-a64', ['cpu', 'linux-aarch64']],
  ['armv7a-a32', ['cpu', 'linux-eabi']],
]);
const fences = new RegExp('^' + fence + '(asm|bash)\\n([\\s\\S]*?)\\n' + fence + '$', 'gm');
const resultLabels = {estado: 'Ver estado esperado', salida: 'Ver salida esperada',
  'error-ensamblado': 'Ver diagnóstico de ensamblado esperado', 'error-ejecucion': 'Ver error de ejecución esperado'};

function parseArmExample(part, generatedId) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const body = lines.join('\n');
  const [source, shell, ...extra] = [...body.matchAll(fences)];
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
  const resultKind = codeField('Tipo de resultado');
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const requirements = fields.get('Requisitos');
  const output = fields.get('Resultado esperado');
  const evidence = fields.get('Evidencia');
  if (!key || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key) || !title || !instructions || !requirements || !output || !evidence
    || !profiles.get(profile)?.includes(environment) || !filename || !/^[a-z0-9][a-z0-9_.-]*\.[sS]$/i.test(filename)
    || !Object.hasOwn(resultLabels, resultKind) || source?.[1] !== 'asm' || shell?.[1] !== 'bash'
    || !source[2].trim() || !shell[2].trim() || extra.length) {
    throw new Error('Ejemplo ARM incompleto o perfil incompatible en ' + generatedId);
  }
  const id = generatedId.slice(0, generatedId.lastIndexOf('/') + 1) + key;
  return {id, title, instructions, code: source[2], filename, commands: shell[2], language: 'asm',
    profile, environment, requirements: `${profile} · ${environment}. ${requirements}`,
    resultKind, textOutput: output, resultLabel: resultLabels[resultKind], hint: evidence, external: true};
}

export function parseAsmArmSource(markdown) {
  const course = parseCourse(markdown, 'asm-arm', parseArmExample, undefined, undefined, {areaId: 'lenguajes', dataRequired: false});
  if (!course.groups.length) throw new Error('Faltan fichas de ASM ARM');
  for (const group of course.groups) {
    if (group.children[0].meta.id !== `lenguajes/asm-arm/${group.key}/definicion`) throw new Error('Clave de Definición inválida en ' + group.key);
    for (const {body} of group.children) {
      if (new Set(body.examples.map(example => example.id)).size !== body.examples.length) throw new Error('Ejemplo ARM duplicado en ' + body.id);
    }
  }
  return course;
}
