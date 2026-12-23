import type {App} from '../validate.ts';

// Asistente de Datos > Texto en columnas. Sus tres pasos comparten cuadro: la ficha escribe solo las zonas del paso que muestra.
export const excelTextoEnColumnas: App = {
  id: 'excel-texto-en-columnas', nombre: 'Excel · Texto en columnas', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'tipo', 'separadores', 'formato', 'destino', 'vista', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Asistente para convertir texto en columnas'},
    {id: 'tipo', es: 'Tipo de los datos originales', en: 'Original data type', donde: 'en el centro del paso 1', area: 'tipo', columna: true},
    {id: 'separadores', es: 'Separadores', en: 'Delimiters', donde: 'en el centro del paso 2', area: 'separadores', columna: true},
    {id: 'formato', es: 'Formato de los datos en columnas', en: 'Column data format', donde: 'arriba en el paso 3', area: 'formato', columna: true},
    {id: 'destino', es: 'Destino', en: 'Destination', donde: 'debajo del formato, en el paso 3', area: 'destino', prefijo: 'Destino:'},
    {id: 'vista-previa', es: 'Vista previa de los datos', en: 'Data preview', donde: 'encima de los botones', area: 'vista'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Cancelar', '< Atrás', 'Siguiente >', 'Finalizar']},
  ],
};
