import type {App} from '../validate.ts';

// Panel de Datos > Consultas y conexiones: un elemento por cada importación guardada en el libro, con su estado debajo.
export const excelConsultasYConexiones: App = {
  id: 'excel-consultas-y-conexiones', nombre: 'Excel · panel Consultas y conexiones', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'pestanas', 'lista'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del panel', area: 'titulo', defecto: 'Consultas y conexiones'},
    {id: 'pestanas-del-panel', es: 'Pestañas del panel', en: 'Pane tabs', donde: 'debajo de la barra de título', area: 'pestanas', defecto: ['Consultas', 'Conexiones']},
    {id: 'lista', es: 'Lista de consultas', en: 'Queries list', donde: 'debajo de las pestañas', area: 'lista', columna: true},
  ],
};
