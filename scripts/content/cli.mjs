import {spawn} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {join,resolve} from 'node:path';
import {readContent} from './validate.mjs';
import {apply,check,outputs} from './generate.mjs';
import {hash} from './files.mjs';

export async function run(args=process.argv.slice(2),tool) {
  const {positionals,values} = parseArgs({args,allowPositionals:true, options:{
    root:{type:'string',default:'.'},transfer:{type:'string'},'solo-lectura':{type:'boolean'},
  }});
  const [command,query] = positionals;
  // review es el nombre anterior de audit y se conserva como alias.
  const audit=command==='audit' || command==='review';
  const queryCommand=command==='list' || audit;
  if (positionals.length > (queryCommand?2:1) || (!queryCommand && !['validate','generate','check','preview'].includes(command))) {
    throw Error('Elige validate, generate, check, preview, list o audit. Para list y audit puedes indicar área, tecnología, tecnología/grupo o, en audit, una ficha.');
  }
  const root = resolve(values.root);
  const readOnly=values['solo-lectura'];
  if (readOnly && command!=='preview') throw Error('Usa --solo-lectura con content:preview.');
  if (values.transfer && command !== 'generate') throw Error('La transferencia requiere generate.');
  const content = await readContent(join(root,'content'));
  // La auditoría informa de los errores de validación con su regla en lugar de detenerse en ellos.
  if (audit) {
    const {auditContent}=await import('./audit.mjs');
    const result=auditContent(content,query);
    console.log(result.report);
    if (result.errors.length) process.exitCode=1;
    return;
  }
  for (const warning of content.warnings) console.warn('Aviso · ' + warning);
  if (content.errors.length) throw Error(content.errors.join('\n'));
  if (queryCommand) {
    const {listContent}=await import('./list.mjs');
    console.log(listContent(content,query));
    return;
  }
  const {areas,technologies,groups,notes} = content.catalog;
  const summary=(list,label,plural=label+'s')=>list.length+' '+(list.length===1?label:plural);
  console.log(['Markdown v1',summary(areas,'área nueva','áreas nuevas'),summary(technologies,'tecnología'),
    summary(groups,'grupo'),summary(notes,'ficha')].join(' · ')+'.');
  if (tool) {
    const adapter=[...content.defs.courses.values()].find(course=>course.tool===tool);
    if (!adapter) throw Error('Falta un adaptador para '+tool);
    const count=notes.filter(n=>n.id.startsWith(adapter.key+'/')).length;
    if (!count) throw Error('No se encontró '+tool+' en el catálogo Markdown.');
    console.log(tool+' · '+count+' fichas en content/');
  }
  if (command === 'validate') return;
  const files = outputs(content, content.defs);
  if (command === 'check') {
    const diff = await check(files, root);
    if (diff.length) throw Error('Salidas pendientes de npm run content:generate\n'+diff.join('\n'));
    console.log(files.size + ' archivos verificados.');
    return;
  }
  const moved = values.transfer && await (await import('./transfer.mjs')).transferFor(content,values.transfer);
  // Una capa didáctica (G7) recibe la página que escribía el generador de su curso, solo si sigue intacta.
  const handover = new Map();
  for (const {path,text} of content.layers.flatMap(layer => layer.legacy)) {
    const file = join(root,path);
    if (existsSync(file) && hash(readFileSync(file)) === hash(text)) handover.set(path,hash(text));
  }
  const transfer = moved || handover.size ? new Map([...handover,...(moved || [])]) : undefined;
  const count = await apply(files,root,{transfer});
  console.log(count + ' archivos actualizados.');
  if (command === 'preview') {
    if (readOnly) console.log('Vista de lectura sin editor. Para practicar usa npm run content:preview.');
    const child = readOnly
      ? spawn(process.execPath,[join(root,'node_modules/@docusaurus/core/bin/docusaurus.mjs'),
        'start','--host','127.0.0.1','--port','3000','--no-open'],
        {stdio:'inherit',cwd:root,env:{...process.env,ALLDOC_READ_ONLY:'1'}})
      : spawn('npm',['start'],{stdio:'inherit',cwd:root});
    const stop=()=>child.kill('SIGTERM');
    process.once('SIGTERM',stop);
    process.once('SIGINT',stop);
    await new Promise((done,fail)=>{
      child.once('error',fail);
      child.once('exit',(code,signal)=>{
        process.exitCode=code ?? (signal==='SIGINT'||signal==='SIGTERM' ? 0 : 1);
        done();
      });
    }).finally(()=>{
      process.off('SIGTERM',stop);
      process.off('SIGINT',stop);
    });
  }
}

if (import.meta.main) run().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
