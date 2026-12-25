import type {App} from '../validate.ts';

// Editor de Visual Basic (Alt+F11), la ventana donde se lee y se escribe el código de las macros.
// La lista de un menú y los cuadros Objeto y Procedimiento solo se dibujan si la ficha los escribe.
export const excelEditorDeVba: App = {
  id: 'excel-editor-de-vba', nombre: 'Excel · Editor de Visual Basic', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'menu menu', 'lista lista', 'proyecto proyecto', 'ventana ventana', 'objeto procedimiento', 'codigo codigo'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana', area: 'titulo', defecto: 'Microsoft Visual Basic para Aplicaciones'},
    {id: 'menu', es: 'Barra de menús', en: 'Menu Bar', donde: 'debajo de la barra de título', area: 'menu', defecto: ['Archivo', 'Edición', 'Ver', 'Insertar', 'Depuración', 'Ejecutar']},
    {id: 'lista', es: 'Lista del menú', en: 'Menu list', donde: 'debajo del menú, al pulsarlo', area: 'lista', columna: true},
    {id: 'proyecto', es: 'Explorador de proyectos', en: 'Project Explorer', donde: 'a la izquierda de la ventana', area: 'proyecto', columna: true},
    {id: 'ventana', es: 'Título de la ventana de código', en: 'Code window title', donde: 'encima del código', area: 'ventana'},
    {id: 'objeto', es: 'Cuadro Objeto', en: 'Object box', donde: 'encima del código, a la izquierda', area: 'objeto'},
    {id: 'procedimiento', es: 'Cuadro Procedimiento', en: 'Procedure box', donde: 'encima del código, a la derecha', area: 'procedimiento'},
    {id: 'codigo', es: 'Ventana de código', en: 'Code window', donde: 'a la derecha de la ventana', area: 'codigo', columna: true},
  ],
};
