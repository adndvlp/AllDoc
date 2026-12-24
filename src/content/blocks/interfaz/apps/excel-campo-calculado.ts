import type {App} from '../validate.ts';

// Cuadro de Analizar tabla dinámica > Campos, elementos y conjuntos > Campo calculado.
export const excelCampoCalculado: App = {
  id: 'excel-campo-calculado', nombre: 'Excel · Insertar campo calculado', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'formula', 'campos', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Insertar campo calculado'},
    {id: 'nombre', es: 'Nombre', en: 'Name', donde: 'debajo de la barra de título', area: 'nombre', prefijo: 'Nombre:', defecto: 'Campo1'},
    {id: 'formula', es: 'Fórmula', en: 'Formula', donde: 'debajo de Nombre', area: 'formula', prefijo: 'Fórmula:', defecto: '= 0'},
    {id: 'campos', es: 'Campos', en: 'Fields', donde: 'debajo de Fórmula, una lista', area: 'campos', columna: true, prefijo: 'Campos:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cerrar']},
  ],
};
