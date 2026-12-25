import type {App} from '../validate.ts';

// Panel de un script de Office: su nombre y lo que se puede hacer con él. Se abre en Automatizar > Ver scripts.
export const excelScript: App = {
  id: 'excel-script', nombre: 'Excel · Detalles del script', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Título del panel', en: 'Pane title', donde: 'arriba del panel', area: 'titulo', defecto: 'Detalles del script'},
    {id: 'nombre', es: 'Nombre del script', en: 'Script name', donde: 'debajo del título', area: 'nombre', defecto: 'Script 1'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'debajo del nombre', area: 'botones', defecto: ['Ejecutar', 'Editar']},
  ],
};
