import type {App} from '../validate.ts';

// Cuadro Agrupar de una tabla dinámica con fechas. Excel rellena solo la primera y la última fecha.
export const excelAgrupar: App = {
  id: 'excel-agrupar', nombre: 'Excel · Agrupar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'comienzo', 'final', 'por', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Agrupar'},
    {id: 'comienzo', es: 'Comenzar en', en: 'Starting at', donde: 'debajo de la barra de título', area: 'comienzo', prefijo: '☑ Comenzar en:', defecto: '(lo rellena Excel)'},
    {id: 'final', es: 'Terminar en', en: 'Ending at', donde: 'debajo de Comenzar en', area: 'final', prefijo: '☑ Terminar en:', defecto: '(lo rellena Excel)'},
    {id: 'por', es: 'Por', en: 'By', donde: 'en el centro del cuadro, una lista', area: 'por', columna: true, prefijo: 'Por'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
