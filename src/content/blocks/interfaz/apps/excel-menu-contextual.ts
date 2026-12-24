import type {App} from '../validate.ts';

// Menú que se abre con el botón derecho del ratón sobre una celda o sobre otro elemento, como una pestaña de hoja o una columna de un gráfico. El segundo menú solo se dibuja si la ficha lo escribe.
export const excelMenuContextual: App = {
  id: 'excel-menu-contextual', nombre: 'Excel · menú del botón derecho', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['celda', 'elemento', 'menu', 'submenu'],
  zonas: [
    {id: 'celda', es: 'Celda', en: 'Cell', donde: 'en la cuadrícula, donde se hizo clic', area: 'celda', prefijo: 'Clic derecho en'},
    {id: 'elemento', es: 'Elemento', en: 'Item', donde: 'donde se hizo clic', area: 'elemento', prefijo: 'Clic derecho en'},
    {id: 'menu', es: 'Menú contextual', en: 'Context Menu', donde: 'junto al ratón', area: 'menu', columna: true},
    {id: 'submenu', es: 'Segundo menú', en: 'Submenu', donde: 'a la derecha del primero, al elegir una opción con ▸', area: 'submenu', columna: true},
  ],
};
