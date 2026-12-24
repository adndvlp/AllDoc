import type {App} from '../validate.ts';

// Lo que responde Buscar objetivo. Aceptar deja escrito el valor encontrado y Cancelar devuelve el de antes.
export const excelEstadoDeLaBusqueda: App = {
  id: 'excel-estado-de-la-busqueda', nombre: 'Excel · Estado de la búsqueda de objetivo', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'mensaje', 'objetivo', 'actual', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Estado de la búsqueda de objetivo'},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'debajo de la barra de título', area: 'mensaje'},
    {id: 'valor-del-objetivo', es: 'Valor del objetivo', en: 'Target value', donde: 'debajo del mensaje', area: 'objetivo', prefijo: 'Valor del objetivo:'},
    {id: 'valor-actual', es: 'Valor actual', en: 'Current value', donde: 'debajo de Valor del objetivo', area: 'actual', prefijo: 'Valor actual:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
