import type {App} from '../validate.ts';

// Cuadro que se abre al elegir una condición en el filtro de una columna, en el Editor de Power Query. El botón a la izquierda del valor deja usar un parámetro.
export const excelFiltrarFilas: App = {
  id: 'excel-filtrar-filas', nombre: 'Excel · Filtrar filas', acento: '#107c41',
  columnas: 'auto minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'modo modo', 'columna columna', 'condicion condicion', 'clase valor', 'lista lista', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Filtrar filas'},
    {id: 'modo', es: 'Modo', en: 'Mode', donde: 'debajo de la barra de título', area: 'modo', defecto: ['◉ Básico', '○ Uso avanzado']},
    {id: 'columna', es: 'Columna', en: 'Column', donde: 'debajo del modo', area: 'columna', prefijo: 'Conservar las filas donde:'},
    {id: 'condicion', es: 'Condición', en: 'Condition', donde: 'debajo de la columna', area: 'condicion'},
    {id: 'clase-de-valor', es: 'Clase de valor', en: 'Value kind', donde: 'en un botón a la izquierda del valor', area: 'clase'},
    {id: 'valor', es: 'Valor', en: 'Value', donde: 'a la derecha del botón', area: 'valor'},
    {id: 'lista', es: 'Lista del botón', en: 'Button list', donde: 'debajo del botón, al pulsarlo', area: 'lista', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
