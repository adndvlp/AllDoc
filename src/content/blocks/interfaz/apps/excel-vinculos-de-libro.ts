import type {App} from '../validate.ts';

// Panel de Datos > Vínculos de libro: los libros de los que lee este y lo que se puede hacer con cada uno.
export const excelVinculosDeLibro: App = {
  id: 'excel-vinculos-de-libro', nombre: 'Excel · panel Vínculos de libro', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'actualizar', 'libros', 'menu'],
  zonas: [
    {id: 'titulo', es: 'Título del panel', en: 'Pane Title', donde: 'arriba del panel, a la derecha de la hoja', area: 'titulo', defecto: 'Vínculos de libro'},
    {id: 'actualizar-todo', es: 'Actualizar todo', en: 'Refresh all', donde: 'debajo del título', area: 'actualizar', defecto: 'Actualizar todo'},
    {id: 'libros', es: 'Libros de origen', en: 'Source workbooks', donde: 'en la lista del panel', area: 'libros', columna: true},
    {id: 'menu', es: 'Más opciones', en: 'More options', donde: 'en los tres puntos (…) de cada libro', area: 'menu', columna: true},
  ],
};
