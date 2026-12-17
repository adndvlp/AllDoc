import {existsSync,readFileSync} from 'node:fs';
import {markdownCatalog} from '../../../src/content/generated/catalog.ts';
import type {Block,Inline,Note} from '../../../src/content/authoring/contracts.ts';

type Example = {id:string; code:string; language?:string; external?:boolean; practiceCode?:string;
  textOutput:string; blocks?:Block[]; steps?:string[]; hint?:string};
type Card = {id:string; examples:Example[]; common?:true};

const protectedIds=new Set(Object.keys(JSON.parse(readFileSync(new URL('protegidos.json',import.meta.url),'utf8'))));
const base=new URL('../../../src/content/notes/',import.meta.url);

function inline(items: Inline[]):string {
  return items.map(item=>'children' in item ? inline(item.children)
    : item.type==='inlineCode' ? '`'+item.value+'`' : item.value).join('');
}
function text(blocks: readonly Block[]) {
  return blocks.map(({tipo,datos})=>tipo==='texto' ? inline(datos as Inline[])
    : tipo==='codigo' ? (datos as {code:string}).code : '').join('\n');
}

// Una revisión editorial puede abandonar la plantilla de compatibilidad.
// Seguimos probando el código de la ficha publicada, con el mismo ID de ejemplo.
export function commonCard(body:Note):Card {
  return {id:body.id,common:true,examples:body.ejemplos.map(item=>{
    const code=item.contenido.filter(block=>block.tipo==='codigo')
      .map(block=>block.datos as {code:string; language:string; probar:boolean; practiceCode?:string});
    const active=code.find(block=>block.probar);
    const snippet=active ?? code[0];
    const list=item.contenido.find(block=>block.tipo==='lista')?.datos as {items:Block[][]}|undefined;
    return {
      id:item.id.slice(item.id.indexOf('/')+1),code:snippet?.code ?? '',language:snippet?.language,
      external:!active,practiceCode:active?.practiceCode,textOutput:text(item.resultado),
      steps:list?.items.map(text),hint:text(item.contenido.filter(block=>block.tipo==='texto')),
      blocks:item.contenido.filter(block=>!['texto','codigo','lista'].includes(block.tipo)),
    };
  })};
}

export async function courseCards(tool:string,key:string):Promise<Card[]> {
  const path='analisis-de-datos/'+tool+'/'+key;
  const original=new URL(tool+'/'+key+'.ts',base);
  const revised=new URL('v1/'+path+'.ts',base);
  const cards:Card[]=existsSync(original) ? (await import(original.href)).notes : [];
  const additions:Record<string,Note>=existsSync(revised) ? (await import(revised.href)).notes : {};
  const indexed=new Map(cards.map(card=>[card.id,card]));
  for (const body of Object.values(additions)) {
    if (indexed.has(body.id)) throw Error('Ficha duplicada en los dos formatos '+body.id);
    if (protectedIds.has(body.id)) indexed.set(body.id,commonCard(body));
  }
  return Array.from(indexed.values());
}

// El inventario A1 sigue comprobando todas las rutas. Las cifras de ejecución
// originales se miden incluso si se ha convertido un grupo entero.
export async function* courseGroups(tool:string) {
  const groups=new Map<string,string[]>();
  const prefix='analisis-de-datos/'+tool+'/';
  for (const {id} of markdownCatalog.notes) {
    if (!id.startsWith(prefix) || !protectedIds.has(id)) continue;
    const key=id.split('/')[2];
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key)!.push(id);
  }
  for (const [key,ids] of groups) {
    const cards=new Map((await courseCards(tool,key)).map(card=>[card.id,card]));
    yield ids.map(id=>{
      const card=cards.get(id);
      if (!card) throw Error('Faltan los ejemplos de '+id);
      return card;
    });
  }
}
