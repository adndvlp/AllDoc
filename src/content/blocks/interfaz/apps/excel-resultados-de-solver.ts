import type {App} from '../validate.ts';

// Lo que responde Solver al acabar: si encontró una solución y si se deja escrita en la hoja.
export const excelResultadosDeSolver: App = {
  id: 'excel-resultados-de-solver', nombre: 'Excel · Resultados de Solver', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'mensaje', 'opciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Resultados de Solver'},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'debajo de la barra de título', area: 'mensaje'},
    {id: 'opciones', es: 'Qué hacer con la solución', en: 'What to do with the solution', donde: 'debajo del mensaje', area: 'opciones', columna: true, defecto: ['◉ Conservar solución de Solver', '○ Restaurar valores originales']},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
