import type {Cell, DataColumn, RuntimeSchema} from '../../contracts.ts';

const users = [[1, 'Ana'], [2, 'Luis'], [3, 'Eva']] as const;
const dueAt = (day: number) => `2026-01-${day}T12:00:00Z`;
const tasks = [
  [1, 1, 'Leer', 'High', false, dueAt(14), '2.0'],
  [2, 1, 'Probar', 'Medium', true, dueAt(15), '1.5'],
  [3, 1, 'Revisar', 'High', false, dueAt(16), '3.0'],
  [4, 2, 'Leer', 'Low', false, null, '0.5'],
  [5, 2, 'Publicar', 'Medium', true, dueAt(17), '2.0'],
  [6, 2, 'Diseñar', 'High', false, dueAt(16), '4.0'],
] as const;

function table(name: string, columns: readonly DataColumn[], rows: readonly (readonly Cell[])[]) {
  return {name, kind: 'table' as const, columns, rowCount: rows.length, preview: {columns, rows, truncated: false}};
}

export const csharpTaskSchema: RuntimeSchema = {version: 1, entities: [
  table('tareas', [
    {name: 'Id', type: 'integer', primaryKey: true},
    {name: 'UserId', type: 'integer'},
    {name: 'Title', type: 'text'},
    {name: 'Priority', type: 'text'},
    {name: 'IsDone', type: 'boolean'},
    {name: 'DueAt', type: 'datetime'},
    {name: 'EstimatedHours', type: 'decimal'},
  ], tasks),
  table('usuarios', [{name: 'Id', type: 'integer', primaryKey: true}, {name: 'Name', type: 'text'}], users),
]};
