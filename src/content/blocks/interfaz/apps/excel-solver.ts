import type {App} from '../validate.ts';

// Cuadro de Datos > Solver: el objetivo, las celdas que puede cambiar y los límites que debe respetar.
export const excelSolver: App = {
  id: 'excel-solver', nombre: 'Excel · Parámetros de Solver', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'objetivo', 'para', 'variables', 'restricciones', 'acciones', 'negativas', 'metodo', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Parámetros de Solver'},
    {id: 'objetivo', es: 'Establecer objetivo', en: 'Set Objective', donde: 'debajo de la barra de título', area: 'objetivo', prefijo: 'Establecer objetivo:', defecto: ''},
    {id: 'para', es: 'Para', en: 'To', donde: 'debajo de Establecer objetivo', area: 'para', prefijo: 'Para:', defecto: ['◉ Máx', '○ Mín', '○ Valor de:']},
    {id: 'variables', es: 'Cambiando las celdas de variables', en: 'By Changing Variable Cells', donde: 'debajo de Para', area: 'variables', prefijo: 'Cambiando las celdas de variables:', defecto: ''},
    {id: 'restricciones', es: 'Sujeto a las restricciones', en: 'Subject to the Constraints', donde: 'en el centro, una lista', area: 'restricciones', columna: true, prefijo: 'Sujeto a las restricciones:', defecto: ''},
    {id: 'acciones', es: 'Botones de restricción', en: 'Constraint buttons', donde: 'junto a la lista', area: 'acciones', defecto: ['Agregar', 'Cambiar', 'Eliminar']},
    {id: 'no-negativas', es: 'Convertir variables sin restricciones en no negativas', en: 'Make Unconstrained Variables Non-Negative', donde: 'debajo de la lista', area: 'negativas', defecto: '☑ Convertir variables sin restricciones en no negativas'},
    {id: 'metodo', es: 'Método de resolución', en: 'Select a Solving Method', donde: 'debajo de la casilla', area: 'metodo', prefijo: 'Método de resolución:', defecto: 'GRG Nonlinear'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Resolver', 'Cerrar']},
  ],
};
