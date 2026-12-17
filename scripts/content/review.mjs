// Prioriza la revisión humana. Una lista de pasos sola sigue siendo texto.
// Solo el contenido del ejemplo cuenta, sin abrir el resultado ni ejecutar nada.
function supported(block) {
  if (block.tipo==='lista') return block.datos.items.some(item=>item.some(supported));
  return block.tipo!=='texto';
}

function withoutSupport(content,id) {
  const old=content.cards.get(id);
  if (old) return old.examples
    .filter(example=>!example.code?.trim() && !example.blocks?.length && !example.output)
    .map(example=>example.id.split('/').at(-1));
  return content.bodies.get(id).ejemplos
    .filter(example=>!example.contenido.some(supported))
    .map(example=>example.id.split('/').at(-1));
}

export function reviewContent(content,path='') {
  const depth=path ? path.split('/').length : 0;
  const data=new Map();
  let total=0, pending=0;
  for (const {id} of content.catalog.notes) {
    if (path && !id.startsWith(path+'/')) continue;
    const examples=withoutSupport(content,id);
    total++;
    if (examples.length) pending++;
    const key=depth===3 ? id : id.split('/').slice(0,depth===2?3:2).join('/');
    if (!data.has(key)) data.set(key,{count:0,missing:0,examples});
    const row=data.get(key);
    row.count++;
    if (examples.length) row.missing++;
  }
  if (!total) return 'No hay fichas Markdown en esta selección. Las recetas especializadas se revisan por separado.';
  const lines=[pending+' de '+total+' fichas Markdown tienen algún ejemplo sin código, tabla ni bloque visual.'];
  for (const [key,row] of data) {
    if (!row.missing) continue;
    lines.push(depth===3
      ? 'content/'+key+'.md · '+row.examples.map(example=>example==='ejemplo'?'Ejemplo':'Ejemplo ['+example+']').join(', ')
      : row.missing+'/'+row.count+' · '+key);
  }
  return lines.join('\n');
}
