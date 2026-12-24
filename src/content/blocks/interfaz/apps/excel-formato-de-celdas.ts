import type {App} from '../validate.ts';

// Cuadro Formato de celdas: sus pestañas y las opciones de la elegida, como Bloqueada en la pestaña Proteger.
export const excelFormatoDeCeldas: App = {
  id: 'excel-formato-de-celdas', nombre: 'Excel · Formato de celdas', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'pestanas', 'opciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Formato de celdas'},
    {id: 'pestanas-del-cuadro', es: 'Pestañas del cuadro', en: 'Dialog tabs', donde: 'debajo de la barra de título', area: 'pestanas',
      defecto: ['Número', 'Alineación', 'Fuente', 'Borde', 'Relleno', 'Proteger']},
    {id: 'opciones', es: 'Opciones', en: 'Options', donde: 'debajo de las pestañas', area: 'opciones', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
