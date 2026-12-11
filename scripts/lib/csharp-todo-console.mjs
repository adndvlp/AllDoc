import {readFileSync} from 'node:fs';
import {createCourseArchive} from './course-notes.mjs';

const folder = 'todo-console';
const root = new URL('../../examples/csharp/' + folder + '/', import.meta.url);
export const todoConsoleArchive = 'proyectos/' + folder + '.zip';
const files = [
  '.gitignore', 'Directory.Build.props', 'global.json', 'NuGet.Config', 'README.md', 'Todo.slnx', 'tools/ContarTareas.cs',
  'Todo.Core/Todo.Core.csproj', 'Todo.Core/packages.lock.json', 'Todo.Core/SeedData.cs', 'Todo.Core/Models/Priority.cs',
  'Todo.Core/Models/TodoItem.cs', 'Todo.Core/Models/User.cs', 'Todo.Core/Services/ITodoService.cs',
  'Todo.Core/Services/InMemoryTodoService.cs', 'Todo.Console/Todo.Console.csproj', 'Todo.Console/packages.lock.json',
  'Todo.Console/GlobalUsings.cs', 'Todo.Console/Program.cs', 'Todo.Tests/Todo.Tests.csproj',
  'Todo.Tests/packages.lock.json', 'Todo.Tests/TodoServiceTests.cs',
];
const languages = {cs: 'csharp', csproj: 'xml', json: 'json', props: 'xml', slnx: 'xml'};
const readSource = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n');

export function readTodoConsoleExcerpt(path, method) {
  const language = languages[path.split('.').at(-1)];
  if (!language || !files.includes(path)) throw new Error('Archivo desconocido de todo-console: ' + path);
  const source = readSource(path).trimEnd();
  if (!method) return {filename: path, language, code: source};
  const code = new RegExp(`^(?:    \\[.*\\]\\n)*    public void ${method}\\([^\\n]*\\n[\\s\\S]*?^    }`, 'm').exec(source)?.[0];
  if (!code) throw new Error(`Método de todo-console ausente: ${path} · ${method}`);
  return {filename: path, language, code: code.replace(/^    /gm, '')};
}

export function zipTodoConsole() {
  return createCourseArchive(folder, Object.fromEntries(files.map(path => [path, Buffer.from(readSource(path))])));
}
