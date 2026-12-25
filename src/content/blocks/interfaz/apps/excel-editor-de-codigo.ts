import type {App} from '../validate.ts';

// Editor de código de Office Scripts. Las pestañas de abajo y su mensaje solo se dibujan si la ficha los escribe.
export const excelEditorDeCodigo: App = {
  id: 'excel-editor-de-codigo', nombre: 'Excel · Editor de código', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'botones', 'codigo', 'pestanas', 'mensaje'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Título del panel', en: 'Pane title', donde: 'arriba del panel', area: 'titulo', defecto: 'Editor de código'},
    {id: 'nombre', es: 'Nombre del script', en: 'Script name', donde: 'debajo del título', area: 'nombre', defecto: 'Script 1'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'debajo del nombre', area: 'botones', defecto: ['Ejecutar', 'Guardar script']},
    {id: 'codigo', es: 'Código', en: 'Code', donde: 'en el centro del panel', area: 'codigo', columna: true},
    {id: 'pestanas-del-editor', es: 'Pestañas del editor', en: 'Editor tabs', donde: 'debajo del código', area: 'pestanas'},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'abajo del panel', area: 'mensaje'},
  ],
};
