import type {App} from '../validate.ts';

// Cuadro de Formato > Número > Moneda personalizada: se busca la moneda, se elige en la lista y se aplica.
export const googleSheetsMonedas: App = {
  id: 'google-sheets-monedas', nombre: 'Google Sheets · Monedas personalizadas', acento: '#1a73e8',
  columnas: 'minmax(0, 1fr) auto',
  plantilla: ['titulo titulo', 'moneda botones', 'lista lista'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Monedas personalizadas'},
    {id: 'moneda', es: 'Moneda', en: 'Currency', donde: 'el cuadro de texto', area: 'moneda', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'junto al cuadro de texto', area: 'botones', defecto: ['Aplicar']},
    {id: 'lista', es: 'Lista de monedas', en: 'Currency list', donde: 'debajo del cuadro de texto', area: 'lista', columna: true, defecto: ['Dólar estadounidense', 'Euro', 'Peso mexicano']},
  ],
};
