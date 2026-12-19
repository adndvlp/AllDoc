import type {App} from '../validate.ts';

// Cuadro Mover o copiar de Excel, el que se abre con clic derecho en una pestaña de hoja.
export const excelMoverOCopiar: App = {
  id: 'excel-mover-o-copiar', nombre: 'Excel · Mover o copiar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'lista', 'casilla', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Mover o copiar'},
    {id: 'antes-de-la-hoja', es: 'Antes de la hoja', en: 'Before sheet', donde: 'en el centro del cuadro', area: 'lista', defecto: ['Hoja1', '(mover al final)'], columna: true},
    {id: 'crear-una-copia', es: 'Crear una copia', en: 'Create a copy', donde: 'debajo de la lista', area: 'casilla', defecto: '☐ Crear una copia'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
