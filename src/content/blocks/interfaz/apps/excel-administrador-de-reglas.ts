import type {App} from '../validate.ts';

// Cuadro de Inicio > Formato condicional > Administrar reglas. Cada regla ocupa una fila, con su rango a la derecha; la de arriba tiene prioridad.
export const excelAdministradorDeReglas: App = {
  id: 'excel-administrador-de-reglas', nombre: 'Excel · Administrador de reglas de formato condicionales', acento: '#107c41',
  columnas: 'minmax(0, 3fr) minmax(0, 2fr)',
  plantilla: ['titulo titulo', 'mostrar mostrar', 'acciones acciones', 'encabezados alcance', 'reglauno rangouno', 'reglados rangodos', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Administrador de reglas de formato condicionales'},
    {id: 'mostrar', es: 'Mostrar reglas de formato para', en: 'Show formatting rules for', donde: 'debajo de la barra de título', area: 'mostrar',
      prefijo: 'Mostrar reglas de formato para:', defecto: 'Esta hoja'},
    {id: 'acciones', es: 'Botones de las reglas', en: 'Rule buttons', donde: 'encima de las reglas', area: 'acciones', defecto: ['Nueva regla…', 'Editar regla…', 'Eliminar regla', '▲', '▼']},
    {id: 'encabezado-regla', es: 'Encabezado de las reglas', en: 'Rule header', donde: 'encima de las reglas, a la izquierda', area: 'encabezados', defecto: 'Regla (aplicada en el orden mostrado)'},
    {id: 'encabezado-rango', es: 'Encabezado de los rangos', en: 'Applies to header', donde: 'a la derecha del encabezado de las reglas', area: 'alcance', defecto: 'Se aplica a'},
    {id: 'regla-1', es: 'Primera regla', en: 'First rule', donde: 'en la primera fila', area: 'reglauno', columna: true},
    {id: 'rango-1', es: 'Se aplica a', en: 'Applies to', donde: 'a la derecha de la primera regla', area: 'rangouno'},
    {id: 'regla-2', es: 'Segunda regla', en: 'Second rule', donde: 'debajo de la primera regla', area: 'reglados', columna: true},
    {id: 'rango-2', es: 'Se aplica a', en: 'Applies to', donde: 'a la derecha de la segunda regla', area: 'rangodos'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar', 'Aplicar']},
  ],
};
