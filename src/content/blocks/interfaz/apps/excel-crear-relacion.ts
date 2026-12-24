import type {App} from '../validate.ts';

// Cuadro Crear relación: Datos > Relaciones > Nuevo. Arriba, la tabla cuya columna puede repetir valores; abajo, la tabla que no los repite.
export const excelCrearRelacion: App = {
  id: 'excel-crear-relacion', nombre: 'Excel · Crear relación', acento: '#107c41',
  columnas: 'minmax(0, 1fr) minmax(0, 1fr)',
  plantilla: ['titulo titulo', 'tabla columna', 'relacionada principal', 'botones botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Crear relación'},
    {id: 'tabla', es: 'Tabla', en: 'Table', donde: 'arriba a la izquierda', area: 'tabla', columna: true, prefijo: 'Tabla:'},
    {id: 'columna', es: 'Columna (externa)', en: 'Column (Foreign)', donde: 'a la derecha de la tabla', area: 'columna', columna: true, prefijo: 'Columna (externa):'},
    {id: 'tabla-relacionada', es: 'Tabla relacionada', en: 'Related Table', donde: 'debajo de la tabla', area: 'relacionada', columna: true, prefijo: 'Tabla relacionada:'},
    {id: 'columna-relacionada', es: 'Columna relacionada (principal)', en: 'Related Column (Primary)', donde: 'a la derecha de la tabla relacionada', area: 'principal', columna: true, prefijo: 'Columna relacionada (principal):'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
