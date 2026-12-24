import type {App} from '../validate.ts';

// El paso siguiente a Agregar escenario: un valor por cada celda cambiante.
export const excelValoresDelEscenario: App = {
  id: 'excel-valores-del-escenario', nombre: 'Excel · Valores del escenario', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'valores', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Valores del escenario'},
    {id: 'valores', es: 'Un valor por celda cambiante', en: 'Enter values for each of the changing cells', donde: 'debajo de la barra de título, un campo por celda', area: 'valores', columna: true, prefijo: 'Introduzca un valor para cada celda cambiante.'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar', 'Agregar']},
  ],
};
