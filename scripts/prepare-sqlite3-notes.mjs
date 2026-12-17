import {parseCourse, parseInlineExample} from './lib/course-notes.mjs';

function parseExample(part, id) {
  const example = parseInlineExample(part, id);
  if (id === 'sqlite3/callbacks-y-control-de-ejecucion/interrupt/1') {
    return {...example, external: true, hint: example.hint + ' Ejecútalo en Python local con soporte de hilos.'};
  }
  if (example.language === 'bash') return {...example, external: true};
  if (id === 'sqlite3/conexion-a-sqlite/definicion/1') {
    return {...example, hint: example.hint + ' El editor abre `con` con los datos de tienda. Datos muestra los cambios confirmados. Usa Reiniciar entorno para recuperar los datos iniciales.'};
  }
  return example;
}

export function parseSqlite3Source(markdown) {
  const {groups, bootstrap} = parseCourse(markdown, 'sqlite3', parseExample);
  return {groups, bootstrap: bootstrap + '\n\ncon = abrir_demo()'};
}

if (import.meta.main) {
  import('./content/cli.mjs').then(({run})=>run([process.argv.includes('--check')?'check':'generate'],'sqlite3'))
    .catch(error=>{console.error(error.message);process.exitCode=1;});
}
