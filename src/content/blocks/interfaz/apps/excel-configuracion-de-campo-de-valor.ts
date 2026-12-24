import type {App} from '../validate.ts';

// Cuadro Configuración de campo de valor: elige la cuenta que hace una tabla dinámica con un campo del área Valores.
export const excelConfiguracionDeCampoDeValor: App = {
  id: 'excel-configuracion-de-campo-de-valor', nombre: 'Excel · Configuración de campo de valor', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'origen', 'nombre', 'pestanas', 'resumir', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Configuración de campo de valor'},
    {id: 'nombre-del-origen', es: 'Nombre del origen', en: 'Source Name', donde: 'debajo de la barra de título', area: 'origen', prefijo: 'Nombre del origen:'},
    {id: 'nombre-personalizado', es: 'Nombre personalizado', en: 'Custom Name', donde: 'debajo del nombre del origen', area: 'nombre', prefijo: 'Nombre personalizado:'},
    {id: 'pestanas-del-cuadro', es: 'Pestañas del cuadro', en: 'Dialog tabs', donde: 'debajo de los nombres', area: 'pestanas', defecto: ['Resumir valores por', 'Mostrar valores como']},
    {id: 'resumir', es: 'Resumir campo de valor por', en: 'Summarize value field by', donde: 'en el centro del cuadro', area: 'resumir', columna: true, prefijo: 'Resumir campo de valor por'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Formato de número', 'Aceptar', 'Cancelar']},
  ],
};
