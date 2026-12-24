import type {App} from '../validate.ts';

// Una tarjeta de KPI hecha con celdas, con cada parte por separado para poder nombrarla.
export const excelTarjeta: App = {
  id: 'excel-tarjeta', nombre: 'Excel · tarjeta de KPI', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['nombre nombre', 'cifra cifra', 'meta diferencia'],
  zonas: [
    {id: 'nombre', es: 'Nombre y periodo', en: 'Label', donde: 'arriba de la tarjeta', area: 'nombre'},
    {id: 'cifra', es: 'Cifra', en: 'Value', donde: 'en el centro, en grande', area: 'cifra'},
    {id: 'meta', es: 'Meta', en: 'Target', donde: 'abajo a la izquierda', area: 'meta'},
    {id: 'diferencia', es: 'Diferencia', en: 'Variance', donde: 'abajo a la derecha', area: 'diferencia'},
  ],
};
