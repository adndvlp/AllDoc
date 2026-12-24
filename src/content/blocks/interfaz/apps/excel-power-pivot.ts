import type {App} from '../validate.ts';

// Ventana de Power Pivot, donde se ven las tablas del modelo de datos: con sus filas (vista de datos) o como un diagrama con sus relaciones.
// Escribe vista para la primera y modelo para la segunda. El botón, su lista y las pestañas de las tablas solo se dibujan si la ficha los escribe.
export const excelPowerPivot: App = {
  id: 'excel-power-pivot', nombre: 'Excel · ventana de Power Pivot', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'cinta', 'boton', 'lista', 'vista', 'diagrama', 'tablas', 'estado'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana', area: 'titulo', defecto: 'Power Pivot para Excel'},
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'debajo de la barra de título', area: 'cinta',
      defecto: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']},
    {id: 'boton', es: 'Botón de la cinta', en: 'Ribbon button', donde: 'en la cinta, debajo de la pestaña elegida', area: 'boton'},
    {id: 'lista', es: 'Lista del botón', en: 'Button list', donde: 'debajo del botón, al pulsarlo', area: 'lista', columna: true},
    {id: 'datos', es: 'Vista de datos', en: 'Data View', donde: 'en el centro de la ventana', area: 'vista', vista: 'sin-tipos'},
    {id: 'diagrama', es: 'Vista de diagrama', en: 'Diagram View', donde: 'en el centro de la ventana', area: 'diagrama', modelo: true},
    {id: 'tablas', es: 'Pestañas de las tablas', en: 'Table tabs', donde: 'debajo de los datos', area: 'tablas'},
    {id: 'estado', es: 'Barra de estado', en: 'Status Bar', donde: 'abajo de la ventana', area: 'estado'},
  ],
};
