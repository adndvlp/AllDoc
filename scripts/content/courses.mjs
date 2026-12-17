import {adaptHttpx} from '../prepare-httpx-notes.mjs';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {diagnostic} from './read.mjs';
import {courseRegistrations} from '../../src/practice/providers/courses.ts';

// Únicamente contratos heredados. Un curso v1 nuevo no necesita una entrada aquí.
const dataArea = 'analisis-de-datos';
const definitions = [
  {tool:'excel',label:'Excel',order:10,component:'Excel',language:'excel',plain:'text',
    review:['libro-hojas-y-celdas/rangos-y-seleccion','hoja'],
    dataset:'excel-sales',dataExtension:'json',profileId:'excel-ironcalc',resource:'excel-ventas@1',
    parse:async text=>(await import('../prepare-excel-notes.mjs')).parseExcelSource(text)},
  {tool:'google-sheets',label:'Google Sheets',order:20,component:'GoogleSheets',language:'excel',plain:'text',
    dataset:'google-sheets-ventas',dataExtension:'json',profileId:'google-sheets-ironcalc',resource:'google-ventas@1',
    legacyLanguages:{excel:'excel-formula'},
    parse:async text=>(await import('../prepare-google-sheets-notes.mjs')).parseGoogleSheetsSource(text)},
  {tool:'powerbi',label:'Power BI',order:100,component:'PowerBi',downloads:['powerbi-laboratorio.zip'],
    review:['visuales-basicos/definicion','grafica'],
    parse:async text=>(await import('../prepare-powerbi-notes.mjs')).preparePowerBiSource(text)},
  {tool:'tableau',label:'Tableau',order:110,component:'Tableau',downloads:['tableau-laboratorio.zip'],
    review:['graficos-basicos/definicion','grafica'],
    parse:async text=>(await import('../prepare-tableau-notes.mjs')).prepareTableauSource(text)},
  {tool:'power-query',label:'Power Query',order:20,component:'PowerQuery',downloads:['power-query-datos.zip'],
    parse:async text=>(await import('../prepare-power-query-notes.mjs')).preparePowerQuerySource(text)},
  {tool:'dbt',label:'dbt',order:120,component:'Dbt',downloads:['tienda_dbt.zip'],
    parse:async text=>(await import('../prepare-dbt-notes.mjs')).prepareDbtSource(text)},
  {tool:'alteryx',label:'Alteryx',order:121,component:'Alteryx',downloads:['alteryx-laboratorio.zip'],
    parse:async text=>(await import('../prepare-alteryx-notes.mjs')).prepareAlteryxSource(text)},
  {tool:'pyspark',label:'Apache Spark (PySpark)',order:130,component:'Pyspark',downloads:['lab_pyspark.py'],
    parse:async text=>(await import('../prepare-pyspark-notes.mjs')).parsePysparkSource(text)},
  {tool:'airflow',label:'Apache Airflow',order:140,component:'Airflow',downloads:['airflow-laboratorio.zip'],
    parse:async text=>(await import('../prepare-airflow-notes.mjs')).prepareAirflowSource(text)},
  {tool:'databricks',label:'Databricks',order:150,component:'Databricks',downloads:['databricks-laboratorio.zip'],
    parse:async text=>(await import('../prepare-databricks-notes.mjs')).prepareDatabricksSource(text)},
  {tool:'snowflake',label:'Snowflake',order:151,component:'Snowflake',downloads:['snowflake-laboratorio.zip'],
    parse:async text=>(await import('../prepare-snowflake-notes.mjs')).prepareSnowflakeSource(text)},
  {tool:'pandas',label:'Pandas',order:40,component:'Pandas',
    dataset:'pandas-commerce',dataExtension:'py',profileId:'python-pandas-comercio',language:'python',implicitLanguage:true,
    parse:async text=>(await import('../prepare-pandas-notes.mjs')).parsePandasSource(text)},
  {tool:'openpyxl',label:'openpyxl',order:41,component:'Openpyxl',
    dataset:'openpyxl-sales',dataExtension:'py',profileId:'python-openpyxl',language:'python',
    parse:async text=>(await import('../prepare-openpyxl-notes.mjs')).parseOpenpyxlSource(text)},
  {tool:'numpy',label:'NumPy',order:50,component:'Numpy',
    dataset:'numpy-sales',dataExtension:'py',profileId:'python-numpy',language:'python',implicitLanguage:true,
    parse:async text=>(await import('../prepare-numpy-notes.mjs')).parseNumpySource(text)},
  {tool:'scipy',label:'SciPy',order:51,component:'Scipy',
    dataset:'scipy-business',dataExtension:'py',profileId:'python-scipy',language:'python',implicitLanguage:true,
    parse:async text=>(await import('../prepare-scipy-notes.mjs')).parseScipySource(text)},
  {tool:'matplotlib',label:'Matplotlib',order:60,component:'Matplotlib',
    dataset:'matplotlib-sales',dataExtension:'py',profileId:'python-matplotlib',language:'python',
    parse:async text=>(await import('../prepare-matplotlib-notes.mjs')).parseMatplotlibSource(text)},
  {tool:'seaborn',label:'Seaborn',order:61,component:'Seaborn',
    dataset:'seaborn-branches',dataExtension:'py',profileId:'python-seaborn',language:'python',
    parse:async text=>(await import('../prepare-seaborn-notes.mjs')).parseSeabornSource(text)},
  {tool:'sqlalchemy',label:'SQLAlchemy',order:70,component:'Sqlalchemy',
    dataset:'sqlalchemy-sales',dataExtension:'py',profileId:'python-sqlalchemy',language:'python',
    parse:async text=>(await import('../prepare-sqlalchemy-notes.mjs')).parseSqlalchemySource(text)},
  {tool:'sqlite3',label:'sqlite3',order:71,component:'Sqlite3',
    dataset:'sqlite3-shop',dataExtension:'py',profileId:'python-sqlite3',language:'python',
    parse:async text=>(await import('../prepare-sqlite3-notes.mjs')).parseSqlite3Source(text)},
  {tool:'mysql-connector-python',label:'mysql-connector-python',order:72,component:'MysqlConnectorPython',
    downloads:['datos.sql','lab_mysql.py'],
    parse:async text=>(await import('../prepare-mysql-connector-python-notes.mjs')).parseMysqlConnectorPythonSource(text)},
  {tool:'psycopg',label:'psycopg',order:73,component:'Psycopg',
    downloads:['lab_psycopg.py'],
    parse:async text=>(await import('../prepare-psycopg-notes.mjs')).parsePsycopgSource(text)},
  {tool:'requests',label:'requests',order:80,component:'Requests',
    dataset:'requests-orders',dataExtension:'py',profileId:'python-requests',language:'python',downloadLabel:'Descargar el servidor de práctica local',
    parse:async text=>(await import('../prepare-requests-notes.mjs')).parseRequestsSource(text)},
  {tool:'httpx',label:'httpx',order:81,component:'Httpx',
    dataset:'httpx-orders',dataExtension:'py',profileId:'python-httpx',language:'python',downloadLabel:'Descargar los datos y la API simulada',adapt:adaptHttpx,
    parse:async text=>(await import('../prepare-httpx-notes.mjs')).parseHttpxSource(text)},
  {tool:'json',label:'json',order:82,component:'Json',
    dataset:'json-orders',dataExtension:'py',profileId:'python-json',language:'python',
    parse:async text=>(await import('../prepare-json-notes.mjs')).parseJsonSource(text)},
  {tool:'r',label:'R',order:90,component:'R',
    dataset:'r-commerce',dataExtension:'R',profileId:'r-webr',language:'r',
    parse:async text=>(await import('../prepare-r-notes.mjs')).parseRSource(text)},
];

export const adapters = new Map(definitions.map(item=>{
  const starter=item.dataset && !item.resource
    ? courseRegistrations.find(({profile})=>profile.id===item.profileId)?.profile.defaultExampleId
    : undefined;
  if (item.dataset && !item.resource && !starter) throw Error('Falta el ejemplo de inicio de '+item.tool+'.');
  const setup = item.dataset && !item.resource
    ? {component:'CourseDownload',props:{tool:item.tool,extension:item.dataExtension,label:item.downloadLabel}}
    : {component:item.component+'Notes'};
  return [item.tool,{area:dataArea,...item,key:dataArea+'/'+item.tool,setup,starter}];
}));
export const activeCourses = ['excel','powerbi','tableau','google-sheets','power-query','dbt','alteryx','pyspark','airflow','databricks','snowflake','pandas','openpyxl','numpy','scipy','matplotlib','seaborn','sqlalchemy','sqlite3','mysql-connector-python','psycopg','requests','httpx','json','r'];

export async function readCourses(root,tools) {
  const courses = new Map();
  for (const tool of tools) {
    const adapter = adapters.get(tool);
    if (!adapter || courses.has(adapter.key)) throw Error('Tecnología no reconocida o duplicada: '+tool);
    const resource = await readFile(join(root,'specs',tool+'.md'),'utf8');
    const {groups,dependentDownload,...assets} = await adapter.parse(resource);
    if (groups.length) throw Error('Dos fuentes para '+tool+'. Deja únicamente los recursos y fuentes en specs/'+tool+'.md.');
    courses.set(adapter.key,{...adapter,assets,dependentDownload});
  }
  return courses;
}

// El editor necesita el código inicial incluso si la ficha ya no usa la
// plantilla de compatibilidad. Evita depender del módulo de todo el grupo.
export function courseStarters(courses,{cards,bodies,sources,errors,partial}) {
  const starters={};
  for (const course of courses.values()) {
    const id=course.starter;
    if (!id) continue;
    const source=course.area+'/'+id.slice(0,id.lastIndexOf('/'));
    const file=sources.get(source);
    // Los ensayos por grupo pueden no incluir la ficha inicial.
    if (!file) {
      if (!partial) errors.push(diagnostic({file:'content/'+source+'.md'},'Falta la ficha de inicio de '+course.label+'.'));
      continue;
    }
    const original=cards.get(source)?.examples.find(example=>example.id===id);
    const common=bodies.get(source)?.ejemplos.find(example=>example.id===course.area+'/'+id);
    const example=common?.contenido.find(block=>block.tipo==='codigo' && block.datos.probar)?.datos;
    const code=original && !original.external ? (original.practiceCode ?? original.code) : (example?.practiceCode ?? example?.code);
    const language=original?.language ?? example?.language ?? course.language;
    if (!code || language!==course.language) {
      const key=id.slice(id.lastIndexOf('/')+1);
      errors.push(diagnostic(file,'El editor usa este ejemplo de inicio. Conserva ## Ejemplo ['+key+'] y un bloque '+course.language+' probar.'));
    } else starters[course.profileId]={id,code};
  }
  return starters;
}

// Algunos laboratorios incluyen el código de una ficha. Construirlos con la
// fuente recién validada mantiene una sola copia editable del ejemplo.
export async function prepareDownloads(courses,content) {
  for (const course of courses.values()) {
    const link=course.dependentDownload;
    if (!link) continue;
    const id=course.key+'/'+link.source;
    const key=link.source+'/'+link.example;
    const converted=content.cards.get(id)?.examples.find(item=>item.id===course.tool+'/'+key);
    const example=content.bodies.get(id)?.ejemplos.find(item=>item.id===id+'/'+link.example);
    const block=example?.contenido.find(item=>item.tipo==='codigo');
    const snippet=converted ?? (block && {...block.datos,title:example.titulo});
    try {
      if (!snippet) throw Error('Falta el ejemplo ['+link.example+'] que prepara la descarga de '+course.label+'.');
      course.assets.downloads=await link.build(snippet);
    } catch (error) {
      content.errors.push(diagnostic({file:'content/'+id+'.md'},error.message));
    }
  }
}

// La plantilla curso solo existe para conservar salidas y acciones anteriores.
// Una ficha ordinaria, también dentro de estos grupos, usa el lector v1 completo.
export function courseBody(file,body,adapter) {
  const fail = detail=>{throw Error(diagnostic(file,detail+' Usa la plantilla normal para otros bloques.'));};
  const paragraph = blocks=>{
    if (blocks.length!==1 || blocks[0].tipo!=='texto') fail('Se esperaba un párrafo en la ficha convertida.');
    return blocks[0].datos.map(part=>part.value).join('');
  };
  if (body.objetivo || body.error || body.ejercicio || body.requiere.length || file.meta.practica !== undefined) {
    fail('Quita plantilla: curso para usar las secciones opcionales.');
  }
  paragraph(body.explicacion);
  const examples=body.ejemplos.map(item=>{
    const key=item.id.split('/').at(-1);
    const id=body.id.slice(adapter.area.length+1)+'/'+key;
    if (!item.titulo) fail('Falta el título de '+id+'.');
    const parts=[...item.contenido];
    let steps, instructions, language=adapter.plain, code='', external=true, hint='';
    if (parts[0]?.tipo==='lista') {
      const list=parts.shift().datos;
      if (list.start!==1) fail('Los pasos comienzan en 1.');
      steps=list.items.map(paragraph);
    }
    if (parts[0]?.tipo==='texto' && parts[1]?.tipo==='codigo') instructions=paragraph([parts.shift()]);
    if (parts[0]?.tipo==='codigo') {
      const snippet=parts.shift().datos;
      language=adapter.legacyLanguages?.[snippet.language] ?? snippet.language;
      code=snippet.code;
      external=!snippet.probar;
    }
    if (parts[0]?.tipo==='texto') hint=paragraph([parts.shift()]);
    if (parts.some(block=>['texto','codigo','lista','tabla'].includes(block.tipo))) fail('Orden de ejemplo no representable en '+id+'.');
    const output=item.resultado[0];
    const textOutput=item.resultado.length===1 && output.tipo==='codigo' && output.datos.language==='text'
      ? output.datos.code : paragraph(item.resultado);
    const resultLabel=item.resultLabel ?? 'Ver resultado esperado';
    if (!language) return {id,title:item.titulo,code,...(steps && {steps}),external:true,
      hint,textOutput,resultLabel,...(parts.length && {blocks:parts})};
    const example={id,title:item.titulo,...(!adapter.implicitLanguage && {language}),code,...(instructions && {instructions}),
      ...(steps && {steps}),hint,textOutput,resultLabel,
      ...(external && {external:true}),...(parts.length && {blocks:parts})};
    return adapter.adapt ? adapter.adapt(example) : example;
  });
  return {id:body.id,remember:paragraph(body.recordar),...(body.nota && {note:paragraph(body.nota)}),examples};
}

export function courseModel(course,{catalog,cards,keywords}) {
  const groups = [];
  const byId=new Map();
  for (const group of catalog.groups) {
    if (group.toolKey!==course.key) continue;
    const item={key:group.id,label:group.titulo,children:[]};
    groups.push(item);
    byId.set(group.id,item);
  }
  for (const {id,titulo,descripcion} of catalog.notes) {
    if (!id.startsWith(course.key+'/') || !cards.has(id)) continue;
    const [,,group,key]=id.split('/');
    byId.get(group).children.push({meta:{id,label:key==='definicion'?'Definición':titulo,
      description:descripcion,keywords:keywords[id]},body:cards.get(id)});
  }
  return {...course.assets,groups:groups.filter(group=>group.children.length)};
}
