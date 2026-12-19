import type {App} from '../validate.ts';

// Maqueta de Excel. Cada zona lleva su nombre en español, en inglés y dónde está.
export const excel: App = {
  id: 'excel', nombre: 'Excel', acento: '#107c41',
  columnas: 'minmax(4.5rem, max-content) minmax(0, 1fr)',
  // Como en Excel, la barra de estado ocupa su propia fila debajo de las pestañas.
  plantilla: ['titulo titulo', 'cinta cinta', 'nombre formula', 'cuadricula cuadricula', 'pestanas pestanas', 'estado estado'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del todo', area: 'titulo', defecto: 'Libro1 - Excel'},
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'debajo de la barra de título', area: 'cinta',
      defecto: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']},
    {id: 'cuadro-de-nombres', es: 'Cuadro de nombres', en: 'Name Box', donde: 'a la izquierda de la barra de fórmulas',
      // Con un rango seleccionado, el cuadro de nombres muestra la celda activa, la primera del rango.
      area: 'nombre', defecto: 'A1', seleccion: 'activa'},
    {id: 'barra-de-formulas', es: 'Barra de fórmulas', en: 'Formula Bar', donde: 'a la derecha del cuadro de nombres, encima de la cuadrícula',
      area: 'formula', defecto: '', prefijo: 'fx'},
    {id: 'cuadricula', es: 'Cuadrícula', en: 'Grid', donde: 'en el centro', area: 'cuadricula', hoja: true},
    {id: 'pestanas', es: 'Pestañas de hoja', en: 'Sheet Tabs', donde: 'debajo de la cuadrícula, a la izquierda', area: 'pestanas', defecto: ['Hoja1'], pestanas: true,
      boton: {texto: '+', es: 'Nueva hoja', en: 'New Sheet'}},
    {id: 'barra-de-estado', es: 'Barra de estado', en: 'Status Bar', donde: 'abajo del todo', area: 'estado', defecto: 'Listo'},
  ],
};
