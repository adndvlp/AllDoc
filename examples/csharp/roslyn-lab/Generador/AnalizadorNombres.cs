using System.Collections.Immutable;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.Diagnostics;

[DiagnosticAnalyzer(LanguageNames.CSharp)]
public sealed class AnalizadorNombres : DiagnosticAnalyzer
{
    private static readonly DiagnosticDescriptor Regla = new(
        "ALLDOC001", "Nombre temporal", "Cambia el nombre del método '{0}'", "Lectura",
        DiagnosticSeverity.Warning, isEnabledByDefault: true);

    public override ImmutableArray<DiagnosticDescriptor> SupportedDiagnostics => [Regla];

    public override void Initialize(AnalysisContext context)
    {
        context.ConfigureGeneratedCodeAnalysis(GeneratedCodeAnalysisFlags.None);
        context.EnableConcurrentExecution();
        context.RegisterSymbolAction(Inspeccionar, SymbolKind.Method);
    }

    private static void Inspeccionar(SymbolAnalysisContext context)
    {
        if (context.Symbol is IMethodSymbol { Name: "Temporal" } metodo)
            context.ReportDiagnostic(Diagnostic.Create(Regla, metodo.Locations[0], metodo.Name));
    }
}
