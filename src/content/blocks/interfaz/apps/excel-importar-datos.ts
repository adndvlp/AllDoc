import type {App} from '../validate.ts';

// Cuadro de Cerrar y cargar en…, que pregunta cómo y dónde dejar el resultado de una consulta.
export const excelImportarDatos: App = {
  id: 'excel-importar-datos', nombre: 'Excel · Importar datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'como', 'donde', 'modelo', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Importar datos'},
    {id: 'como', es: 'Cómo ver los datos', en: 'Select how you want to view this data in your workbook', donde: 'debajo de la barra de título', area: 'como', columna: true, prefijo: 'Seleccione cómo desea ver estos datos en el libro.'},
    {id: 'donde', es: 'Dónde situar los datos', en: 'Where do you want to put the data?', donde: 'debajo de las opciones para verlos', area: 'donde', columna: true, prefijo: '¿Dónde desea situar los datos?'},
    {id: 'modelo', es: 'Agregar al Modelo de datos', en: 'Add this data to the Data Model', donde: 'debajo del lugar', area: 'modelo'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
