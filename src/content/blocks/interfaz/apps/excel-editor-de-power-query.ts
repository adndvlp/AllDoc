import type {App} from '../validate.ts';

// Editor de Power Query, la ventana donde se transforman los datos antes de cargarlos: su cinta, la vista previa con el tipo de cada columna y los pasos aplicados.
// La lista de un botón, el menú de una columna, el panel de consultas, la barra de fórmulas, el nombre y la barra de estado solo se dibujan si la ficha los escribe.
export const excelEditorDePowerQuery: App = {
  id: 'excel-editor-de-power-query', nombre: 'Excel · Editor de Power Query', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'cinta', 'boton', 'lista', 'consultas', 'formula', 'vista', 'menu', 'nombre', 'pasos', 'estado'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana', area: 'titulo', defecto: 'Editor de Power Query'},
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'debajo de la barra de título', area: 'cinta',
      defecto: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']},
    {id: 'boton', es: 'Botón de la cinta', en: 'Ribbon button', donde: 'en la cinta, debajo de la pestaña elegida', area: 'boton'},
    {id: 'lista', es: 'Lista del botón', en: 'Button list', donde: 'debajo del botón, al pulsarlo', area: 'lista', columna: true},
    {id: 'consultas', es: 'Panel de consultas', en: 'Queries pane', donde: 'a la izquierda de la ventana', area: 'consultas', columna: true, prefijo: 'Consultas'},
    {id: 'formula', es: 'Barra de fórmulas', en: 'Formula Bar', donde: 'encima de los datos', area: 'formula'},
    {id: 'vista-previa', es: 'Vista previa de los datos', en: 'Data preview', donde: 'en el centro de la ventana', area: 'vista', vista: true},
    {id: 'menu', es: 'Menú de la columna', en: 'Column menu', donde: 'junto a la columna, al pulsar su icono o hacer clic derecho en su nombre', area: 'menu', columna: true},
    {id: 'nombre', es: 'Nombre de la consulta', en: 'Query name', donde: 'a la derecha de la ventana, en Configuración de la consulta', area: 'nombre', prefijo: 'Nombre:'},
    {id: 'pasos', es: 'Pasos aplicados', en: 'Applied Steps', donde: 'a la derecha de la ventana, debajo del nombre', area: 'pasos', columna: true, prefijo: 'Pasos aplicados'},
    {id: 'estado', es: 'Barra de estado', en: 'Status Bar', donde: 'abajo de la ventana', area: 'estado'},
  ],
};
