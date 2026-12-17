import {readFile,writeFile,mkdir,mkdtemp,rename,rm,lstat} from 'node:fs/promises';
import {join,resolve,dirname} from 'node:path';
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {stringify} from 'yaml';
import {adapters,courseModel} from './courses.mjs';
import {readContent} from './validate.mjs';
import {legacy} from '../../src/content/legacy/index.ts';
import {segment} from './read.mjs';

const repo=fileURLToPath(new URL('../../',import.meta.url));
const yaml=data=>stringify(data,{lineWidth:0}).trimEnd();
const header=meta=>'---\n'+yaml(meta)+'\n---\n';
// Un resultado como «1.» es texto, aunque Markdown lo interprete como lista.
const prose=value=>value.replace(/^(\d{1,9})([.)])(?=\s|$)/,'$1\\$2')
  .replace(/^([#>*+-])/,'\\$1').replace(/<(?=[a-zA-Z/])/g,'\\<');
function fence(language,text) {
  const boundary='`'.repeat(Math.max(3,...Array.from(text.matchAll(/`+/g),match=>match[0].length+1)));
  return boundary+language+'\n'+text+'\n'+boundary;
}

export async function archive(tool) {
  if (!adapters.has(tool)) throw Error('No hay adaptador para '+tool);
  const path=join(repo,'specs/archivo',tool+'.md.gz');
  try {return gunzipSync(await readFile(path)).toString('utf8');}
  catch (error) {
    if (error.code!=='ENOENT') throw error;
    return readFile(join(repo,'specs',tool+'.md'),'utf8');
  }
}

function visual({tipo,datos},course) {
  if (tipo==='hoja') {
    const first=datos.rows[0].cells[0].ref, last=datos.rows.at(-1).cells.at(-1).ref;
    return fence(tipo,yaml({datos:course.resource,pestana:datos.sheet,mostrar:first+':'+last,
      seleccionar:datos.selection,descripcion:datos.description}));
  }
  if (tipo==='grafica') {
    return fence(tipo,yaml({tipo:'barras',titulo:datos.title,valores:datos.bars.map(bar=>[bar.label,bar.value])}));
  }
  throw Error('Falta representación para el bloque '+tipo);
}

function authorNote({meta,body},group,order,course) {
  const titulo=meta.label==='Definición'?group.label:meta.label;
  const parts=[header({titulo,orden:order,busqueda:meta.keywords,plantilla:'curso'}).trimEnd(),'## Explicación',prose(meta.description)];
  for (const example of body.examples) {
    const key=example.id.split('/').at(-1);
    parts.push(`## Ejemplo [${key}] · ${example.title}`);
    if (example.instructions) parts.push(prose(example.instructions));
    if (example.code) {
      const alias=Object.entries(course.legacyLanguages ?? {}).find(([,name])=>name===example.language);
      const language=alias?.[0] ?? example.language ?? course.language;
      parts.push(fence(language+(example.external?'':' probar'),example.code));
    }
    if (example.steps) parts.push(example.steps.map((step,i)=>(i+1)+'. '+prose(step)).join('\n'));
    if (example.hint) parts.push(prose(example.hint));
    for (const block of example.blocks ?? []) parts.push(visual(block,course));
    const label=example.resultLabel==='Ver resultado esperado'?'':' · '+example.resultLabel;
    const output=example.textOutput;
    parts.push('### Resultado'+label,course.implicitLanguage || output.includes('\n') || output.trim()!==output
      ?fence('text',output):prose(output));
  }
  parts.push('## Para recordar',prose(body.remember));
  if (body.note) parts.push('## Nota',prose(body.note));
  return parts.join('\n\n')+'\n';
}

export function differences(a,b,path='',out=[]) {
  if (a===b) return out;
  if (ArrayBuffer.isView(a) && ArrayBuffer.isView(b)) {
    if (!Buffer.from(a).equals(Buffer.from(b))) out.push(path+' · bytes distintos');
  } else if (a && b && typeof a==='object' && typeof b==='object' && Array.isArray(a)===Array.isArray(b)) {
    const label = a.meta?.id ?? path;
    for (const key of new Set([...Object.keys(a),...Object.keys(b)])) {
      differences(a[key],b[key],label+'.'+key,out);
    }
  } else out.push(path+' · '+JSON.stringify(a)?.slice(0,60)+' → '+JSON.stringify(b)?.slice(0,60));
  return out;
}

function withoutCourse(course) {
  const groups=new Map(legacy.groups);
  groups.delete(course.key);
  return {...legacy,groups,supplements:legacy.supplements.filter(s=>!s.group.startsWith(course.key+'/')),
    concepts:legacy.concepts.filter(c=>!c.id.startsWith(course.key+'/'))};
}

async function save(root,path,text) {
  await mkdir(dirname(join(root,path)),{recursive:true});
  await writeFile(join(root,path),text,{flag:'wx'});
}

export async function rehearse(tool,{root,group}) {
  const course=adapters.get(tool);
  const text=(await archive(tool)).replaceAll('\r\n','\n');
  const original=await course.parse(text);
  const groups=original.groups.filter(item=>!group || item.key===group);
  if (!groups.length) throw Error('Grupo desconocido en '+tool);
  const before={...original,groups};
  const first=text.indexOf('\n## '+original.groups[0].label+'\n');
  const end=text.lastIndexOf('\n## Fuentes\n');
  if (first<0 || end<first) throw Error('No se pueden separar los recursos de '+tool);
  const notice=`> Las fichas se editan en [content/${course.key}](../content/${course.key}). Este archivo conserva los datos y las fuentes de la versión 1.\n\n`;
  const assets=notice+text.slice(0,first)+text.slice(end);
  await save(root,'specs/'+tool+'.md',assets);
  const base='content/'+course.key;
  await save(root,base+'/_technology.md',header({titulo:course.label,orden:course.order}));
  for (const section of groups) {
    if (!segment.test(section.key)) throw Error('Grupo inválido en '+tool);
    const folder=base+'/'+section.key;
    await save(root,folder+'/_group.md',header({titulo:section.label,orden:(original.groups.indexOf(section)+1)*10}));
    for (const [i,note] of section.children.entries()) {
      const key=note.meta.id.split('/').at(-1);
      if (!segment.test(key)) throw Error('ID inválido en '+note.meta.id);
      await save(root,folder+'/'+key+'.md',authorNote(note,section,(i+1)*10,course));
    }
  }
  const read=async()=>{
    const content=await readContent(join(root,'content'),{legacy:withoutCourse(course),activeCourses:[tool],partial:Boolean(group)});
    if (content.errors.length) throw Error(content.errors.length+' errores. '+content.errors.slice(0,5).join('\n'));
    return courseModel(content.defs.courses.get(course.key),content);
  };
  const after=await read();
  return {before,after,changes:differences(before,after),read};
}

if (import.meta.main) {
  const {values:{tool,group,'dry-run':dry}}=parseArgs({options:{tool:{type:'string'},group:{type:'string'},'dry-run':{type:'boolean'}}});
  if (!dry || !adapters.has(tool)) throw Error('Indica --dry-run --tool '+[...adapters.keys()].join('|')+' [--group clave]');
  const dir=join(repo,'tmp/content-migration');
  await mkdir(dir,{recursive:true});
  const root=await mkdtemp(join(dir,tool+'-'));
  const {after,changes}=await rehearse(tool,{group,root});
  const destination=join(dir,tool);
  await save(root,'.ensayo',tool);
  if (await lstat(destination).catch(error=>{if (error.code!=='ENOENT') throw error;})) {
    if (await readFile(join(destination,'.ensayo'),'utf8')!==tool) throw Error('Carpeta de ensayo ajena.');
    await rm(destination,{recursive:true});
  }
  await rename(root,destination);
  console.log(`${tool} · ${after.groups.length} grupos · ${after.groups.flatMap(g=>g.children).length} fichas · ${changes.length} diferencias · tmp/content-migration/${tool}`);
  if (changes.length) {console.error(changes[0]);process.exitCode=1;}
}
