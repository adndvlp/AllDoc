import type {App} from '../validate.ts';

// Cuadro de Agregar columna > Columna condicional, en el Editor de Power Query. Cada cláusula es una columna, un operador, un valor y lo que se escribe si se cumple.
export const excelColumnaCondicional: App = {
  id: 'excel-columna-condicional', nombre: 'Excel · Agregar columna condicional', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'primera', 'segunda', 'agregar', 'resto', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Agregar columna condicional'},
    {id: 'nombre', es: 'Nuevo nombre de columna', en: 'New column name', donde: 'debajo de la barra de título', area: 'nombre', prefijo: 'Nuevo nombre de columna:'},
    {id: 'clausula-1', es: 'Primera cláusula', en: 'First clause', donde: 'en la primera línea de condiciones', area: 'primera', prefijo: 'Si'},
    {id: 'clausula-2', es: 'Segunda cláusula', en: 'Second clause', donde: 'debajo de la primera, tras pulsar Agregar cláusula', area: 'segunda', prefijo: 'O si'},
    {id: 'agregar-clausula', es: 'Agregar cláusula', en: 'Add Clause', donde: 'debajo de las cláusulas', area: 'agregar', defecto: 'Agregar cláusula'},
    {id: 'de-lo-contrario', es: 'De lo contrario', en: 'Else', donde: 'debajo de todas las cláusulas', area: 'resto', prefijo: 'De lo contrario:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
