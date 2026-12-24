import type {App} from '../validate.ts';

// Cuadros de Inicio > Formato condicional > Reglas para resaltar celdas, como Es mayor que o Valores duplicados.
export const excelReglaParaResaltar: App = {
  id: 'excel-regla-para-resaltar', nombre: 'Excel · Regla para resaltar celdas', acento: '#107c41',
  columnas: 'minmax(0, 2fr) minmax(0, 3fr)',
  plantilla: ['titulo titulo', 'instruccion instruccion', 'valor formato', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Es mayor que'},
    {id: 'instruccion', es: 'Instrucción', en: 'Instruction', donde: 'debajo de la barra de título', area: 'instruccion', defecto: 'Aplicar formato a las celdas que son MAYORES QUE:'},
    {id: 'valor', es: 'Valor', en: 'Value', donde: 'a la izquierda', area: 'valor'},
    {id: 'formato', es: 'Formato', en: 'Format', donde: 'a la derecha, después de con', area: 'formato', prefijo: 'con', defecto: 'Relleno rojo claro con texto rojo oscuro'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
