import type {App} from '../validate.ts';

// Los cuadros que piden una contraseña: Cifrar documento, Confirmar contraseña y el que sale al abrir un libro cifrado.
export const excelContrasena: App = {
  id: 'excel-contrasena', nombre: 'Excel · contraseña', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'mensaje', 'contrasena', 'advertencia', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Cifrar documento'},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'debajo de la barra de título', area: 'mensaje'},
    {id: 'contrasena', es: 'Contraseña', en: 'Password', donde: 'en el centro del cuadro', area: 'contrasena', defecto: '', prefijo: 'Contraseña:'},
    {id: 'advertencia', es: 'Advertencia', en: 'Caution', donde: 'debajo de la contraseña', area: 'advertencia'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
