import {readFileSync} from 'node:fs';
import {createCourseArchive} from './course-notes.mjs';

const root = new URL('../../examples/csharp/', import.meta.url);
const projects = new Map(Object.entries({
  'todo-console': [
    '.gitignore', 'Directory.Build.props', 'global.json', 'NuGet.Config', 'README.md', 'Todo.slnx', 'tools/ContarTareas.cs',
    'Todo.Core/Todo.Core.csproj', 'Todo.Core/packages.lock.json', 'Todo.Core/SeedData.cs', 'Todo.Core/Models/Priority.cs',
    'Todo.Core/Models/TodoItem.cs', 'Todo.Core/Models/User.cs', 'Todo.Core/Services/ITodoService.cs',
    'Todo.Core/Services/InMemoryTodoService.cs', 'Todo.Console/Todo.Console.csproj', 'Todo.Console/packages.lock.json',
    'Todo.Console/GlobalUsings.cs', 'Todo.Console/Program.cs', 'Todo.Tests/Todo.Tests.csproj',
    'Todo.Tests/packages.lock.json', 'Todo.Tests/TodoServiceTests.cs',
  ],
  'roslyn-lab': [
    'README.md', 'RoslynLab.csproj', 'Program.cs', 'Generador/Generador.csproj',
    'Generador/GeneradorEtiqueta.cs', 'Generador/AnalizadorNombres.cs',
  ],
  'native-interop': ['README.md', 'NativeInterop.csproj', 'Program.cs', 'native/sum.c'],
  'native-aot': ['README.md', 'NativeAot.csproj', 'Program.cs'],
}));
const languages = {c: 'c', cs: 'csharp', csproj: 'xml', json: 'json', props: 'xml', slnx: 'xml'};
const readSource = (folder, path) => readFileSync(new URL(folder + '/' + path, root), 'utf8').replaceAll('\r\n', '\n');
const sdk = () => readFileSync(new URL('../../specs/csharp/global.json', import.meta.url), 'utf8').replaceAll('\r\n', '\n');

export function findCsharpProject(field) {
  const folder = /^`([a-z-]+)`$/.exec(field ?? '')?.[1];
  const files = projects.get(folder);
  if (files) return {folder, files, archive: `proyectos/${folder}.zip`};
}

export function readCsharpProjectExcerpt({folder, files}, path, method) {
  const language = languages[path.split('.').at(-1)];
  if (!language || !files.includes(path)) throw new Error(`Archivo desconocido de ${folder}: ${path}`);
  const source = readSource(folder, path).trimEnd();
  if (!method) return {filename: path, language, code: source};
  const code = new RegExp(`^(?:    \\[.*\\]\\n)*    public void ${method}\\([^\\n]*\\n[\\s\\S]*?^    }`, 'm').exec(source)?.[0];
  if (!code) throw new Error(`Método de ${folder} ausente: ${path} · ${method}`);
  return {filename: path, language, code: code.replace(/^    /gm, '')};
}

export function zipCsharpProject({folder, files}) {
  const contents = Object.fromEntries(files.map(path => [path, Buffer.from(readSource(folder, path))]));
  if (!contents['global.json']) contents['global.json'] = Buffer.from(sdk());
  return createCourseArchive(folder, contents);
}
