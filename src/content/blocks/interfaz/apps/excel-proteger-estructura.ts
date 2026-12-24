import type {App} from '../validate.ts';

// Cuadro de Revisar > Proteger libro: qué parte del libro se protege y su contraseña opcional.
export const excelProtegerEstructura: App = {
  id: 'excel-proteger-estructura', nombre: 'Excel · Proteger estructura y ventanas', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'contrasena', 'opciones', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Proteger estructura y ventanas'},
    {id: 'contrasena', es: 'Contraseña', en: 'Password', donde: 'debajo de la barra de título', area: 'contrasena', defecto: '', prefijo: 'Contraseña (opcional):'},
    {id: 'opciones', es: 'Qué se protege en el libro', en: 'Protect workbook for', donde: 'debajo de la contraseña', area: 'opciones', columna: true,
      defecto: ['☑ Estructura', '☐ Ventanas'], prefijo: 'Proteger en el libro'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
