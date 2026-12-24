import type {App} from '../validate.ts';

// Cuadro Insertar gráfico. Dibuja los tipos, el subtipo o las series de un gráfico combinado según la parte que enseñe la ficha.
export const excelInsertarGrafico: App = {
  id: 'excel-insertar-grafico', nombre: 'Excel · Insertar gráfico', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'pestanas', 'tipos', 'subtipo', 'series', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Insertar gráfico'},
    {id: 'pestanas-del-cuadro', es: 'Pestañas del cuadro', en: 'Dialog Tabs', donde: 'debajo de la barra de título', area: 'pestanas',
      defecto: ['Gráficos recomendados', 'Todos los gráficos']},
    {id: 'tipos', es: 'Tipos de gráfico', en: 'Chart Types', donde: 'a la izquierda del cuadro', area: 'tipos', columna: true},
    {id: 'subtipo', es: 'Subtipo', en: 'Chart Subtype', donde: 'arriba de la vista previa', area: 'subtipo'},
    {id: 'series', es: 'Tipo de cada serie', en: 'Chart type for each series', donde: 'debajo de la vista previa', area: 'series', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
