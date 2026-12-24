import type {App} from '../validate.ts';

// Cuadro Guardar como: en qué carpeta queda el archivo, con qué nombre y de qué tipo.
export const excelGuardarComo: App = {
  id: 'excel-guardar-como', nombre: 'Excel · Guardar como', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'carpeta', 'nueva', 'nombre', 'tipo', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Guardar como'},
    {id: 'carpeta', es: 'Carpeta', en: 'Folder', donde: 'debajo de la barra de título', area: 'carpeta'},
    {id: 'nueva-carpeta', es: 'Nueva carpeta', en: 'New folder', donde: 'debajo de la carpeta', area: 'nueva'},
    {id: 'nombre-de-archivo', es: 'Nombre de archivo', en: 'File name', donde: 'en la parte baja del cuadro', area: 'nombre', prefijo: 'Nombre de archivo:'},
    {id: 'tipo', es: 'Tipo', en: 'Save as type', donde: 'debajo del nombre de archivo', area: 'tipo', prefijo: 'Tipo:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Guardar', 'Cancelar']},
  ],
};
