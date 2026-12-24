import type {App} from '../validate.ts';

// Cuadro de Inicio > Combinar consultas, en el Editor de Power Query: dos tablas, la columna elegida en cada una, el tipo de combinación y cuántas filas coinciden.
export const excelCombinarConsultas: App = {
  id: 'excel-combinar-consultas', nombre: 'Excel · Combinar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'primera', 'segunda', 'tipo', 'coincidencias', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Combinar'},
    {id: 'primera-tabla', es: 'Primera tabla', en: 'First table', donde: 'debajo de la barra de título', area: 'primera'},
    {id: 'segunda-tabla', es: 'Segunda tabla', en: 'Second table', donde: 'debajo de la primera tabla', area: 'segunda'},
    {id: 'tipo-de-combinacion', es: 'Tipo de combinación', en: 'Join Kind', donde: 'debajo de las dos tablas', area: 'tipo', prefijo: 'Tipo de combinación:'},
    {id: 'coincidencias', es: 'Coincidencias', en: 'Matching rows', donde: 'abajo, a la izquierda', area: 'coincidencias'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
