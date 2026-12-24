import type {App} from '../validate.ts';

// Cuadro Nueva regla de formato, de Inicio > Formato condicional > Nueva regla, con una regla que usa una fórmula.
export const excelNuevaReglaDeFormato: App = {
  id: 'excel-nueva-regla-de-formato', nombre: 'Excel · Nueva regla de formato', acento: '#107c41',
  columnas: 'minmax(0, 1fr)',
  plantilla: ['titulo', 'tipos', 'formula', 'formato', 'botones'],
  zonas: [
    {id: 'barra-de-titulo', es: 'Barra de título', en: 'Title Bar', donde: 'arriba del cuadro', area: 'titulo', defecto: 'Nueva regla de formato'},
    {id: 'tipos-de-regla', es: 'Seleccionar un tipo de regla', en: 'Select a Rule Type', donde: 'arriba, en una lista', area: 'tipos', columna: true,
      defecto: ['Aplicar formato a todas las celdas según sus valores', 'Aplicar formato únicamente a las celdas que contengan', 'Utilice una fórmula que determine las celdas para aplicar formato']},
    {id: 'formula', es: 'Fórmula de la regla', en: 'Format values where this formula is true', donde: 'debajo de la lista', area: 'formula',
      prefijo: 'Dar formato a los valores donde esta fórmula sea verdadera:'},
    {id: 'boton-formato', es: 'Formato', en: 'Format', donde: 'debajo de la fórmula, a la derecha', area: 'formato', defecto: 'Formato…'},
    {id: 'botones', es: 'Botones', en: 'Buttons', donde: 'abajo del cuadro', area: 'botones', defecto: ['Aceptar', 'Cancelar']},
  ],
};
