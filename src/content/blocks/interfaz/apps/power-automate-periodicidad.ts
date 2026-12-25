import type {App} from '../validate.ts';

// Panel del desencadenador Periodicidad, el de los flujos programados.
export const powerAutomatePeriodicidad: App = {
  id: 'power-automate-periodicidad', nombre: 'Power Automate · Periodicidad', acento: '#0f5fd7',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'intervalo', 'frecuencia', 'zona', 'inicio', 'dias', 'horas', 'minutos'],
  zonas: [
    {id: 'titulo', es: 'Desencadenador', en: 'Trigger', donde: 'arriba del panel', area: 'titulo', defecto: 'Periodicidad'},
    {id: 'intervalo', es: 'Intervalo', en: 'Interval', donde: 'en el primer campo', area: 'intervalo', prefijo: 'Intervalo:', defecto: '1'},
    {id: 'frecuencia', es: 'Frecuencia', en: 'Frequency', donde: 'debajo del intervalo', area: 'frecuencia', prefijo: 'Frecuencia:', defecto: 'Semana'},
    {id: 'zona-horaria', es: 'Zona horaria', en: 'Time zone', donde: 'debajo de la frecuencia', area: 'zona', prefijo: 'Zona horaria:', defecto: ''},
    {id: 'hora-de-inicio', es: 'Hora de inicio', en: 'Start time', donde: 'debajo de la zona horaria', area: 'inicio', prefijo: 'Hora de inicio:', defecto: ''},
    {id: 'en-estos-dias', es: 'En estos días', en: 'On these days', donde: 'debajo de la hora de inicio', area: 'dias', prefijo: 'En estos días:', defecto: ''},
    {id: 'a-estas-horas', es: 'A estas horas', en: 'At these hours', donde: 'debajo de los días', area: 'horas', prefijo: 'A estas horas:', defecto: ''},
    {id: 'en-estos-minutos', es: 'En estos minutos', en: 'At these minutes', donde: 'en el último campo', area: 'minutos', prefijo: 'En estos minutos:', defecto: ''},
  ],
};
