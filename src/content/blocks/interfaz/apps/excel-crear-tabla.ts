import type {App} from '../validate.ts';

// Cuadro Crear tabla de Excel: Insertar > Tabla o Ctrl+T. Propone el rango de los datos y pregunta si la primera fila son encabezados.
export const excelCrearTabla: App = {
  id: 'excel-crear-tabla', nombre: 'Excel · Crear tabla', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'rango', 'casilla', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Crear tabla'},
    {id: 'rango', es: 'Datos de la tabla', en: 'Table data', donde: 'debajo de la barra de título', area: 'rango',
      prefijo: '¿Dónde están los datos de la tabla?', defecto: '=$A$1:$A$1'},
    {id: 'encabezados', es: 'La tabla tiene encabezados', en: 'My table has headers', donde: 'debajo del rango', area: 'casilla',
      defecto: '☑ La tabla tiene encabezados'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
