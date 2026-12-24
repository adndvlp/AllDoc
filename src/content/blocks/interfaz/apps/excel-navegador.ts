import type {App} from '../validate.ts';

// Cuadro Navegador: lo que contiene un libro o una base de datos, para elegir qué se trae.
export const excelNavegador: App = {
  id: 'excel-navegador', nombre: 'Excel · Navegador', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'objetos vista', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Navegador'},
    {id: 'objetos', es: 'Lista de objetos', en: 'Display Options list', donde: 'a la izquierda', area: 'objetos', columna: true},
    {id: 'vista-previa', es: 'Vista previa', en: 'Preview', donde: 'a la derecha', area: 'vista', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Cargar', 'Transformar datos', 'Cancelar']},
  ],
};
