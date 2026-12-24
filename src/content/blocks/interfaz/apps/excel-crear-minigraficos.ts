import type {App} from '../validate.ts';

// Cuadro de Insertar > Minigráficos: de qué celdas salen los números y en qué celdas se dibujan.
export const excelCrearMinigraficos: App = {
  id: 'excel-crear-minigraficos', nombre: 'Excel · Crear grupo Minigráfico', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'rango', 'ubicacion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Crear grupo Minigráfico'},
    {id: 'rango-de-datos', es: 'Rango de datos', en: 'Data Range', donde: 'debajo de la barra de título', area: 'rango', prefijo: 'Rango de datos:', defecto: ''},
    {id: 'ubicacion', es: 'Ubicación', en: 'Location Range', donde: 'debajo del rango de datos', area: 'ubicacion', prefijo: 'Ubicación:', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
