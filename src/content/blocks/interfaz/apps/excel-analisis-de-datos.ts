import type {App} from '../validate.ts';

// Cuadro Análisis de datos: Datos > Análisis de datos. La lista de herramientas estadísticas del complemento.
export const excelAnalisisDeDatos: App = {
  id: 'excel-analisis-de-datos', nombre: 'Excel · Análisis de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'funciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Análisis de datos'},
    {id: 'funciones', es: 'Funciones para análisis', en: 'Analysis Tools', donde: 'en el centro, una lista', area: 'funciones', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'junto a la lista', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
