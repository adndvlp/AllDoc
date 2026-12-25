import type {App} from '../validate.ts';

// Un flujo de Power Automate con sus pasos en orden, de arriba abajo.
export const powerAutomateFlujo: App = {
  id: 'power-automate-flujo', nombre: 'Power Automate · flujo', acento: '#0f5fd7',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['nombre', 'botones', 'desencadenador', 'acciones', 'estado'],
  zonas: [
    {id: 'nombre-de-flujo', es: 'Nombre de flujo', en: 'Flow name', donde: 'arriba, a la izquierda', area: 'nombre'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'arriba, a la derecha', area: 'botones', defecto: ['Guardar', 'Probar']},
    {id: 'desencadenador', es: 'Desencadenador', en: 'Trigger', donde: 'en el primer recuadro', area: 'desencadenador'},
    {id: 'acciones', es: 'Acciones', en: 'Actions', donde: 'debajo del desencadenador, en orden', area: 'acciones', columna: true},
    {id: 'estado', es: 'Estado de la prueba', en: 'Run status', donde: 'en un aviso, al terminar', area: 'estado'},
  ],
};
