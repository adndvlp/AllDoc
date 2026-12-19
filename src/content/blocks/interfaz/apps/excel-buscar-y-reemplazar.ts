import type {App} from '../validate.ts';

// Cuadro Buscar y reemplazar de Excel, en su pestaña Reemplazar: Inicio > Buscar y seleccionar ▾ > Reemplazar.
// Los rótulos son los del cuadro en español; la ayuda traducida dice «Reemplazar por» y «Reemplazar todo».
export const excelBuscarYReemplazar: App = {
  id: 'excel-buscar-y-reemplazar', nombre: 'Excel · Buscar y reemplazar', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'pestanas', 'buscar', 'reemplazar', 'mas', 'opciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Buscar y reemplazar'},
    {id: 'pestanas-del-cuadro', es: 'Pestañas del cuadro', en: 'Dialog tabs', donde: 'debajo de la barra de título', area: 'pestanas', defecto: ['Buscar', 'Reemplazar']},
    {id: 'buscar', es: 'Buscar', en: 'Find what', donde: 'el primer cuadro de texto', area: 'buscar', defecto: '', prefijo: 'Buscar:'},
    {id: 'reemplazar-con', es: 'Reemplazar con', en: 'Replace with', donde: 'debajo del cuadro Buscar', area: 'reemplazar', defecto: '', prefijo: 'Reemplazar con:'},
    // Las casillas están ocultas hasta pulsar Opciones >>: sin valores, la zona no se dibuja.
    {id: 'boton-opciones', es: 'Botón Opciones', en: 'Options button', donde: 'debajo de los cuadros de texto', area: 'mas', defecto: 'Opciones >>'},
    {id: 'opciones', es: 'Opciones', en: 'Options', donde: 'debajo del botón Opciones, al desplegarlo', area: 'opciones', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Reemplazar todos', 'Reemplazar', 'Buscar todos', 'Buscar siguiente', 'Cerrar']},
  ],
};
