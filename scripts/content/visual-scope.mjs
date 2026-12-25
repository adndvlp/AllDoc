// Elige las fichas que revisa el navegador tras publicar en checkpoints (specs/contenido/07-didactica.md §9, paso 5).
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {readContent} from './validate.mjs';

// Archivos que pueden cambiar el aspecto o la práctica de cualquier ficha. Las fichas generadas no cuentan: salen de content/.
const presentation = [
  /^src\/(?!content\/(?:notes|generated)\/)/, /^static\/(?!practice\/)/, /^scripts\/content\//,
  /^scripts\/(?:serve-with-runtime|build-practice-runtime)\.mjs$/,
  /^(?:docusaurus\.config|playwright\.config|sidebars)\.ts$/, /^package-lock\.json$/,
  /^tests\/ui\/content-review\.spec\.ts$/, /^\.github\/workflows\/content-review\.yml$/,
];
const saved = /^content\/(.+)\/_salidas\.json$/;

/** Fichas con el contrato desde cero. Las que conservan la plantilla del curso se revisan cuando se reescriben. */
export function rewritten({tree, bodies, library, outputs}) {
  const tools = new Set([...outputs.values()].map(item => saved.exec(item.file)[1]));
  return tree.files.filter(file => file.kind === 'note' && file.meta.plantilla !== 'curso').map(file => {
    // Un montaje sin cambios muestra la ficha compartida con su propio identificador.
    const note = bodies.get(file.id) ?? library.get(file.meta.monta).body;
    const tool = file.id.split('/').slice(0, 2).join('/');
    return {
      id: file.id, titulo: note.titulo, nota: note.id, ejemplos: note.ejemplos.map(example => example.id),
      practica: tools.has(tool) ? note.ejemplos.filter(example => outputs.has(example.id))
        .map(({id}) => ({id, codigo: outputs.get(id).codigo, salida: outputs.get(id).salida})) : null,
      fuentes: [file.file, ...(file.meta.monta ? [library.get(file.meta.monta).file.file] : [])],
    };
  });
}

/** Archivos cambiados desde la última revisión aprobada. previous devuelve el texto anterior de un archivo. */
export function visualScope(notes, changed, previous = () => undefined) {
  if (!changed) return {motivo: 'No hay una revisión anterior aprobada: se revisan todas las fichas reescritas.', fichas: notes};
  const cause = changed.find(file => presentation.some(rule => rule.test(file)));
  if (cause) return {motivo: 'Cambió ' + cause + ', que afecta a todas las fichas reescritas.', fichas: notes};
  const files = new Set(changed);
  const outdated = new Set();
  for (const file of changed) {
    const tool = saved.exec(file)?.[1];
    if (!tool) continue;
    const before = JSON.parse(previous(file) ?? '{"salidas":{}}').salidas;
    for (const {id, practica} of notes) for (const example of practica ?? []) {
      if (!example.id.startsWith(tool + '/')) continue;
      const item = before[example.id.slice(tool.length + 1)];
      if (item?.codigo !== example.codigo || item?.salida !== example.salida) outdated.add(id);
    }
  }
  const fichas = notes.filter(note => outdated.has(note.id) || note.fuentes.some(file => files.has(file)));
  return {motivo: fichas.length ? 'Fichas que cambiaron desde la última revisión aprobada.' : 'Ninguna ficha reescrita cambió.', fichas};
}

const git = (...args) => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore']});

// Uso: visual-scope.mjs <salida.json> [commit de la última revisión aprobada]
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [target, base] = process.argv.slice(2);
  if (!target) throw Error('Indica el archivo donde guardar la lista de fichas.');
  const content = await readContent('content');
  if (content.errors.length) throw Error(content.errors.join('\n'));
  let changed;
  if (base) {
    try {changed = git('diff', '--name-only', '-z', base, 'HEAD').split('\0').filter(Boolean);}
    catch {console.log('El commit ' + base + ' ya no está disponible.');}
  }
  const show = file => {try {return git('show', base + ':' + file);} catch {return undefined;}};
  const {motivo, fichas} = visualScope(rewritten(content), changed, show);
  writeFileSync(target, JSON.stringify({motivo, fichas}, null, 2) + '\n');
  const groups = Map.groupBy(fichas, note => note.id.split('/').slice(0, -1).join('/'));
  console.log(motivo + '\n\nFichas por revisar en celular y laptop: ' + fichas.length + '\n');
  for (const [group, notes] of groups) console.log('- ' + group + ': ' + notes.length);
}
