import type {App} from '../validate.ts';

// Cuadro de Transformar > Columna dinámica, en el Editor de Power Query. La función solo se ve al abrir Opciones avanzadas.
export const excelColumnaDinamica: App = {
  id: 'excel-columna-dinamica', nombre: 'Excel · Columna dinámica', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'valores', 'opciones', 'funcion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Columna dinámica'},
    {id: 'columna-de-valores', es: 'Columna de valores', en: 'Values Column', donde: 'debajo de la barra de título', area: 'valores', prefijo: 'Columna de valores:'},
    {id: 'opciones-avanzadas', es: 'Opciones avanzadas', en: 'Advanced options', donde: 'debajo de la columna de valores', area: 'opciones', defecto: '▾ Opciones avanzadas'},
    {id: 'funcion', es: 'Función de valor agregado', en: 'Aggregate Value Function', donde: 'dentro de Opciones avanzadas', area: 'funcion', prefijo: 'Función de valor agregado:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
