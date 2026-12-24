import type {App} from '../validate.ts';

// Cuadro de Datos > Análisis de hipótesis > Buscar objetivo: qué resultado se quiere y qué celda puede cambiar.
export const excelBuscarObjetivo: App = {
  id: 'excel-buscar-objetivo', nombre: 'Excel · Buscar objetivo', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'definir', 'valor', 'cambiando', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Buscar objetivo'},
    {id: 'definir-la-celda', es: 'Definir la celda', en: 'Set cell', donde: 'debajo de la barra de título', area: 'definir', prefijo: 'Definir la celda:', defecto: ''},
    {id: 'con-el-valor', es: 'Con el valor', en: 'To value', donde: 'debajo de Definir la celda', area: 'valor', prefijo: 'Con el valor:', defecto: ''},
    {id: 'cambiando-la-celda', es: 'Cambiando la celda', en: 'By changing cell', donde: 'debajo de Con el valor', area: 'cambiando', prefijo: 'Cambiando la celda:', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
