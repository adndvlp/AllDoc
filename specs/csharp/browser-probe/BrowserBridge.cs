using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices.JavaScript;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

namespace CSharpBrowserProbe;

public static partial class BrowserBridge
{
    private static readonly JsonSerializerOptions WireFormat = new(JsonSerializerDefaults.Web);
    // En browser-wasm, Console.In no tiene un lector predeterminado. El Worker administra su propia entrada.
    private static readonly Lazy<ProbeEngine> Engine = new(() => new ProbeEngine(References(), LanguageVersion.CSharp14, TextReader.Null));

    public static void Main() { }

    [JSExport]
    public static string Prepare()
    {
        _ = Engine.Value;
        return JsonSerializer.Serialize(new
        {
            runtime = System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription,
            roslyn = typeof(CSharpCompilation).Assembly.GetName().Version?.ToString(),
        }, WireFormat);
    }

    [JSExport]
    public static string Compile(string source) => JsonSerializer.Serialize(Engine.Value.Compile(source), WireFormat);

    [JSExport]
    [return: JSMarshalAs<JSType.Promise<JSType.String>>]
    public static async Task<string> Execute(string input)
    {
        ProbeInput request = JsonSerializer.Deserialize<ProbeInput>(input, WireFormat)
            ?? throw new ArgumentException("Entrada inválida.");
        return JsonSerializer.Serialize(await Engine.Value.Execute(request), WireFormat);
    }

    private static IEnumerable<MetadataReference> References()
    {
        foreach (string name in new[] { "System.Runtime.dll", "System.Console.dll", "System.Threading.Tasks.dll", "System.Collections.dll" })
        {
            using Stream data = typeof(BrowserBridge).Assembly.GetManifestResourceStream("Probe." + name)
                ?? throw new InvalidOperationException("Referencia de .NET ausente: " + name);
            yield return MetadataReference.CreateFromStream(data, filePath: name);
        }
    }
}
