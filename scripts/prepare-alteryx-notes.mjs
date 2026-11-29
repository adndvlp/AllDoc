import {createCourseArchive, emitCourse, fence, parseCourse, parseExternalExample} from './lib/course-notes.mjs';

const tables = ['clientes', 'pedidos', 'productos', 'items', 'leads', 'tiendas_geo', 'modelo_lineal', 'ab_prueba'];

function parseLab(data) {
  const csvBlocks = new RegExp('^\\*\\*(\\w+)\\*\\*([^\\n]*)\\n\\n' + fence + 'csv\\n([\\s\\S]+?)\\n' + fence + '$', 'gm');
  const conventionsStart = data.indexOf('- Enteros:');
  if (conventionsStart < 0) throw new Error('Faltan las instrucciones del laboratorio de Alteryx');
  const files = {};
  const instructions = data.slice(conventionsStart).trimEnd().replace(csvBlocks, (_, name, description, csv) => {
    files[name + '.csv'] = csv;
    return '`' + name + '.csv`' + description;
  });
  if (Object.keys(files).length !== tables.length || tables.some(name => !Object.hasOwn(files, name + '.csv'))) {
    throw new Error('Faltan archivos del laboratorio de Alteryx');
  }
  const guide = [
    '# Preparar los datos en Alteryx Designer',
    'Abre cada CSV que use la ficha con una herramienta Input Data independiente. Configura UTF-8, coma como separador y encabezados en la primera fila. Añade Select a cada rama para asignar los tipos que se indican abajo. Parte de estos datos originales salvo que la ficha indique una preparación previa.',
    instructions,
  ].join('\n\n');
  return {...files, 'preparar-datos.md': guide};
}

async function prepareAlteryxSource(markdown) {
  const {groups, bootstrap} = parseCourse(markdown, 'alteryx', parseExternalExample, /;\s*/, parseLab);
  const lab = await createCourseArchive('alteryx-laboratorio', bootstrap);
  return {groups, downloads: {'alteryx-laboratorio.zip': lab}};
}

if (import.meta.main) {
  const count = await emitCourse({tool: 'alteryx', component: 'Alteryx',
    parse: prepareAlteryxSource, check: process.argv.includes('--check')});
  console.log(`alteryx: ${count} fichas cotejadas con specs/alteryx.md.`);
}
