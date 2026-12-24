import type {App} from '../validate.ts';

// Cuadro de clic derecho en una columna > Cambiar tipo > Usar la configuración regional: el tipo y el país con el que se escribieron los datos.
export const excelTipoConConfiguracionRegional: App = {
  id: 'excel-tipo-con-configuracion-regional', nombre: 'Excel · Cambiar tipo con configuración regional', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'tipo', 'region', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Cambiar tipo con configuración regional'},
    {id: 'tipo-de-datos', es: 'Tipo de datos', en: 'Data Type', donde: 'debajo de la barra de título', area: 'tipo', prefijo: 'Tipo de datos:'},
    {id: 'configuracion-regional', es: 'Configuración regional', en: 'Locale', donde: 'debajo del tipo de datos', area: 'region', prefijo: 'Configuración regional:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
