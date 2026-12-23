import type {App} from '../validate.ts';

// Menú que abre el botón ▾ de un encabezado: ordenar, quitar el filtro, elegir una condición o marcar valores.
// El submenú de condiciones y Borrar filtro solo se dibujan si la ficha los escribe.
export const excelFiltro: App = {
  id: 'excel-filtro', nombre: 'Excel · menú de filtro', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['orden', 'borrar', 'condiciones', 'submenu', 'lista', 'botones'],
  zonas: [
    {id: 'orden', es: 'Ordenar', en: 'Sort', donde: 'arriba del menú', area: 'orden', columna: true, defecto: ['Ordenar de A a Z', 'Ordenar de Z a A']},
    {id: 'borrar', es: 'Borrar filtro', en: 'Clear Filter', donde: 'debajo de las opciones de orden', area: 'borrar'},
    {id: 'condiciones', es: 'Filtros de la columna', en: 'Column filters', donde: 'en el centro del menú', area: 'condiciones', defecto: 'Filtros de texto ▸'},
    {id: 'submenu', es: 'Condiciones', en: 'Conditions', donde: 'a la derecha del menú, al elegir los filtros de la columna', area: 'submenu', columna: true},
    {id: 'valores', es: 'Lista de valores', en: 'List of values', donde: 'debajo, con una casilla por valor', area: 'lista', columna: true, defecto: ['☑ (Seleccionar todo)']},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del menú', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
