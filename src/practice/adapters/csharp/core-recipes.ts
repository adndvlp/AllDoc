export const csharpCoreRecipes = [
  {
    id: 'csharp/fundamentos/definicion/saludar-consola',
    before: '"Hola, C#"',
    after: '"Bienvenido a AllDoc"',
    stdout: 'Bienvenido a AllDoc\n',
  },
  {
    id: 'csharp/fundamentos/entrada-consola/leer-nombre',
    before: '{lugar}: {nombre}',
    after: '{nombre} ({lugar})',
    stdout: 'Ana (aula norte)\n',
  },
  {
    id: 'csharp/fundamentos/errores/error-cs0029',
    before: '"42"',
    after: '42',
    stdout: '42\n',
  },
  {
    id: 'csharp/operadores/division-y-resto/comparar-cocientes',
    before: 'Console.WriteLine(5 / 2);',
    after: 'Console.WriteLine(9 / 2);',
    stdout: '4\n1\n-2\n-1\n2.5\n',
  },
] as const;
