import type {App} from '../validate.ts';

// Panel Historial de versiones: una entrada por versión guardada, con la fecha y quién la cambió.
export const excelHistorialDeVersiones: App = {
  id: 'excel-historial-de-versiones', nombre: 'Excel · Historial de versiones', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'versiones', 'acciones'],
  zonas: [
    {id: 'titulo', es: 'Título del panel', en: 'Pane Title', donde: 'arriba del panel, a la derecha de la hoja', area: 'titulo', defecto: 'Historial de versiones'},
    {id: 'versiones', es: 'Lista de versiones', en: 'Versions list', donde: 'debajo del título, de la más nueva a la más vieja', area: 'versiones', columna: true},
    {id: 'acciones', es: 'Acciones', en: 'Actions', donde: 'debajo de la versión elegida', area: 'acciones'},
  ],
};
