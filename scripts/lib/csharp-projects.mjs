import {readFileSync} from 'node:fs';
import {createCourseArchive} from './course-notes.mjs';

const root = new URL('../../examples/csharp/', import.meta.url);
const staticInterfaces = 'interfaces-estaticas';
const todoCore = [
  'Todo.Core/Todo.Core.csproj', 'Todo.Core/packages.lock.json', 'Todo.Core/SeedData.cs', 'Todo.Core/Models/Priority.cs',
  'Todo.Core/Models/TodoItem.cs', 'Todo.Core/Models/User.cs', 'Todo.Core/Services/ITodoService.cs',
  'Todo.Core/Services/InMemoryTodoService.cs',
];
const todoWeb = [
  '.gitignore', '.config/dotnet-tools.json', 'Directory.Build.props', 'global.json', 'NuGet.Config', 'README.md', 'Todo.Web.slnx',
  'Todo.Web/Todo.Web.csproj', 'Todo.Web/packages.lock.json', 'Todo.Web/Program.cs', 'Todo.Web/appsettings.json',
  'Todo.Web/Controllers/AccountController.cs', 'Todo.Web/Controllers/TodoController.cs',
  'Todo.Web/Models/CreateTodoDto.cs', 'Todo.Web/Models/SignInDto.cs', 'Todo.Web/Models/TodoResponse.cs',
  'Todo.Web/Models/TodoPage.cs', 'Todo.Web/Models/UpdateTodoDto.cs', 'Todo.Web/Services/TodoOptions.cs',
  'Todo.Web/Services/TodoAccess.cs', 'Todo.Web/Services/TodoAccounts.cs', 'Todo.Web/Services/TodoAntiforgeryFilter.cs',
  'Todo.Web/Services/TodoService.cs', 'Todo.Web/Data/TodoDbContext.cs',
  'Todo.Web/Data/Migrations/20261211235829_InitialCreate.cs',
  'Todo.Web/Data/Migrations/20261211235829_InitialCreate.Designer.cs',
  'Todo.Web/Data/Migrations/20261212010320_AddIdentity.cs', 'Todo.Web/Data/Migrations/20261212010320_AddIdentity.Designer.cs',
  'Todo.Web/Data/Migrations/TodoDbContextModelSnapshot.cs', 'Todo.Web/Views/Account/SignIn.cshtml',
  'Todo.Web/Views/_ViewImports.cshtml', 'Todo.Web/Views/Todo/Index.cshtml', 'Todo.Web/Views/Todo/_AddItem.cshtml',
  'Todo.Web.Tests/Todo.Web.Tests.csproj', 'Todo.Web.Tests/TodoRoutesTests.cs', 'Todo.Web.Tests/TodoDatabase.cs',
  'Todo.Web.Tests/TodoDataTests.cs', 'Todo.Web.Tests/TodoSecurityTests.cs', 'Todo.Web.Tests/packages.lock.json', ...todoCore,
];
const projects = new Map(Object.entries({
  'todo-console': [
    '.gitignore', 'Directory.Build.props', 'global.json', 'NuGet.Config', 'README.md', 'Todo.slnx', 'tools/ContarTareas.cs',
    ...todoCore, 'Todo.Console/Todo.Console.csproj', 'Todo.Console/packages.lock.json',
    'Todo.Console/GlobalUsings.cs', 'Todo.Console/Program.cs', 'Todo.Tests/Todo.Tests.csproj',
    'Todo.Tests/packages.lock.json', 'Todo.Tests/TodoServiceTests.cs',
  ],
  'todo-web': todoWeb,
  'windows-forms': [
    '.gitignore', 'Directory.Build.props', 'README.md', 'WinForms/WinForms.csproj', 'WinForms/Program.cs',
    'WinForms/MainForm.cs', 'WinForms/MainForm.Designer.cs', 'WinForms.Checks/WinForms.Checks.csproj', 'WinForms.Checks/Program.cs',
  ],
  'todo-deploy': ['.gitignore', '.dockerignore', 'Dockerfile', 'compose.yaml', 'README.md', ...todoWeb.map(path => 'todo-web/' + path)],
  [staticInterfaces]: [
    'README.md', 'NuGet.Config', 'App/App.csproj', 'App/Program.cs', 'Medidas/Medidas.csproj',
    'Medidas/IMedicion.cs', 'Medidas/packages.lock.json',
  ],
  'ado-sqlserver': [
    '.gitignore', 'AdoSqlServer.csproj', 'global.json', 'NuGet.Config', 'README.md', 'Program.cs',
    'TodoCommands.cs', 'schema.sql', 'seed.sql', 'packages.lock.json',
  ],
  'roslyn-lab': [
    'README.md', 'RoslynLab.csproj', 'Program.cs', 'Generador/Generador.csproj',
    'Generador/GeneradorEtiqueta.cs', 'Generador/AnalizadorNombres.cs',
  ],
  'native-interop': ['README.md', 'NativeInterop.csproj', 'Program.cs', 'native/sum.c'],
  'native-aot': ['README.md', 'NativeAot.csproj', 'Program.cs'],
}));
const languages = {c: 'c', cs: 'csharp', cshtml: 'html', csproj: 'xml', json: 'json', props: 'xml', yaml: 'yaml', slnx: 'xml', sql: 'sql'};
function readSource(folder, path) {
  if (folder === 'todo-deploy' && path.startsWith('todo-web/')) return readSource('todo-web', path.slice('todo-web/'.length));
  const source = folder === 'todo-web' && todoCore.includes(path) ? 'todo-console' : folder;
  return readFileSync(new URL(source + '/' + path, root), 'utf8').replaceAll('\r\n', '\n');
}
export function findCsharpProject(field) {
  const folder = /^`([a-z-]+)`$/.exec(field ?? '')?.[1];
  const files = projects.get(folder);
  if (!files) return;
  const version = folder === staticInterfaces ? {minimumLanguageVersion: '15.0', targetFramework: 'net11.0'} : {};
  return {folder, files, archive: `proyectos/${folder}.zip`, ...version};
}

export function readCsharpProjectExcerpt({folder, files}, path, method) {
  const language = path === 'Dockerfile' ? 'text' : languages[path.split('.').at(-1)];
  if (!language || !files.includes(path)) throw new Error(`Archivo desconocido de ${folder}: ${path}`);
  const source = readSource(folder, path).trimEnd();
  if (!method) return {filename: path, language, code: source};
  const code = new RegExp(`^(?:    \\[.*\\]\\n)*    public (?:void|async Task(?:<[^()\\n]+>)?) ${method}\\([^\\n]*\\n[\\s\\S]*?^    }`, 'm').exec(source)?.[0];
  if (!code) throw new Error(`Método de ${folder} ausente: ${path} · ${method}`);
  return {filename: path, language, code: code.replace(/^    /gm, '')};
}

export function zipCsharpProject({folder, files}) {
  const contents = Object.fromEntries(files.map(path => [path, Buffer.from(readSource(folder, path))]));
  if (!contents['global.json']) {
    const sdkPath = folder === staticInterfaces ? 'net11/global.json' : 'global.json';
    contents['global.json'] = Buffer.from(readFileSync(new URL('../../specs/csharp/' + sdkPath, import.meta.url), 'utf8').replaceAll('\r\n', '\n'));
  }
  return createCourseArchive(folder, contents);
}
