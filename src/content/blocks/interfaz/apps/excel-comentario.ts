import type {App} from '../validate.ts';

// Un comentario con sus respuestas, en la tarjeta que se abre junto a la celda. El menú solo se dibuja si la ficha lo escribe.
export const excelComentario: App = {
  id: 'excel-comentario', nombre: 'Excel · comentario', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['celda', 'menu', 'hilo', 'respuesta'],
  zonas: [
    {id: 'celda', es: 'Celda', en: 'Cell', donde: 'arriba de la tarjeta', area: 'celda', prefijo: 'Celda'},
    {id: 'menu', es: 'Más acciones', en: 'More thread actions', donde: 'arriba a la derecha, en los tres puntos (…)', area: 'menu', columna: true},
    {id: 'conversacion', es: 'Conversación', en: 'Conversation', donde: 'en el centro de la tarjeta', area: 'hilo', columna: true},
    {id: 'respuesta', es: 'Cuadro de respuesta', en: 'Reply box', donde: 'abajo de la tarjeta', area: 'respuesta'},
  ],
};
