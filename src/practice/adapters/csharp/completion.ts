import {snippetCompletion, type CompletionSource} from '@codemirror/autocomplete';
import {ensureSyntaxTree} from '@codemirror/language';

const keywords = 'await bool break case catch class const continue decimal default do double else enum false finally for foreach if in int long namespace new null object out private public readonly ref return static string switch this throw true try using var void while'
  .split(' ').map(label => ({label, type: 'keyword'}));
const consoleMembers = ['Write', 'WriteLine', 'ReadLine'].map(label => ({label, type: 'method', detail: 'System.Console'}));
const snippets = [
  snippetCompletion('if (#{condición}) {\n\t#{}\n}', {label: 'if', type: 'keyword', detail: 'Bloque if'}),
  snippetCompletion('foreach (var #{elemento} in #{colección}) {\n\t#{}\n}', {label: 'foreach', type: 'keyword', detail: 'Recorrer colección'}),
];

const prefix = /@?[\p{L}\p{Nl}\p{Nd}\p{Mn}\p{Mc}\p{Pc}\p{Cf}]+$/u;
const suffix = /^[\p{L}\p{Nl}\p{Nd}\p{Mn}\p{Mc}\p{Pc}\p{Cf}]*/u;
const nonCode = /comment|string/i;

export function createCsharpSuggestions(includeConsole = true): CompletionSource {
  return context => {
    const {state, pos} = context;
    if (!state.selection.main.empty || state.doc.length > 64 * 1024) return null;
    const tree = ensureSyntaxTree(state, pos, 25);
    if (!tree || nonCode.test(tree.resolveInner(pos, -1).name)) return null;
    const left = state.doc.sliceString(0, pos);
    // El modo de resaltado no reconoce los delimitadores de las cadenas crudas.
    let quotes = 0;
    for (const match of left.matchAll(/"{3,}/g)) {
      if (quotes) {
        if (match[0].length === quotes) quotes = 0;
      } else if (!/comment/i.test(tree.resolveInner(match.index, 1).name)) quotes = match[0].length;
    }
    if (quotes) return null;

    const word = prefix.exec(left)?.[0] ?? '';
    const ending = suffix.exec(state.doc.sliceString(pos, state.doc.lineAt(pos).to))![0];
    if (word.startsWith('@') || /[^\x00-\x7f]/.test(word + ending) || (!context.explicit && !word)) return null;
    const from = pos - word.length;
    const before = left.slice(0, from).trimEnd();
    const member = before.endsWith('.');
    if (member && (!includeConsole || !/(?:^|[^\p{ID_Continue}.@])(?:System\s*\.\s*)?Console\s*\.$/u.test(before))) return null;
    const options = (member ? consoleMembers : [...snippets, ...keywords, ...(includeConsole ? [{label: 'Console', type: 'class'}] : [])])
      .filter(option => option.label.startsWith(word));
    if (!options.length) return null;
    return {from, to: pos + ending.length, options, filter: false};
  };
}
