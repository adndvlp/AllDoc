import type {App} from '../validate.ts';

// Panel de Datos > Rangos con nombre: el nombre que se da al rango y el rango al que apunta.
export const googleSheetsRangosConNombre: App = {
  id: 'google-sheets-rangos-con-nombre', nombre: 'Google Sheets · panel Rangos con nombre', acento: '#1a73e8',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'rango', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del panel', area: 'titulo', defecto: 'Rangos con nombre'},
    {id: 'nombre', es: 'Nombre', en: 'Name', donde: 'debajo de la barra de título', area: 'nombre', defecto: ''},
    {id: 'rango', es: 'Rango', en: 'Range', donde: 'debajo del nombre', area: 'rango', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del panel', area: 'botones', defecto: ['Cancelar', 'Listo']},
  ],
};
