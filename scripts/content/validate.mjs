import {toString} from 'mdast-util-to-string';
import {legacy as base} from '../../src/content/legacy/index.ts';
import {publicPresets} from '../../src/practice/providers/index.ts';
import {languages as codeLanguages} from '../../src/content/blocks/codigo/validate.ts';
import {identifier} from '../../src/practice/guards.ts';
import {activeCourses,adapters,courseBody,courseStarters,prepareDownloads,readCourses} from './courses.mjs';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {diagnostic, ordinal, readTree, segment} from './read.mjs';
import {discoverBlocks, markdown, parseNote} from './parse.mjs';
import {mount, routes} from './route.mjs';
import {workbook} from './workbook.mjs';
import {coursePage, courseComponents, sqlPage} from '../lib/legacy-pages.mjs';

const fields = {
  area: ['version','icono'],
  technology: ['icono','practica','supone'],
  group: [],
  note: ['busqueda','requiere','practica','plantilla','ensena','terminos','referencia','anticipa'],
  // Ficha de content/_compartidas. No tiene orden propio: lo da cada montaje.
  shared: ['busqueda','ensena','terminos','referencia','anticipa'],
  // Paquete de content/_supuestos.
  assumption: ['terminos'],
  // Archivo de un grupo que monta una ficha compartida.
  mount: ['monta','busqueda','referencia','anticipa','practica'],
  // Capa didáctica de una ficha especializada (G7): el mismo ID, con título, orden y receta de su fuente.
  layer: ['requiere','ensena','terminos','referencia','anticipa'],
};
const pair = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
// Regla de la auditoría (specs/contenido/07-didactica.md §7) para cada campo de la cabecera de una ficha.
const headerRules = {ensena:'A1', terminos:'A1', referencia:'A1', plantilla:'A1', monta:'A3', anticipa:'A4'};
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
    if (course.resource) resources.set(course.resource,workbook(course.assets.bootstrap));
    if (course.review) visualReviews.set(course.key+'/'+course.review[0],course.review[1]);
  }
  if (!options.resources) {
    const missing=[...adapters.values()].filter(item=>item.resource && !resources.has(item.resource));
    const root=fileURLToPath(new URL('../../',import.meta.url));
    for (const course of (await readCourses(root,missing.map(item=>item.tool))).values()) {
      resources.set(course.resource,workbook(course.assets.bootstrap));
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

function validateAhead(meta, report) {
  const ahead = meta.anticipa;
  if (ahead !== undefined && (!Array.isArray(ahead) || !ahead.every(item=>typeof item === 'string' && segment.test(item)) || new Set(ahead).size !== ahead.length)) {
    report('anticipa','Usa en anticipa una lista de conceptos únicos en minúsculas y con guiones.');
  }
}

function validateReference(meta, report) {
  if (!https(meta.referencia)) report('referencia','Enlaza en referencia la documentación oficial con una URL HTTPS sin credenciales.');
}

const isTerms = terms => Array.isArray(terms) && terms.length > 0 && terms.every(isText) && new Set(terms.map(t=>t.trim())).size === terms.length;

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
  if (!isTerms(meta.terminos)) report('terminos','Escribe en terminos una lista de textos únicos con las formas en que aparece el concepto.');
  validateReference(meta,report);
  validateAhead(meta,report);
}

function validateHeader(file, report, library) {
  const {meta,kind,body} = file;
  const role = kind === 'note' && meta.monta !== undefined ? 'mount' : kind === 'note' && file.layer ? 'layer' : kind;
  const free = kind === 'shared' || kind === 'assumption' || role === 'layer';
  const accepted = role === 'layer' ? fields.layer : ['titulo',...(free ? [] : ['orden']),...fields[role]];
  for (const key of Object.keys(meta)) {
    // El título, el orden, la búsqueda y la práctica de una ficha especializada siguen en su fuente.
    if (role === 'layer' && ['titulo','orden','busqueda','practica','plantilla'].includes(key)) {
      report(key,`Una capa didáctica conserva «${key}» de la fuente especializada (${file.layer.source}). Quita ${key}.`);
    } else if (!accepted.includes(key)) {
      const suggestion = accepted.find(k => k.split('').sort().join('') === key.split('').sort().join(''));
      report(key,`El campo «${key}» no existe. Usa ${suggestion ? '«'+suggestion+'»' : accepted.join(', ')}.`);
    }
  }
  if (role !== 'layer' && (role !== 'mount' || meta.titulo !== undefined) && !isText(meta.titulo)) report('titulo','Escribe un titulo con texto.');
  if (!free && (!Number.isSafeInteger(meta.orden) || meta.orden < 1)) report('orden','Usa un entero positivo en orden.');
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
  if (kind === 'technology' && meta.supone !== undefined) {
    const list = [meta.supone].flat();
    if (!list.every(item => typeof item === 'string' && segment.test(item)) || new Set(list).size !== list.length) {
      report('supone','Usa en supone una lista de paquetes de content/_supuestos, por ejemplo [python-basico].');
    }
  }
  if (kind === 'assumption') {
    if (!isTerms(meta.terminos)) report('terminos','Escribe en terminos las formas que se dan por sabidas, por ejemplo [def, print].');
    if (!body.trim()) report('contenido','Enumera en el cuerpo lo que se supone.');
  }
  if (role === 'mount') {
    if (typeof meta.monta !== 'string' || !pair.test(meta.monta)) report('monta','Indica en monta la familia y la ficha compartida, por ejemplo base/columna.');
    else if (!library.has(meta.monta)) report('monta',`La ficha compartida «${meta.monta}» no existe. Créala en content/_compartidas/${meta.monta}.md o revisa monta.`);
  }
  if (kind === 'note' || kind === 'shared') {
    if (role !== 'layer' && meta.practica !== undefined && meta.practica !== false) report('practica','Una ficha solo admite practica: false.');
    if (role === 'mount') {
      if (meta.referencia !== undefined) validateReference(meta,report);
      validateAhead(meta,report);
    } else validateConcept(meta,report);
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

// Salidas del motor que una tecnología registra en _salidas.json. Cada clave es grupo/ficha/clave de un ejemplo con código.
function registeredOutputs(records, bodies, errors, rules) {
  const outputs = new Map(), examples = new Map();
  for (const body of bodies.values()) for (const example of body.ejemplos) examples.set(example.id,example);
  for (const record of records) {
    const fail = (at,message) => {
      const text = diagnostic(at,message);
      errors.push(text);
      rules.set(text,'A7');
    };
    const spot = key => {
      const index = record.text.indexOf(JSON.stringify(key));
      if (index < 0) return {file:record.file};
      const before = record.text.slice(0,index);
      return {file:record.file, line:before.split('\n').length, column:index - before.lastIndexOf('\n')};
    };
    const {motor,salidas} = record.data ?? {};
    if (!isText(motor) || !salidas || typeof salidas !== 'object' || Array.isArray(salidas) || Object.keys(record.data).length !== 2) {
      fail({file:record.file},'Escribe en _salidas.json solo motor, con el nombre y la versión, y salidas.');
      continue;
    }
    for (const [key,item] of Object.entries(salidas)) {
      const example = examples.get(record.toolKey+'/'+key);
      if (!example?.contenido.some(block => block.tipo === 'codigo')) {
        fail(spot(key),`La salida registrada «${key}» no corresponde a ningún ejemplo con código de content/${record.toolKey}. Usa grupo/ficha/clave.`);
      } else if (!item || typeof item.codigo !== 'string' || typeof item.salida !== 'string' || Object.keys(item).length !== 2) {
        fail(spot(key),`Escribe en «${key}» solo codigo y salida, como textos.`);
      } else outputs.set(example.id,{motor:motor.trim(),codigo:item.codigo,salida:item.salida,file:record.file});
    }
  }
  return outputs;
}

// La validación no importa índices generados. Las dos entradas se combinan solo por sus identidades.
export function validate(tree, legacy, defs) {
  const errors = [...tree.errors], warnings = [];
  // Regla de la auditoría de cada error que la tiene. Los demás son errores de validación.
  const rules = new Map();
  const catalog = {areas:[], technologies:[], groups:[], notes:[]};
  const cards = new Map();
  const keywords = {}, bodies = new Map(), practice = [], sources = new Map(), links = [];
  const ids = new Set(), paths = new Set(), docs = new Set(), tools = new Set(), orders = new Set();
  const areas = new Set(), profiles = new Map(), groups = new Map(), siblings = new Map();
  const shared = new Map();
  const existing = new Map();
  // Fichas compartidas por clave familia/ficha, paquetes supuestos y datos de cada ruta.
  const library = new Map(), packages = new Map(), technologies = new Map(), entries = new Map();
  const sharedNotes = new Map(), pages = new Map();
  // Fichas que vienen de un archivo con monta. No cuentan como la primera ficha propia del grupo.
  const mounted = new Set();
  const route = toolKey => entries.get(toolKey) ?? entries.set(toolKey,[]).get(toolKey);
  const describe = blocks => blocks[0].datos.map(part => part.value ?? toString(part)).join('');
  // Fichas publicadas por su ID, con su grupo y su posición en él. Una capa didáctica (G7) conserva ese sitio.
  // En su grupo, la ficha k ocupa el orden 10·(k+1); las fichas Markdown y los montajes se colocan entre ellas.
  const published = new Map(), occupied = new Map();
  for (const [key,sections] of legacy.groups) {
    for (const [pos,group] of sections.entries()) {
      existing.set(key+'/'+group.id,{toolKey:key,id:group.id,titulo:group.label,orden:pos+1});
      group.ids.forEach((id,k) => {
        published.set(id,{group:key+'/'+group.id,index:k});
        occupied.set(key+'/'+group.id+'/'+(k+1)*10,id);
      });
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
  // Capa didáctica (G7): un Markdown con el ID de una ficha especializada. En SQL, la definición de un grupo
  // tiene el ID del grupo, así que select/definicion.md es la capa de sql/select.
  const concepts = new Map(legacy.concepts.map(c => [c.id,c]));
  const layerOf = (id,toolKey,tool) => {
    const conceptId = published.has(id) ? id
      : id.endsWith('/definicion') && published.get(id.slice(0,-'/definicion'.length))?.index === 0 ? id.slice(0,-'/definicion'.length) : undefined;
    if (!conceptId) return undefined;
    const concept = concepts.get(conceptId);
    const sql = toolKey === 'analisis-de-datos/sql';
    const group = id.split('/')[2];
    const docs = [concept.docId ?? concept.id,...legacy.placements.filter(page => page.id === conceptId).map(page => page.docId)];
    // Página que escribía el generador del curso. content:generate solo la reemplaza si sigue intacta.
    const text = sql ? sqlPage({group,key:id.split('/').slice(2).join('/')})
      : coursePage({component:courseComponents[tool],tool,group,id:conceptId});
    return {...published.get(conceptId),concept:conceptId,titulo:concept.title,slug:concept.slug,docs,
      legacy:docs.map(docId => ({path:'docs/'+docId+'.mdx',text})),
      source:sql ? 'src/content/notes/sql/'+group+'.ts' : 'specs/'+tool+'.md'};
  };
  const layers = [];
  const rank = file => ({assumption:0,shared:1})[file.kind] ?? 2;
  const files = [...tree.files].sort((a,b) => rank(a) - rank(b) || a.parts.length - b.parts.length ||
    Number(a.kind === 'note') - Number(b.kind === 'note') || ordinal(a.file,b.file));
  for (const file of files) {
    const {id,parts,meta,kind} = file;
    const [areaId,tool,groupId] = parts;
    const toolKey = areaId+'/'+tool;
    const course = defs.courses?.get(toolKey);
    const parent = kind === 'note' ? parts.join('/') : parts.slice(0,-1).join('/');
    const report = (key, message) => {
      const text = diagnostic(where(file,key),message);
      errors.push(text);
      if ((kind === 'note' || kind === 'shared') && headerRules[key]) rules.set(text,headerRules[key]);
    };
    const before = errors.length;
    if (kind === 'note' && meta.monta === undefined) {
      const layer = layerOf(id,toolKey,tool);
      if (layer) file.layer = layer;
    }
    validateHeader(file,report,library);
    if (kind === 'assumption' || kind === 'shared') {
      if (errors.length !== before) continue;
      if (kind === 'assumption') {
        packages.set(id,{titulo:meta.titulo.trim(),terminos:meta.terminos});
        continue;
      }
      try {
        const body = parseNote(file,{...defs,literal:false,onLink:(href,at) => links.push({href,at}),onTry(language,at) {
          errors.push(diagnostic(at,'Una ficha compartida no usa probar. Redefine el ejemplo en el montaje de cada tecnología con práctica.'));
        }});
        library.set(file.key,{file,body});
      } catch (error) {
        errors.push(error.message);
        if (error.rule) rules.set(error.message,error.rule);
      }
      continue;
    }
    if (file.layer) {
      const target = file.layer;
      if (sources.has(id)) report('id','ID duplicado ' + id);
      sources.set(id,file);
      if (errors.length !== before) continue;
      const recipes = defs.resources.get('recetas')?.get(target.concept);
      if (!recipes) {
        report('id',`No se encontraron las recetas de ${target.concept} en ${target.source}. Ejecuta el generador de ese curso.`);
        continue;
      }
      try {
        const resources = new Map([...defs.resources,['receta',recipes]]);
        const body = parseNote(file,{...defs,resources,literal:false,onLink:(href,at) => links.push({href,at}),onTry(language,at) {
          errors.push(diagnostic(at,'Una capa didáctica no usa probar. Cita el ejemplo de la fuente con un bloque receta.'));
        }});
        // Conserva el título publicado. Cada receta citada añade al resultado lo que muestra la terminal o SQLite.
        body.titulo = target.titulo;
        const cited = new Set();
        for (const example of body.ejemplos) {
          const found = example.contenido.filter(block => block.tipo === 'receta');
          if (found.length > 1) errors.push(diagnostic(file,`Usa una sola receta en ${example.id}.`));
          if (!found.length) continue;
          cited.add(found[0].datos.clave);
          const shown = defs.blocks.get('receta').outcome(found[0].datos,{file:file.file,line:1,column:1,resources});
          if (shown) example.resultado.unshift(shown);
        }
        const missing = [...recipes.ejemplos.keys()].filter(key => !cited.has(key));
        if (missing.length) {
          report('id',`Cita cada ejemplo de ${target.source} con un bloque receta. Falta ${missing.map(key => '## Ejemplo ['+key+']').join(', ')}.`);
        }
        bodies.set(id,body);
        target.docs.forEach((docId,i) => pages.set(docId,i ? {id,from:target.docs[0],receta:true} : {id,receta:true}));
        route(toolKey).push({group:parent,orden:(target.index+1)*10,source:file,where:key => where(file,key),
          docId:target.docs[0],href:target.slug,titulo:target.titulo,note:body});
        layers.push({id,concept:target.concept,docs:target.docs,legacy:target.legacy});
      } catch (error) {
        errors.push(error.message);
        if (error.rule) rules.set(error.message,error.rule);
      }
      continue;
    }
    const key = course && kind==='technology' ? 'slot/'+toolKey : parent + '/' + meta.orden;
    if (kind === 'note' && occupied.has(key)) {
      report('orden',`El orden ${meta.orden} es de la ficha publicada ${occupied.get(key)}. Usa uno entre dos decenas, como ${meta.orden-5} o ${meta.orden+5}.`);
    } else if (orders.has(key)) report('orden','Orden duplicado. Elige otro valor entre hermanos.');
    orders.add(key);
    if (sources.has(id)) report('id','ID duplicado ' + id);
    sources.set(id,file);
    if (errors.length !== before) continue;
    const source = kind === 'note' && meta.monta !== undefined ? library.get(meta.monta) : undefined;
    const common = {titulo:(meta.titulo ?? source.body.titulo).trim(),orden:meta.orden};
    if (kind === 'area') {
      if (areas.has(id)) report('titulo','Área duplicada. Omite _area.md.');
      areas.add(id);
      catalog.areas.push({...common,id,icono:meta.icono ?? 'book',descripcion:file.body.trim()});
    } else if (kind === 'technology') {
      if (!areas.has(areaId)) report('titulo','Falta el área ' + areaId);
      if (tools.has(id) && (!course || legacy.groups.has(id))) report('titulo','Tecnología o alias duplicado ' + id);
      tools.add(id);
      const supone = [meta.supone ?? []].flat();
      for (const item of supone) if (!packages.has(item)) report('supone',`El paquete «${item}» no existe. Créalo en content/_supuestos/${item}.md o revisa supone.`);
      technologies.set(id,{file,supone:supone.filter(item => packages.has(item))});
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
      if (!source) ids.add(id);
      paths.add('/apuntes/'+id);
      docs.add(id);
      // Una tecnología publicada en varias áreas repite cada página en las demás.
      const place = (concept,extra) => {
        for (const location of shared.get(toolKey) ?? []) {
          const docId=location+id.slice(areaId.length);
          const path='/apuntes/'+docId;
          if (docs.has(docId) || paths.has(path)) report('titulo','Ubicación duplicada '+docId);
          docs.add(docId);
          paths.add(path);
          (catalog.placements ??= []).push({id:concept,areaId:location,docId,path,...extra});
        }
      };
      const profile = meta.practica === false ? undefined : profiles.get(toolKey);
      // origin es la ficha compartida de un montaje: allí están las secciones que hereda.
      const step = {group:parent,orden:meta.orden,source:file,origin:source?.file,where:key => where(file,key),docId:id,href:'/apuntes/'+id,titulo:common.titulo};
      const literal = meta.plantilla==='curso';
      try {
        if (meta.plantilla !== undefined && (!course || meta.plantilla !== 'curso')) {
          report('plantilla','Quita plantilla. Solo las fichas de cursos convertidos admiten curso.');
          continue;
        }
        const context = {...defs,literal,adaptExample:literal ? undefined : course?.adapt,
          onLink:(href,at) => links.push({href,at}),onTry(language,at) {
          if (!profile || profile.language !== language) errors.push(diagnostic(at,`Para usar ${language} probar habilita una práctica compatible.`));
        }};
        let body;
        if (source) {
          const partial = parseNote(file,{...context,partial:true});
          // Sin redefiniciones, el montaje es otra ubicación de la misma ficha compartida.
          if (!file.body.trim() && meta.titulo === undefined && meta.busqueda === undefined && meta.referencia === undefined) {
            const concept = source.body.id;
            if (id === parent+'/definicion') {
              report('monta','La primera ficha del grupo es propia. Monta la ficha compartida con otro nombre de archivo.');
              continue;
            }
            place(concept,{topicId:tool,from:id});
            if (!sharedNotes.has(concept)) {
              sharedNotes.set(concept,{id:concept,titulo:source.body.titulo,descripcion:describe(source.body.idea),practiceProfileId:false});
              bodies.set(concept,source.body);
              keywords[concept] = source.file.meta.busqueda ?? [];
              ids.add(concept);
            }
            mounted.add(id);
            siblings.get(parent)?.push({...common,id,mount:concept});
            pages.set(id,{id:concept});
            const anticipa = [...new Set([...source.body.anticipa,...(meta.anticipa ?? [])])];
            route(toolKey).push({...step,note:{...source.body,anticipa}});
            continue;
          }
          body = mount(source.body,partial,id,meta,file);
          // Con redefiniciones, el montaje tiene ID propio y puede ser requisito de otra ficha.
          ids.add(id);
        } else body = parseNote(file,context);
        place(id);
        if (source) mounted.add(id);
        const descripcion = describe(body[literal ? 'explicacion' : 'idea']);
        if (profile && body.ejemplos.some(example=>!identifier(example.id))) {
          report('titulo','Acorta el nombre de la ficha o la clave de Ejemplo. El máximo es de 256 caracteres para el ID completo.');
        }
        const note = {...common,id,descripcion,practiceProfileId:profile?.profileId ?? false};
        if (literal) cards.set(id,courseBody(file,body,course));
        else {
          bodies.set(id,body);
          pages.set(id,{id});
          route(toolKey).push({...step,note:body});
        }
        siblings.get(parent)?.push(note);
        keywords[id] = meta.busqueda ?? source?.file.meta.busqueda ?? [];
        const visual=defs.visualReviews?.get(id);
        if (visual && !includesBlock(body,visual)) warnings.push(diagnostic(file,'Añade un bloque '+visual+' para mostrar el procedimiento.'));
      } catch (error) {
        errors.push(error.message);
        if (error.rule && !literal) rules.set(error.message,error.rule);
      }
    }
  }
  catalog.areas.sort(byOrder);
  catalog.technologies.sort((a,b) => ordinal(a.areaId,b.areaId) || byOrder(a,b));
  catalog.groups.sort((a,b) => ordinal(a.toolKey,b.toolKey) || byOrder(a,b));
  for (const group of catalog.groups) {
    const path = group.toolKey+'/'+group.id;
    const notes = siblings.get(path).sort(byOrder);
    // Las fichas compartidas que prepara el grupo pueden ir antes. La primera ficha propia es la definición.
    const first = notes.find(note => !mounted.has(note.id));
    if (!existing.has(path)) {
      if (first?.id !== path+'/definicion') errors.push(diagnostic(sources.get(path),'La primera ficha propia del grupo debe ser definicion.md. Solo las fichas montadas pueden ir antes.'));
      else if (first.titulo !== group.titulo) errors.push(diagnostic(where(sources.get(first.id),'titulo'),'Usa el título de _group.md en definicion.md.'));
    }
    catalog.notes.push(...notes.filter(note => !note.mount));
    for (const note of notes) if (note.mount) (catalog.mounts ??= []).push({id:note.mount,docId:note.id,group:path,orden:note.orden});
  }
  if (sharedNotes.size) catalog.shared = [...sharedNotes.values()];
  if (layers.length) catalog.layers = layers.map(item => item.concept).sort(ordinal);
  // La ruta de una tecnología sigue el menú: primero los grupos ya publicados y después los nuevos, cada uno por orden.
  const position = step => [existing.has(step.group) ? 0 : 1, (groups.get(step.group) ?? existing.get(step.group)).orden, step.orden];
  const compare = (a,b) => position(a).map((value,i) => value - position(b)[i]).find(Boolean) ?? ordinal(a.docId,b.docId);
  const rutas = [...entries].map(([toolKey,list]) => ({
    toolKey,
    file: technologies.get(toolKey)?.file ?? {file:'content/'+toolKey+'/_technology.md'},
    supone: technologies.get(toolKey)?.supone ?? [],
    entries: list.sort(compare),
  }));
  const ways = routes({library,packages,blocks:defs.blocks,technologies:rutas});
  errors.push(...ways.errors);
  for (const [text,rule] of ways.rules) rules.set(text,rule);
  const outputs = registeredOutputs(tree.outputs ?? [],bodies,errors,rules);
  for (const [docId,page] of pages) {
    // La segunda ubicación de una ficha SQL repite la ruta de la primera.
    const ruta = ways.pages.get(page.from ?? docId);
    if (ruta && (ruta.antes.length || ruta.supone.length || ruta.anticipa.length)) page.ruta = ruta;
  }
  for (const link of links) if (!paths.has(link.href)) errors.push(diagnostic(link.at,'Comprueba el enlace ' + link.href));
  dependencies([...catalog.notes,...layers],sources,ids,errors,warnings);
  for (const key of defs.courses?.keys() ?? []) if (!sources.has(key)) errors.push('content/'+key+'/_technology.md:1:1 · Falta el curso migrado.');
  for (const {group,concept} of legacy.supplements ?? []) {
    if (defs.courses?.has(group.slice(0,group.lastIndexOf('/'))) && !groups.has(group)) {
      errors.push('content/'+group+'/_group.md:1:1 · Falta el grupo que incluye '+concept.id+'.');
    }
  }
  const starters=courseStarters(defs.courses ?? new Map(),{cards,bodies,sources,errors,partial:defs.partial});
  return {catalog,bodies,cards,keywords,practice,starters,pages,routes:ways.pages,
    rules,library,packages,rutas,outputs,layers,
    errors:errors.sort(byPosition),warnings:warnings.sort(byPosition)};
}

// Recetas de las fichas especializadas que pueden tener capa (G7), por ID de concepto.
// Solo se leen los grupos con algún Markdown: src/content/notes/<lenguaje>/<grupo>.ts o notes/sql/<grupo>.ts.
async function loadRecipes(tree, legacy) {
  const recipes = new Map();
  const groups = new Set();
  for (const file of tree.files) {
    const [areaId,tool,group] = file.parts;
    if (file.kind === 'note' && file.meta?.monta === undefined && group && legacy.groups.has(areaId+'/'+tool)) groups.add(tool+'/'+group);
  }
  for (const path of [...groups].sort(ordinal)) {
    const [tool,group] = path.split('/');
    const url = new URL('../../src/content/notes/'+path+'.ts',import.meta.url);
    if (!existsSync(url)) continue;
    const sql = tool === 'sql';
    for (const note of (await import(url.href)).notes) {
      const concept = sql ? note.conceptId : note.id;
      recipes.set(concept,{fuente:sql ? 'src/content/notes/sql/'+group+'.ts' : 'specs/'+tool+'.md',tipo:sql ? 'sql' : 'curso',
        herramienta:tool,concepto:concept,ejemplos:new Map(note.examples.map(e => [e.id.slice(e.id.lastIndexOf('/')+1),e])),
        ...(sql && {sql:note})});
    }
  }
  return recipes;
}

export async function readContent(sourceRoot = 'content', options = {}) {
  const legacy = options.legacy ?? base;
  const local = resolve(sourceRoot)===fileURLToPath(new URL('../../content',import.meta.url));
  const courses = options.courses ?? await readCourses(resolve(sourceRoot,'..'),options.activeCourses ?? (local ? activeCourses : []));
  const defs = await definitions({...options,courses});
  const tree = await readTree(sourceRoot, {knownAreas:legacy.areas.map(a=>a.id),knownGroups:legacy.groups});
  defs.resources.set('recetas',await loadRecipes(tree,legacy));
  const content = validate(tree,legacy,defs);
  if (!content.errors.length) await prepareDownloads(courses,content);
  return {tree,legacy,defs,...content};
}
