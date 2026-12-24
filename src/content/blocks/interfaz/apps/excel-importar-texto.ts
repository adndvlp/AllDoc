import type {App} from '../validate.ts';

// Vista previa que Excel abre al importar un archivo de texto. La comparte el cuadro Combinar archivos, que añade el archivo de ejemplo.
export const excelImportarTexto: App = {
  id: 'excel-importar-texto', nombre: 'Excel · vista previa al importar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'ejemplo', 'origen', 'delimitador', 'deteccion', 'vista', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana', area: 'titulo'},
    {id: 'archivo-de-ejemplo', es: 'Archivo de ejemplo', en: 'Sample File', donde: 'arriba, en el cuadro Combinar archivos', area: 'ejemplo', prefijo: 'Archivo de ejemplo:'},
    {id: 'origen', es: 'Origen de archivo', en: 'File Origin', donde: 'encima de los datos', area: 'origen', prefijo: 'Origen de archivo:'},
    {id: 'delimitador', es: 'Delimitador', en: 'Delimiter', donde: 'junto a Origen de archivo', area: 'delimitador', prefijo: 'Delimitador:'},
    {id: 'deteccion', es: 'Detección del tipo de datos', en: 'Data Type Detection', donde: 'junto a Delimitador', area: 'deteccion', prefijo: 'Detección del tipo de datos:'},
    {id: 'vista-previa', es: 'Vista previa de los datos', en: 'Data preview', donde: 'en el centro de la ventana', area: 'vista', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo de la ventana', area: 'botones', defecto: ['Cargar', 'Transformar datos', 'Cancelar']},
  ],
};
