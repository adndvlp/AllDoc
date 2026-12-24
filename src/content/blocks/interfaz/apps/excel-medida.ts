import type {App} from '../validate.ts';

// Cuadro de Power Pivot > Medidas > Nueva medida, en la ventana de Excel. Administrar medidas > Editar abre el mismo.
export const excelMedida: App = {
  id: 'excel-medida', nombre: 'Excel · Medida', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'tabla', 'nombre', 'descripcion', 'comprobar', 'formula', 'mensaje', 'categoria', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Medida'},
    {id: 'tabla', es: 'Nombre de tabla', en: 'Table name', donde: 'debajo de la barra de título', area: 'tabla', prefijo: 'Nombre de tabla:', defecto: 'Tabla1'},
    {id: 'nombre', es: 'Nombre de medida', en: 'Measure name', donde: 'debajo de Nombre de tabla', area: 'nombre', prefijo: 'Nombre de medida:', defecto: 'medida 1'},
    {id: 'descripcion', es: 'Descripción', en: 'Description', donde: 'debajo de Nombre de medida', area: 'descripcion', prefijo: 'Descripción:'},
    {id: 'comprobar', es: 'Botón de comprobación', en: 'Check button', donde: 'encima de la fórmula', area: 'comprobar', defecto: 'Comprobar fórmula'},
    {id: 'formula', es: 'Fórmula', en: 'Formula', donde: 'en el centro del cuadro', area: 'formula', prefijo: 'Fórmula:', defecto: '='},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'debajo de la fórmula, al comprobarla', area: 'mensaje'},
    {id: 'categoria', es: 'Categoría', en: 'Category', donde: 'debajo de la fórmula', area: 'categoria', columna: true, prefijo: 'Categoría:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
