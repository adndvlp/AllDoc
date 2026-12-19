import {createHash} from 'node:crypto';
import {copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {ordinal} from './read.mjs';
import {adapters} from './courses.mjs';

export const manifest = 'src/content/generated/files.json';
const transaction = 'tmp/content-transaction';
export const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const managed = [
  /^src\/content\/generated\/(catalog|keywords|block-views|practice|starters)\.ts$/,
  /^src\/content\/notes\/v1\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\.ts$/,
  // Fichas compartidas, por familia: content/_compartidas/<familia>/<ficha>.md.
  /^src\/content\/notes\/v1\/compartidas\/[a-z0-9-]+\.ts$/,
  /^docs\/[a-z0-9-]+\/(?:index|[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+)\.mdx$/,
  // La definición de un grupo SQL tiene el ID del grupo: con capa didáctica (G7), su página es docs/<área>/sql/<grupo>.mdx.
  /^docs\/[a-z0-9-]+\/sql\/[a-z0-9-]+\.mdx$/,
];
// Solo se permiten archivos de compatibilidad de herramientas registradas.
for (const {tool,dataset,dataExtension,downloads=[]} of adapters.values()) {
  managed.push(new RegExp('^src/content/notes/'+tool+'/[a-z0-9-]+\\.ts$'));
  managed.push(new RegExp('^src/content/'+tool+'-(curriculum|search-keywords)\\.ts$'));
  const fixed = new Set(downloads.map(name=>'static/practice/'+tool+'/'+name));
  if (dataset) {
    fixed.add('src/practice/datasets/rows/'+dataset+'.ts');
    fixed.add('static/practice/'+tool+'/datos.'+dataExtension);
  }
  managed.push({test:path=>fixed.has(path)});
}

export function stable(value) {
  return JSON.stringify(value, (_, item) => item && typeof item === 'object' && !Array.isArray(item)
    ? Object.fromEntries(Object.keys(item).sort().map(key => [key,item[key]])) : item, 2);
}

export function withManifest(outputs) {
  const sorted = new Map([...outputs].sort(([a],[b]) => ordinal(a,b)));
  const files = Array.from(sorted, ([path,bytes]) => ({path,sha256:hash(bytes)}));
  sorted.set(manifest,stable({version:1,files}) + '\n');
  return sorted;
}

export function permitted(path) {
  if (typeof path !== 'string' || !managed.some(pattern => pattern.test(path))) throw Error('Ruta no administrada: ' + path);
}

function inspect(root, path) {
  let absolute = root;
  let entry;
  for (const name of path.split('/')) {
    absolute = join(absolute,name);
    entry = lstatSync(absolute,{throwIfNoEntry:false});
    if (!entry) return undefined;
    if (entry.isSymbolicLink()) throw Error('Ruta con enlace simbólico: ' + path);
  }
  return entry;
}

function changes(plan, root, checkOnly, transfer) {
  for (const path of plan.keys()) if (path !== manifest) permitted(path);
  if (!plan.has(manifest)) throw Error('Falta el manifiesto de la generación.');
  const entries = new Map(plan);
  entries.delete(manifest);
  if (plan.get(manifest)!==withManifest(entries).get(manifest)) throw Error('El plan no coincide con el manifiesto.');
  for (const path of transfer?.keys() ?? []) {
    if (!plan.has(path) || !inspect(root,path)?.isFile()) throw Error('Transferencia incompleta: '+path);
  }
  const found = inspect(root,manifest);
  const previous = found ? JSON.parse(readFileSync(join(root,manifest),'utf8')) : {version:1,files:[]};
  if (previous.version !== 1 || !Array.isArray(previous.files)) throw Error('Manifiesto de contenido inválido.');
  const before = new Map();
  for (const {path,sha256} of previous.files) {
    permitted(path);
    if (before.has(path) || !/^[a-f0-9]{64}$/.test(sha256)) throw Error('Manifiesto inválido en ' + path);
    before.set(path,sha256);
  }
  const updates = [];
  const paths = [...new Set([...before.keys(),...plan.keys()])].filter(p => p !== manifest).sort(ordinal);
  for (const path of [...paths,manifest]) {
    const entry = inspect(root,path);
    if (entry && !entry.isFile()) throw Error('Se esperaba un archivo en ' + path);
    const current = entry && hash(readFileSync(join(root,path)));
    if (entry && path !== manifest && !checkOnly) {
      const expected = before.get(path) ?? transfer?.get(path);
      if (!expected) throw Error('Archivo ajeno a la generación: ' + path);
      if (expected !== current) throw Error('Archivo administrado modificado: ' + path);
    }
    const expected = plan.has(path) ? hash(plan.get(path)) : undefined;
    if (expected !== current) updates.push({path,existed:Boolean(entry)});
  }
  return updates;
}

function recover(root) {
  const dir = join(root,transaction);
  if (!inspect(root,transaction)) return;
  if (inspect(root,transaction+'/journal.json') && !inspect(root,transaction+'/complete')) {
    const journal = JSON.parse(readFileSync(join(dir,'journal.json'),'utf8'));
    for (let index = journal.length - 1; index >= 0; index--) {
      const {path,existed} = journal[index];
      if (path !== manifest) permitted(path);
      inspect(root,path);
      const target = join(root,path);
      if (existed) {
        if (!inspect(root,transaction+'/backup/'+index)?.isFile()) throw Error('Falta la copia de ' + path);
        copyFileSync(join(dir,'backup',String(index)),join(dir,'restore'));
        renameSync(join(dir,'restore'),target);
      } else rmSync(target,{force:true});
    }
  }
  rmSync(dir,{recursive:true,force:true});
}

export async function check(plan, root = '.') {
  if (inspect(root,transaction)) return ['Generación interrumpida. Ejecuta npm run content:generate.'];
  return changes(plan,root,true).map(({path}) => path);
}

function acquire(root) {
  inspect(root,'tmp/content.lock');
  mkdirSync(join(root,'tmp'),{recursive:true});
  const lock = join(root,'tmp/content.lock');
  if (existsSync(lock)) {
    const pid = Number(readFileSync(lock,'utf8'));
    if (Number.isSafeInteger(pid) && pid > 0) {
      try { process.kill(pid,0); throw Error('Hay otra generación en curso.'); }
      catch (error) { if (error.code !== 'ESRCH') throw error; }
      rmSync(lock);
    }
  }
  writeFileSync(lock,String(process.pid),{flag:'wx'});
  return () => rmSync(lock,{force:true});
}

export async function apply(plan, root = '.', {afterWrite, transfer} = {}) {
  const unlock = acquire(root);
  const dir = join(root,transaction);
  try {
    recover(root);
    const updates = changes(plan,root,false,transfer);
    if (!updates.length) return 0;
    mkdirSync(join(dir,'backup'),{recursive:true});
    updates.forEach(({path,existed},i) => {
      if (existed) copyFileSync(join(root,path),join(dir,'backup',String(i)));
      if (plan.has(path)) writeFileSync(join(dir,String(i)),plan.get(path));
    });
    writeFileSync(join(dir,'journal.tmp'),JSON.stringify(updates));
    renameSync(join(dir,'journal.tmp'),join(dir,'journal.json'));
    try {
      updates.forEach(({path},i) => {
        const target = join(root,path);
        if (plan.has(path)) {
          mkdirSync(dirname(target),{recursive:true});
          renameSync(join(dir,String(i)),target);
        } else rmSync(target);
        afterWrite?.(path);
      });
      writeFileSync(join(dir,'complete'),'ok');
    } finally {
      recover(root);
    }
    return updates.length;
  } finally {
    unlock();
  }
}
