import type {App} from '../validate.ts';

// Un dashboard terminado, sin líneas de cuadrícula: las tarjetas arriba, el gráfico debajo y, al final, de dónde salen los datos.
export const excelTablero: App = {
  id: 'excel-tablero', nombre: 'Excel · dashboard en una hoja', acento: '#107c41',
  columnas: 'repeat(3, minmax(0, 1fr))',
  plantilla: ['titulo titulo titulo', 'fecha fecha fecha', 'tarjetaa tarjetab tarjetac', 'segmentacion segmentacion segmentacion', 'grafico grafico grafico', 'pie pie pie'],
  zonas: [
    {id: 'titulo', es: 'Título', en: 'Title', donde: 'arriba a la izquierda', area: 'titulo'},
    {id: 'fecha', es: 'Fecha', en: 'Date', donde: 'debajo del título', area: 'fecha', columna: true},
    {id: 'tarjeta-1', es: 'Primera tarjeta', en: 'First card', donde: 'debajo del título, a la izquierda', area: 'tarjetaa', tarjeta: true},
    {id: 'tarjeta-2', es: 'Segunda tarjeta', en: 'Second card', donde: 'en el centro de la fila de tarjetas', area: 'tarjetab', tarjeta: true},
    {id: 'tarjeta-3', es: 'Tercera tarjeta', en: 'Third card', donde: 'a la derecha de la fila de tarjetas', area: 'tarjetac', tarjeta: true},
    {id: 'segmentacion', es: 'Segmentación de datos', en: 'Slicer', donde: 'debajo de las tarjetas', area: 'segmentacion'},
    {id: 'grafico', es: 'Gráfico', en: 'Chart', donde: 'debajo de las tarjetas', area: 'grafico', grafico: true},
    {id: 'pie', es: 'Pie', en: 'Footer', donde: 'abajo del todo', area: 'pie'},
  ],
};
