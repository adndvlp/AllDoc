import type {App} from '../validate.ts';

// Una segmentación de datos sobre la hoja: el nombre del campo, un botón por valor y el botón que quita el filtro.
export const excelSegmentacion: App = {
  id: 'excel-segmentacion', nombre: 'Excel · segmentación de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr) auto',
  plantilla: ['campo borrar', 'botones botones'],
  zonas: [
    {id: 'campo', es: 'Campo', en: 'Field', donde: 'arriba, como título', area: 'campo'},
    {id: 'borrar', es: 'Borrar filtro', en: 'Clear Filter', donde: 'arriba a la derecha', area: 'borrar', defecto: 'Borrar filtro ✕'},
    {id: 'botones', es: 'Botones de los valores', en: 'Slicer Buttons', donde: 'debajo del campo, uno por valor', area: 'botones', columna: true},
  ],
};
