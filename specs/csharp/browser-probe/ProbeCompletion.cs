using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace CSharpBrowserProbe;

internal sealed record ProbeSuggestion(string Label, string InsertText, string Detail);
internal sealed record ProbeSuggestions(int From, int To, ProbeSuggestion[] Items);

internal static class ProbeCompletion
{
    internal static ProbeSuggestions? Find(SemanticModel model, string source, int position)
    {
        if (position < 0 || position > source.Length) return null;
        SyntaxNode root = model.SyntaxTree.GetRoot();
        if (position > 0 && InText(root, position - 1)) return null;
        int from = position;
        int to = position;
        while (from > 0 && SyntaxFacts.IsIdentifierPartCharacter(source[from - 1])) from--;
        if (from > 0 && source[from - 1] == '@') from--;
        while (to < source.Length && SyntaxFacts.IsIdentifierPartCharacter(source[to])) to++;
        bool escaped = from < position && source[from] == '@';
        string prefix = source[(escaped ? from + 1 : from)..position];
        SyntaxToken previous = from == 0 ? default : root.FindToken(from - 1);
        IEnumerable<ISymbol> symbols;
        if (previous.IsKind(SyntaxKind.DotToken))
        {
            if (previous.Parent is not MemberAccessExpressionSyntax member) return null;
            bool isStatic = model.GetSymbolInfo(member.Expression).Symbol is ITypeSymbol;
            ITypeSymbol? receiver = model.GetTypeInfo(member.Expression).Type;
            if (receiver is null || receiver.TypeKind is TypeKind.Error or TypeKind.Dynamic) return null;
            symbols = model.LookupSymbols(position, receiver, includeReducedExtensionMethods: !isStatic)
                .Where(symbol => symbol.IsStatic == isStatic || !isStatic && symbol is IMethodSymbol { MethodKind: MethodKind.ReducedExtension });
        }
        else
        {
            if (prefix.Length == 0) return null;
            symbols = model.LookupSymbols(position).Where(symbol => symbol is not ILocalSymbol
                || symbol.Locations.Any(location => location.IsInSource && location.SourceSpan.Start < from));
        }
        ProbeSuggestion[] items = symbols.Where(symbol => symbol.Name.Length < 256 && symbol.CanBeReferencedByName
                && symbol.Kind is SymbolKind.Local or SymbolKind.Parameter or SymbolKind.RangeVariable or SymbolKind.NamedType
                    or SymbolKind.Method or SymbolKind.Property or SymbolKind.Field or SymbolKind.Event
                && symbol.Name.StartsWith(prefix, StringComparison.Ordinal))
            .DistinctBy(symbol => symbol.Name, StringComparer.Ordinal)
            .OrderBy(symbol => symbol.Name, StringComparer.Ordinal).Take(50)
            .Select(symbol =>
            {
                string identifier = SyntaxFacts.GetKeywordKind(symbol.Name) != SyntaxKind.None || escaped
                    ? "@" + symbol.Name : symbol.Name;
                string detail = symbol.ContainingType?.ToDisplayString(SymbolDisplayFormat.MinimallyQualifiedFormat) ?? symbol.Kind.ToString();
                return new ProbeSuggestion(identifier, identifier, detail.Length <= 256 ? detail : detail[..256]);
            }).ToArray();
        return new ProbeSuggestions(from, to, items);
    }

    private static bool InText(SyntaxNode root, int position)
    {
        SyntaxTrivia trivia = root.FindTrivia(position);
        if (trivia.Kind() is SyntaxKind.SingleLineCommentTrivia or SyntaxKind.MultiLineCommentTrivia
            or SyntaxKind.SingleLineDocumentationCommentTrivia or SyntaxKind.MultiLineDocumentationCommentTrivia
            or SyntaxKind.DisabledTextTrivia || trivia.IsDirective) return true;
        return root.FindToken(position).Kind() is SyntaxKind.StringLiteralToken or SyntaxKind.CharacterLiteralToken
            or SyntaxKind.Utf8StringLiteralToken or SyntaxKind.SingleLineRawStringLiteralToken or SyntaxKind.MultiLineRawStringLiteralToken
            or SyntaxKind.Utf8SingleLineRawStringLiteralToken or SyntaxKind.Utf8MultiLineRawStringLiteralToken or SyntaxKind.InterpolatedStringTextToken;
    }
}
