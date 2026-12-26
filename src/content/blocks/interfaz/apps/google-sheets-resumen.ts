import type {App} from '../validate.ts';

// La parte de abajo de Google Sheets con varias celdas seleccionadas: el botón Suma y, al pulsarlo, los demás cálculos.
export const googleSheetsResumen: App = {
  id: 'google-sheets-resumen', nombre: 'Google Sheets · resumen de la selección', acento: '#1a73e8',
  columnas: 'minmax(0, 1fr) max-content',
  plantilla: ['cuadricula cuadricula', 'lista lista', 'pestanas suma'],
  zonas: [
    {id: 'cuadricula', es: 'Cuadrícula', en: 'Grid', donde: 'en el centro', area: 'cuadricula', hoja: true},
    {id: 'pestanas', es: 'Pestañas de hoja', en: 'Sheet tabs', donde: 'debajo de la cuadrícula', area: 'pestanas', defecto: ['Hoja 1'], pestanas: true,
      boton: {texto: '+', es: 'Agregar hoja', en: 'Add sheet', inicio: true}},
    {id: 'suma', es: 'Botón Suma', en: 'Sum', donde: 'abajo a la derecha, en la misma línea que las pestañas', area: 'suma', defecto: 'Suma: 0 ▾'},
    {id: 'lista', es: 'Lista de cálculos', en: 'Calculations', donde: 'encima del botón Suma, al pulsarlo', area: 'lista', columna: true},
  ],
};
