import {csharpFile} from './environment.ts';

type CsharpExample = {id: string; code: string; filename: string; targetFramework: string; resultKind: string;
  minimumLanguageVersion: string; expected: unknown; stdin?: string; args?: readonly string[];
  sourceFiles?: readonly {path: string}[]; inputFiles?: readonly string[]};
type CsharpNote = {id: string; examples: readonly CsharpExample[]};

const groups = {
  fundamentos: () => import('../../../content/notes/csharp/fundamentos.ts'),
  operadores: () => import('../../../content/notes/csharp/operadores.ts'),
  'clases-y-objetos': () => import('../../../content/notes/csharp/clases-y-objetos.ts'),
  'herencia-e-interfaces': () => import('../../../content/notes/csharp/herencia-e-interfaces.ts'),
  'tipos-definidos': () => import('../../../content/notes/csharp/tipos-definidos.ts'),
  genericos: () => import('../../../content/notes/csharp/genericos.ts'),
  colecciones: () => import('../../../content/notes/csharp/colecciones.ts'),
  algoritmos: () => import('../../../content/notes/csharp/algoritmos.ts'),
  patrones: () => import('../../../content/notes/csharp/patrones.ts'),
  'delegados-y-eventos': () => import('../../../content/notes/csharp/delegados-y-eventos.ts'),
  linq: () => import('../../../content/notes/csharp/linq.ts'),
  'excepciones-y-recursos': () => import('../../../content/notes/csharp/excepciones-y-recursos.ts'),
  'biblioteca-estandar': () => import('../../../content/notes/csharp/biblioteca-estandar.ts'),
  'asincronia-y-concurrencia': () => import('../../../content/notes/csharp/asincronia-y-concurrencia.ts'),
};

export async function loadCsharpExample(id: string): Promise<CsharpExample> {
  const group = id.split('/')[1] as keyof typeof groups;
  if (!id.startsWith('csharp/') || !Object.hasOwn(groups, group)) throw new Error('Grupo de C# incompatible');
  const {notes}: {notes: readonly CsharpNote[]} = await groups[group]();
  const concept = 'lenguajes/' + id.slice(0, id.lastIndexOf('/'));
  const example = notes.find(note => note.id === concept)?.examples.find(item => item.id === id);
  if (!example || example.filename !== csharpFile || example.targetFramework !== 'net10.0' || example.inputFiles?.length
    || example.sourceFiles?.some(file => file.path !== 'Ejemplo.csproj' && file.path !== 'global.json')) {
    throw new Error('Receta incompatible con el editor de C#: ' + id);
  }
  return example;
}
