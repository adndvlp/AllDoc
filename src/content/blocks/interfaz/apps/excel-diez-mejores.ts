import type {App} from '../validate.ts';

// Cuadro Autofiltro de las diez mejores: Filtros de número > Diez mejores. Extremo, cantidad y unidad.
export const excelDiezMejores: App = {
  id: 'excel-diez-mejores', nombre: 'Excel · Autofiltro de las diez mejores', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'mostrar', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Autofiltro de las diez mejores'},
    {id: 'mostrar', es: 'Mostrar', en: 'Show', donde: 'en el centro del cuadro', area: 'mostrar', prefijo: 'Mostrar', defecto: ['superiores', '10', 'elementos']},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
