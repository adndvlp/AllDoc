import type {App} from '../validate.ts';

// Cuadro Administrar relaciones: Datos > Relaciones. Una fila por relación, en tres columnas.
export const excelAdministrarRelaciones: App = {
  id: 'excel-administrar-relaciones', nombre: 'Excel · Administrar relaciones', acento: '#107c41',
  columnas: 'auto minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['titulo titulo titulo', 'acciones acciones acciones', 'estado tabla relacionada', 'botones botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Administrar relaciones'},
    {id: 'acciones', es: 'Botones de relación', en: 'Relationship buttons', donde: 'junto a la lista', area: 'acciones',
      defecto: ['Nuevo…', 'Detección automática…', 'Editar…', 'Activar', 'Desactivar', 'Eliminar']},
    {id: 'estado', es: 'Estado', en: 'Status', donde: 'en la primera columna de la lista', area: 'estado', columna: true, prefijo: 'Estado', defecto: ''},
    {id: 'tabla', es: 'Tabla', en: 'Table', donde: 'en la segunda columna de la lista', area: 'tabla', columna: true, prefijo: 'Tabla', defecto: ''},
    {id: 'tabla-relacionada', es: 'Tabla de búsqueda relacionada', en: 'Related Lookup Table', donde: 'en la tercera columna de la lista', area: 'relacionada', columna: true, prefijo: 'Tabla de búsqueda relacionada', defecto: ''},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Cerrar']},
  ],
};
