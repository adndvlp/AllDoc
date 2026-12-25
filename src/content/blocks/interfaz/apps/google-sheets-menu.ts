import type {App} from '../validate.ts';

// Un menú de Google Sheets abierto, como Formato > Número > Moneda: la opción del menú y, si lo tiene, su submenú.
export const googleSheetsMenu: App = {
  id: 'google-sheets-menu', nombre: 'Google Sheets · menú abierto', acento: '#1a73e8',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['menu', 'opcion', 'lista'],
  zonas: [
    {id: 'menu', es: 'Barra de menús', en: 'Menu bar', donde: 'debajo del nombre del archivo', area: 'menu',
      defecto: ['Archivo', 'Editar', 'Ver', 'Insertar', 'Formato', 'Datos', 'Herramientas', 'Extensiones', 'Ayuda']},
    {id: 'opcion', es: 'Opción del menú', en: 'Menu item', donde: 'en el menú abierto', area: 'opcion', columna: true},
    {id: 'lista', es: 'Submenú', en: 'Submenu', donde: 'junto a la opción, al pasar el mouse sobre ella', area: 'lista', columna: true},
  ],
};
