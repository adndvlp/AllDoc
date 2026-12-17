import {createCourseArchive, fence, parseCourse, parseExternalExample} from './lib/course-notes.mjs';

function parseLab(data) {
  const readBlock = language => new RegExp('^' + fence + language + '\n([\\s\\S]+?)\n' + fence + '$', 'm').exec(data)?.[1];
  const sql = readBlock('sql');
  const notebook = readBlock('python');
  if (!sql || !notebook) throw new Error('Falta la preparación SQL o Python del laboratorio de Databricks');
  return {'preparar.sql': sql, 'preparar-notebook.py': notebook};
}

export async function prepareDatabricksSource(markdown) {
  const {groups, bootstrap} = parseCourse(markdown, 'databricks', parseExternalExample, /,\s*/, parseLab);
  async function build(ingestion) {
    if (ingestion?.language !== 'python' || ingestion.title !== 'Preparar una fuente de laboratorio') {
      throw new Error('Falta el ejemplo Python que prepara los CSV de Databricks');
    }
    const lab = await createCourseArchive('databricks-laboratorio', {
      ...bootstrap,
      'preparar-archivos.py': "spark.sql('CREATE VOLUME IF NOT EXISTS lab_files')\n" + ingestion.code,
    });
    return {'databricks-laboratorio.zip': lab};
  }
  if (!groups.length) return {groups,dependentDownload:{source:'ingesta-de-datos/definicion',example:'1',build}};
  const ingestion = groups.find(group => group.key === 'ingesta-de-datos')?.children[0].body.examples[0];
  return {groups,downloads:await build(ingestion)};
}

if (import.meta.main) {
  import('./content/cli.mjs').then(({run})=>run([process.argv.includes('--check')?'check':'generate'],'databricks'))
    .catch(error=>{console.error(error.message);process.exitCode=1;});
}
