type CExample = {
  id: string;
  filename: string;
  code: string;
  stdin?: string;
  args?: readonly string[];
  inputFiles?: readonly string[];
  expectedFiles?: object;
  sourceFiles?: readonly {path: string; language: string; code: string}[];
};

type CNotes = {notes: readonly {examples: readonly CExample[]}[]};

const loaders = new Map<string, () => Promise<CNotes>>([
  ['introduccion', () => import('../../../content/notes/c/introduccion.ts')],
  ['tipos-datos', () => import('../../../content/notes/c/tipos-datos.ts')],
  ['variables-constantes', () => import('../../../content/notes/c/variables-constantes.ts')],
  ['operadores', () => import('../../../content/notes/c/operadores.ts')],
  ['salida-estandar', () => import('../../../content/notes/c/salida-estandar.ts')],
  ['control-flujo', () => import('../../../content/notes/c/control-flujo.ts')],
  ['funciones', () => import('../../../content/notes/c/funciones.ts')],
  ['punteros', () => import('../../../content/notes/c/punteros.ts')],
  ['arrays', () => import('../../../content/notes/c/arrays.ts')],
  ['cadenas', () => import('../../../content/notes/c/cadenas.ts')],
  ['entrada-estandar', () => import('../../../content/notes/c/entrada-estandar.ts')],
  ['tipos-agregados', () => import('../../../content/notes/c/tipos-agregados.ts')],
  ['memoria-dinamica', () => import('../../../content/notes/c/memoria-dinamica.ts')],
  ['biblioteca-estandar', () => import('../../../content/notes/c/biblioteca-estandar.ts')],
  ['archivos', () => import('../../../content/notes/c/archivos.ts')],
  ['preprocesador', () => import('../../../content/notes/c/preprocesador.ts')],
  ['compilacion-proyectos', () => import('../../../content/notes/c/compilacion-proyectos.ts')],
  ['depuracion', () => import('../../../content/notes/c/depuracion.ts')],
  ['algoritmos', () => import('../../../content/notes/c/algoritmos.ts')],
  ['estructuras-datos', () => import('../../../content/notes/c/estructuras-datos.ts')],
  ['proyectos-practicos', () => import('../../../content/notes/c/proyectos-practicos.ts')],
  ['c-moderno', () => import('../../../content/notes/c/c-moderno.ts')],
  ['concurrencia-plataformas', () => import('../../../content/notes/c/concurrencia-plataformas.ts')],
]);

export async function loadCExample(id: string | undefined) {
  if (!id) return undefined;
  const load = loaders.get(id.split('/')[1]);
  if (!load) return undefined;
  const {notes} = await load();
  return notes.flatMap(note => note.examples).find(example => example.id === id);
}
