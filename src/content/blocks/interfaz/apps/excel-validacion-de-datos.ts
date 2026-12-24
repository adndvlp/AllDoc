import type {App} from '../validate.ts';

// Cuadro Validación de datos: Datos > Validación de datos. Sus pestañas comparten cuadro: la ficha escribe solo las zonas de la que muestra.
export const excelValidacionDeDatos: App = {
  id: 'excel-validacion-de-datos', nombre: 'Excel · Validación de datos', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'pestanas', 'permitir', 'casillas', 'datos', 'minimo', 'maximo', 'inicial', 'final', 'origen', 'formula', 'estilo', 'encabezado', 'mensaje', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Validación de datos'},
    {id: 'pestanas', es: 'Pestañas del cuadro', en: 'Dialog tabs', donde: 'debajo de la barra de título', area: 'pestanas', defecto: ['Configuración', 'Mensaje de entrada', 'Mensaje de error']},
    {id: 'permitir', es: 'Permitir', en: 'Allow', donde: 'arriba en Configuración', area: 'permitir', prefijo: 'Permitir:'},
    {id: 'casillas', es: 'Casillas', en: 'Check boxes', donde: 'a la derecha de Permitir', area: 'casillas', columna: true},
    {id: 'datos', es: 'Datos', en: 'Data', donde: 'debajo de Permitir', area: 'datos', prefijo: 'Datos:'},
    {id: 'minimo', es: 'Mínimo', en: 'Minimum', donde: 'debajo de Datos', area: 'minimo', prefijo: 'Mínimo:'},
    {id: 'maximo', es: 'Máximo', en: 'Maximum', donde: 'debajo de Mínimo', area: 'maximo', prefijo: 'Máximo:'},
    {id: 'fecha-inicial', es: 'Fecha inicial', en: 'Start date', donde: 'debajo de Datos, si permites fechas', area: 'inicial', prefijo: 'Fecha inicial:'},
    {id: 'fecha-final', es: 'Fecha final', en: 'End date', donde: 'debajo de Fecha inicial', area: 'final', prefijo: 'Fecha final:'},
    {id: 'origen', es: 'Origen', en: 'Source', donde: 'debajo de Permitir, si permites una lista', area: 'origen', prefijo: 'Origen:'},
    {id: 'formula', es: 'Fórmula', en: 'Formula', donde: 'debajo de Permitir, si la regla es personalizada', area: 'formula', prefijo: 'Fórmula:'},
    {id: 'estilo', es: 'Estilo', en: 'Style', donde: 'a la izquierda en Mensaje de error', area: 'estilo', prefijo: 'Estilo:'},
    {id: 'titulo', es: 'Título', en: 'Title', donde: 'a la derecha de Estilo', area: 'encabezado', prefijo: 'Título:'},
    {id: 'mensaje-de-error', es: 'Mensaje de error', en: 'Error message', donde: 'debajo de Título', area: 'mensaje', prefijo: 'Mensaje de error:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Borrar todos', 'Aceptar', 'Cancelar']},
  ],
};
