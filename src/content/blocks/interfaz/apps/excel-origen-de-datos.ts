import type {App} from '../validate.ts';

// Cuadro de Datos > Obtener datos > Configuración de origen de datos, donde se dice a Excel que un archivo cambió de lugar o de nombre.
export const excelOrigenDeDatos: App = {
  id: 'excel-origen-de-datos', nombre: 'Excel · Configuración de origen de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'ambito', 'origenes', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Configuración de origen de datos'},
    {id: 'ambito', es: 'Ámbito', en: 'Scope', donde: 'debajo de la barra de título', area: 'ambito', columna: true},
    {id: 'origenes', es: 'Lista de orígenes', en: 'Data sources list', donde: 'en el centro del cuadro', area: 'origenes', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Cambiar origen…', 'Editar permisos…', 'Cerrar']},
  ],
};
