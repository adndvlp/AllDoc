import type {App} from '../validate.ts';

// Lista que se abre con el botón + junto a un gráfico: un cuadrito por elemento. El segundo menú solo se dibuja si la ficha lo escribe.
export const excelElementosDeGrafico: App = {
  id: 'excel-elementos-de-grafico', nombre: 'Excel · botón + de un gráfico', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['boton', 'elementos', 'submenu'],
  zonas: [
    {id: 'boton', es: 'Elementos de gráfico', en: 'Chart Elements', donde: 'a la derecha del gráfico seleccionado', area: 'boton', defecto: '+ Elementos de gráfico'},
    {id: 'elementos', es: 'Lista de elementos', en: 'Elements', donde: 'junto al botón, con un cuadrito por elemento', area: 'elementos', columna: true},
    {id: 'submenu', es: 'Segundo menú', en: 'Submenu', donde: 'a la derecha de un elemento, al pulsar su flecha ▸', area: 'submenu', columna: true},
  ],
};
