import {docsBasePath, type AreaDefinition, type CatalogArea, type CatalogSource, type CatalogTopic,
  type ConceptMeta, type Page, type Target, type TopicDefinition} from './model.ts';
import type {AreaId} from './areas.ts';
import type {MarkdownCatalog} from './authoring/contracts.ts';

export type ContentIndex = Readonly<{
  catalog: readonly CatalogArea[];
  concepts: readonly ConceptMeta[];
  byId(id: string): ConceptMeta | undefined;
  byDocId(id: string): Page | undefined;
  byPath(path: string): Page | undefined;
  target(areaId: string, id: string): Target | undefined;
  neighbors(page: Page): {previous?: Target; next?: Target};
}>;

function unique<T>(index: Map<string,T>, key: string, value: T, field: string) {
  if (!key || index.has(key)) throw Error(field + ' duplicado o vacío: ' + key);
  index.set(key,value);
}

function groupBy<T>(list: readonly T[], key: (item: T) => string) {
  const groups = new Map<string,T[]>();
  for (const item of list) {
    const id = key(item);
    const group = groups.get(id);
    if (group) group.push(item);
    else groups.set(id,[item]);
  }
  return groups;
}

export function buildCatalog(
  areas: readonly AreaDefinition[], entries: readonly ConceptMeta[],
  groups: CatalogSource['groups'] = new Map(),
  lookup?: (areaId: string, id: string) => Target | undefined,
): CatalogArea[] {
  if (new Set(entries.map(entry => entry.id)).size !== entries.length) throw Error('IDs de concepto duplicados');
  if (new Set(areas.map(area => area.id)).size !== areas.length) throw Error('IDs de área duplicados');
  const assigned = new Set<string>();
  const byTool = groupBy(entries, c => c.areaId + '/' + c.topicId);
  const result = areas.map((area): CatalogArea => {
    const nodes = new Set<string>();
    function register(id: string) {
      if (nodes.has(id)) throw Error('ID de catálogo duplicado: ' + area.id + '/' + id);
      nodes.add(id);
    }
    function attach(topic: TopicDefinition): CatalogTopic {
      register(topic.id);
      const key = (topic.sharedFrom ?? area.id) + '/' + topic.id;
      const members = (byTool.get(key) ?? []).sort((a,b) => a.order - b.order);
      const remaining = new Map(members.map(c => [c.id,c]));
      const sections = groups.get(key)?.map(({id,label,ids}) => ({
        id, label, collapsed: true as const,
        concepts: ids.map(child => {
          const concept = remaining.get(child);
          if (!concept) throw Error('Ficha ausente o duplicada en el grupo ' + key + '/' + id + ' · ' + child);
          remaining.delete(child);
          return concept;
        }),
      }));
      if (sections && remaining.size) throw Error('Ficha sin grupo: ' + remaining.keys().next().value);
      members.forEach(c => assigned.add(c.id));
      return {...topic, areaId:area.id, concepts:members, ...(sections?.length && {sections}),
        ...(lookup && {target: (id: string) => lookup(area.id,id)})};
    }
    return {...area, items:area.items.map(node => {
      if (node.kind === 'topic') return attach(node);
      register(node.id);
      return {...node,items:node.items.map(attach)};
    })};
  });
  for (const c of entries) if (!assigned.has(c.id)) throw Error('Concepto sin área o herramienta en el catálogo: ' + c.id);
  return result;
}

const byOrder = (a:{orden:number},b:{orden:number}) => a.orden-b.orden;

// Las posiciones de los elementos publicados dejan huecos para insertar elementos nuevos.
function interleave<T>(previous: readonly T[], additions: {orden:number; value:T}[]) {
  const rows = [...previous.map((value,i) => ({orden:(i+1)*10,value})),...additions].sort(byOrder);
  if (rows.some(({orden},i) => rows[i-1]?.orden === orden)) throw Error('Orden duplicado en el catálogo');
  return rows.map(row => row.value);
}

function extend(legacy: CatalogSource, data: MarkdownCatalog) {
  const areas = interleave<AreaDefinition>(legacy.areas,[...data.areas].sort(byOrder).map((area,i) => ({
    orden:area.orden, value:{id:area.id as AreaId, title:area.titulo, sidebarId:area.id, description:area.descripcion,
      icon:area.icono, number:String(legacy.areas.length+i+1).padStart(2,'0'),items:[]},
  })));
  const groups = new Map(legacy.groups);
  const concepts = [...legacy.concepts];
  const supplements = groupBy(legacy.supplements ?? [],item=>item.group);
  const notes = groupBy(data.notes,n => n.id.slice(0,n.id.lastIndexOf('/')));
  const sections = groupBy(data.groups,g => g.toolKey);
  const aliases = groupBy(data.placements ?? [],page=>page.id);
  // Una ampliación puede usar los grupos originales sin declarar la tecnología
  // otra vez. Los grupos y fichas nuevos siguen al material ya publicado.
  // El preset de Docusaurus trata el spread como concatenación de arrays.
  // Materializar explícitamente los iteradores mantiene la paridad con SSR.
  const additions = Array.from(sections.keys()).filter(key=>legacy.groups.has(key)).map(key=>{
    const [areaId,id]=key.split('/');
    return {areaId,id};
  });
  const originalOrder = new Map(legacy.concepts.map(c=>[c.id,c.order]));
  for (const tool of [...data.technologies,...additions]) {
    const key = tool.areaId + '/' + tool.id;
    const previous = legacy.groups.get(key);
    const definitions = new Map(previous?.map(({id,label,ids})=>[id,{id,label,ids:[...ids]}]));
    let order = previous ? originalOrder.get(previous.at(-1)?.ids.at(-1) ?? '') ?? 0 : 0;
    for (const group of (sections.get(key) ?? []).sort(byOrder)) {
      const path = key + '/' + group.id;
      const members = (notes.get(path) ?? []).sort(byOrder);
      const ids = definitions.get(group.id)?.ids ?? [];
      const last = ids.length ? originalOrder.get(ids.at(-1)!) : undefined;
      ids.push(...members.map(c=>c.id));
      definitions.set(group.id,{id:group.id,label:group.titulo,ids});
      for (const [i,note] of members.entries()) {
        const definition = note.id === path + '/definicion';
        // El orden histórico (incluidos los saltos entre bloques SQL) queda intacto.
        const position=last===undefined ? ++order : last+(i+1)/(members.length+1);
        concepts.push({id:note.id,areaId:tool.areaId as AreaId,topicId:tool.id,order:position,
          title:definition ? group.titulo : note.titulo, label:definition ? 'Definición' : note.titulo,
          slug:docsBasePath + '/' + note.id, description:note.descripcion, practiceProfileId:note.practiceProfileId,
          ...(aliases.has(note.id) && {aliases:aliases.get(note.id)!.map(page=>page.path)})});
      }
      for (const {concept} of supplements.get(path) ?? []) {
        ids.push(concept.id);
        concepts.push({...concept,order:++order});
      }
      notes.delete(path);
    }
    sections.delete(key);
    const chapters=Array.from(definitions.values());
    if (previous) groups.set(key,chapters);
    else unique(groups,key,chapters,'Tecnología');
  }
  if (notes.size || sections.size) throw Error('Ficha sin grupo o grupo sin tecnología');
  const slots = new Map(data.technologies.filter(t=>t.slot).map(t=>[t.areaId+'/'+t.id,t]));
  const definitions = areas.map(area => {
    const fill = (topic:TopicDefinition):TopicDefinition => {
      const key = area.id+'/'+topic.id;
      const tool = slots.get(key);
      if (!tool) return topic;
      slots.delete(key);
      return {...topic,label:tool.titulo,...(tool.icono && {icon:tool.icono})};
    };
    const items = area.items.map(node=>node.kind === 'topic' ? fill(node) : {...node,items:node.items.map(fill)});
    return {...area,items:interleave<AreaDefinition['items'][number]>(items,data.technologies
      .filter(tool => !tool.slot && tool.areaId === area.id).map(tool => ({orden:tool.orden,value:{
        kind:'topic' as const,id:tool.id,label:tool.titulo,icon:tool.icono ?? 'book',openActive:true,
      }})))};
  });
  if (slots.size) throw Error('Falta la ubicación original de '+slots.keys().next().value);
  return {definitions,concepts,groups};
}

export function composeCatalog(legacy: CatalogSource, data: MarkdownCatalog): ContentIndex {
  const {definitions,concepts,groups} = extend(legacy,data);
  const ids = new Map<string,ConceptMeta>();
  const docs = new Map<string,Page>();
  const paths = new Map<string,Page>();
  const targets = new Map<string,Target>();
  const neighbors = new Map<string,{previous?: Target;next?: Target}>();
  const areaPaths = new Set(definitions.map(a => docsBasePath + '/' + a.id));
  const target = (area: string,id: string) => targets.get(area + '/' + id);
  function register(page: Page) {
    if (areaPaths.has(page.path) || !ids.has(page.id)) throw Error('Ruta de ficha inválida: ' + page.path);
    unique(docs,page.docId,page,'Documento');
    unique(paths,page.path,page,'Ruta');
    unique(targets,page.areaId+'/'+page.id,{kind:'doc',page},'Ubicación');
  }
  for (const concept of concepts) {
    unique(ids,concept.id,concept,'ID');
    register({id:concept.id,areaId:concept.areaId,docId:concept.docId ?? concept.id,path:concept.slug});
  }
  for (const page of legacy.placements) register(page);
  for (const page of data.placements ?? []) register(page);
  const catalog = buildCatalog(definitions,concepts,groups,target);
  for (const area of catalog) {
    const topics = area.items.flatMap(node => node.kind === 'group' ? node.items : [node]);
    for (const topic of topics) {
      for (const c of topic.concepts) {
        if (!target(area.id,c.id)) {
          if (!topic.sharedFrom || topic.multipleLocations) throw Error('Falta el documento de ' + area.id + '/' + c.id);
          targets.set(area.id+'/'+c.id,{kind:'link',href:c.slug});
        }
      }
      topic.concepts.forEach((c,i,list) => {
        const dest = target(area.id,c.id);
        if (dest?.kind === 'doc') neighbors.set(dest.page.docId,{
          previous: i ? target(area.id,list[i-1].id) : undefined,
          next: i+1 < list.length ? target(area.id,list[i+1].id) : undefined,
        });
      });
    }
  }
  return {catalog,concepts,byId:id=>ids.get(id),byDocId:doc=>docs.get(doc),
    byPath:path=>paths.get(path.split(/[?#]/,1)[0].replace(/\/$/,'')),target,
    neighbors:page=>neighbors.get(page.docId) ?? {}};
}
