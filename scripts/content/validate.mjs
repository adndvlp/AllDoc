import {toString} from 'mdast-util-to-string';
import {legacy as base} from '../../src/content/legacy/index.ts';
import {publicPresets} from '../../src/practice/providers/index.ts';
import {languages as codeLanguages} from '../../src/content/blocks/codigo/validate.ts';
import {identifier} from '../../src/practice/guards.ts';
import {activeCourses,adapters,courseBody,courseStarters,prepareDownloads,readCourses} from './courses.mjs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {diagnostic, ordinal, readTree, segment} from './read.mjs';
import {discoverBlocks, markdown, parseNote} from './parse.mjs';

const fields = {
  area: ['version','icono'],
  technology: ['icono','practica'],
  group: [],
  note: ['busqueda','requiere','practica','plantilla','ensena','terminos','referencia','anticipa'],
};
const icons = new Set(['arrow','data','web','ai','search','close','book','layers','check','star']);
const isText = value => typeof value === 'string' && value.trim().length > 0;
const byOrder = (a,b) => a.orden - b.orden;
const where = (file,key) => file.fields[key] ?? {file:file.file};
const byPosition = (a,b) => {
  const [pathA, lineA, colA] = a.split(':');
  const [pathB, lineB, colB] = b.split(':');
  return ordinal(pathA,pathB) || lineA-lineB || parseInt(colA)-parseInt(colB) || ordinal(a,b);
};

export async function definitions(options = {}) {
  const blocks = await discoverBlocks(options.blockRoot,options);
  const courses=options.courses ?? new Map();
  const resources=new Map(options.resources);
  const presets=options.presets ?? publicPresets;
  const languages=new Set(codeLanguages);
  const visualReviews=new Map();
  for (const {language} of presets.values()) {
    if (!segment.test(language) || blocks.has(language)) throw Error('Lenguaje inválido o reservado por un bloque: '+language);
    languages.add(language);
  }
  for (const course of courses.values()) {
    if (course.resource) resources.set(course.resource,JSON.parse(course.assets.bootstrap));
    if (course.review) visualReviews.set(course.key+'/'+course.review[0],course.review[1]);
  }
  if (!options.resources) {
    const missing=[...adapters.values()].filter(item=>item.resource && !resources.has(item.resource));
    const root=fileURLToPath(new URL('../../',import.meta.url));
    for (const course of (await readCourses(root,missing.map(item=>item.tool))).values()) {
      resources.set(course.resource,JSON.parse(course.assets.bootstrap));
    }
  }
  return {blocks, presets, languages, resources, courses, visualReviews, partial:options.partial===true};
}

const sections = ['objetivo','explicacion','proposito','idea','definicion','comprueba','respuesta','error','nota','recordar','ejercicio','solucion'];

function includesBlock(note,type) {
  const has = block=>block.tipo===type || (block.tipo==='lista' && block.datos.items.some(parts=>parts.some(has)));
  return [...sections.map(key=>note[key]),note.comparacion?.contenido,
    ...note.ejemplos.flatMap(e=>[e.contenido,e.resultado])].some(parts=>parts?.some(has));
}

const https = value => isText(value) && /^https:\/\//i.test(value) && URL.canParse(value) &&
  !new URL(value).username && !new URL(value).password && !/[\s\\]/.test(value);

// Cabecera del contrato desde cero. Las fichas con plantilla: curso conservan el formato histórico.
function validateConcept(meta, report) {
  const own = ['ensena','terminos','referencia','anticipa'];
  if (meta.plantilla === 'curso') {
    for (const key of own) if (meta[key] !== undefined) report(key,`El campo «${key}» es del contrato desde cero. Quita plantilla: curso y completa las secciones nuevas.`);
    return;
  }
  if (typeof meta.ensena !== 'string' || !segment.test(meta.ensena)) {
    report('ensena','Indica en ensena el único concepto de la ficha, en minúsculas y con guiones, por ejemplo celda o rango-de-celdas.');
  }
  const terms = meta.terminos;
  if (!Array.isArray(terms) || !terms.length || !terms.every(isText) || new Set(terms.map(t=>t.trim())).size !== terms.length) {
    report('terminos','Escribe en terminos una lista de textos únicos con las formas en que aparece el concepto.');
  }
  if (!https(meta.referencia)) report('referencia','Enlaza en referencia la documentación oficial con una URL HTTPS sin credenciales.');
  const ahead = meta.anticipa;
  if (ahead !== undefined && (!Array.isArray(ahead) || !ahead.every(item=>typeof item === 'string' && segment.test(item)) || new Set(ahead).size !== ahead.length)) {
    report('anticipa','Usa en anticipa una lista de conceptos únicos en minúsculas y con guiones.');
  }
}

function validateHeader(file, report) {
  const {meta,kind,body} = file;
  const accepted = ['titulo','orden',...fields[kind]];
  for (const key of Object.keys(meta)) {
    if (!accepted.includes(key)) {
      const suggestion = accepted.find(k => k.split('').sort().join('') === key.split('').sort().join(''));
      report(key,`El campo «${key}» no existe. Usa ${suggestion ? '«'+suggestion+'»' : accepted.join(', ')}.`);
    }
  }
  if (!isText(meta.titulo)) report('titulo','Escribe un titulo con texto.');
  if (!Number.isSafeInteger(meta.orden) || meta.orden < 1) report('orden','Usa un entero positivo en orden.');
  if (meta.icono !== undefined && !icons.has(meta.icono)) report('icono','Usa un icono disponible, por ejemplo book.');
  if (kind === 'area') {
    if (meta.version !== 1) report('version','Indica version: 1.');
    const nodes = markdown(body).children;
    if (nodes.length !== 1 || nodes[0].type !== 'paragraph' ||
      nodes[0].children.some(n => n.type !== 'text' || /[{}]|^\s*(?:import|export)\s+/m.test(n.value))) {
      report('descripcion','Describe el área con un solo párrafo de texto.');
    }
  }
  if (kind === 'group' || kind === 'technology') {
    if (body.trim()) report('contenido','Deja únicamente la cabecera YAML.');
  }
  if (kind === 'note') {
    if (meta.practica !== undefined && meta.practica !== false) report('practica','Una ficha solo admite practica: false.');
    validateConcept(meta,report);
    for (const key of ['busqueda','requiere']) {
      const list = meta[key];
      // Algunas listas históricas repiten un sinónimo. La transferencia compara cada término.
      const keepDuplicates = key === 'busqueda' && meta.plantilla === 'curso';
      if (list !== undefined && (!Array.isArray(list) || !list.every(isText) || (!keepDuplicates && new Set(list).size !== list.length))) {
        report(key,`Usa una lista de textos únicos en ${key}.`);
      }
    }
  }
}

function dependencies(notes, sources, ids, errors, warnings) {
  const marks = new Set();
  const stack = [];
  const positions = new Map(notes.map((note,i) => [note.id,i]));
  function visit(id) {
    const file = sources.get(id);
    if (!file || marks.has(id)) return;
    marks.add(id);
    stack.push(id);
    for (const ref of file.meta.requiere ?? []) {
      const at = where(file,'requiere');
      if (!ids.has(ref)) errors.push(diagnostic(at,`Falta la ficha «${ref}». Usa su ID canónico.`));
      if (stack.includes(ref)) {
        errors.push(diagnostic(at,'Rompe el ciclo de requisitos ' + [...stack.slice(stack.indexOf(ref)),ref].join(' → ')));
      } else if (positions.has(ref)) {
        if (positions.get(ref) > positions.get(id)) warnings.push(diagnostic(at,'Requisito posterior ' + ref));
        visit(ref);
      }
    }
    stack.pop();
  }
  for (const note of notes) visit(note.id);
}

// La validación no importa índices generados. Las dos entradas se combinan solo por sus identidades.
export function validate(tree, legacy, defs) {
  const errors = [...tree.errors], warnings = [];
  const catalog = {areas:[], technologies:[], groups:[], notes:[]};
  const cards = new Map();
  const keywords = {}, bodies = new Map(), practice = [], sources = new Map(), links = [];
  const ids = new Set(), paths = new Set(), docs = new Set(), tools = new Set(), orders = new Set();
  const areas = new Set(), profiles = new Map(), groups = new Map(), siblings = new Map();
  const shared = new Map();
  const existing = new Map();
  for (const [key,sections] of legacy.groups) {
    for (const [pos,group] of sections.entries()) {
      existing.set(key+'/'+group.id,{toolKey:key,id:group.id,titulo:group.label,orden:pos+1});
    }
    const binding=legacy.openPractice?.get(key);
    if (binding) profiles.set(key,binding);
  }
  for (const [i,area] of legacy.areas.entries()) {
    areas.add(area.id);
    orders.add('/'+(i+1)*10);
    area.items.forEach((item,j) => {
      for (const topic of item.kind==='group' ? item.items : [item]) {
        if (topic.sharedFrom && topic.multipleLocations) {
          const key=topic.sharedFrom+'/'+topic.id;
          if (!shared.has(key)) shared.set(key,[]);
          shared.get(key).push(area.id);
        }
      }
      orders.add(area.id+'/'+(j+1)*10);
      tools.add(area.id+'/'+item.id);
      if (item.kind === 'group') for (const topic of item.items) tools.add(area.id+'/'+topic.id);
    });
    paths.add('/apuntes/'+area.id);
    docs.add(area.id+'/index');
  }
  for (const c of [...legacy.concepts,...(legacy.supplements ?? []).map(item=>item.concept)]) {
    ids.add(c.id);
    docs.add(c.docId ?? c.id);
    paths.add(c.slug);
    for (const alias of c.aliases ?? []) paths.add(alias);
  }
  for (const page of legacy.placements) docs.add(page.docId);
  const files = [...tree.files].sort((a,b) => a.parts.length - b.parts.length ||
    Number(a.kind === 'note') - Number(b.kind === 'note') || ordinal(a.file,b.file));
  for (const file of files) {
    const {id,parts,meta,kind} = file;
    const [areaId,tool,groupId] = parts;
    const toolKey = areaId+'/'+tool;
    const course = defs.courses?.get(toolKey);
    const parent = kind === 'note' ? parts.join('/') : parts.slice(0,-1).join('/');
    const report = (key, message) => errors.push(diagnostic(where(file,key),message));
    const before = errors.length;
    validateHeader(file,report);
    const key = course && kind==='technology' ? 'slot/'+toolKey : parent + '/' + meta.orden;
    if (orders.has(key)) report('orden','Orden duplicado. Elige otro valor entre hermanos.');
    orders.add(key);
    if (sources.has(id)) report('id','ID duplicado ' + id);
    sources.set(id,file);
    if (errors.length !== before) continue;
    const common = {titulo:meta.titulo.trim(),orden:meta.orden};
    if (kind === 'area') {
      if (areas.has(id)) report('titulo','Área duplicada. Omite _area.md.');
      areas.add(id);
      catalog.areas.push({...common,id,icono:meta.icono ?? 'book',descripcion:file.body.trim()});
    } else if (kind === 'technology') {
      if (!areas.has(areaId)) report('titulo','Falta el área ' + areaId);
      if (tools.has(id) && (!course || legacy.groups.has(id))) report('titulo','Tecnología o alias duplicado ' + id);
      tools.add(id);
      catalog.technologies.push({...common,areaId,id:tool,...(meta.icono && {icono:meta.icono}),...(course && {slot:true})});
      if (course) {
        if (course.profileId) profiles.set(id, {profileId:course.profileId,language:course.language});
        if (meta.practica !== undefined) report('practica','La práctica de este curso está vinculada a sus borradores históricos.');
        if (meta.orden !== course.order) report('orden','Conserva el orden histórico '+course.order+' de esta tecnología.');
        continue;
      }
      if (meta.practica !== undefined) {
        const preset = defs.presets.get(meta.practica);
        if (!preset?.enabled) report('practica',`Práctica «${meta.practica}» desconocida. Elige una configuración activa.`);
        else {
          try {
            const binding = preset.bind(id,common.titulo);
            const profileId = binding.registration.profile.id;
            profiles.set(id, {profileId,language:preset.language});
            practice.push({toolKey:id,label:common.titulo,preset:meta.practica,profileId});
          } catch (error) { report('practica', error.message); }
        }
      }
    } else if (kind === 'group') {
      if (!tools.has(toolKey)) report('titulo','Falta _technology.md para ' + toolKey);
      if (existing.has(id)) report('titulo','El grupo ya está definido. Omite _group.md.');
      const group = {...common,toolKey,id:groupId};
      catalog.groups.push(group);
      groups.set(id,group);
      siblings.set(id,[]);
    } else {
      if (!groups.has(parent) && existing.has(parent)) {
        const inherited=existing.get(parent);
        catalog.groups.push(inherited);
        groups.set(parent,inherited);
        siblings.set(parent,[]);
      }
      const group = groups.get(parent);
      if (!group) report('titulo','Falta _group.md para ' + parent);
      if (existing.has(parent) && id===parent+'/definicion') report('titulo','Este grupo ya tiene una definición.');
      if (ids.has(id) || paths.has('/apuntes/'+id) || docs.has(id)) report('titulo','ID, ruta o documento duplicado ' + id);
      ids.add(id);
      paths.add('/apuntes/'+id);
      docs.add(id);
      for (const location of shared.get(toolKey) ?? []) {
        const docId=location+id.slice(areaId.length);
        const path='/apuntes/'+docId;
        if (docs.has(docId) || paths.has(path)) report('titulo','Ubicación duplicada '+docId);
        docs.add(docId);
        paths.add(path);
        (catalog.placements ??= []).push({id,areaId:location,docId,path});
      }
      const profile = meta.practica === false ? undefined : profiles.get(toolKey);
      try {
        if (meta.plantilla !== undefined && (!course || meta.plantilla !== 'curso')) {
          report('plantilla','Quita plantilla. Solo las fichas de cursos convertidos admiten curso.');
          continue;
        }
        const literal = meta.plantilla==='curso';
        const body = parseNote(file, {...defs,literal,adaptExample:literal ? undefined : course?.adapt,
          onLink:(href,at) => links.push({href,at}),onTry(language,at) {
          if (!profile || profile.language !== language) errors.push(diagnostic(at,`Para usar ${language} probar habilita una práctica compatible.`));
        }});
        const descripcion = body[literal ? 'explicacion' : 'idea'][0].datos.map(part => part.value ?? toString(part)).join('');
        if (profile && body.ejemplos.some(example=>!identifier(example.id))) {
          report('titulo','Acorta el nombre de la ficha o la clave de Ejemplo. El máximo es de 256 caracteres para el ID completo.');
        }
        const note = {...common,id,descripcion,practiceProfileId:profile?.profileId ?? false};
        if (literal) cards.set(id,courseBody(file,body,course));
        else bodies.set(id,body);
        siblings.get(parent)?.push(note);
        keywords[id] = meta.busqueda ?? [];
        const visual=defs.visualReviews?.get(id);
        if (visual && !includesBlock(body,visual)) warnings.push(diagnostic(file,'Añade un bloque '+visual+' para mostrar el procedimiento.'));
      } catch (error) {errors.push(error.message);}
    }
  }
  catalog.areas.sort(byOrder);
  catalog.technologies.sort((a,b) => ordinal(a.areaId,b.areaId) || byOrder(a,b));
  catalog.groups.sort((a,b) => ordinal(a.toolKey,b.toolKey) || byOrder(a,b));
  for (const group of catalog.groups) {
    const path = group.toolKey+'/'+group.id;
    const notes = siblings.get(path).sort(byOrder);
    const first = notes[0];
    if (!existing.has(path)) {
      if (first?.id !== path+'/definicion') errors.push(diagnostic(sources.get(path),'El grupo debe comenzar con definicion.md.'));
      else if (first.titulo !== group.titulo) errors.push(diagnostic(where(sources.get(first.id),'titulo'),'Usa el título de _group.md en definicion.md.'));
    }
    catalog.notes.push(...notes);
  }
  for (const link of links) if (!paths.has(link.href)) errors.push(diagnostic(link.at,'Comprueba el enlace ' + link.href));
  dependencies(catalog.notes,sources,ids,errors,warnings);
  for (const key of defs.courses?.keys() ?? []) if (!sources.has(key)) errors.push('content/'+key+'/_technology.md:1:1 · Falta el curso migrado.');
  for (const {group,concept} of legacy.supplements ?? []) {
    if (defs.courses?.has(group.slice(0,group.lastIndexOf('/'))) && !groups.has(group)) {
      errors.push('content/'+group+'/_group.md:1:1 · Falta el grupo que incluye '+concept.id+'.');
    }
  }
  const starters=courseStarters(defs.courses ?? new Map(),{cards,bodies,sources,errors,partial:defs.partial});
  return {catalog,bodies,cards,keywords,practice,starters,errors:errors.sort(byPosition),warnings:warnings.sort(byPosition)};
}

export async function readContent(sourceRoot = 'content', options = {}) {
  const legacy = options.legacy ?? base;
  const local = resolve(sourceRoot)===fileURLToPath(new URL('../../content',import.meta.url));
  const courses = options.courses ?? await readCourses(resolve(sourceRoot,'..'),options.activeCourses ?? (local ? activeCourses : []));
  const defs = await definitions({...options,courses});
  const tree = await readTree(sourceRoot, {knownAreas:legacy.areas.map(a=>a.id),knownGroups:legacy.groups});
  const content = validate(tree,legacy,defs);
  if (!content.errors.length) await prepareDownloads(courses,content);
  return {tree,legacy,defs,...content};
}
