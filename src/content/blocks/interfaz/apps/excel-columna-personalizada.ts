import type {App} from '../validate.ts';

// Cuadro de Agregar columna > Columna personalizada, en el Editor de Power Query: el nombre, la fórmula y la lista de columnas que se pueden insertar.
export const excelColumnaPersonalizada: App = {
  id: 'excel-columna-personalizada', nombre: 'Excel · Columna personalizada', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'formula', 'columnas', 'insertar', 'comprobacion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Columna personalizada'},
    {id: 'nombre', es: 'Nuevo nombre de columna', en: 'New column name', donde: 'debajo de la barra de título', area: 'nombre', prefijo: 'Nuevo nombre de columna:'},
    {id: 'formula', es: 'Fórmula de columna personalizada', en: 'Custom column formula', donde: 'debajo del nombre', area: 'formula', prefijo: 'Fórmula de columna personalizada:'},
    {id: 'columnas-disponibles', es: 'Columnas disponibles', en: 'Available columns', donde: 'a la derecha de la fórmula', area: 'columnas', columna: true, prefijo: 'Columnas disponibles:'},
    {id: 'insertar', es: 'Insertar', en: 'Insert', donde: 'debajo de la lista de columnas', area: 'insertar', defecto: '<< Insertar'},
    {id: 'comprobacion', es: 'Comprobación', en: 'Syntax check', donde: 'abajo, a la izquierda', area: 'comprobacion', defecto: '✓ No se han detectado errores de sintaxis.'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
