using Microsoft.CodeAnalysis;

[Generator]
public sealed class GeneradorEtiqueta : IIncrementalGenerator
{
    public void Initialize(IncrementalGeneratorInitializationContext context)
    {
        context.RegisterPostInitializationOutput(output =>
            output.AddSource("Etiquetas.g.cs", """
                internal static class Etiquetas
                {
                    internal const string Texto = "tareas";
                }
                """));
    }
}
