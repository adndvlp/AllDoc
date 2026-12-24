import type {App} from '../validate.ts';

// Cuadro que abre el botón Resumen… del Administrador de escenarios: qué resultado se compara.
export const excelResumenDelEscenario: App = {
  id: 'excel-resumen-del-escenario', nombre: 'Excel · Resumen del escenario', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'tipo', 'celdas', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Resumen del escenario'},
    {id: 'tipo', es: 'Tipo de informe', en: 'Report type', donde: 'debajo de la barra de título', area: 'tipo', columna: true, prefijo: 'Tipo de informe', defecto: ['◉ Resumen', '○ Informe de tabla dinámica de escenario']},
    {id: 'celdas-de-resultado', es: 'Celdas de resultado', en: 'Result cells', donde: 'debajo de Tipo de informe', area: 'celdas', prefijo: 'Celdas de resultado:', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
