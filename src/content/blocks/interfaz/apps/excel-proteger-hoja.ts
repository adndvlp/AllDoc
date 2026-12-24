import type {App} from '../validate.ts';

// Cuadro de Revisar > Proteger hoja: la contraseña opcional y lo que se podrá seguir haciendo con la hoja protegida.
export const excelProtegerHoja: App = {
  id: 'excel-proteger-hoja', nombre: 'Excel · Proteger hoja', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'contenido', 'contrasena', 'permisos', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Proteger hoja'},
    {id: 'contenido', es: 'Qué se protege', en: 'What is protected', donde: 'debajo de la barra de título', area: 'contenido',
      defecto: '☑ Proteger hoja y contenido de celdas bloqueadas'},
    {id: 'contrasena', es: 'Contraseña', en: 'Password', donde: 'debajo del primer cuadrito', area: 'contrasena', defecto: '',
      prefijo: 'Contraseña para desproteger la hoja:'},
    {id: 'permisos', es: 'Lista de permisos', en: 'Permissions list', donde: 'en el centro del cuadro', area: 'permisos', columna: true,
      prefijo: 'Permitir a los usuarios de esta hoja de cálculo:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
