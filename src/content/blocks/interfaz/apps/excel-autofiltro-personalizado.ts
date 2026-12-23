import type {App} from '../validate.ts';

// Cuadro Autofiltro personalizado: Filtros de número > Mayor o igual que. Una condición, o dos unidas con Y u O.
export const excelAutofiltroPersonalizado: App = {
  id: 'excel-autofiltro-personalizado', nombre: 'Excel · Autofiltro personalizado', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'columna', 'primera', 'union', 'segunda', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Autofiltro personalizado'},
    {id: 'columna', es: 'Columna', en: 'Column', donde: 'debajo de la barra de título', area: 'columna', prefijo: 'Mostrar las filas en las cuales:', defecto: ''},
    {id: 'primera-condicion', es: 'Primera condición', en: 'First condition', donde: 'debajo del nombre de la columna', area: 'primera', defecto: ['es igual a', '']},
    {id: 'union', es: 'Y u O', en: 'And or Or', donde: 'entre las dos condiciones', area: 'union', defecto: ['◉ Y', '○ O']},
    {id: 'segunda-condicion', es: 'Segunda condición', en: 'Second condition', donde: 'debajo de Y y O', area: 'segunda'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
