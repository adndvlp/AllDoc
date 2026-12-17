import {composeCatalog} from '../../src/content/compose.ts';
import {reviewContent} from './review.mjs';

function suggest(file,entries,previous=0) {
  const last=entries.reduce((order,entry)=>Math.max(order,entry.orden),previous*10);
  if (last===Number.MAX_SAFE_INTEGER) return 'Reordena los archivos para dejar espacio al final.';
  return file+' · orden: '+Math.min(last+10,Number.MAX_SAFE_INTEGER);
}

// Usa el árbol de trabajo para no recomendar un orden que acaba de ocuparse.
export function listContent(content,query='',mode='list') {
  if (mode==='review' && !query) return reviewContent(content);
  const {legacy,catalog,defs,practice}=content;
  const published=composeCatalog(legacy,catalog);
  const tools=[];
  const available=new Set(catalog.technologies.map(tool=>tool.areaId+'/'+tool.id));
  for (const area of published.catalog) {
    const items=area.items.flatMap(item=>item.kind==='topic'?[item]:item.items);
    for (const topic of items) {
      const key=area.id+'/'+topic.id;
      if (!topic.sharedFrom && (legacy.groups.has(key) || available.has(key))) tools.push({key,topic});
    }
  }
  const describe=({key,topic})=>key+' · '+topic.label;
  if (!query) return [
    'Área nueva en content/ · '+suggest('_area.md',catalog.areas,legacy.areas.length),
    ...published.catalog.flatMap(area=>[
      area.id+' · '+area.title,
      ...tools.filter(tool=>tool.topic.areaId===area.id).map(describe),
    ]),
  ].join('\n');
  const parts=query.replace(/^content\//,'').replace(/\/$/,'').split('/');
  const area=parts.length===1 && published.catalog.find(area=>area.id===parts[0]);
  if (area) {
    if (mode==='review') return reviewContent(content,area.id);
    const count=legacy.areas.find(original=>original.id===area.id)?.items.length ?? 0;
    const newTools=catalog.technologies.filter(tool=>tool.areaId===area.id && !tool.slot);
    return [
      'Tecnología nueva en content/'+area.id+'/ · '+suggest('_technology.md',newTools,count),
      ...tools.filter(tool=>tool.topic.areaId===area.id).map(describe),
    ].join('\n');
  }
  const exact=tools.filter(({key})=>key===parts.slice(0,2).join('/'));
  const matches=exact.length?exact:tools.filter(({topic})=>topic.id===parts[0]);
  const tail=parts.slice(exact.length?2:1);
  if (matches.length>1) throw Error('Indica el área. Opciones disponibles\n'+matches.map(describe).join('\n'));
  const missing=()=>Error('No se encontró '+query+'. Usa npm run content:list para ver las tecnologías.');
  if (!matches.length || tail.length>1) throw missing();
  const {key,topic}=matches[0];
  const chapters=topic.sections ?? [];
  const historical=legacy.groups.get(key) ?? [];
  if (!tail.length) {
    if (mode==='review') return reviewContent(content,key);
    const newGroups=catalog.groups.filter(group=>group.toolKey===key && !historical.some(old=>old.id===group.id));
    return [
      'Grupo nuevo en content/'+key+'/ · '+suggest('_group.md',newGroups)+' · incluye definicion.md',
      ...chapters.map(section=>key+'/'+section.id+' · '+section.label),
    ].join('\n');
  }
  const group=chapters.find(group=>group.id===tail[0]);
  if (!group) throw missing();
  if (mode==='review') return reviewContent(content,key+'/'+group.id);
  const path=key+'/'+group.id+'/';
  const notes=catalog.notes.filter(note=>note.id.startsWith(path)).sort((a,b)=>a.orden-b.orden);
  const preset=practice.find(binding=>binding.toolKey===key)?.preset;
  const binding=defs.courses.get(key) ?? legacy.openPractice?.get(key);
  const language=preset ? defs.presets.get(preset)?.language : binding?.profileId && binding.language;
  const lines=[
    'content/'+path,
    'Copia plantillas/ficha.md con un nombre nuevo. Conserva el grupo y la tecnología.',
    suggest('Orden sugerido para añadir al final',notes),
    language ? 'Práctica opcional · '+language+' probar' : 'Solo lectura. Puedes incluir código sin probar.',
  ];
  const original=historical.find(section=>section.id===group.id);
  if (original) {
    const taken=original.ids.filter(id=>id.startsWith(path)).map(id=>id.slice(path.length));
    lines.push('Nombres reservados · '+[...new Set(['definicion',...taken])].join(', '));
  }
  if (notes.length) lines.push(...notes.map(n=>n.orden+' · '+n.id.slice(path.length)+'.md · '+n.titulo));
  else lines.push('El grupo ya existe. Crea la carpeta si hace falta.');
  return lines.join('\n');
}
