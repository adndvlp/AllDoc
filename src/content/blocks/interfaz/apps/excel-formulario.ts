import type {App} from '../validate.ts';

// Un UserForm en marcha, con una etiqueta, un cuadro de texto y un botón.
export const excelFormulario: App = {
  id: 'excel-formulario', nombre: 'Excel · formulario', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'etiqueta', 'cuadro', 'boton'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del formulario', area: 'titulo', defecto: 'UserForm1'},
    {id: 'etiqueta', es: 'Etiqueta', en: 'Label', donde: 'debajo de la barra de título', area: 'etiqueta'},
    {id: 'cuadro-de-texto', es: 'Cuadro de texto', en: 'Text box', donde: 'debajo de la etiqueta', area: 'cuadro', defecto: ''},
    {id: 'boton', es: 'Botón de comando', en: 'Command button', donde: 'debajo del cuadro de texto', area: 'boton', defecto: ['CommandButton1']},
  ],
};
