import type {App} from '../validate.ts';

// Cuadro Complementos: Archivo > Opciones > Complementos > Ir. Un cuadrito por complemento.
export const excelComplementos: App = {
  id: 'excel-complementos', nombre: 'Excel · Complementos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'complementos', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Complementos'},
    {id: 'complementos', es: 'Complementos disponibles', en: 'Add-ins available', donde: 'en el centro, con un cuadrito por complemento', area: 'complementos', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'junto a la lista', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
