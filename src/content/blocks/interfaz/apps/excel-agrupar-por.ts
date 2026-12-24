import type {App} from '../validate.ts';

// Cuadro de Inicio > Agrupar por, en el Editor de Power Query. La segunda agregación solo se dibuja si la ficha la escribe, con Uso avanzado elegido.
export const excelAgruparPor: App = {
  id: 'excel-agrupar-por', nombre: 'Excel · Agrupar por', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'modo', 'agrupacion', 'nombre', 'operacion', 'columna', 'segunda', 'agregar', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Agrupar por'},
    {id: 'modo', es: 'Modo', en: 'Mode', donde: 'debajo de la barra de título', area: 'modo', defecto: ['◉ Básico', '○ Uso avanzado']},
    {id: 'agrupacion', es: 'Columna para agrupar', en: 'Column to group by', donde: 'debajo del modo', area: 'agrupacion', prefijo: 'Agrupar por:'},
    {id: 'nombre', es: 'Nuevo nombre de columna', en: 'New column name', donde: 'debajo de la columna para agrupar, a la izquierda', area: 'nombre', prefijo: 'Nuevo nombre de columna:'},
    {id: 'operacion', es: 'Operación', en: 'Operation', donde: 'a la derecha del nombre', area: 'operacion', prefijo: 'Operación:'},
    {id: 'columna', es: 'Columna', en: 'Column', donde: 'a la derecha de la operación', area: 'columna', prefijo: 'Columna:'},
    {id: 'segunda-agregacion', es: 'Segunda agregación', en: 'Second aggregation', donde: 'debajo de la primera, tras pulsar Agregar agregación', area: 'segunda'},
    {id: 'agregar-agregacion', es: 'Agregar agregación', en: 'Add aggregation', donde: 'debajo de las agregaciones', area: 'agregar'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
