import type {App} from '../validate.ts';

// Página Archivo > Información: su menú, a la izquierda, y uno de sus botones con la lista abierta.
export const excelInformacion: App = {
  id: 'excel-informacion', nombre: 'Excel · Archivo > Información', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['menu', 'titulo', 'boton', 'lista'],
  zonas: [
    {id: 'menu-archivo', es: 'Menú de Archivo', en: 'File menu', donde: 'a la izquierda de la página', area: 'menu',
      defecto: ['Inicio', 'Nuevo', 'Abrir', 'Información', 'Guardar', 'Cerrar']},
    {id: 'libro', es: 'Nombre del libro', en: 'Workbook name', donde: 'arriba de la página', area: 'titulo'},
    {id: 'boton', es: 'Botón de la página', en: 'Page button', donde: 'debajo del nombre del libro', area: 'boton'},
    {id: 'lista', es: 'Lista del botón', en: 'Button list', donde: 'debajo del botón, al pulsarlo', area: 'lista', columna: true},
  ],
};
