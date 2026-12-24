import type {App} from '../validate.ts';

// Cuadro de Inicio > Administrar parámetros, en el Editor de Power Query: la lista de parámetros y los datos del elegido.
export const excelAdministrarParametros: App = {
  id: 'excel-administrar-parametros', nombre: 'Excel · Administrar parámetros', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'lista', 'nombre', 'obligatorio', 'tipo', 'sugeridos', 'actual', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Administrar parámetros'},
    {id: 'lista', es: 'Lista de parámetros', en: 'Parameters list', donde: 'a la izquierda del cuadro, debajo de Nuevo', area: 'lista', columna: true, prefijo: 'Nuevo'},
    {id: 'nombre', es: 'Nombre', en: 'Name', donde: 'a la derecha de la lista', area: 'nombre', prefijo: 'Nombre:'},
    {id: 'obligatorio', es: 'Obligatorio', en: 'Required', donde: 'debajo de la descripción', area: 'obligatorio', defecto: '☑ Obligatorio'},
    {id: 'tipo', es: 'Tipo', en: 'Type', donde: 'debajo de Obligatorio', area: 'tipo', prefijo: 'Tipo:'},
    {id: 'valores-sugeridos', es: 'Valores sugeridos', en: 'Suggested Values', donde: 'debajo del tipo', area: 'sugeridos', prefijo: 'Valores sugeridos:', defecto: 'Cualquier valor'},
    {id: 'valor-actual', es: 'Valor actual', en: 'Current Value', donde: 'debajo de los valores sugeridos', area: 'actual', prefijo: 'Valor actual:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
