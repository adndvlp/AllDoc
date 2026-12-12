using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Json;
using CSharpBrowserProbe;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

MetadataReference[] references = args.Skip(2).Select(name => MetadataReference.CreateFromFile(Path.Combine(args[0], name))).ToArray();
var engine = new ProbeEngine(references, LanguageVersion.Latest);
var noInput = new ProbeInput("", []);

void Check(bool value, string name) { if (!value) throw new Exception(name); }

Check(!ProbeEngine.CompilationOptions.ConcurrentBuild, "Roslyn debe compilar en un solo hilo en el Worker WASM");

async System.Threading.Tasks.Task<ExecutionResult> Run(string source, ProbeInput? input = null)
{
    CompilationResult compiled = engine.Compile(source);
    Check(compiled.Phase == "compiled", string.Join("; ", compiled.Diagnostics.Select(item => item.Message)));
    return await engine.Execute(input ?? noInput);
}

Check((await Run("using System; Console.WriteLine(2 + 3);")).Stdout == "5\n", "Primera corrida");
Check((await Run("using System; Console.WriteLine(2 + 8);")).Stdout == "10\n", "Código editado");

var workerEngine = new ProbeEngine(references, LanguageVersion.Latest, TextReader.Null);
TextReader originalInput = Console.In;
using var otherInput = new StringReader("entrada del host");
Console.SetIn(otherInput);
try
{
    const string ReadLine = "System.Console.Write(System.Console.ReadLine() ?? \"EOF\");";
    Check(workerEngine.Compile(ReadLine).Phase == "compiled", "Programa de entrada del Worker");
    Check((await workerEngine.Execute(new ProbeInput("Ana\nresto", []))).Stdout == "Ana", "Entrada propia del Worker");
    Check(Console.In.ReadLine() is null, "El Worker debe restablecer su lector vacío sin restaurar la entrada del host");
    Check(workerEngine.Compile(ReadLine).Phase == "compiled", "Programa sin entrada del Worker");
    Check((await workerEngine.Execute(noInput)).Stdout == "EOF", "La siguiente ejecución recibe una entrada nueva");
}
finally { Console.SetIn(originalInput); }

string invalid = "using System; /* 🧪 */ int x = \"hola\"; Console.WriteLine(x);";
CompilationResult failure = engine.Compile(invalid);
ProbeDiagnostic diagnostic = failure.Diagnostics.Single(item => item.Id == "CS0029");
Check(failure.Phase == "compilation" && diagnostic.Line == 1 && diagnostic.Column == invalid.IndexOf('"') + 1
    && diagnostic.Start == invalid.IndexOf('"') && diagnostic.Length == 6, "Diagnóstico y rango UTF-16");
try { await engine.Execute(noInput); throw new Exception("Aceptó el módulo anterior"); }
catch (InvalidOperationException) { }

ExecutionResult failed = await Run("using System; throw new InvalidOperationException(\"prueba\");");
Check(failed.Phase == "runtime-error" && failed.Exception == "System.InvalidOperationException" && failed.Error == "prueba", "Excepción en ejecución");
ExecutionResult asynchronous = await Run("using System; using System.Threading.Tasks; await Task.Delay(10); Console.WriteLine(\"fin\"); return 7;");
Check(asynchronous.Stdout == "fin\n" && asynchronous.Exit == 7, "Punto de entrada async con código de salida");
ExecutionResult explicitEntry = await Run(
    "using System; using System.Threading.Tasks; namespace Prueba; class App { static async Task Main(string[] args) { await Task.Delay(10); Console.Error.Write(args[0]); Console.Write(Console.ReadLine()); } }",
    new ProbeInput("Ana\n", ["aula norte"]));
Check(explicitEntry.Stdout == "Ana" && explicitEntry.Stderr == "aula norte" && explicitEntry.Exit == 0, "Main explícito y canales");

ExecutionResult bounded = await Run("using System; Console.Write(new string('x', 65532)); Console.Error.Write(\"🧪x\");");
Check(Encoding.UTF8.GetByteCount(bounded.Stdout + bounded.Stderr) == 65536 && bounded.Stderr == "🧪" && bounded.Truncated, "Cuota UTF-8 compartida");
Check(engine.Compile("unsafe { int* a = null; }").Diagnostics.Any(item => item.Id == "CS0227"), "Código unsafe rechazado");
for (int index = 0; index < 20; index++)
{
    if (index % 2 == 0) Check((await Run($"System.Console.Write({index});")).Stdout == index.ToString(), "Estado de salida aislado");
    else Check(engine.Compile(invalid).Phase == "compilation", "Diagnóstico en repetición");
}
using var recipes = JsonDocument.Parse(File.ReadAllText(args[1]));
int completions = 0;
foreach (JsonElement example in recipes.RootElement.GetProperty("completion").EnumerateArray())
{
    string id = example.GetProperty("id").GetString()!;
    string[] include = example.GetProperty("includes").EnumerateArray().Select(item => item.GetString()!).ToArray();
    string[] exclude = example.GetProperty("excludes").EnumerateArray().Select(item => item.GetString()!).ToArray();
    ProbeSuggestions? result = engine.Complete(example.GetProperty("source").GetString()!, example.GetProperty("position").GetInt32());
    if (include.Length == 0)
        Check(result is null || result.Items.Length == 0, id + ": se esperaba un menú vacío");
    else
    {
        Check(result is not null && result.From == example.GetProperty("from").GetInt32()
            && result.To == example.GetProperty("to").GetInt32(), id + ": rango incorrecto");
        Check(include.All(name => result!.Items.Any(item => item.Label == name && item.InsertText == name))
            && exclude.All(name => result!.Items.All(item => item.Label != name)), id + ": símbolos incorrectos");
    }
    completions++;
}
int verified = 0;
foreach (JsonElement recipe in recipes.RootElement.GetProperty("recipes").EnumerateArray())
{
    string id = recipe.GetProperty("id").GetString()!;
    var input = noInput;
    if (recipe.TryGetProperty("input", out JsonElement configuredInput))
    {
        input = new ProbeInput(
            configuredInput.TryGetProperty("stdin", out JsonElement stdin) ? stdin.GetString()! : noInput.Stdin,
            configuredInput.TryGetProperty("args", out JsonElement arguments) ? arguments.Deserialize<string[]>()! : noInput.Args);
    }
    foreach (string variant in new[] { "original", "edited" })
    {
        JsonElement example = recipe.GetProperty(variant);
        string source = example.GetProperty("source").GetString()!;
        JsonElement expected = example.GetProperty("expected");
        if (expected.TryGetProperty("id", out JsonElement code))
        {
            CompilationResult result = engine.Compile(source);
            Check(result.Phase == "compilation" && result.Diagnostics.Any(item => item.Id == code.GetString()
                && item.Severity == "error" && item.Line == expected.GetProperty("line").GetInt32()), id + " diagnóstico " + variant);
        }
        else
        {
            CompilationResult compilation = engine.Compile(source);
            Check(compilation.Phase == "compiled", id + " " + variant + " " +
                string.Join("; ", compilation.Diagnostics.Select(item => item.Message)));
            if (expected.TryGetProperty("diagnostics", out JsonElement diagnostics))
                foreach (JsonElement item in diagnostics.EnumerateArray())
                    Check(compilation.Diagnostics.Any(warning => warning.Id == item.GetProperty("id").GetString()
                        && warning.Severity == item.GetProperty("severity").GetString() && warning.Line == item.GetProperty("line").GetInt32()
                        && warning.Column > 0 && warning.Start >= 0 && warning.Length > 0), id + " advertencia sin ubicación");
            ExecutionResult result = await engine.Execute(input);
            Check(result.Phase == "execution" && result.Stdout == expected.GetProperty("stdout").GetString()
                && result.Stderr == expected.GetProperty("stderr").GetString() && result.Exit == expected.GetProperty("status").GetInt32(),
                id + " salida " + variant);
        }
    }
    verified++;
}
Console.WriteLine("Roslyn " + typeof(CSharpCompilation).Assembly.GetName().Version + ": edición, diagnósticos, async, canales, límites y 20 corridas verificadas");
Console.WriteLine("C#: " + verified + " recetas originales y editadas verificadas");
Console.WriteLine("Sugerencias C#: " + completions + " casos verificados");
