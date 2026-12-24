import type {App} from '../validate.ts';

// Editor de Power Query, la ventana que abre Transformar datos: su cinta, las columnas con el icono de su tipo y los pasos aplicados.
export const excelEditorDePowerQuery: App = {
  id: 'excel-editor-de-power-query', nombre: 'Excel · Editor de Power Query', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'cinta', 'boton', 'encabezados', 'menu', 'filas', 'pasos'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana', area: 'titulo', defecto: 'Editor de Power Query'},
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'debajo de la barra de título', area: 'cinta',
      defecto: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']},
    {id: 'boton', es: 'Botón de la cinta', en: 'Ribbon button', donde: 'en la cinta, debajo de la pestaña elegida', area: 'boton'},
    {id: 'encabezados', es: 'Encabezados con su tipo', en: 'Column headers with data type', donde: 'encima de los datos, con un icono a la izquierda de cada nombre', area: 'encabezados'},
    {id: 'menu', es: 'Menú de tipos', en: 'Data type menu', donde: 'debajo del icono del tipo, al pulsarlo', area: 'menu', columna: true},
    {id: 'filas', es: 'Filas', en: 'Rows', donde: 'en el centro de la ventana', area: 'filas', columna: true},
    {id: 'pasos', es: 'Pasos aplicados', en: 'Applied Steps', donde: 'a la derecha de la ventana', area: 'pasos', columna: true, prefijo: 'Pasos aplicados'},
  ],
};
