import type {App} from '../validate.ts';

// Cuadro Ordenar: Datos > Ordenar. Cada nivel es una columna, en qué se fija Excel y el sentido.
export const excelOrdenar: App = {
  id: 'excel-ordenar', nombre: 'Excel · Ordenar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'niveles', 'casilla', 'primero', 'segundo', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Ordenar'},
    {id: 'botones-de-nivel', es: 'Botones de nivel', en: 'Level buttons', donde: 'debajo de la barra de título', area: 'niveles', defecto: ['Agregar nivel', 'Eliminar nivel', 'Copiar nivel']},
    {id: 'encabezados', es: 'Mis datos tienen encabezados', en: 'My data has headers', donde: 'a la derecha de los botones de nivel', area: 'casilla', defecto: '☑ Mis datos tienen encabezados'},
    {id: 'primer-nivel', es: 'Primer nivel', en: 'First level', donde: 'en la primera línea de la lista', area: 'primero', prefijo: 'Ordenar por', defecto: ['', 'Valores de celda', '']},
    {id: 'segundo-nivel', es: 'Segundo nivel', en: 'Second level', donde: 'debajo del primer nivel, tras pulsar Agregar nivel', area: 'segundo', prefijo: 'Luego por'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
