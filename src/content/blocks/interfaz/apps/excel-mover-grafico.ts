import type {App} from '../validate.ts';

// Cuadro de Diseño de gráfico > Mover gráfico: lleva un gráfico a otra hoja del libro.
export const excelMoverGrafico: App = {
  id: 'excel-mover-grafico', nombre: 'Excel · Mover gráfico', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'destino hoja', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Mover gráfico'},
    {id: 'destino', es: 'Dónde colocar el gráfico', en: 'Choose where to place the chart', donde: 'a la izquierda', area: 'destino', columna: true, defecto: ['○ Hoja nueva', '◉ Objeto en']},
    {id: 'hoja', es: 'Lista de hojas', en: 'Sheet list', donde: 'a la derecha de Objeto en', area: 'hoja', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
