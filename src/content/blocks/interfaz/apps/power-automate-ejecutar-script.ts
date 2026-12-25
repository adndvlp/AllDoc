import type {App} from '../validate.ts';

// Panel de la acción Ejecutar script, del conector Excel Online (Empresa).
export const powerAutomateEjecutarScript: App = {
  id: 'power-automate-ejecutar-script', nombre: 'Power Automate · Ejecutar script', acento: '#0f5fd7',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'ubicacion', 'biblioteca', 'archivo', 'script'],
  zonas: [
    {id: 'titulo', es: 'Acción', en: 'Action', donde: 'arriba del panel', area: 'titulo', defecto: 'Ejecutar script'},
    {id: 'ubicacion', es: 'Ubicación', en: 'Location', donde: 'en el primer campo', area: 'ubicacion', prefijo: 'Ubicación:', defecto: 'OneDrive para la Empresa'},
    {id: 'biblioteca', es: 'Biblioteca de documentos', en: 'Document Library', donde: 'debajo de Ubicación', area: 'biblioteca', prefijo: 'Biblioteca de documentos:', defecto: 'OneDrive'},
    {id: 'archivo', es: 'Archivo', en: 'File', donde: 'debajo de la biblioteca', area: 'archivo', prefijo: 'Archivo:', defecto: ''},
    {id: 'script', es: 'Script', en: 'Script', donde: 'en el último campo', area: 'script', prefijo: 'Script:', defecto: ''},
  ],
};
