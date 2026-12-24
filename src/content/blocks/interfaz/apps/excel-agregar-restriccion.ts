import type {App} from '../validate.ts';

// Cuadro que abre el botón Agregar de Parámetros de Solver. Se lee como una frase: esta celda, esta relación, este límite.
export const excelAgregarRestriccion: App = {
  id: 'excel-agregar-restriccion', nombre: 'Excel · Agregar restricción', acento: '#107c41',
  columnas: 'minmax(0, 1fr) auto minmax(0, 1fr)',
  plantilla: ['titulo titulo titulo', 'referencia relacion restriccion', 'botones botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Agregar restricción'},
    {id: 'referencia', es: 'Referencia de celda', en: 'Cell Reference', donde: 'a la izquierda', area: 'referencia', prefijo: 'Referencia de celda:', defecto: ''},
    {id: 'relacion', es: 'Relación', en: 'Relationship', donde: 'en el centro, una lista desplegable', area: 'relacion', defecto: '<= ▾'},
    {id: 'restriccion', es: 'Restricción', en: 'Constraint', donde: 'a la derecha', area: 'restriccion', prefijo: 'Restricción:', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Agregar', 'Cancelar']},
  ],
};
