import type {App} from '../validate.ts';

// Primer cuadro al conectar con una base de datos: Servidor y Base de datos en SQL Server, o el DSN en Desde ODBC.
// La ficha escribe solo las zonas del cuadro que enseña.
export const excelConectarBaseDeDatos: App = {
  id: 'excel-conectar-base-de-datos', nombre: 'Excel · conectar con una base de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'servidor', 'base', 'dsn', 'usuario', 'contrasena', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo'},
    {id: 'servidor', es: 'Servidor', en: 'Server', donde: 'debajo de la barra de título', area: 'servidor', prefijo: 'Servidor:'},
    {id: 'base-de-datos', es: 'Base de datos (opcional)', en: 'Database (optional)', donde: 'debajo de Servidor', area: 'base', prefijo: 'Base de datos (opcional):'},
    {id: 'dsn', es: 'Nombre del origen de datos (DSN)', en: 'Data source name (DSN)', donde: 'en el cuadro Desde ODBC', area: 'dsn', prefijo: 'Nombre del origen de datos (DSN):'},
    {id: 'usuario', es: 'Nombre de usuario', en: 'User name', donde: 'en el cuadro que pide las credenciales', area: 'usuario', prefijo: 'Nombre de usuario:'},
    {id: 'contrasena', es: 'Contraseña', en: 'Password', donde: 'debajo de Nombre de usuario', area: 'contrasena', prefijo: 'Contraseña:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
