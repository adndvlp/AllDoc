import type {App} from '../validate.ts';

// Cuadro Compartir de un libro guardado en la nube: quién lo recibe, qué puede hacer y el mensaje.
export const excelCompartir: App = {
  id: 'excel-compartir', nombre: 'Excel · Compartir', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'personas', 'permiso', 'mensaje', 'acceso', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo'},
    {id: 'personas', es: 'Personas', en: 'People', donde: 'debajo de la barra de título', area: 'personas', prefijo: 'Para:'},
    {id: 'permiso', es: 'Permiso', en: 'Permission', donde: 'a la derecha de las personas, con la figura de un lápiz o de un ojo', area: 'permiso', columna: true},
    {id: 'mensaje', es: 'Mensaje', en: 'Message', donde: 'debajo de las personas', area: 'mensaje', prefijo: 'Mensaje:'},
    {id: 'acceso', es: 'Personas con acceso', en: 'People with access', donde: 'en la parte baja del cuadro', area: 'acceso', columna: true},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Copiar vínculo', 'Enviar']},
  ],
};
