import type {App} from '../validate.ts';

// Cuadro de Inicio > Editor avanzado, en el Editor de Power Query: la consulta entera, escrita en M, con una línea por paso.
export const excelEditorAvanzado: App = {
  id: 'excel-editor-avanzado', nombre: 'Excel · Editor avanzado', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'consulta', 'codigo', 'comprobacion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Editor avanzado'},
    {id: 'consulta', es: 'Nombre de la consulta', en: 'Query name', donde: 'debajo de la barra de título', area: 'consulta'},
    {id: 'codigo', es: 'Código de la consulta', en: 'Query code', donde: 'en el centro del cuadro', area: 'codigo', columna: true},
    {id: 'comprobacion', es: 'Comprobación', en: 'Syntax check', donde: 'abajo, a la izquierda', area: 'comprobacion', defecto: '✓ No se han detectado errores de sintaxis.'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Listo', 'Cancelar']},
  ],
};
