import type {App} from '../validate.ts';

// Cuadro de Inicio o Transformar > Reemplazar los valores, en el Editor de Power Query.
export const excelReemplazarValores: App = {
  id: 'excel-reemplazar-valores', nombre: 'Excel · Reemplazar los valores', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'buscar', 'reemplazo', 'opciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Reemplazar los valores'},
    {id: 'valor-que-buscar', es: 'Valor que buscar', en: 'Value To Find', donde: 'debajo de la barra de título', area: 'buscar', prefijo: 'Valor que buscar:'},
    {id: 'reemplazar-con', es: 'Reemplazar con', en: 'Replace With', donde: 'debajo del valor que buscar', area: 'reemplazo', prefijo: 'Reemplazar con:'},
    {id: 'opciones', es: 'Opciones avanzadas', en: 'Advanced options', donde: 'debajo de los dos campos', area: 'opciones', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
