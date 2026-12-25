import type {App} from '../validate.ts';

// Panel de Automatizar > Crear nuevo script > A partir de grabación, mientras Excel anota lo que haces.
export const excelGrabarAcciones: App = {
  id: 'excel-grabar-acciones', nombre: 'Excel · Grabar acciones', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'acciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Título del panel', en: 'Pane title', donde: 'arriba del panel', area: 'titulo', defecto: 'Grabar acciones'},
    {id: 'acciones', es: 'Acciones grabadas', en: 'Recorded actions', donde: 'en el centro del panel', area: 'acciones', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'en el panel, junto a la lista', area: 'botones', defecto: ['Detener']},
  ],
};
