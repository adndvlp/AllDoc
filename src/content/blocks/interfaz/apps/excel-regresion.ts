import type {App} from '../validate.ts';

// Cuadro Regresión de Análisis de datos: qué columna se explica, con cuál y dónde va el informe.
export const excelRegresion: App = {
  id: 'excel-regresion', nombre: 'Excel · Regresión', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'rangoy', 'rangox', 'rotulos', 'salida', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Regresión'},
    {id: 'rango-y', es: 'Rango Y de entrada', en: 'Input Y Range', donde: 'debajo de la barra de título', area: 'rangoy', prefijo: 'Rango Y de entrada:'},
    {id: 'rango-x', es: 'Rango X de entrada', en: 'Input X Range', donde: 'debajo del rango Y', area: 'rangox', prefijo: 'Rango X de entrada:'},
    {id: 'rotulos', es: 'Rótulos', en: 'Labels', donde: 'debajo de los rangos', area: 'rotulos', defecto: '☐ Rótulos'},
    {id: 'salida', es: 'Opciones de salida', en: 'Output options', donde: 'debajo de Rótulos', area: 'salida', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'junto a los rangos', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
