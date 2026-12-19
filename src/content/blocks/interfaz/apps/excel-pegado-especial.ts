import type {App} from '../validate.ts';

// Cuadro Pegado especial de Excel: Inicio > Pegar ▾ > Pegado especial. La lista Pegar elige qué parte de lo copiado se pega.
export const excelPegadoEspecial: App = {
  id: 'excel-pegado-especial', nombre: 'Excel · Pegado especial', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'lista', 'casilla', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Pegado especial'},
    {id: 'pegar', es: 'Pegar', en: 'Paste', donde: 'en el centro del cuadro', area: 'lista', columna: true, prefijo: 'Pegar',
      defecto: ['Todo', 'Fórmulas', 'Valores', 'Formatos', 'Comentarios y notas', 'Validación', '…']},
    {id: 'transponer', es: 'Transponer', en: 'Transpose', donde: 'debajo de la lista', area: 'casilla', defecto: '☐ Transponer'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
