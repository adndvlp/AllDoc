import type {App} from '../validate.ts';

// Cuadro de Datos > Análisis de hipótesis > Tabla de datos: la celda del cálculo que ocupa la fila de arriba, la columna de la izquierda o las dos.
export const excelTablaDeDatos: App = {
  id: 'excel-tabla-de-datos', nombre: 'Excel · Tabla de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'fila', 'columna', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Tabla de datos'},
    {id: 'celda-de-entrada-fila', es: 'Celda de entrada (fila)', en: 'Row input cell', donde: 'debajo de la barra de título', area: 'fila', prefijo: 'Celda de entrada (fila):', defecto: ''},
    {id: 'celda-de-entrada-columna', es: 'Celda de entrada (columna)', en: 'Column input cell', donde: 'debajo de la celda de entrada de la fila', area: 'columna', prefijo: 'Celda de entrada (columna):', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
