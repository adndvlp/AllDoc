import type {App} from '../validate.ts';

// Cuadro Conexiones de informe de una segmentación de datos: un cuadrito por cada tabla dinámica que puede obedecerla.
export const excelConexionesDeInforme: App = {
  id: 'excel-conexiones-de-informe', nombre: 'Excel · Conexiones de informe', acento: '#107c41',
  columnas: 'minmax(0, 3fr) minmax(0, 2fr)',
  plantilla: ['titulo titulo', 'nombre hoja', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Conexiones de informe'},
    {id: 'nombre', es: 'Nombre', en: 'Name', donde: 'en la primera columna de la lista, con un cuadrito por tabla dinámica', area: 'nombre', columna: true, prefijo: 'Nombre', defecto: ''},
    {id: 'hoja', es: 'Hoja', en: 'Sheet', donde: 'en la segunda columna de la lista', area: 'hoja', columna: true, prefijo: 'Hoja', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
