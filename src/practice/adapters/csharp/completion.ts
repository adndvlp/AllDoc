import {snippetCompletion, type CompletionSource} from '@codemirror/autocomplete';
import {syntaxTree} from '@codemirror/language';

const keywords = 'await bool break case catch class const continue decimal default do double else enum false finally for foreach if in int long namespace new null object out private public readonly ref return static string switch this throw true try using var void while'
  .split(' ').map(label => ({label, type: 'keyword'}));
const consoleMembers = ['Write', 'WriteLine', 'ReadLine'].map(label => ({label, type: 'method', detail: 'System.Console'}));
const defaults = [{label: 'Console', type: 'class'}, ...keywords,
  snippetCompletion('if (#{condición}) {\n\t#{}\n}', {label: 'if', type: 'keyword', detail: 'Bloque if'})];

export const csharpSuggestions: CompletionSource = context => {
  if (/comment|string/i.test(syntaxTree(context.state).resolveInner(context.pos, -1).name)) return null;
  const line = context.state.doc.lineAt(context.pos);
  const before = line.text.slice(0, context.pos - line.from);
  const member = /\b([A-Za-z_]\w*)\.(\w*)$/.exec(before);
  if (member && member[1] !== 'Console') return null;
  const token = member?.[2] ?? context.matchBefore(/[A-Za-z_]\w*/)?.text ?? '';
  if (!token && !context.explicit && !member) return null;
  const end = /^\w*/.exec(line.text.slice(context.pos - line.from))![0];
  const options = member ? consoleMembers : defaults;
  return {from: context.pos - token.length, to: context.pos + end.length,
    options: end ? options.filter(option => option.label.startsWith(token)) : options,
    ...(end ? {filter: false as const} : {validFor: /^\w*$/})};
};
