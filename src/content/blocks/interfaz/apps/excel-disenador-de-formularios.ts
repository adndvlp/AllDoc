import type {App} from '../validate.ts';

// Diseño de un UserForm en el Editor de Visual Basic: el formulario, el cuadro de herramientas del que salen sus controles y las propiedades del elegido.
export const excelDisenadorDeFormularios: App = {
  id: 'excel-disenador-de-formularios', nombre: 'Excel · diseño de un UserForm', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'formulario', 'herramientas', 'elegido', 'propiedades'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana del formulario', area: 'titulo', defecto: 'UserForm1 (UserForm)'},
    {id: 'formulario', es: 'Formulario', en: 'Form', donde: 'en el centro de la ventana', area: 'formulario', columna: true},
    {id: 'herramientas', es: 'Cuadro de herramientas', en: 'Toolbox', donde: 'en una ventana pequeña junto al formulario', area: 'herramientas', defecto: ['Etiqueta', 'Cuadro de texto', 'Botón de comando']},
    {id: 'elegido', es: 'Título de la ventana Propiedades', en: 'Properties window title', donde: 'a la izquierda de la ventana, encima de las propiedades', area: 'elegido', prefijo: 'Propiedades:'},
    {id: 'propiedades', es: 'Ventana Propiedades', en: 'Properties window', donde: 'a la izquierda de la ventana', area: 'propiedades', columna: true},
  ],
};
