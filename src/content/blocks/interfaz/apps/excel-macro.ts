import type {App} from '../validate.ts';

// Cuadro de Vista > Macros > Ver macros (Alt+F8): las macros de los libros abiertos y lo que se puede hacer con cada una.
export const excelMacro: App = {
  id: 'excel-macro', nombre: 'Excel · Macro', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'lista', 'botones', 'macros'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Macro'},
    {id: 'nombre', es: 'Nombre de la macro', en: 'Macro name', donde: 'en la primera casilla', area: 'nombre', prefijo: 'Nombre de la macro:', defecto: ''},
    {id: 'lista', es: 'Lista de macros', en: 'Macro list', donde: 'debajo del nombre', area: 'lista', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'a la derecha del cuadro', area: 'botones', defecto: ['Ejecutar', 'Paso a paso', 'Modificar', 'Crear', 'Eliminar', 'Opciones...']},
    {id: 'macros-en', es: 'Macros en', en: 'Macros in', donde: 'debajo de la lista', area: 'macros', prefijo: 'Macros en:', defecto: 'Todos los libros abiertos'},
  ],
};
