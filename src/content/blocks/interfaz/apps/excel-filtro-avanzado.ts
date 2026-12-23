import type {App} from '../validate.ts';

// Cuadro Filtro avanzado: Datos > Avanzadas. Filtra en su sitio o copia el resultado a otras celdas de la misma hoja.
export const excelFiltroAvanzado: App = {
  id: 'excel-filtro-avanzado', nombre: 'Excel · Filtro avanzado', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'accion', 'datos', 'criterios', 'destino', 'casilla', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Filtro avanzado'},
    {id: 'accion', es: 'Acción', en: 'Action', donde: 'debajo de la barra de título', area: 'accion', columna: true,
      defecto: ['◉ Filtrar la lista sin moverla a otro lugar', '○ Copiar a otro lugar']},
    {id: 'rango-de-la-lista', es: 'Rango de la lista', en: 'List range', donde: 'el primer cuadro de texto', area: 'datos', prefijo: 'Rango de la lista:', defecto: ''},
    {id: 'rango-de-criterios', es: 'Rango de criterios', en: 'Criteria range', donde: 'el segundo cuadro de texto', area: 'criterios', prefijo: 'Rango de criterios:', defecto: ''},
    {id: 'copiar-a', es: 'Copiar a', en: 'Copy to', donde: 'el tercer cuadro de texto', area: 'destino', prefijo: 'Copiar a:', defecto: ''},
    {id: 'registros-unicos', es: 'Solo registros únicos', en: 'Unique records only', donde: 'debajo de los cuadros de texto', area: 'casilla', defecto: '☐ Solo registros únicos'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
