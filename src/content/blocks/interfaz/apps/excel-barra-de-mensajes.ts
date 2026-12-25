import type {App} from '../validate.ts';

// La barra que Excel muestra debajo de la cinta cuando abre un libro con macros: un mensaje y un botón.
export const excelBarraDeMensajes: App = {
  id: 'excel-barra-de-mensajes', nombre: 'Excel · barra de mensajes', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'cinta', 'mensaje', 'boton'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba de la ventana de Excel', area: 'titulo', defecto: 'Libro1 - Excel'},
    {id: 'cinta', es: 'Cinta de opciones', en: 'Ribbon', donde: 'debajo de la barra de título', area: 'cinta', defecto: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']},
    {id: 'mensaje', es: 'Barra de mensajes', en: 'Message Bar', donde: 'debajo de la cinta, encima de la barra de fórmulas', area: 'mensaje'},
    {id: 'boton', es: 'Botón de la barra', en: 'Message Bar button', donde: 'a la derecha del mensaje', area: 'boton'},
  ],
};
