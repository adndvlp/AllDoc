import type {App} from '../validate.ts';

// Cuadro que abre Crear en Power Automate. El de un flujo instantáneo lleva desencadenadores; el de uno programado, a-partir-de, repetir-cada y en-estos-dias.
export const powerAutomateCrearFlujo: App = {
  id: 'power-automate-crear-flujo', nombre: 'Power Automate · Crear un flujo', acento: '#0f5fd7',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'nombre', 'desencadenadores', 'inicio', 'repetir', 'dias', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Crear un flujo de nube instantáneo'},
    {id: 'nombre-de-flujo', es: 'Nombre de flujo', en: 'Flow name', donde: 'en la primera casilla', area: 'nombre', prefijo: 'Nombre de flujo:', defecto: ''},
    {id: 'desencadenadores', es: 'Cómo empieza el flujo', en: 'Choose how to trigger this flow', donde: 'debajo del nombre', area: 'desencadenadores', columna: true},
    {id: 'a-partir-de', es: 'A partir de', en: 'Starting', donde: 'debajo del nombre', area: 'inicio', prefijo: 'A partir de:'},
    {id: 'repetir-cada', es: 'Repetir cada', en: 'Repeat every', donde: 'debajo de A partir de', area: 'repetir', prefijo: 'Repetir cada:'},
    {id: 'en-estos-dias', es: 'En estos días', en: 'On these days', donde: 'debajo de Repetir cada', area: 'dias', prefijo: 'En estos días:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Crear', 'Cancelar']},
  ],
};
