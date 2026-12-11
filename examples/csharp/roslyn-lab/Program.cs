using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

var correcto = CSharpSyntaxTree.ParseText("class Tarea { int Contar() => 3; }");
var metodos = correcto.GetRoot().DescendantNodes().OfType<MethodDeclarationSyntax>()
    .Select(metodo => metodo.Identifier.ValueText);
Console.WriteLine("Métodos: " + string.Join(", ", metodos));

var incompleto = CSharpSyntaxTree.ParseText("class Tarea { int Contar() => 3 }");
Console.WriteLine("Diagnóstico: " + incompleto.GetDiagnostics().Single().Id);
Console.WriteLine("Etiqueta generada: " + Etiquetas.Texto);
