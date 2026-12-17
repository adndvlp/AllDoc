import {parseCourse, parseInlineExample} from './lib/course-notes.mjs';

function parseExample(part, id) {
  const example = parseInlineExample(part, id);
  if (id === 'seaborn/introduccion/datasets-de-ejemplo/1') {
    return {...example, external: true, hint: example.hint + ' Ejecuta este ejemplo en Python local con acceso a Internet.'};
  }
  if (id === 'seaborn/introduccion/definicion/1') {
    return {...example, hint: example.hint + ' La gráfica se muestra en Resultado.'};
  }
  return example;
}

export const parseSeabornSource = markdown => parseCourse(markdown, 'seaborn', parseExample, /;\s*/);

if (import.meta.main) {
  import('./content/cli.mjs').then(({run})=>run([process.argv.includes('--check')?'check':'generate'],'seaborn'))
    .catch(error=>{console.error(error.message);process.exitCode=1;});
}
