import type {App} from '../validate.ts';

// Pestaña Diseño de tabla de la cinta, que aparece al hacer clic dentro de una tabla: su nombre, el cambio de tamaño y las opciones de estilo.
export const excelDisenoDeTabla: App = {
  id: 'excel-diseno-de-tabla', nombre: 'Excel · Diseño de tabla', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['cinta cinta', 'nombre opciones', 'tamano opciones'],
  zonas: [
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'arriba', area: 'cinta',
      defecto: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Diseño de tabla']},
    {id: 'nombre-de-tabla', es: 'Nombre de tabla', en: 'Table Name', donde: 'a la izquierda, debajo de las pestañas', area: 'nombre',
      prefijo: 'Nombre de tabla:', defecto: 'Tabla1'},
    {id: 'cambiar-tamano', es: 'Cambiar tamaño de tabla', en: 'Resize Table', donde: 'debajo del nombre de tabla', area: 'tamano',
      defecto: 'Cambiar tamaño de tabla'},
    {id: 'opciones', es: 'Opciones de estilo de tabla', en: 'Table Style Options', donde: 'a la derecha', area: 'opciones', columna: true,
      defecto: ['☑ Fila de encabezado', '☐ Fila de totales', '☑ Filas con bandas', '☑ Botón de filtro']},
  ],
};
