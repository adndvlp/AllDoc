import type {App} from '../validate.ts';

// Cuadro de Fórmulas > Evaluar fórmula: calcula la fórmula por partes. La parte subrayada, que se marca con elegir, es la que se calcula al pulsar Evaluar.
export const excelEvaluarFormula: App = {
  id: 'excel-evaluar-formula', nombre: 'Excel · Evaluar fórmula', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'referencia', 'evaluacion', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Evaluar fórmula'},
    {id: 'referencia', es: 'Referencia', en: 'Reference', donde: 'debajo de la barra de título', area: 'referencia', prefijo: 'Referencia:'},
    {id: 'evaluacion', es: 'Evaluación', en: 'Evaluation', donde: 'en el centro del cuadro', area: 'evaluacion', prefijo: 'Evaluación:'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Evaluar', 'Paso a paso para entrar', 'Paso a paso para salir', 'Cerrar']},
  ],
};
