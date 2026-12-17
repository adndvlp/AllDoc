import {parseCourse, parseInlineExample} from './lib/course-notes.mjs';

function parseExample(part, id) {
  const example = parseInlineExample(part, id);
  if (/^matplotlib\/interactividad\/(eventos-callbacks|widgets)\//.test(id)) {
    return {...example, external: true, hint: example.hint + ' Ejecuta este ejemplo en Python local o Jupyter con un backend interactivo.'};
  }
  if (id === 'matplotlib/fundamentos/definicion/1') {
    return {...example, hint: example.hint + ' En AllDoc la gráfica aparece en Resultado y se puede descargar en PNG.'};
  }
  return example;
}

export const parseMatplotlibSource = markdown => parseCourse(markdown, 'matplotlib', parseExample);

if (import.meta.main) {
  import('./content/cli.mjs').then(({run})=>run([process.argv.includes('--check')?'check':'generate'],'matplotlib'))
    .catch(error=>{console.error(error.message);process.exitCode=1;});
}
