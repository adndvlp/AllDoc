import type {App} from '../validate.ts';

// Cuadro de Fórmulas > Comprobación de errores: recorre una a una las celdas marcadas y propone qué hacer con cada una.
export const excelComprobacionDeErrores: App = {
  id: 'excel-comprobacion-de-errores', nombre: 'Excel · Comprobación de errores', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'celda', 'explicacion', 'acciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Comprobación de errores'},
    {id: 'celda', es: 'Celda marcada', en: 'Error in cell', donde: 'a la izquierda, con su fórmula debajo', area: 'celda', columna: true},
    {id: 'explicacion', es: 'Explicación', en: 'Explanation', donde: 'debajo de la celda marcada', area: 'explicacion'},
    {id: 'acciones', es: 'Botones de acción', en: 'Action buttons', donde: 'a la derecha del cuadro', area: 'acciones', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Anterior', 'Siguiente']},
  ],
};
