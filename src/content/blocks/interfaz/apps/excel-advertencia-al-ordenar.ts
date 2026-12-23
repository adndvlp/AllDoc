import type {App} from '../validate.ts';

// Aviso que abre Excel al ordenar una sola columna de un bloque de datos: ampliar la selección o mover solo lo seleccionado.
export const excelAdvertenciaAlOrdenar: App = {
  id: 'excel-advertencia-al-ordenar', nombre: 'Excel · Advertencia antes de ordenar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'accion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del aviso', area: 'titulo', defecto: 'Advertencia antes de ordenar'},
    {id: 'accion', es: '¿Qué desea hacer?', en: 'What do you want to do?', donde: 'en el centro del aviso', area: 'accion', columna: true,
      defecto: ['◉ Ampliar la selección', '○ Continuar con la selección actual']},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del aviso', area: 'botones', defecto: ['Ordenar', 'Cancelar']},
  ],
};
