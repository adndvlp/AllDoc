// Auditoría del contrato desde cero (specs/contenido/07-didactica.md §7). Solo lee el catálogo ya validado.
// A1, A3 y A4, y las cifras de A7, llegan como errores de la validación con su regla. A2, A5, A6 y las salidas
// de A7 se comprueban aquí, sobre las fichas que se pudieron leer.
import {readFileSync} from 'node:fs';
import {diagnostic} from './read.mjs';
import {locate, normal, plain, strings} from './route.mjs';

const load = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const filler = load('./relleno.json').frases;
const jargon = load('./jerga.json');
const english = new Set(jargon.ingles);

const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const bounded = (text, flags) => new RegExp('(?<![\\p{L}\\p{N}_])' + escape(text).replaceAll(' ', '\\s+') + '(?![\\p{L}\\p{N}_])', flags);
const tokens = text => text.match(/[\p{L}_][\p{L}\p{N}_]*/gu) ?? [];
const sections = ['objetivo','proposito','idea','definicion','comprueba','respuesta','error','nota','recordar','ejercicio','solucion'];
const plural = (count, one, many) => count + ' ' + (count === 1 ? one : many);
const shared = '_compartidas';

// Busca la primera aparición en el montaje y después en la ficha compartida de la que hereda.
function find(sources, expression) {
  for (const source of sources) {
    const at = locate(source, expression);
    if (at.line) return at;
  }
  return {file: sources[0].file};
}

// Posición de un texto dentro de una sección, por ejemplo una frase de «Para recordar».
function after(sources, heading, needle) {
  for (const source of sources) {
    const body = source.body ?? '';
    const start = body.search(heading);
    if (start < 0) continue;
    const found = body.indexOf(needle, start);
    const index = found < 0 ? start : found;
    const before = body.slice(0, index);
    return {file: source.file, line: before.split('\n').length + source.offset, column: index - before.lastIndexOf('\n')};
  }
  return {file: sources[0].file};
}

const heading = example => {
  const key = example.id.slice(example.id.lastIndexOf('/') + 1);
  return key === 'ejemplo' ? /^## Ejemplo(?: · .*)?$/m : new RegExp('^## Ejemplo \\[' + escape(key) + '\\]', 'm');
};
const named = example => example.id.endsWith('/ejemplo') ? 'El ejemplo' : 'El Ejemplo [' + example.id.slice(example.id.lastIndexOf('/') + 1) + ']';

// Texto plano de los nodos en línea. El código conserva su valor.
const inline = nodes => nodes.map(node => node.value ?? inline(node.children ?? [])).join('');

// Párrafos de texto de unos bloques: párrafos, elementos de lista y celdas de tabla.
function paragraphs(blocks, out = []) {
  for (const block of blocks ?? []) {
    if (block.tipo === 'texto') out.push(inline(block.datos));
    else if (block.tipo === 'lista') for (const item of block.datos.items) paragraphs(item, out);
    else if (block.tipo === 'tabla') for (const row of [block.datos.head, ...block.datos.rows]) for (const cell of row) out.push(inline(cell));
  }
  return out;
}

function parts(note) {
  return [...sections.map(key => note[key]), ...note.ejemplos.flatMap(example => [example.contenido, example.resultado])];
}

// Segmentos de texto y de código de los párrafos de una ficha, sin la comparación opcional con otras herramientas.
function segments(blocks, out = []) {
  for (const block of blocks ?? []) {
    const add = nodes => out.push(flatten(nodes));
    if (block.tipo === 'texto') add(block.datos);
    else if (block.tipo === 'lista') for (const item of block.datos.items) segments(item, out);
    else if (block.tipo === 'tabla') for (const row of [block.datos.head, ...block.datos.rows]) for (const cell of row) add(cell);
  }
  return out;
}
const flatten = nodes => nodes.flatMap(node => node.type === 'inlineCode' ? [{code: true, value: node.value}]
  : node.value !== undefined ? [{code: false, value: node.value}] : flatten(node.children ?? []));

// Palabras que un principiante no puede deducir: código en línea, palabras inglesas del diccionario y
// mayúsculas dentro de una frase. Lo que va entre paréntesis es el nombre en inglés que pide §3 y no se revisa.
function* candidates(paragraph) {
  let start = true, depth = 0;
  for (const segment of paragraph) {
    if (segment.code) {
      if (!depth) for (const token of tokens(segment.value)) if (token.length > 1 && !/\d/.test(token)) yield token;
      start = false;
      continue;
    }
    for (const [piece] of segment.value.matchAll(/[\p{L}_][\p{L}\p{N}_'’-]*|[().!?:…\n]/gu)) {
      if (piece === '(') depth++;
      else if (piece === ')') depth = Math.max(0, depth - 1);
      else if ('.!?:…\n'.includes(piece)) start = true;
      else {
        const word = piece.replace(/['’-]+$/, '');
        if (!depth && word.length > 1 && !/\d/.test(word) && ((/^\p{Lu}/u.test(word) && !start) || english.has(word.toLocaleLowerCase('es')))) yield word;
        start = false;
      }
    }
  }
}

// Reúne las fichas: Markdown, compartidas y especializadas. Un montaje sin cambios es otra ubicación de su ficha compartida.
function collect(content) {
  const {tree, legacy, bodies, library = new Map()} = content;
  const list = [];
  for (const file of tree.files) {
    if (file.kind === 'shared') {
      const [family, stem] = file.key.split('/');
      list.push({id: shared + '/' + file.key, areaId: shared, tool: family, toolKey: shared + '/' + family, group: stem, orden: 0,
        state: 'contrato', body: library.get(file.key)?.body, sources: [file]});
    }
    if (file.kind !== 'note') continue;
    const [areaId, tool, group, note] = file.id.split('/');
    const mount = file.meta.monta !== undefined ? library.get(file.meta.monta) : undefined;
    if (file.meta.monta !== undefined && !file.body.trim() && file.meta.titulo === undefined && file.meta.busqueda === undefined) continue;
    const pending = file.meta.plantilla === 'curso';
    list.push({id: file.id, areaId, tool, toolKey: areaId + '/' + tool, group, note, orden: file.meta.orden, markdown: true,
      state: pending ? 'pendiente' : 'contrato', reason: 'A1 · Lleva plantilla: curso. Reescríbela con el contrato desde cero.',
      body: pending ? undefined : bodies.get(file.id), sources: [file, ...(mount ? [mount.file] : [])]});
  }
  const written = new Set(list.map(item => item.id));
  const specialized = [...legacy.concepts, ...(legacy.supplements ?? []).map(item => ({...item.concept, group: item.group}))];
  for (const concept of specialized) {
    if (written.has(concept.id)) continue;
    const toolKey = concept.areaId + '/' + concept.topicId;
    const rest = concept.id.slice(toolKey.length + 1);
    const group = concept.group?.split('/').at(-1) ?? legacy.groups.get(toolKey)?.find(section => section.ids.includes(concept.id))?.id ?? rest.split('/')[0];
    const note = rest === group ? 'definicion' : rest.startsWith(group + '/') ? rest.slice(group.length + 1) : rest;
    list.push({id: concept.id, areaId: concept.areaId, tool: concept.topicId, toolKey, group, note, orden: concept.order,
      state: 'pendiente', reason: 'A1 · Ficha especializada sin capa didáctica (G7).'});
  }
  return list;
}

// Lugar de un error de validación en el catálogo: área, tecnología, grupo o ficha.
function pathOf(text) {
  const file = text.slice(0, text.search(/:\d+:\d+ · /));
  if (!file.startsWith('content/')) return '';
  return file.slice('content/'.length).replace(/\/_(?:area|technology|group)\.md$|\/_salidas\.json$|\.md$/, '');
}

function check(content, list) {
  const findings = [];
  const seen = new Set();
  const add = (level, rule, at, message, path) => {
    const text = diagnostic(at, rule + ' · ' + message);
    if (seen.has(text)) return;
    seen.add(text);
    findings.push({level, rule, text, path});
  };
  for (const text of content.errors) {
    const rule = content.rules?.get(text) ?? 'Validación';
    findings.push({level: 'error', rule, path: pathOf(text), text: text.replace(' · ', ' · ' + rule + ' · ')});
  }
  for (const text of content.warnings) findings.push({level: 'aviso', rule: 'Validación', path: pathOf(text), text: text.replace(' · ', ' · Validación · ')});
  const blocks = content.defs.blocks;
  const visual = block => blocks.get(block.tipo)?.visual === true || (block.tipo === 'lista' && block.datos.items.some(item => item.some(visual)));
  const kinds = [...blocks].filter(([, module]) => module.visual).map(([name]) => name).join(', ');
  for (const item of list) {
    const {body, sources} = item;
    if (!body) continue;
    // A2 · Cada idea y cada ejemplo se ven en una maqueta.
    if (!body.idea.some(visual)) {
      add('error', 'A2', find(sources, /^## Idea intuitiva$/m), `La idea intuitiva no tiene maqueta. Añade un bloque visual (${kinds}). El código y las tablas no cuentan.`, item.id);
    }
    for (const example of body.ejemplos) {
      if (![...example.contenido, ...example.resultado].some(visual)) {
        add('error', 'A2', find(sources, heading(example)), `${named(example)} no tiene maqueta en su contenido ni en su resultado. Dibuja el estado inicial o el resultado con un bloque visual.`, item.id);
      }
    }
    // A5 · «Para recordar» resume con palabras nuevas y no hay frases de relleno.
    const key = sentence => sentence.toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const split = text => text.split(/(?<=[.!?])\s+|\n+/).map(sentence => sentence.trim()).filter(Boolean);
    const others = new Set(parts({...body, recordar: undefined}).flatMap(part => paragraphs(part).flatMap(split)).map(key));
    for (const sentence of paragraphs(body.recordar).flatMap(split)) {
      if (key(sentence).split(' ').length >= 3 && others.has(key(sentence))) {
        add('error', 'A5', after(sources, /^## Para recordar$/m, sentence), `«Para recordar» copia una línea de la ficha: «${sentence}». Resume con palabras nuevas.`, item.id);
      }
    }
    const text = parts(body).flatMap(part => paragraphs(part)).join('\n');
    for (const phrase of filler) {
      if (bounded(phrase, 'iu').test(text)) add('error', 'A5', find(sources, bounded(phrase, 'iu')), `Quita la frase de relleno «${phrase}»: no enseña nada.`, item.id);
    }
    // A7 · Un resultado ejecutable coincide con la salida registrada del motor.
    const clean = value => value.replace(/[ \t]+$/gm, '').replace(/^\n+|\n+$/g, '');
    for (const example of body.ejemplos) {
      const code = example.contenido.find(block => block.tipo === 'codigo');
      if (!code) continue;
      const record = content.outputs?.get(example.id);
      const at = () => find(sources, heading(example));
      const shown = example.resultado.find(block => block.tipo === 'terminal' || (block.tipo === 'codigo' && block.datos.language === 'text'));
      const output = shown?.tipo === 'terminal' ? shown.datos.lineas.filter(line => line.tipo === 'muestra').map(line => line.texto).join('\n') : shown?.datos.code;
      if (record) {
        if (clean(record.codigo) !== clean(code.datos.code)) {
          add('error', 'A7', at(), `El código del ejemplo cambió después de registrar su salida en ${record.file}. Ejecútalo de nuevo en ${record.motor} y actualiza la salida.`, item.id);
        } else if (output === undefined) {
          add('error', 'A7', at(), 'Muestra en ### Resultado la salida del programa con un bloque text o terminal.', item.id);
        } else if (clean(output) !== clean(record.salida)) {
          add('error', 'A7', at(), `El resultado no coincide con la salida de ${record.motor} registrada en ${record.file}.`, item.id);
        }
      } else if (code.datos.probar) {
        add('aviso', 'A7', at(), `El resultado no tiene una salida registrada del motor. Ejecuta el ejemplo y regístrala en content/${item.toolKey}/_salidas.json.`, item.id);
      }
    }
  }
  // A6 · Cada palabra de jerga se resuelve en un concepto de la ruta, en un paquete supuesto o en el diccionario.
  const allowed = new Set(jargon.permitidas);
  const labels = [...content.catalog.technologies.map(tool => tool.titulo),
    ...content.legacy.areas.flatMap(area => area.items.flatMap(item => [item.label, ...(item.items ?? []).map(topic => topic.label)]))];
  for (const label of labels) for (const token of tokens(label)) allowed.add(token);
  const library = [...(content.library ?? new Map()).values()].flatMap(item => item.body.terminos);
  for (const ruta of content.rutas ?? []) {
    const terms = [...ruta.entries.flatMap(entry => entry.note.terminos), ...library,
      ...ruta.supone.flatMap(id => content.packages.get(id)?.terminos ?? [])];
    const exact = new Set(), loose = new Set();
    for (const term of terms) for (const token of tokens(term)) (plain(term) ? loose : exact).add(plain(term) ? normal(token) : token);
    for (const entry of ruta.entries) {
      // Lo que el lector ve en una maqueta, como un nombre de columna o de pestaña, no es jerga. El código sí puede serlo.
      const visible = new Set(parts(entry.note).flatMap(part => (part ?? []).filter(block => !['texto', 'lista', 'tabla', 'codigo'].includes(block.tipo)))
        .flatMap(block => strings(block, [], blocks)).flatMap(tokens));
      // Un término en minúsculas vale sin distinguir mayúsculas, también al inicio de un nombre de menú como «Archivo».
      const known = word => exact.has(word) || loose.has(word.toLocaleLowerCase('es')) || allowed.has(word) || visible.has(word);
      const sources = [entry.source, entry.origin].filter(Boolean);
      const reported = new Set();
      for (const paragraph of parts(entry.note).flatMap(part => segments(part))) {
        for (const word of candidates(paragraph)) {
          if (known(word) || reported.has(word)) continue;
          reported.add(word);
          add('aviso', 'A6', find(sources, bounded(word, 'u')), `«${word}» no se explica en esta ruta. Enséñalo en una ficha anterior, monta la ficha compartida que lo enseña o, si es un nombre propio, añádelo a scripts/content/jerga.json.`, entry.docId);
        }
      }
    }
  }
  return findings;
}

// Acota la auditoría a un área, una tecnología, un grupo o una ficha.
function select(list, query) {
  const text = query.replace(/^content\//, '').replace(/\.md$/, '').replace(/\/+$/, '');
  if (!text) return {label: 'todo el contenido', level: 0, prefix: '', items: list};
  const parts = text.split('/');
  const areas = new Set(list.map(item => item.areaId));
  let area;
  if (areas.has(parts[0]) && (parts.length === 1 || list.some(item => item.areaId === parts[0] && item.tool === parts[1]))) area = parts.shift();
  if (!parts.length) return {label: area, level: 1, prefix: area, items: list.filter(item => item.areaId === area)};
  const [tool, group, note, ...rest] = parts;
  const keys = [...new Set(list.filter(item => item.tool === tool && (!area || item.areaId === area)).map(item => item.toolKey))];
  if (keys.length > 1) throw Error('Indica el área. Opciones disponibles\n' + keys.join('\n'));
  const items = list.filter(item => item.toolKey === keys[0] && (group === undefined || item.group === group) && (note === undefined || item.note === note));
  if (!items.length || rest.length) throw Error('No se encontró ' + query + '. Usa npm run content:list para ver las tecnologías.');
  if (note !== undefined) return {label: items[0].id, level: 4, prefix: items[0].id, items};
  const prefix = [keys[0], group].filter(Boolean).join('/');
  return {label: prefix, level: group === undefined ? 2 : 3, prefix, items};
}

const within = (path, prefix) => !prefix || path === prefix || path.startsWith(prefix + '/');

/**
 * Devuelve el informe de una selección. errors y warnings son las líneas con archivo, línea, columna y regla.
 * Una ficha pendiente incumple A1 por su formato, pero se cuenta aparte de los errores: la base de partida
 * tiene 6.848 pendientes, y una tecnología solo se cierra con cero errores y cero pendientes.
 */
export function auditContent(content, query = '') {
  const list = collect(content);
  const findings = check(content, list);
  const scope = select(list, query);
  const found = findings.filter(finding => within(finding.path, scope.prefix));
  const errors = found.filter(finding => finding.level === 'error').map(finding => finding.text);
  const warnings = found.filter(finding => finding.level === 'aviso').map(finding => finding.text);
  const count = (items, prefix) => {
    const contract = items.filter(item => item.state === 'contrato').length;
    const failed = found.filter(finding => finding.level === 'error' && within(finding.path, prefix)).length;
    return [plural(items.length, 'ficha', 'fichas'), contract + ' en el contrato', plural(items.length - contract, 'pendiente', 'pendientes'),
      ...(failed ? [plural(failed, 'error', 'errores')] : [])];
  };
  const lines = ['Auditoría desde cero · ' + [scope.label, ...count(scope.items, scope.prefix).slice(0, 3),
    plural(errors.length, 'error', 'errores'), plural(warnings.length, 'aviso', 'avisos')].join(' · ') + '.'];
  if (scope.level >= 3) {
    for (const item of [...scope.items].sort((a, b) => a.orden - b.orden)) {
      const label = item.markdown || item.areaId === shared ? 'content/' + item.id + '.md' : item.id;
      const own = found.filter(finding => finding.path === item.id);
      const problems = [plural(own.filter(f => f.level === 'error').length, 'error', 'errores'), plural(own.filter(f => f.level === 'aviso').length, 'aviso', 'avisos')]
        .filter(text => !text.startsWith('0 '));
      lines.push([label, item.state === 'pendiente' ? 'pendiente · ' + item.reason : 'en el contrato', ...problems].join(' · '));
    }
  } else {
    // Filas por tecnología o, dentro de una tecnología, por grupo, en el orden del catálogo.
    const rank = new Map();
    for (const area of content.legacy.areas) for (const item of area.items) for (const topic of item.items ?? [item]) rank.set(area.id + '/' + topic.id, rank.size);
    for (const tool of content.catalog.technologies) if (!rank.has(tool.areaId + '/' + tool.id)) rank.set(tool.areaId + '/' + tool.id, rank.size);
    for (const group of content.catalog.groups) rank.set(group.toolKey + '/' + group.id, group.orden);
    for (const [toolKey, groups] of content.legacy.groups) groups.forEach((group, i) => rank.set(toolKey + '/' + group.id, (i + 1) * 10));
    const rows = new Map();
    for (const item of scope.items) {
      const key = scope.level === 2 ? item.toolKey + '/' + item.group : item.toolKey;
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push(item);
    }
    const order = key => rank.get(key) ?? Number.MAX_SAFE_INTEGER;
    for (const [key, items] of [...rows].sort(([a], [b]) => order(a) - order(b) || (a < b ? -1 : a > b ? 1 : 0))) {
      lines.push([key, ...count(items, key)].join(' · '));
    }
  }
  if (errors.length) lines.push('', 'Errores', ...errors);
  if (warnings.length) lines.push('', 'Avisos', ...warnings);
  return {report: lines.join('\n'), errors, warnings};
}
