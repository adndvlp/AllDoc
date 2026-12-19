import type {App} from '../validate.ts';

// Un botón de la cinta de Excel con su lista abierta, como Formato de número en Inicio o Inmovilizar paneles en Vista.
export const excelMenu: App = {
  id: 'excel-menu', nombre: 'Excel · botón de la cinta', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['cinta', 'boton', 'lista'],
  zonas: [
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'debajo de la barra de título', area: 'cinta',
      defecto: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']},
    {id: 'boton', es: 'Botón de la cinta', en: 'Ribbon button', donde: 'en la cinta, debajo de la pestaña elegida', area: 'boton'},
    {id: 'lista', es: 'Lista desplegable', en: 'Drop-down list', donde: 'debajo del botón, al pulsarlo', area: 'lista', columna: true},
  ],
};
