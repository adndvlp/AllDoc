import {discoverBlocks, markdown, readBlock} from './parse.mjs';
import {diagnostic} from './read.mjs';
import {languages} from '../../src/content/blocks/codigo/validate.ts';

const blocks = await discoverBlocks();

// Para las fuentes históricas, solo una secuencia de bloques antes del
// resultado se delega al lector v1. El resto llega literalmente a parseExample.
export function legacyBlocks({text,tool,bootstrap}) {
  const resources = new Map();
  if (tool === 'excel') resources.set('excel-ventas@1',JSON.parse(bootstrap));
  let cursor = 0;
  return part => {
    const start = text.indexOf(part,cursor);
    if (start < 0) throw Error('No se pudo localizar el ejemplo en ' + tool);
    cursor = start + part.length;
    if (!/^(?:`{3,}|~{3,})\w+/m.test(part)) return;
    const nodes = markdown(part).children;
    const special = n => n.type === 'code' && n.lang && !languages.has(n.lang);
    const first = nodes.findIndex(special);
    if (first < 0) return;
    const result = nodes.at(-1);
    const visuals = nodes.slice(first,-1);
    const source = {file:`specs/${tool}.md`,body:part,offset:text.slice(0,start).split('\n').length-1};
    if (!visuals.length || !visuals.every(special) || result.type !== 'paragraph' ||
        !part.slice(result.position.start.offset).startsWith('**Resultado esperado**')) {
      throw Error(diagnostic({...source,line:source.offset+nodes[first].position.start.line},'Coloca los bloques justo antes de **Resultado esperado**.'));
    }
    return {
      source:part.slice(0,nodes[first].position.start.offset)+part.slice(result.position.start.offset),
      blocks:visuals.map(node=>readBlock(node,source,{blocks,resources})),
    };
  };
}
