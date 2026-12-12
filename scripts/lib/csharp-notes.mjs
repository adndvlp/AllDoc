import {readFileSync} from 'node:fs';
import {parseCompiledSource, prepareCompiledSource} from './c-notes.mjs';
import {fence, parseRelatedNotes} from './course-notes.mjs';
import {findCsharpProject, readCsharpProjectExcerpt, zipCsharpProject} from './csharp-projects.mjs';
import sdk from '../../specs/csharp/global.json' with {type: 'json'};
import sdk11 from '../../specs/csharp/net11/global.json' with {type: 'json'};

const blocks = new RegExp(String.raw`^${fence}([^\n]+)\n([\s\S]*?)\n${fence}(?=\n|$)`, 'gm');
const projectFile = 'Ejemplo.csproj';
const defaultProject = readFileSync(new URL('../../specs/csharp/' + projectFile, import.meta.url), 'utf8').trimEnd();
const project11 = readFileSync(new URL('../../specs/csharp/net11/' + projectFile, import.meta.url), 'utf8').trimEnd();
const projectSettings = {OutputType: 'Exe', TargetFramework: 'net10.0', LangVersion: '14.0', Nullable: 'enable',
  ImplicitUsings: 'disable', AllowUnsafeBlocks: 'false', TreatWarningsAsErrors: 'false'};

function parseJson(fields, label, id) {
  try {return JSON.parse(fields.get(label));} catch {throw new Error(`${label} inválido en ${id}`);}
}

function parseProjectExample({fields, id, title, commands, snippets, project, minimumLanguageVersion}) {
  const instructions = fields.get('Objetivo');
  const requirements = fields.get('Requisitos');
  const description = fields.get('Resultado esperado');
  const filename = /^`([^`]+)`$/.exec(fields.get('Archivo') ?? '')?.[1];
  const method = /^`([A-Za-z][A-Za-z0-9]*)`$/.exec(fields.get('Método') ?? '')?.[1];
  const declaresVersion = fields.has('C# mínimo') || project.minimumLanguageVersion !== undefined;
  if (!instructions || !requirements || !description || snippets.length !== 0 || (fields.has('Archivo') && !filename)
    || (fields.has('Método') && (!filename || !method))
    || (declaresVersion && (!minimumLanguageVersion || minimumLanguageVersion !== project.minimumLanguageVersion))
    || fields.get('Tipo de resultado') !== '`proyecto`' || fields.has('Entrada') || fields.has('Argumentos')) {
    throw new Error(`Receta de ${project.folder} incompleta en ${id}`);
  }
  const excerpt = filename ? readCsharpProjectExcerpt(project, filename, method) : {filename: 'Terminal', language: 'bash', code: commands};
  return {...excerpt, id, title, instructions, requirements, commands, profile: 'csharp', external: true,
    ...(minimumLanguageVersion ? {minimumLanguageVersion, targetFramework: project.targetFramework} : {}),
    projectArchive: project.archive, resultKind: 'proyecto', expected: {description},
    textOutput: description, resultLabel: 'Ver resultado esperado'};
}

function parseExample(part, numberedId) {
  const [heading, ...lines] = part.trimEnd().split('\n');
  const content = lines.join('\n');
  const snippets = [...content.matchAll(blocks)];
  const [, shell, commands] = snippets.pop() ?? [];
  const fields = new Map();
  const prose = content.replace(blocks, '').replace(/^\*\*([^*]+)\*\* (.+)$/gm, (_, label, value) => {
    if (fields.has(label)) throw new Error('Campo repetido ' + label + ' en ' + numberedId);
    fields.set(label, value.trim());
    return '';
  });
  const key = /^`([a-z0-9]+(?:-[a-z0-9]+)*)`$/.exec(fields.get('Clave') ?? '')?.[1];
  const minimumLanguageVersion = /^`((?:[1-9]|1[0-5])\.0)`$/.exec(fields.get('C# mínimo') ?? '')?.[1];
  const title = heading.slice(5).trim();
  const instructions = fields.get('Objetivo');
  const requirements = fields.get('Requisitos');
  if (!key || !title || prose.trim() || fields.get('Perfil') !== '`csharp`' || fields.get('Modo') !== '`local`'
    || shell !== 'bash' || !commands?.trim()) {
    throw new Error('Receta de C# incompleta en ' + numberedId);
  }
  const id = numberedId.slice(0, numberedId.lastIndexOf('/') + 1) + key;
  const usesNet11 = minimumLanguageVersion === '15.0';
  if (usesNet11 && !id.startsWith('csharp/versiones/')) throw new Error('C# 15 requiere una ficha de Versiones en ' + id);
  const namedProject = findCsharpProject(fields.get('Proyecto'));
  if (namedProject) {
    return parseProjectExample({fields, id, title, commands, snippets, project: namedProject, minimumLanguageVersion});
  }
  const [, codeLanguage, code] = snippets.shift() ?? [];
  const resultKind = /^`(salida|diagnostico)`$/.exec(fields.get('Tipo de resultado') ?? '')?.[1];
  const [, projectHeader, inlineProject] = snippets[0] ?? [];
  const project = fields.has('Proyecto')
    ? fields.get('Proyecto') === `\`${projectFile}\`` && snippets.length === 0 && (usesNet11 ? project11 : defaultProject)
    : snippets.length === 1 && projectHeader === 'xml ' + projectFile && inlineProject;
  if (!minimumLanguageVersion || !instructions || !requirements || !resultKind
    || fields.get('Archivo') !== '`Program.cs`' || codeLanguage !== 'csharp' || !code?.trim() || !project) {
    throw new Error('Receta de C# incompleta en ' + numberedId);
  }
  const settings = usesNet11 ? {...projectSettings, TargetFramework: 'net11.0', LangVersion: '15.0'} : projectSettings;
  if (!/<Project Sdk="Microsoft\.NET\.Sdk">/.test(project) || !Object.entries(settings).every(([name, value]) => {
    const elements = [...project.matchAll(new RegExp(`<${name}>([^<]+)</${name}>`, 'g'))];
    const required = name === 'AllowUnsafeBlocks' && id === 'csharp/memoria-e-interoperabilidad/unsafe/modificar-un-entero-local'
      ? 'true' : value;
    return elements.length === 1 && elements[0][1].trim() === required;
  })) throw new Error('Proyecto .NET incompatible en ' + id);

  const expected = parseJson(fields, 'Resultado esperado', id);
  const hasStdin = fields.has('Entrada');
  const hasArgs = fields.has('Argumentos');
  const metadata = {id, title, language: 'csharp', filename: 'Program.cs', code, commands, instructions, requirements,
    profile: 'csharp', minimumLanguageVersion, languageVersion: settings.LangVersion,
    targetFramework: settings.TargetFramework, external: true, resultKind, expected,
    sourceFiles: [{path: projectFile, language: 'xml', code: project},
      {path: 'global.json', language: 'json', code: JSON.stringify(usesNet11 ? sdk11 : sdk, null, 2)}],
    archive: 'proyectos/' + id.slice('csharp/'.length) + '.zip'};
  if (resultKind === 'diagnostico' && !hasStdin && !hasArgs && expected && Object.keys(expected).length === 3
    && typeof expected.id === 'string' && /^CS\d{4}$/.test(expected.id)
    && ['error', 'advertencia'].includes(expected.severity) && Number.isInteger(expected.line) && expected.line >= 1
    && expected.line <= code.split('\n').length) {
    return {...metadata, textOutput: expected.id, resultLabel: 'Ver diagnóstico esperado'};
  }
  if (resultKind === 'salida' && expected && Object.keys(expected).length === 3 && typeof expected.stdout === 'string'
    && typeof expected.stderr === 'string' && Number.isInteger(expected.status) && expected.status >= 0 && expected.status <= 255) {
    const input = {};
    if (hasStdin) {
      input.stdin = parseJson(fields, 'Entrada', id);
      if (typeof input.stdin !== 'string') throw new Error('Entrada inválida en ' + id);
    }
    if (hasArgs) {
      input.args = parseJson(fields, 'Argumentos', id);
      if (!Array.isArray(input.args) || !input.args.every(arg => typeof arg === 'string' && !arg.includes('\0'))) {
        throw new Error('Argumentos inválidos en ' + id);
      }
    }
    return {...metadata, ...input, textOutput: expected.stdout, resultLabel: 'Ver salida esperada'};
  }
  throw new Error('Resultado esperado inválido en ' + id);
}

function parseNote(summary, id) {
  const references = [...summary.matchAll(/^\*\*Referencia\*\* (.+)$/gm)];
  if (references.length !== 1 || !/^https:\/\/learn\.microsoft\.com\//.test(references[0][1])) {
    throw new Error('Referencia oficial de C# inválida en ' + id);
  }
  return {...parseRelatedNotes(summary, id), reference: references[0][1].trim()};
}

const format = {tool: 'csharp', label: 'C#', parseExample, parseNote};
export const parseCsharpSource = markdown => parseCompiledSource(markdown, format);
export async function prepareCsharpSource(markdown) {
  const course = await prepareCompiledSource(markdown, format);
  const archives = new Set(course.groups.flatMap(({children}) => children.flatMap(({body}) =>
    body.examples.flatMap(example => example.projectArchive ? [example.projectArchive] : []))));
  for (const archive of archives) {
    const name = archive.slice('proyectos/'.length, -'.zip'.length);
    course.downloads[archive] = await zipCsharpProject(findCsharpProject('`' + name + '`'));
  }
  return course;
}
