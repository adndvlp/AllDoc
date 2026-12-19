import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import JSZip from 'jszip';
import {coursePage, courseLayerFile, hasLayer} from './legacy-pages.mjs';

export const fence = String.fromCharCode(96).repeat(3);
const routeSegment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseRelatedNotes(summary, noteId) {
  const fields = [...summary.matchAll(/^\*\*Ver también\*\*(.*)$/gm)];
  if (!fields.length) return {};
  const related = fields[0][1].trim().split(/,\s*/).map(target => {
    const path = /^`([^`]+)`$/.exec(target)?.[1];
    const parts = path?.split('/');
    return parts?.length === 2 && parts.every(part => routeSegment.test(part)) ? path : undefined;
  });
  if (fields.length !== 1 || related.includes(undefined) || new Set(related).size !== related.length) {
    throw new Error('Enlaces ASM inválidos en ' + noteId);
  }
  const topic = noteId.split('/').slice(0, 2).join('/');
  return {related: related.map(target => topic + '/' + target)};
}

function field(text, label) {
  return text.match(new RegExp(`^\\*\\*${label}\\*\\* (.+)$`, 'm'))?.[1].trim();
}

function keyFor(text, context) {
  const key = field(text, 'Clave')?.match(/^`([^`]+)`$/)?.[1];
  if (!key || !routeSegment.test(key)) throw new Error(`Clave inválida en ${context}`);
  return key;
}

export function parseTextExample(part, id, resultHeading, languages = 'python') {
  const [header, ...body] = part.trimEnd().split('\n');
  const pattern = new RegExp(
    '^' + fence + '(' + languages + ')\n([\\s\\S]+?)\n' + fence
    + '\n([\\s\\S]+?)^\\*\\*(' + resultHeading + ')\\*\\*\n+' + fence
    + 'text\n([\\s\\S]+?)\n' + fence + '$', 'm',
  );
  const match = body.join('\n').match(pattern);
  if (!match) throw new Error('Ejemplo incompleto en ' + id);
  const [, language, code, hint, heading, textOutput] = match;
  return {title: header.slice(5), language, code, hint: hint.trim(), heading, textOutput};
}

const inlineResult = new RegExp(
  '^' + fence + '(python|json|bash|sql|yaml|text|markdown|dockerfile|dax|powerquery)\n([\\s\\S]+?)\n' + fence
  + '\n([\\s\\S]+?)^\\*\\*Resultado esperado\\*\\* (.+)$', 'm',
);
export function parseInlineExample(part, id) {
  const [header, ...body] = part.trimEnd().split('\n');
  const text = body.join('\n').trimStart();
  const match = text.match(inlineResult);
  if (!match) throw new Error('Ejemplo incompleto en ' + id);
  const [, language, code, hint, textOutput] = match;
  const instructions = text.slice(0, match.index).trim();
  return {id, title: header.slice(5), language, code, ...(instructions ? {instructions} : {}), hint: hint.trim(), textOutput,
    resultLabel: 'Ver resultado esperado'};
}

export function parseExternalExample(part, id) {
  const [header, ...lines] = part.trimEnd().split('\n');
  const body = lines.join('\n').trimStart();
  if (body.startsWith(fence) || body.includes('\n' + fence)) return {...parseInlineExample(part, id), external: true};

  const match = /^(?:((?:\d+\. .+\n)+)\n)?([\s\S]*?)^\*\*Resultado esperado\*\* (.+)$/m.exec(body);
  if (!match || (!match[1] && !match[2].trim())) throw new Error('Instrucciones incompletas en ' + id);
  const [, list, hint, textOutput] = match;
  const steps = list?.trimEnd().split('\n').map(line => line.replace(/^\d+\. /, ''));
  return {id, title: header.slice(5), code: '', ...(steps ? {steps} : {}), external: true, hint: hint.trim(), textOutput,
    resultLabel: 'Ver resultado esperado'};
}

export async function createCourseArchive(folder, files, directories = []) {
  const zip = new JSZip();
  const options = {date: new Date('2000-01-01T00:00:00Z'), createFolders: false};
  for (const [name, body] of Object.entries(files)) {
    zip.file(`${folder}/${name}`, typeof body === 'string' ? body + '\n' : body, options);
  }
  for (const name of directories) zip.file(`${folder}/${name}/`, '', {...options, dir: true});
  return zip.generateAsync({type: 'nodebuffer', compression: 'DEFLATE'});
}

const pythonBootstrap = data => data.match(new RegExp(`${fence}python\n([\\s\\S]+?)\n${fence}`))?.[1];

function splitHeadings(markdown, marker) {
  const sections = [];
  let start = 0;
  let offset = 0;
  let openFence;
  for (const line of markdown.split('\n')) {
    const delimiter = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (delimiter) {
      const [, token, suffix] = delimiter;
      if (!openFence) openFence = token;
      else if (token[0] === openFence[0] && token.length >= openFence.length && !suffix.trim()) openFence = undefined;
    } else if (!openFence && line.startsWith(marker) && offset) {
      sections.push(markdown.slice(start, offset));
      start = offset;
    }
    offset += line.length + 1;
  }
  return [...sections, markdown.slice(start)];
}

export function parseCourse(markdown, tool, parseExample, keywordSeparator = /,\s*/, parseBootstrap = pythonBootstrap,
  {areaId = 'analisis-de-datos', dataRequired = true, parseNote, allowRelatedOnly, prepareBlocks} = {}) {
  if (!routeSegment.test(areaId) || !routeSegment.test(tool)) throw new Error('Área o herramienta inválidas para la ruta');
  const prefix = areaId + '/' + tool;
  const sections = splitHeadings(markdown.replaceAll('\r\n', '\n'), '## ').slice(1);
  const data = sections[0]?.startsWith('## Datos compartidos\n') ? sections.shift() : undefined;
  const sources = sections.pop();
  if ((dataRequired && !data) || !sources?.startsWith('## Fuentes\n')) {
    throw new Error('Faltan los datos compartidos o las fuentes de ' + tool);
  }
  const bootstrap = data ? parseBootstrap(data) : undefined;
  const extract = prepareBlocks?.({text:markdown.replaceAll('\r\n','\n'),tool,bootstrap});
  if (data && !bootstrap) throw new Error('No se pudieron preparar los datos de ' + tool);
  const groupKeys = new Set();
  const groups = sections.map(section => {
    const [header, ...parts] = splitHeadings(section, '### ');
    const label = header.split('\n')[0].slice(3);
    const key = keyFor(header, label);
    if (groupKeys.has(key)) throw new Error(`Grupo repetido: ${key}`);
    groupKeys.add(key);
    const noteKeys = new Set();
    const children = parts.map(part => {
      const [summary, ...examples] = splitHeadings(part, '#### ');
      const leaf = keyFor(summary, key);
      const id = `${prefix}/${key}/${leaf}`;
      const label = summary.split('\n')[0].slice(4);
      const description = field(summary, 'Definición');
      const keywords = field(summary, 'Búsqueda')?.split(keywordSeparator);
      const remember = field(summary, 'Para recordar');
      const note = field(summary, 'Nota');
      const details = parseNote?.(summary, id);
      const referenceOnly = allowRelatedOnly?.(key) && details?.related?.length;
      if (noteKeys.has(leaf) || !label || !description || !keywords?.length || !remember || (!examples.length && !referenceOnly)) {
        throw new Error(`Ficha duplicada o incompleta: ${id}`);
      }
      noteKeys.add(leaf);
      return {meta: {id, label, description, keywords}, body: {id, remember, ...(note ? {note} : {}),
        ...details,
        examples: examples.map((example, index) => {
          const visual = extract?.(example);
          const result = parseExample(visual?.source ?? example, `${tool}/${key}/${leaf}/${index + 1}`, note, visual?.blocks);
          return visual ? {...result,blocks:visual.blocks} : result;
        })}};
    });
    if (children[0]?.meta.label !== 'Definición') throw new Error(`Falta Definición inicial en ${key}`);
    return {key, label, children};
  });
  return {groups, bootstrap};
}

/** En memoria para que la publicación y la migración comparen las mismas salidas. */
// layered dice qué fichas tienen capa didáctica (G7). Su página la escribe content:generate y aquí se omite.
export function courseFiles({tool,component,dataset,shortcuts,dataExtension='py'}, {groups,bootstrap,download=bootstrap,downloads={}}, {migrated=false,layered=()=>false}={}) {
  const files = new Map();
  const emit = (path,bytes) => {
    if (files.has(path)) throw Error('Archivo de curso duplicado: '+path);
    files.set(path,bytes);
  };
  const generated = migrated ? "// Generado por npm run content:generate. Edita las fuentes Markdown.\n" : `// Generado desde specs/${tool}.md por scripts/prepare-${tool}-notes.mjs.\n`;
  const identifier = value => value.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  const curriculum = groups.map(({key, label, children}) => ({key, label,
    children: children.map(({meta: {id, label, description}}) => ({id, label, description})),
  }));
  const keywords = Object.fromEntries(groups.flatMap(group => group.children.map(({meta}) => [meta.id, meta.keywords])));
  emit(`src/content/${tool}-curriculum.ts`, generated + `export const ${identifier(tool)}Curriculum = ` + JSON.stringify(curriculum, null, 2) + ';\n');
  emit(`src/content/${tool}-search-keywords.ts`, generated + `export const ${identifier(tool)}Keywords: Readonly<Record<string, readonly string[]>> = ` + JSON.stringify(keywords, null, 2) + ';\n');
  if (dataset) {
    const exportName = identifier(dataset) + 'Bootstrap';
    emit(`src/practice/datasets/rows/${dataset}.ts`, generated + `export const ${exportName} = ` + JSON.stringify(bootstrap) + ';\n');
    emit(`static/practice/${tool}/datos.${dataExtension}`, download + '\n');
  }
  for (const [name, content] of Object.entries(downloads)) {
    emit(`static/practice/${tool}/${name}`, typeof content === 'string' ? content + '\n' : content);
  }
  for (const group of groups) {
    emit(`src/content/notes/${tool}/${group.key}.ts`, generated + 'export const notes = ' + JSON.stringify(group.children.map(({body}) => body), null, 2) + ';\n');
    for (const {meta} of group.children) {
      if (!layered(meta.id)) emit(`docs/${meta.id}.mdx`, coursePage({component, tool, group: group.key, id: meta.id}));
    }
  }
  if (shortcuts) {
    const first = groups[0].children[0].meta.id;
    const root = first.split('/').slice(0, 2).join('/');
    const routes = [[root, first], ...groups.map(({key, children}) => [root + '/' + key, children[0].meta.id])];
    for (const [source, target] of routes) {
      const destination = '/apuntes/' + target;
      emit(`static/apuntes/${source}/index.html`, `<!doctype html>
<!-- Generado desde specs/${tool}.md por scripts/prepare-${tool}-notes.mjs. -->
<html lang="es-MX">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${shortcuts} · AllDoc</title>
  <link rel="canonical" href="${destination}">
  <meta http-equiv="refresh" content="0; url=${destination}">
</head>
<body>
  <main>
    <h1>${shortcuts}</h1>
    <a href="${destination}">Abrir el apunte</a>
  </main>
</body>
</html>
`);
    }
  }
  return files;
}

export async function emitCourse(options) {
  const {tool,parse,check,outputRoot=new URL('../../',import.meta.url)}=options;
  const course=await parse(await readFile(new URL('../../specs/' + tool + '.md', import.meta.url), 'utf8'));
  const root=fileURLToPath(outputRoot);
  for (const [name,content] of courseFiles(options,course,{layered:id => hasLayer(courseLayerFile(root,id))})) {
    const path = new URL(name, outputRoot);
    if (check) {
      if (!(await readFile(path)).equals(Buffer.from(content))) throw new Error(`Archivo desactualizado: ${name}`);
    } else {
      await mkdir(new URL('.',path),{recursive:true});
      await writeFile(path,content);
    }
  }
  return course.groups.reduce((count, group) => count + group.children.length, 0);
}
