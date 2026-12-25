import type {App} from '../validate.ts';

// Cuadro de Vista > Macros > Grabar macro, que aparece antes de empezar a grabar.
export const excelGrabarMacro: App = {
  id: 'excel-grabar-macro', nombre: 'Excel · Grabar macro', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'tecla', 'guardar', 'descripcion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Grabar macro'},
    {id: 'nombre', es: 'Nombre de la macro', en: 'Macro name', donde: 'en la primera casilla', area: 'nombre', prefijo: 'Nombre de la macro:', defecto: ''},
    {id: 'tecla', es: 'Tecla de método abreviado', en: 'Shortcut key', donde: 'debajo del nombre', area: 'tecla', prefijo: 'Tecla de método abreviado:', defecto: 'CTRL+'},
    {id: 'guardar-en', es: 'Guardar macro en', en: 'Store macro in', donde: 'debajo de la tecla', area: 'guardar', prefijo: 'Guardar macro en:', defecto: 'Este libro'},
    {id: 'descripcion', es: 'Descripción', en: 'Description', donde: 'debajo de Guardar macro en', area: 'descripcion', prefijo: 'Descripción:', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
