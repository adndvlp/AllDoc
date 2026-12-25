import type {App} from '../validate.ts';

// Cuadro de Archivo > Configuración, en su apartado General: el país que sigue el archivo y su zona horaria.
export const googleSheetsConfiguracion: App = {
  id: 'google-sheets-configuracion', nombre: 'Google Sheets · Configuración', acento: '#1a73e8',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'regional', 'horaria', 'idioma', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Configuración · General'},
    {id: 'configuracion-regional', es: 'Configuración regional', en: 'Locale', donde: 'debajo de la barra de título', area: 'regional', defecto: 'México ▾', prefijo: 'Configuración regional:'},
    {id: 'zona-horaria', es: 'Zona horaria', en: 'Time zone', donde: 'debajo de la configuración regional', area: 'horaria', defecto: '(GMT-06:00) Ciudad de México ▾', prefijo: 'Zona horaria:'},
    {id: 'idioma-de-visualizacion', es: 'Idioma de visualización', en: 'Display language', donde: 'debajo de la zona horaria', area: 'idioma', defecto: '☑ Usar siempre nombres de funciones en inglés'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Cancelar', 'Guardar configuración']},
  ],
};
