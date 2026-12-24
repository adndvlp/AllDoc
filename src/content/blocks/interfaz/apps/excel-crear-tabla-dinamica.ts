import type {App} from '../validate.ts';

// Cuadro de Insertar > Tabla dinámica. Con otro título y sin ubicación sirve también para Cambiar origen de datos, y sin rango, para el modelo de datos.
export const excelCrearTablaDinamica: App = {
  id: 'excel-crear-tabla-dinamica', nombre: 'Excel · Crear tabla dinámica', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'rango', 'destino', 'celda', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Tabla dinámica desde una tabla o rango'},
    {id: 'rango', es: 'Tabla o rango', en: 'Table/Range', donde: 'debajo de la barra de título', area: 'rango', prefijo: 'Tabla o rango:'},
    {id: 'destino', es: 'Dónde colocar la tabla dinámica', en: 'Choose where to place the PivotTable', donde: 'debajo del rango', area: 'destino', columna: true},
    {id: 'ubicacion', es: 'Ubicación', en: 'Location', donde: 'debajo de las dos opciones', area: 'celda', prefijo: 'Ubicación:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
