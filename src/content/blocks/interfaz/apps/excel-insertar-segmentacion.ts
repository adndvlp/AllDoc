import type {App} from '../validate.ts';

// Cuadro que pregunta de qué campos crear una segmentación de datos o una escala de tiempo: un cuadrito por campo.
export const excelInsertarSegmentacion: App = {
  id: 'excel-insertar-segmentacion', nombre: 'Excel · Insertar segmentación de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'campos', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Insertar segmentación de datos'},
    {id: 'campos', es: 'Campos', en: 'Fields', donde: 'en el centro, con un cuadrito por campo', area: 'campos', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
