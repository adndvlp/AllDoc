import type {App} from '../validate.ts';

// Panel que Excel abre a la derecha al hacer clic en una tabla dinámica: la lista de campos y las cuatro áreas.
// Las áreas se dibujan siempre, también vacías; la lista de campos, solo si la ficha la escribe.
// Las pestañas Activo y Todos salen cuando el libro tiene un modelo de datos: escríbelas solo en ese caso.
export const excelCamposDeTablaDinamica: App = {
  id: 'excel-campos-de-tabla-dinamica', nombre: 'Excel · panel Campos de tabla dinámica', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'pestanas pestanas', 'campos campos', 'filtros columnas', 'filas valores'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del panel', area: 'titulo', defecto: 'Campos de tabla dinámica'},
    {id: 'pestanas-del-panel', es: 'Pestañas del panel', en: 'Pane tabs', donde: 'debajo de la barra de título', area: 'pestanas'},
    {id: 'campos', es: 'Lista de campos', en: 'Field List', donde: 'debajo de la barra de título, con un cuadrito por campo', area: 'campos', columna: true},
    {id: 'filtros', es: 'Filtros', en: 'Filters', donde: 'abajo del panel, arriba a la izquierda', area: 'filtros', columna: true, prefijo: 'Filtros', defecto: ''},
    {id: 'columnas', es: 'Columnas', en: 'Columns', donde: 'a la derecha de Filtros', area: 'columnas', columna: true, prefijo: 'Columnas', defecto: ''},
    {id: 'filas', es: 'Filas', en: 'Rows', donde: 'debajo de Filtros', area: 'filas', columna: true, prefijo: 'Filas', defecto: ''},
    {id: 'valores', es: 'Valores', en: 'Values', donde: 'debajo de Columnas', area: 'valores', columna: true, prefijo: 'Valores', defecto: ''},
  ],
};
