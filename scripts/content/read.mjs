import {lstat, readdir, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {isAlias, isPair, LineCounter, parseDocument, visit} from 'yaml';

export const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const ordinal = (left, right) => left < right ? -1 : left > right ? 1 : 0;
export const diagnostic = ({file, line = 1, column = 1}, message) => `${file}:${line}:${column} · ${message}`;

export function readYaml(text, file, offset = 0) {
  const lineCounter = new LineCounter();
  const doc = parseDocument(text, {lineCounter, schema: 'core', stringKeys: true, merge: false});
  const position = pos => {
    const {line, col} = lineCounter.linePos(pos);
    return {file, line: offset + line, column: col};
  };
  const issue = doc.errors[0] ?? doc.warnings[0];
  if (issue) throw Error(diagnostic(position(issue.pos[0]), issue.code === 'DUPLICATE_KEY'
    ? 'Clave YAML duplicada. Conserva una sola definición.' : 'Revisa el YAML. ' + issue.message.split('\n')[0]));
  // En YAML, « #» empieza un comentario: «C4 muestra #N/A» se quedaría en «C4 muestra» sin avisar.
  const uncommented = node => {
    if (node.comment == null && node.commentBefore == null) return;
    throw Error(diagnostic(position(node.range[node.comment == null ? 0 : 1]), 'YAML descarta lo que sigue a « #». Escribe el valor entre comillas o quita el comentario.'));
  };
  uncommented(doc);
  visit(doc, (_, node, path) => {
    if (!node) return;
    if (!isPair(node)) uncommented(node);
    const key = isPair(node) && node.key?.value;
    if (node.tag || node.anchor || isAlias(node) || ['<<', '__proto__', 'prototype', 'constructor'].includes(key)
        || path.length > 32 || (typeof node.value === 'number' && !Number.isFinite(node.value))) {
      throw Error(diagnostic(position((node.range ?? node.key.range)[0]), 'Usa datos YAML simples, sin etiquetas, anclas ni combinaciones.'));
    }
  });
  const data = doc.toJS({maxAliasCount: 0});
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw Error(diagnostic({file, line:offset + 1}, 'Escribe un mapa de campos YAML.'));
  }
  const fields = Object.fromEntries(doc.contents.items.map(({key}) => [key.value, position(key.range[0])]));
  return {data, fields};
}

export function readSource(input, file) {
  const text = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const header = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(text);
  if (!header) throw Error(diagnostic({file}, 'Delimita la cabecera YAML con --- al inicio y al final.'));
  const {data: meta, fields} = readYaml(header[1], file, 1);
  return {file, meta, fields, body: text.slice(header[0].length), offset: header[0].split('\n').length - 1};
}

const reserved = ['_area.md', '_technology.md', '_group.md'];
const decoder = new TextDecoder('utf-8', {fatal: true});
// Carpetas de la raíz que no son áreas: fichas compartidas por familia y conocimientos supuestos.
const libraries = {_compartidas: 'shared', _supuestos: 'assumption'};

export async function readTree(root, {knownAreas = [],knownGroups = new Map()} = {}) {
  const files = [];
  const errors = [];
  // Salidas del motor registradas por tecnología. La auditoría las compara con cada resultado (regla A7).
  const outputs = [];
  const known = new Set(knownAreas);
  async function read(folder, name, file, record) {
    try {
      const source = readSource(decoder.decode(await readFile(join(folder,name))), file);
      files.push({...source, ...record});
    } catch (error) {
      errors.push(error.message.startsWith(file + ':') ? error.message : diagnostic({file},'Revisa el archivo y su codificación UTF-8.'));
    }
  }
  // _compartidas/<familia>/<ficha>.md y _supuestos/<paquete>.md.
  async function library(parts) {
    const folder = join(root,...parts);
    const kind = libraries[parts[0]];
    const depth = kind === 'shared' ? 2 : 1;
    for (const entry of (await readdir(folder,{withFileTypes:true})).sort((a,b) => ordinal(a.name,b.name))) {
      const file = ['content',...parts,entry.name].join('/');
      const stem = entry.name.replace(/\.md$/,'');
      if (entry.isDirectory() && parts.length < depth && segment.test(entry.name)) await library([...parts,entry.name]);
      else if (entry.isFile() && parts.length === depth && entry.name.endsWith('.md') && segment.test(stem)) {
        const id = kind === 'shared' ? ['compartidas',parts[1],stem].join('/') : stem;
        await read(folder, entry.name, file, {kind, parts, id, key: kind === 'shared' ? parts[1]+'/'+stem : stem});
      } else if (entry.isDirectory() || entry.isSymbolicLink() || /\.md$/i.test(entry.name)) {
        errors.push(diagnostic({file}, kind === 'shared' ? 'Usa _compartidas/familia/ficha.md.' : 'Usa _supuestos/paquete.md.'));
      }
    }
  }
  async function walk(parts) {
    const folder = join(root,...parts);
    const names = (await readdir(folder,{withFileTypes:true})).sort((a,b) => ordinal(a.name,b.name));
    const depth = parts.length;
    const parent = reserved[depth-1];
    const inherited = depth === 1 && known.has(parts[0])
      || depth === 2 && knownGroups.has(parts.join('/'))
      || depth === 3 && knownGroups.get(parts.slice(0,2).join('/'))?.some(group=>group.id===parts[2]) === true;
    const hasParent = names.some(entry => entry.name === parent);
    if (depth && hasParent === inherited) {
      const file = ['content',...parts,parent].join('/');
      const label = ['Área ya definida','Tecnología ya definida','Grupo ya definido'][depth-1];
      errors.push(diagnostic({file}, inherited ? label+'. Omite '+parent+'.' : 'Falta ' + parent + ' en el directorio.'));
    }
    for (const entry of names) {
      const name = entry.name;
      const file = ['content',...parts,name].join('/');
      if (entry.isSymbolicLink()) {
        errors.push(diagnostic({file},'Elimina el enlace simbólico y usa una fuente local.'));
      } else if (depth === 2 && name === '_salidas.json' && entry.isFile()) {
        try {
          const text = decoder.decode(await readFile(join(folder,name)));
          outputs.push({file, toolKey: parts.join('/'), text, data: JSON.parse(text)});
        } catch {
          errors.push(diagnostic({file},'Revisa el JSON y su codificación UTF-8.'));
        }
      } else if (entry.isDirectory() && !depth && libraries[name]) {
        await library([name]);
      } else if (entry.isDirectory()) {
        if (depth >= 3 || !segment.test(name)) errors.push(diagnostic({file},'Revisa el nombre o la profundidad del directorio.'));
        else await walk([...parts,name]);
      } else if (/\.md$/i.test(name)) {
        const stem = name.slice(0,-3);
        if (!entry.isFile() || !depth || (name !== parent && (depth !== 3 || !segment.test(stem) || !name.endsWith('.md')))) {
          errors.push(diagnostic({file},'Ubicación o nombre de Markdown inválido. Usa area/tecnologia/grupo/ficha.md.'));
          continue;
        }
        const kind = name === parent ? ['area','technology','group'][depth-1] : 'note';
        await read(folder, name, file, {kind, parts, id: (kind === 'note' ? [...parts,stem] : parts).join('/')});
      }
    }
  }
  const info = await lstat(root).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (info?.isDirectory()) await walk([]);
  else if (info) errors.push(diagnostic({file:'content'},'La raíz debe ser un directorio local.'));
  return {files, errors, outputs};
}
