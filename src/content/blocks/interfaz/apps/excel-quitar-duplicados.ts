import type {App} from '../validate.ts';

// Cuadro Quitar duplicados: Datos > Quitar duplicados. Una casilla por columna decide qué se compara.
export const excelQuitarDuplicados: App = {
  id: 'excel-quitar-duplicados', nombre: 'Excel · Quitar duplicados', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'seleccion', 'casilla', 'lista', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Quitar duplicados'},
    {id: 'botones-de-seleccion', es: 'Botones de selección', en: 'Selection buttons', donde: 'debajo de la barra de título', area: 'seleccion',
      defecto: ['Seleccionar todo', 'Anular selección']},
    {id: 'encabezados', es: 'Mis datos tienen encabezados', en: 'My data has headers', donde: 'encima de la lista de columnas', area: 'casilla',
      defecto: '☑ Mis datos tienen encabezados'},
    {id: 'columnas', es: 'Columnas', en: 'Columns', donde: 'en el centro, con una casilla por columna', area: 'lista', columna: true, defecto: ['☑ Columna A']},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
