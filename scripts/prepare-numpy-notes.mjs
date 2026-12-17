import {parseCourse, parseTextExample} from './lib/course-notes.mjs';

const localExamples = new Map([
  ['numpy/precision-y-errores-numericos/errstate-y-seterr/1',
    'Ejecuta este ejemplo en Python local para observar FloatingPointError. El editor omite esa excepción en esta división.'],
  ['numpy/archivos-e-intercambio-de-datos/memmap/1',
    'Ejecuta este ejemplo en Python local. El sistema de archivos del editor no admite este mapeo.'],
]);

function parseExample(part, id) {
  const example = parseTextExample(part, id, 'Resultado');
  const {title, textOutput} = example;
  let {code, hint} = example;
  const local = localExamples.get(id);
  if (id === 'numpy/dimensiones-y-ejes/resize/1') {
    code = code.replace('a.resize(5)', 'a.resize(5, refcheck=False)');
    hint += ' Aquí se omite la comprobación de referencias porque a es un array recién creado sin vistas ni alias.';
  }
  if (local) hint += ' ' + local;
  return {id, title, code, hint, textOutput, resultLabel: 'Ver resultado en NumPy 2.3.5', ...(local ? {external: true} : {})};
}

export const parseNumpySource = markdown => parseCourse(markdown, 'numpy', parseExample, /;\s*/);

if (import.meta.main) {
  import('./content/cli.mjs').then(({run})=>run([process.argv.includes('--check')?'check':'generate'],'numpy'))
    .catch(error=>{console.error(error.message);process.exitCode=1;});
}
