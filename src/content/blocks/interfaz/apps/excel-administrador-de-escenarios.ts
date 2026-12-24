import type {App} from '../validate.ts';

// Cuadro de Datos > Análisis de hipótesis > Administrador de escenarios: la lista de escenarios guardados en la hoja.
export const excelAdministradorDeEscenarios: App = {
  id: 'excel-administrador-de-escenarios', nombre: 'Excel · Administrador de escenarios', acento: '#107c41',
  columnas: 'minmax(0, 1fr) auto',
  plantilla: ['titulo titulo', 'escenarios acciones', 'celdas celdas', 'comentario comentario', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Administrador de escenarios'},
    {id: 'escenarios', es: 'Escenarios', en: 'Scenarios', donde: 'a la izquierda, una lista', area: 'escenarios', columna: true, prefijo: 'Escenarios:', defecto: ''},
    {id: 'acciones', es: 'Botones de escenario', en: 'Scenario buttons', donde: 'a la derecha de la lista', area: 'acciones', columna: true, defecto: ['Agregar…', 'Eliminar', 'Modificar…', 'Combinar…', 'Resumen…']},
    {id: 'celdas-cambiantes', es: 'Celdas cambiantes', en: 'Changing cells', donde: 'debajo de la lista', area: 'celdas', prefijo: 'Celdas cambiantes:'},
    {id: 'comentario', es: 'Comentario', en: 'Comment', donde: 'debajo de Celdas cambiantes', area: 'comentario', prefijo: 'Comentario:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Mostrar', 'Cerrar']},
  ],
};
