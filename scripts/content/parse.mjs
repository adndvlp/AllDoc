import {readdir, stat} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {fromMarkdown} from 'mdast-util-from-markdown';
import {gfmTableFromMarkdown} from 'mdast-util-gfm-table';
import {toString} from 'mdast-util-to-string';
import {gfmTable} from 'micromark-extension-gfm-table';
import {languages} from '../../src/content/blocks/codigo/validate.ts';
import {diagnostic, ordinal, readYaml, segment} from './read.mjs';

const blockRoot = fileURLToPath(new URL('../../src/content/blocks', import.meta.url));

export async function discoverBlocks(folder = blockRoot, {requireViews = true} = {}) {
  const blocks = new Map();
  const dirs = (await readdir(folder, {withFileTypes:true})).filter(d => d.isDirectory()).map(d => d.name).sort(ordinal);
  for (const name of dirs) {
    if (!segment.test(name) || languages.has(name)) throw Error('Nombre de bloque inválido o reservado: ' + name);
    const dir = join(folder, name);
    for (const filename of requireViews ? ['validate.ts','View.tsx'] : ['validate.ts']) {
      if (!(await stat(join(dir, filename)).catch(() => null))?.isFile()) throw Error(`Falta ${name}/${filename}`);
    }
    const entry = await import(pathToFileURL(join(dir, 'validate.ts')).href);
    if (typeof entry.validate !== 'function') throw Error('Falta validate en ' + name);
    if (typeof entry.visual !== 'boolean') throw Error('Exporta visual = true o false en ' + name + '/validate.ts');
    blocks.set(name, entry);
  }
  return blocks;
}

export const markdown = text => fromMarkdown(text, {extensions:[gfmTable()], mdastExtensions:[gfmTableFromMarkdown()]});
const standard = new Set(['texto','codigo','lista','tabla']);
// Dos contratos conviven mientras dura la migración. Las fichas con plantilla: curso conservan
// el formato histórico. Las demás siguen el contrato desde cero de specs/contenido/07-didactica.md.
const contracts = {
  curso: {
    headings: new Map([['Qué aprenderás','objetivo'],['Explicación','explicacion'],['Ejemplo','ejemplos'],
      ['Para recordar','recordar'],['Nota','nota'],['Error frecuente','error'],['Ejercicio','ejercicio']]),
    required: ['explicacion','ejemplos','recordar'],
    first: ['explicacion','Comienza la explicación con un párrafo breve.'],
    start: 'Comienza con ## Qué aprenderás o ## Explicación.',
    answers: {},
  },
  'desde-cero': {
    headings: new Map([['Qué aprenderás','objetivo'],['Para qué sirve','proposito'],['Idea intuitiva','idea'],
      ['Definición precisa','definicion'],['Ejemplo','ejemplos'],['Comprueba','comprueba'],['Error frecuente','error'],
      ['Nota','nota'],['Para recordar','recordar'],['Ejercicio','ejercicio'],['Si vienes de…','comparacion']]),
    required: ['objetivo','proposito','idea','definicion','ejemplos','comprueba','error','recordar','ejercicio'],
    first: ['idea','Comienza la idea intuitiva con un párrafo breve. También sirve de resumen.'],
    start: 'Comienza con ## Qué aprenderás.',
    // Subsecciones plegables que cierran una sección con su respuesta.
    answers: {comprueba:['Respuesta','respuesta'], ejercicio:['Solución','solucion']},
  },
};
const generated = new Set(['Antes de empezar']);

export function position(source,node) {
  const {line,column} = node.position.start;
  return {file:source.file, line:line + source.offset, column};
}

function inline(nodes, source, context) {
  return nodes.map(node => {
    const at = position(source,node);
    if (node.type === 'inlineCode') return {type:node.type, value:node.value};
    if (node.type === 'text' && !/[{}]|^\s*(?:import|export)\s+/m.test(node.value)) return {type:'text',value:node.value};
    if (node.type === 'strong' || node.type === 'emphasis') return {type:node.type,children:inline(node.children,source,context)};
    if (node.type === 'link') {
      let href = node.url;
      if (/^https:\/\//i.test(href)) {
        if (!URL.canParse(href) || new URL(href).username || new URL(href).password || /[\s\\]/.test(href)) {
          throw Error(diagnostic(at,'Usa una URL HTTPS válida sin credenciales.'));
        }
      } else {
        const id = href.replace(/^(?:\/apuntes\/|card:)/,'');
        if (!id.split('/').every(part => segment.test(part))) throw Error(diagnostic(at,'Enlaza una ficha por ID o usa HTTPS.'));
        href = '/apuntes/' + id;
        context.onLink?.(href, at);
      }
      return {type:'link',href,children:inline(node.children,source,context)};
    }
    throw Error(diagnostic(at,'Escribe texto Markdown sencillo. Coloca HTML, importaciones y expresiones en código.'));
  });
}

export function readBlock(node, source, context) {
  const at = position(source,node);
  const fail = reason => { throw Error(diagnostic(at, reason)); };
  const children = nodes => inline(nodes,source,context);
  let tipo, raw;
  switch (node.type) {
    case 'paragraph':
      tipo = 'texto';
      // Las fichas convertidas mantienen las comillas de código y la notación
      // de cada herramienta. Siguen siendo texto, nunca MDX ejecutable.
      if (context.literal && !node.children.some(child=>child.type==='html')) {
        const value=source.body.slice(node.position.start.offset,node.position.end.offset)
          .replace(/^(\d{1,9})\\([.)])(?=\s|$)/,'$1$2').replace(/^\\([#>*+-])/,'$1').replaceAll('\\<','<');
        raw = [{type:'text',value}];
      } else raw = children(node.children);
      break;
    case 'list':
      tipo = 'lista';
      raw = {start: node.ordered ? node.start : null, items:node.children.map(item =>
        item.children.map(child => readBlock(child,source,context)))};
      break;
    case 'table': {
      tipo = 'tabla';
      const [head,...rows] = node.children.map(row => row.children.map(cell => children(cell.children)));
      raw = {head,rows};
      break;
    }
    case 'code': {
      const {lang,meta} = node;
      // CommonMark admite un cierre implícito al final. En una ficha suele
      // significar que el autor dejó parte del resultado dentro del código.
      const fragment = source.body?.slice(node.position.start.offset,node.position.end.offset);
      const fence = fragment?.match(/^(`{3,}|~{3,})/)?.[0];
      if (fence) {
        const last = fragment.slice(fragment.lastIndexOf('\n')+1).trim();
        if (last.length < fence.length || last !== fence[0].repeat(last.length)) {
          fail('Cierra el bloque con '+fence+' en una línea aparte.');
        }
      }
      if (!lang || standard.has(lang)) fail('Indica un lenguaje de código, text o un bloque registrado.');
      if ((context.languages ?? languages).has(lang)) {
        tipo = 'codigo';
        if (meta && meta !== 'probar') fail('La única opción de código válida es probar.');
        raw = {language:lang,code:node.value,probar:meta === 'probar'};
        if (raw.probar) {
          raw.exampleId = context.onTry?.(lang,at);
          raw.exampleTitle = context.exampleTitle;
          const adapted = context.adaptExample?.({id:raw.exampleId,language:lang,code:raw.code});
          if (adapted?.practiceCode) raw.practiceCode=adapted.practiceCode;
        }
      } else {
        tipo = lang;
        if (!context.blocks.has(tipo) || meta) fail(`Bloque «${tipo}» desconocido o con opciones inválidas.`);
        raw = readYaml(node.value, source.file, at.line).data;
      }
      break;
    }
    default: fail('Elemento no admitido. Usa párrafos, listas, tablas o bloques registrados.');
  }
  const module = context.blocks.get(tipo);
  if (!module) fail('Falta registrar el bloque ' + tipo);
  try {
    return {tipo, datos:module.validate(raw,{...at,resources:context.resources ?? new Map(),languages:context.languages ?? languages,
      ...(context.example && {example:context.example})})};
  } catch (error) {
    // Un bloque puede marcar su error con una regla de la auditoría, por ejemplo A7 si las cifras no coinciden con su fuente.
    throw Object.assign(Error(diagnostic(at, `${tipo} · ${error.message}`)), error.rule && {rule:error.rule});
  }
}

export function parseNote(source, context) {
  const {id,meta,body} = source;
  const contract = contracts[context.literal ? 'curso' : 'desde-cero'];
  const order = [...contract.headings.values()];
  const name = key => [...contract.headings].find(([,value]) => value === key)[0];
  const result = {id, titulo:meta.titulo, requiere:meta.requiere ?? [], ejemplos:[]};
  if (!context.literal) {
    for (const key of ['ensena','terminos','referencia']) if (meta[key] !== undefined) result[key] = meta[key];
    result.anticipa = meta.anticipa ?? [];
  }
  const keys = new Set();
  let section, example, destination, header, tries = 0, implicit = false;
  // Estructura de la ficha (A1). En un montaje, una sección desconocida es un error de la ruta (A3).
  const invalid = (node,message) => {
    throw Object.assign(Error(diagnostic(node ? position(source,node) : {file:source.file}, message)), {rule:context.partial ? 'A3' : 'A1'});
  };
  function complete() {
    if (destination && !destination.length) invalid(header, 'Completa el contenido de ' + toString(header) + '.');
    if (section === 'ejemplos' && !example.resultado) invalid(header, 'Falta ### Resultado para ' + example.id);
    const answer = contract.answers[section];
    if (answer && !result[answer[1]]) invalid(header, `Falta ### ${answer[0]} en ## ${name(section)}.`);
  }
  for (const node of markdown(body).children) {
    if (node.type !== 'heading') {
      if (!destination) invalid(node, context.partial ? 'Escribe solo las secciones que redefines, cada una con su encabezado ##.' : contract.start);
      destination.push(readBlock(node,source,{...context,exampleTitle:example?.titulo ?? 'Ejemplo '+result.ejemplos.length,
        example:destination === example?.contenido ? example.id : undefined,onTry(language,at) {
        if (destination !== example?.contenido || ++tries > 1) invalid(node,'Usa probar una sola vez en el contenido de cada ejemplo.');
        context.onTry?.(language,at);
        return example.id;
      }}));
      continue;
    }
    const title = context.literal ? body.slice(node.position.start.offset,node.position.end.offset).replace(/^#+ +/,'').trim()
      : node.children.length === 1 && node.children[0].type === 'text' ? toString(node).trim() : '';
    const label = context.literal && /^Resultado · (.+)$/.exec(title)?.[1];
    if (node.depth === 3 && (title === 'Resultado' || label) && section === 'ejemplos' && !example.resultado) {
      if (!destination.length) invalid(node,'Escribe el contenido de Ejemplo antes del resultado.');
      if (label) example.resultLabel=label;
      destination = example.resultado = [];
      header = node;
      continue;
    }
    const answer = contract.answers[section];
    if (node.depth === 3 && answer && title === answer[0] && !result[answer[1]]) {
      if (!destination.length) invalid(node,`Escribe el contenido de ${name(section)} antes de ### ${answer[0]}.`);
      destination = result[answer[1]] = [];
      header = node;
      continue;
    }
    complete();
    if (node.depth === 2 && generated.has(title)) invalid(node,`Quita ## ${title}: la genera el sistema a partir de los conceptos.`);
    const match = /^Ejemplo(?: \[([a-z0-9-]+)\])?(?: · (.+))?$/.exec(title);
    const comparison = !context.literal && /^Si vienes de \S.*$/.test(title);
    const next = contract.headings.get(match ? 'Ejemplo' : comparison ? 'Si vienes de…' : title);
    if (node.depth !== 2 || !next || order.indexOf(next) < order.indexOf(section) || (next !== 'ejemplos' && result[next])) {
      invalid(node,'Encabezado desconocido, repetido o fuera de orden. Revisa «' + title + '».');
    }
    header = node;
    section = next;
    if (match) {
      const key = match[1] ?? 'ejemplo';
      if (!segment.test(key) || keys.has(key) || (keys.size && (!match[1] || implicit))) {
        invalid(node,'Asigna a cada Ejemplo una clave única entre corchetes.');
      }
      keys.add(key);
      tries = 0;
      const item = {id:id+'/'+key,...(match[2] && {titulo:match[2]}),contenido:[]};
      example = item;
      implicit = !match[1];
      destination = item.contenido;
      result.ejemplos.push(item);
    } else if (comparison) {
      result.comparacion = {titulo:title, contenido:[]};
      destination = result.comparacion.contenido;
    } else destination = result[next] = [];
  }
  complete();
  const [first,message] = contract.first;
  // Un montaje solo trae las secciones que redefine. El resto se hereda de la ficha compartida.
  if (context.partial) {
    if (result[first] && result[first][0].tipo !== 'texto') invalid(header,message);
    return result;
  }
  for (const key of contract.required) if (!result[key]?.length) invalid(header,'Falta ## ' + name(key) + '.');
  if (result[first][0].tipo !== 'texto') invalid(header,message);
  return result;
}
