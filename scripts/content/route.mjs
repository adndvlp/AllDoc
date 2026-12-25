// Fichas compartidas montables y ruta completa de cada tecnología (specs/contenido/07-didactica.md §5).
import {diagnostic} from './read.mjs';

const sections = ['objetivo','proposito','idea','definicion','comprueba','respuesta','error','nota','recordar','ejercicio','solucion'];
// Claves de los bloques que no son texto para el lector.
const hidden = new Set(['type','tipo','language','href','probar','exampleId','exampleTitle','practiceCode','start','percent']);
const keyOf = example => example.id.slice(example.id.lastIndexOf('/') + 1);

// Localiza la primera aparición de una expresión en el Markdown de una ficha.
export function locate(source, expression) {
  const match = new RegExp(expression.source, expression.flags.replace('g', '')).exec(source.body ?? '');
  if (!match) return {file: source.file};
  const before = source.body.slice(0, match.index);
  return {file: source.file, line: before.split('\n').length + source.offset, column: match.index - before.lastIndexOf('\n')};
}

// Un montaje sustituye las secciones que escribe y, en los ejemplos, el de la misma clave. El resto se hereda.
export function mount(shared, partial, id, meta, source) {
  const body = structuredClone(shared);
  body.id = id;
  if (meta.titulo !== undefined) body.titulo = meta.titulo.trim();
  // Cada tecnología puede enlazar su propia documentación oficial.
  if (meta.referencia !== undefined) body.referencia = meta.referencia;
  for (const key of sections) if (partial[key]) body[key] = partial[key];
  if (partial.comparacion) body.comparacion = partial.comparacion;
  const own = new Map(partial.ejemplos.map(example => [keyOf(example), example]));
  body.ejemplos = shared.ejemplos.map(example => {
    const key = keyOf(example);
    const next = own.get(key) ?? example;
    own.delete(key);
    return {...structuredClone(next), id: id + '/' + key};
  });
  for (const key of own.keys()) {
    const heading = new RegExp('^## Ejemplo' + (key === 'ejemplo' ? '' : ' \\[' + key + '\\]'), 'm');
    throw Object.assign(Error(diagnostic(locate(source, heading), `La ficha compartida ${meta.monta} no tiene ## Ejemplo [${key}]. Redefine un ejemplo que exista.`)), {rule: 'A3'});
  }
  body.anticipa = [...new Set([...shared.anticipa, ...(meta.anticipa ?? [])])];
  return body;
}

// Un bloque puede exportar lectura(datos, ruta) para decir qué texto es contenido y cuál es solo disposición.
// Con ruta, deja fuera lo que la aplicación dibujada enseña siempre: verlo en la maqueta no es usarlo.
export function strings(value, out, blocks, ruta = false) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const item of value) strings(item, out, blocks, ruta);
  else if (value && typeof value === 'object') {
    const reader = typeof value.tipo === 'string' && 'datos' in value ? blocks?.get(value.tipo)?.lectura : undefined;
    if (reader) out.push(...reader(value.datos, ruta));
    else for (const [key, item] of Object.entries(value)) if (!hidden.has(key)) strings(item, out, blocks, ruta);
  }
  return out;
}

// Texto que lee quien sigue la ruta. La comparación con otras herramientas es opcional y no cuenta.
export function noteText(note, blocks) {
  const out = [note.titulo];
  for (const key of sections) strings(note[key], out, blocks, true);
  for (const example of note.ejemplos) strings([example.titulo, example.contenido, example.resultado], out, blocks, true);
  return out.join('\n');
}

const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const word = /[\p{L}\p{N}_]/u;
export const plain = term => !/\p{Lu}/u.test(term) && /^[\p{L}\p{N} -]+$/u.test(term);
// Las formas en minúsculas valen como palabra completa sin distinguir mayúsculas. Las demás se buscan exactas.
export function pattern(term) {
  const before = word.test(term[0]) ? '(?<![\\p{L}\\p{N}_])' : '';
  const after = word.test(term.at(-1)) ? '(?![\\p{L}\\p{N}_])' : '';
  return new RegExp(before + escape(term).replaceAll(' ', '\\s+') + after, plain(term) ? 'giu' : 'gu');
}
export const normal = term => plain(term) ? term.toLocaleLowerCase('es') : term;

/**
 * Comprueba cada ruta y devuelve los datos de «Antes de empezar» por documento.
 * technologies: [{file, supone, entries:[{docId, href, titulo, note, source, where, group, orden}]}] en orden de lectura.
 * library: fichas compartidas por clave familia/ficha. packages: conocimientos supuestos por identificador.
 * rules asigna a cada error su regla de la auditoría: A3 si la ruta no está completa y A4 si el orden falla.
 */
export function routes({technologies, library, packages, blocks}) {
  const errors = [];
  const rules = new Map();
  const fail = (rule, at, message) => {
    const text = diagnostic(at, message);
    errors.push(text);
    rules.set(text, rule);
  };
  const pages = new Map();
  const patterns = new Map();
  const find = term => patterns.get(term) ?? patterns.set(term, pattern(term)).get(term);
  for (const {file, supone, entries} of technologies) {
    const taught = new Map(), owner = new Map();
    entries.forEach((entry, i) => {
      const {ensena, terminos} = entry.note;
      if (taught.has(ensena)) {
        fail('A3', entry.where('ensena'), `El concepto «${ensena}» ya se enseña en ${entries[taught.get(ensena)].docId}. Cada concepto se enseña una sola vez por ruta.`);
      } else taught.set(ensena, i);
      for (const term of terminos) {
        const key = normal(term);
        const other = owner.get(key);
        if (other !== undefined && other !== i) {
          fail('A3', entry.where('terminos'), `El término «${term}» ya pertenece a «${entries[other].note.ensena}» en esta ruta. Usa una forma propia.`);
        } else owner.set(key, i);
      }
    });
    // Las formas de la ruta tienen prioridad. Después, las del paquete supuesto y las fichas compartidas sin montar.
    const candidates = [...owner].map(([key, i]) => ({term: entries[i].note.terminos.find(t => normal(t) === key), concept: i}));
    for (const [id, item] of packages) {
      for (const term of item.terminos) if (!owner.has(normal(term))) candidates.push({term, package: id});
    }
    const known = new Set(supone.flatMap(id => packages.get(id).terminos.map(normal)));
    for (const [key, item] of library) {
      if (taught.has(item.body.ensena)) continue;
      for (const term of item.body.terminos) if (!owner.has(normal(term)) && !known.has(normal(term))) candidates.push({term, library: key});
    }
    const uses = entries.map((entry, i) => {
      let text = noteText(entry.note, blocks);
      for (const term of entry.note.terminos) text = text.replace(find(term), ' ');
      const found = new Map();
      const reported = new Set();
      for (const candidate of candidates) {
        const expression = find(candidate.term);
        expression.lastIndex = 0;
        if (!expression.test(text)) continue;
        const at = locate(entry.source, expression);
        if (candidate.concept !== undefined) {
          if (candidate.concept !== i && !found.has(candidate.concept)) found.set(candidate.concept, {term: candidate.term, at});
        } else if (candidate.package && supone.includes(candidate.package)) {
          continue;
        } else if (!reported.has(candidate.package ?? candidate.library)) {
          reported.add(candidate.package ?? candidate.library);
          const shared = candidate.library ?? [...library].find(([, item]) => item.body.terminos.some(t => normal(t) === normal(candidate.term)))?.[0];
          fail('A3', at, shared
            ? `Usas «${candidate.term}», pero ninguna ficha anterior de esta ruta lo enseña. Añade un archivo con monta: ${shared} en content/${entry.group} con un orden menor que ${entry.orden}.`
            : `Usas «${candidate.term}», pero ninguna ficha anterior de esta ruta lo enseña. Enséñalo antes o, si esta tecnología da por sabidas las «${packages.get(candidate.package).titulo}», declara supone: ${candidate.package} en ${file.file}.`);
        }
      }
      return found;
    });
    // Una mención declarada en anticipa es un aviso para el lector, no una dependencia.
    const edges = uses.map((found, i) => new Map([...found].filter(([j]) => !(j > i && entries[i].note.anticipa.includes(entries[j].note.ensena)))));
    const reach = (from, to, seen = new Set()) => {
      if (from === to) return [to];
      if (seen.has(from)) return undefined;
      seen.add(from);
      for (const next of edges[from].keys()) {
        const path = reach(next, to, seen);
        if (path) return [from, ...path];
      }
    };
    const cycles = new Set();
    edges.forEach((found, i) => {
      for (const [j, {term, at}] of found) {
        if (j < i) continue;
        const back = reach(j, i);
        if (back) {
          const path = [i, ...back];
          const key = [...new Set(path)].sort().join();
          if (!cycles.has(key)) {
            cycles.add(key);
            fail('A3', at, `Rompe el ciclo ${path.map(k => entries[k].note.ensena).join(' → ')}: cada ficha usa la otra. Enseña un concepto sin el otro o fusiónalos.`);
          }
        } else {
          fail('A4', at, `Usas «${term}» antes de enseñarlo: se enseña en una ficha posterior, ${entries[j].docId}. Muévela antes o declara anticipa: [${entries[j].note.ensena}].`);
        }
      }
    });
    const assumed = supone.map(id => packages.get(id).titulo);
    entries.forEach((entry, i) => {
      const link = j => ({titulo: entries[j].titulo, href: entries[j].href});
      const order = [...uses[i].keys()].sort((a, b) => a - b);
      pages.set(entry.docId, {
        antes: order.filter(j => j < i).map(link),
        supone: assumed,
        anticipa: order.filter(j => j > i && !edges[i].has(j)).map(link),
      });
    });
  }
  return {errors, pages, rules};
}
