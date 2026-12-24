import type {App} from '../validate.ts';

// Cuadro que abre el botón Agregar… del Administrador de escenarios: el nombre y las celdas que cambian.
export const excelAgregarEscenario: App = {
  id: 'excel-agregar-escenario', nombre: 'Excel · Agregar escenario', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'celdas', 'comentario', 'proteger', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Agregar escenario'},
    {id: 'nombre', es: 'Nombre del escenario', en: 'Scenario name', donde: 'debajo de la barra de título', area: 'nombre', prefijo: 'Nombre del escenario:', defecto: ''},
    {id: 'celdas-cambiantes', es: 'Celdas cambiantes', en: 'Changing cells', donde: 'debajo del nombre', area: 'celdas', prefijo: 'Celdas cambiantes:', defecto: ''},
    {id: 'comentario', es: 'Comentario', en: 'Comment', donde: 'debajo de Celdas cambiantes', area: 'comentario', prefijo: 'Comentario:'},
    {id: 'proteger', es: 'Proteger', en: 'Protection', donde: 'debajo del comentario', area: 'proteger', columna: true, prefijo: 'Proteger'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
