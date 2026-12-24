import type {App} from '../validate.ts';

// Un aviso de Excel: un mensaje y sus botones, como el de una referencia circular.
export const excelAviso: App = {
  id: 'excel-aviso', nombre: 'Excel · aviso', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'mensaje', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del aviso', area: 'titulo', defecto: 'Microsoft Excel'},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'en el centro del aviso', area: 'mensaje'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del aviso', area: 'botones', defecto: ['Aceptar', 'Ayuda']},
  ],
};
