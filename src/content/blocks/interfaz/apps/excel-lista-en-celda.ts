import type {App} from '../validate.ts';

// Una celda con validación de lista y su lista abierta.
export const excelListaEnCelda: App = {
  id: 'excel-lista-en-celda', nombre: 'Excel · celda con su lista abierta', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['celda', 'lista'],
  zonas: [
    {id: 'celda', es: 'Celda', en: 'Cell', donde: 'en la cuadrícula, con el botón ▾ a su derecha', area: 'celda'},
    {id: 'lista', es: 'Lista desplegable', en: 'Drop-down list', donde: 'debajo de la celda, al pulsar ▾', area: 'lista', columna: true},
  ],
};
