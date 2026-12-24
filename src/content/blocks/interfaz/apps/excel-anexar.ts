import type {App} from '../validate.ts';

// Cuadro de Inicio > Anexar consultas para crear una nueva, en el Editor de Power Query.
export const excelAnexar: App = {
  id: 'excel-anexar', nombre: 'Excel · Anexar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'cantidad', 'primera', 'segunda', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Anexar'},
    {id: 'cantidad', es: 'Cantidad de tablas', en: 'Number of tables', donde: 'debajo de la barra de título', area: 'cantidad', defecto: ['◉ Dos tablas', '○ Tres o más tablas']},
    {id: 'primera-tabla', es: 'Primera tabla', en: 'First table', donde: 'debajo de la cantidad', area: 'primera', prefijo: 'Primera tabla:'},
    {id: 'segunda-tabla', es: 'Segunda tabla', en: 'Second table', donde: 'debajo de la primera tabla', area: 'segunda', prefijo: 'Segunda tabla:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
