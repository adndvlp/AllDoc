import type {App} from '../validate.ts';

// Maqueta de Google Sheets en el navegador. El azul es el que usa para la celda activa y para el controlador de relleno.
export const googleSheets: App = {
  id: 'google-sheets', nombre: 'Google Sheets', acento: '#1a73e8',
  columnas: 'minmax(4.5rem, max-content) minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'menu menu', 'nombre formula', 'cuadricula cuadricula', 'pestanas pestanas'],
  zonas: [
    {id: 'nombre-del-archivo', es: 'Nombre del archivo', en: 'File name', donde: 'arriba del todo, a la izquierda', area: 'titulo', defecto: 'Hoja de cálculo sin título'},
    {id: 'menu', es: 'Barra de menús', en: 'Menu bar', donde: 'debajo del nombre del archivo', area: 'menu',
      defecto: ['Archivo', 'Editar', 'Ver', 'Insertar', 'Formato', 'Datos', 'Herramientas', 'Extensiones', 'Ayuda']},
    // Con un rango seleccionado, el cuadro de nombre muestra el rango entero, no solo su primera celda como en Excel.
    {id: 'cuadro-de-nombre', es: 'Cuadro de nombre', en: 'Name box', donde: 'a la izquierda de la barra de fórmulas',
      area: 'nombre', defecto: 'A1', seleccion: true},
    {id: 'barra-de-formulas', es: 'Barra de fórmulas', en: 'Formula bar', donde: 'a la derecha del cuadro de nombre, encima de la cuadrícula',
      area: 'formula', defecto: '', prefijo: 'fx', contenido: true},
    {id: 'cuadricula', es: 'Cuadrícula', en: 'Grid', donde: 'en el centro', area: 'cuadricula', hoja: true},
    {id: 'pestanas', es: 'Pestañas de hoja', en: 'Sheet tabs', donde: 'debajo de la cuadrícula', area: 'pestanas', defecto: ['Hoja 1'], pestanas: true,
      boton: {texto: '+', es: 'Agregar hoja', en: 'Add sheet', inicio: true}},
  ],
};
