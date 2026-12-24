import type {App} from '../validate.ts';

// Aviso de estilo Detener: aparece al escribir un valor que la regla de validación no permite.
export const excelAvisoDeValidacion: App = {
  id: 'excel-aviso-de-validacion', nombre: 'Excel · aviso de un valor no permitido', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'mensaje', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del aviso', area: 'titulo', defecto: 'Microsoft Excel'},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'en el centro del aviso', area: 'mensaje'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del aviso', area: 'botones', defecto: ['Reintentar', 'Cancelar', 'Ayuda']},
  ],
};
