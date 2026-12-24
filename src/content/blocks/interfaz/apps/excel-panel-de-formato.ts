import type {App} from '../validate.ts';

// Panel que se abre a la derecha al dar formato a una parte de un gráfico: su título y su sección dicen qué parte es.
export const excelPanelDeFormato: App = {
  id: 'excel-panel-de-formato', nombre: 'Excel · panel de formato de un gráfico', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'seccion', 'opciones'],
  zonas: [
    {id: 'titulo', es: 'Título del panel', en: 'Pane Title', donde: 'arriba del panel, a la derecha de la hoja', area: 'titulo', defecto: 'Dar formato a eje'},
    {id: 'seccion', es: 'Sección', en: 'Section', donde: 'debajo del título', area: 'seccion', defecto: 'Opciones del eje'},
    {id: 'opciones', es: 'Opciones', en: 'Options', donde: 'dentro de la sección', area: 'opciones', columna: true},
  ],
};
