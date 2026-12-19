// Fichas mínimas del contrato «desde cero» para pruebas y copias de ensayo.
// El texto es sencillo a propósito: estas fichas comprueban la estructura, no enseñan.

const closing = [
  '## Comprueba', '', '¿Qué valor esperas si repites el ejemplo?', '',
  '### Respuesta', '', 'El mismo resultado del ejemplo.', '',
  '## Error frecuente', '', 'Escribir el resultado sin revisar los datos de partida.', '',
];
const exercise = ['## Ejercicio', '', 'Repite el ejemplo con otro valor.', '', '### Solución', '', 'Cambia el valor y compara el resultado.', ''];

// Lleva una ficha heredada al contrato nuevo conservando sus ejemplos y su recordatorio.
// Cada ficha enseña un concepto distinto, porque una ruta no enseña dos veces el mismo.
export function promote(file, ensena = file.id.split('/').slice(2).join('-')) {
  delete file.meta.plantilla;
  Object.assign(file.meta, {ensena, terminos: [ensena.replaceAll('-', ' ')], referencia: 'https://dle.rae.es/concepto'});
  const first = file.body.indexOf('\n## Ejemplo');
  file.body = file.body.slice(0, first).replace('## Explicación',
    '## Qué aprenderás\n\nA reconocer el concepto de esta ficha.\n\n## Para qué sirve\n\nResuelve una tarea concreta.\n\n## Idea intuitiva')
    + '\n\n## Definición precisa\n\nLa definición coincide con la referencia oficial.\n'
    + file.body.slice(first).replace('## Para recordar', closing.join('\n') + '\n## Para recordar')
    + '\n' + exercise.join('\n');
  return file;
}

// Construye una ficha válida a partir de lo que distingue a cada caso de prueba.
// Sin orden, sirve como ficha compartida de content/_compartidas.
export function ficha({titulo, orden, ensena, terminos = [ensena.replaceAll('-', ' ')], cabecera = '', objetivo, idea,
  ejemplo, resultado, encabezado = '## Ejemplo', recordar}) {
  return [
    '---', 'titulo: ' + titulo, ...(orden === undefined ? [] : ['orden: ' + orden]), cabecera + 'ensena: ' + ensena,
    'terminos: [' + terminos.join(', ') + ']', 'referencia: https://dle.rae.es/doble', '---', '',
    '## Qué aprenderás', '', objetivo, '',
    '## Para qué sirve', '', 'Evita repetir el cálculo a mano.', '',
    '## Idea intuitiva', '', idea, '',
    '## Definición precisa', '', 'La regla vale para cualquier cantidad.', '',
    encabezado, '', ejemplo, '',
    '### Resultado', '', resultado, '',
    ...closing,
    '## Para recordar', '', recordar, '',
    ...exercise,
  ].join('\n');
}
