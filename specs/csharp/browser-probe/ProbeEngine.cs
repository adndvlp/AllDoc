using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

namespace CSharpBrowserProbe;

internal sealed record ProbeDiagnostic(string Id, string Severity, string Message, int Line, int Column, int Start, int Length);
internal sealed record CompilationResult(string Phase, ProbeDiagnostic[] Diagnostics);
internal sealed record ExecutionResult(string Phase, string Stdout, string Stderr, int? Exit, bool Truncated, string? Exception, string? Error);
internal sealed record ProbeInput(string Stdin, string[] Args);

internal sealed class ProbeEngine(IEnumerable<MetadataReference> references, LanguageVersion language, TextReader? inputAfterExecution = null)
{
    // El runtime WASM de un solo hilo no puede esperar a los trabajos paralelos de Roslyn.
    internal static CSharpCompilationOptions CompilationOptions { get; } = new(OutputKind.ConsoleApplication,
        concurrentBuild: false, allowUnsafe: false, nullableContextOptions: NullableContextOptions.Enable);

    private readonly MetadataReference[] references = references.ToArray();
    private int sequence;
    private ProgramImage? pending;

    public ProbeSuggestions? Complete(string source, int position)
    {
        if (Encoding.UTF8.GetByteCount(source) > 64 * 1024) return null;
        SyntaxTree syntax = CSharpSyntaxTree.ParseText(source, new CSharpParseOptions(language), "Program.cs");
        CSharpCompilation analysis = CSharpCompilation.Create("Analysis", [syntax], references, CompilationOptions);
        return ProbeCompletion.Find(analysis.GetSemanticModel(syntax), source, position);
    }

    public CompilationResult Compile(string source)
    {
        pending = null;
        if (Encoding.UTF8.GetByteCount(source) > 64 * 1024) throw new ArgumentException("El código supera 64 KiB.");
        SyntaxTree syntax = CSharpSyntaxTree.ParseText(source, new CSharpParseOptions(language), "Program.cs");
        CSharpCompilation compilation = CSharpCompilation.Create("Probe_" + ++sequence, [syntax], references, CompilationOptions);
        using var stream = new MemoryStream();
        Microsoft.CodeAnalysis.Emit.EmitResult emitted = compilation.Emit(stream);
        ProbeDiagnostic[] diagnostics = emitted.Diagnostics.Where(item => item.Severity >= DiagnosticSeverity.Warning)
            .Take(30).Select(Describe).ToArray();
        if (!emitted.Success) return new CompilationResult("compilation", diagnostics);

        // El punto de entrada de Roslyn apunta al método async original, antes del adaptador síncrono del ejecutable.
        IMethodSymbol entry = compilation.GetEntryPoint(default) ?? throw new InvalidOperationException("Falta punto de entrada.");
        pending = new ProgramImage(stream.ToArray(), MetadataType(entry.ContainingType), entry.MetadataName, entry.Parameters.Length == 1);
        return new CompilationResult("compiled", diagnostics);
    }

    public async Task<ExecutionResult> Execute(ProbeInput input)
    {
        ProgramImage image = pending ?? throw new InvalidOperationException("Falta una compilación nueva.");
        pending = null;
        if (Encoding.UTF8.GetByteCount(input.Stdin) > 8192 || input.Args.Length > 32 ||
            input.Args.Any(arg => arg.Length > 256 || arg.Contains('\0')))
            throw new ArgumentException("Entrada o argumentos fuera del límite.");

        TextReader previousIn = inputAfterExecution ?? Console.In;
        TextWriter previousOut = Console.Out;
        TextWriter previousError = Console.Error;
        var quota = new OutputQuota();
        var stdout = new BoundedWriter(quota);
        var stderr = new BoundedWriter(quota);
        using var stdin = new StringReader(input.Stdin);
        string? exception = null;
        string? error = null;
        int? exit = null;
        try
        {
            Console.SetIn(stdin);
            Console.SetOut(stdout);
            Console.SetError(stderr);
            Assembly assembly = Assembly.Load(image.Bytes);
            MethodInfo entry = assembly.GetType(image.Type, throwOnError: true)!
                .GetMethod(image.Method, BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.DeclaredOnly,
                    binder: null, types: image.TakesArgs ? [typeof(string[])] : Type.EmptyTypes, modifiers: null)
                ?? throw new InvalidOperationException("Falta el punto de entrada emitido.");
            object? returned = entry.Invoke(null, image.TakesArgs ? [input.Args] : null);
            exit = returned switch
            {
                Task<int> pendingExit => await pendingExit,
                Task task => await ResultOf(task),
                int code => code,
                _ => 0,
            };
        }
        catch (Exception thrown)
        {
            Exception original = thrown is TargetInvocationException {InnerException: not null} wrapper ? wrapper.InnerException! : thrown;
            exception = original.GetType().FullName;
            error = LimitText(original.Message);
        }
        finally
        {
            Console.SetIn(previousIn);
            Console.SetOut(previousOut);
            Console.SetError(previousError);
        }
        return new ExecutionResult(exception is null ? "execution" : "runtime-error", stdout.Finish(), stderr.Finish(),
            exit, quota.Truncated, exception, error);
    }

    private static async Task<int> ResultOf(Task task) { await task; return 0; }

    private static string MetadataType(INamedTypeSymbol type)
    {
        if (type.ContainingType is { } parent) return MetadataType(parent) + "+" + type.MetadataName;
        var parts = new Stack<string>();
        parts.Push(type.MetadataName);
        for (INamespaceSymbol? space = type.ContainingNamespace; space is { IsGlobalNamespace: false }; space = space.ContainingNamespace)
            parts.Push(space.MetadataName);
        return string.Join(".", parts);
    }

    private static ProbeDiagnostic Describe(Diagnostic item)
    {
        FileLinePositionSpan position = item.Location.GetLineSpan();
        return new ProbeDiagnostic(item.Id, item.Severity.ToString().ToLowerInvariant(), LimitText(item.GetMessage(CultureInfo.InvariantCulture)),
            position.IsValid ? position.StartLinePosition.Line + 1 : 0,
            position.IsValid ? position.StartLinePosition.Character + 1 : 0, item.Location.SourceSpan.Start, item.Location.SourceSpan.Length);
    }

    private static string LimitText(string value) => value.Length <= 2048 ? value : value[..2048];
    private sealed record ProgramImage(byte[] Bytes, string Type, string Method, bool TakesArgs);

    private sealed class OutputQuota
    {
        private int remaining = 64 * 1024;
        public bool Truncated { get; private set; }
        public bool Reserve(int bytes)
        {
            if (!Truncated && bytes <= remaining) { remaining -= bytes; return true; }
            Truncated = true;
            return false;
        }
    }

    private sealed class BoundedWriter(OutputQuota quota) : TextWriter(CultureInfo.InvariantCulture)
    {
        private readonly StringBuilder text = new();
        private char high;
        public override Encoding Encoding => Encoding.UTF8;

        public override void Write(char value)
        {
            if (quota.Truncated) return;
            if (high != 0)
            {
                char previous = high;
                high = '\0';
                if (char.IsLowSurrogate(value))
                {
                    if (quota.Reserve(4)) text.Append(previous).Append(value);
                    return;
                }
                if (quota.Reserve(3)) text.Append('\uFFFD');
            }
            if (char.IsHighSurrogate(value)) high = value;
            else if (char.IsLowSurrogate(value)) { if (quota.Reserve(3)) text.Append('\uFFFD'); }
            else if (quota.Reserve(value < 0x80 ? 1 : value < 0x800 ? 2 : 3)) text.Append(value);
        }

        public override void Write(string? value) => Write(value.AsSpan());
        public override void Write(char[] buffer, int index, int count) => Write(buffer.AsSpan(index, count));
        public override void Write(ReadOnlySpan<char> buffer)
        {
            foreach (char value in buffer)
            {
                if (quota.Truncated) break;
                Write(value);
            }
        }

        public string Finish()
        {
            if (high != 0 && quota.Reserve(3)) text.Append('\uFFFD');
            high = '\0';
            return text.ToString();
        }
    }
}
