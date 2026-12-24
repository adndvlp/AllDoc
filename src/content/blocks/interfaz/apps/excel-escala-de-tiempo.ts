import type {App} from '../validate.ts';

// Una escala de tiempo sobre la hoja: el campo de fecha, el nivel que se muestra y un tramo por periodo.
export const excelEscalaDeTiempo: App = {
  id: 'excel-escala-de-tiempo', nombre: 'Excel · escala de tiempo', acento: '#107c41',
  columnas: 'minmax(0, 1fr) auto',
  plantilla: ['campo borrar', 'nivel nivel', 'periodos periodos'],
  zonas: [
    {id: 'campo', es: 'Campo de fecha', en: 'Date Field', donde: 'arriba, como título', area: 'campo'},
    {id: 'borrar', es: 'Borrar filtro', en: 'Clear Filter', donde: 'arriba a la derecha', area: 'borrar', defecto: 'Borrar filtro ✕'},
    {id: 'nivel', es: 'Nivel de tiempo', en: 'Time Level', donde: 'debajo del campo', area: 'nivel', defecto: 'MESES ▾'},
    {id: 'periodos', es: 'Periodos', en: 'Periods', donde: 'abajo, uno al lado de otro', area: 'periodos'},
  ],
};
