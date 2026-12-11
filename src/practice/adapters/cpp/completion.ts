import {snippetCompletion, type Completion, type CompletionContext, type CompletionSource} from '@codemirror/autocomplete';
import {syntaxTree} from '@codemirror/language';

const keywords = 'alignas alignof auto bool break case char class const constexpr continue decltype default delete do double else enum explicit false float for friend if inline int long namespace new noexcept nullptr operator private protected public return short signed sizeof static static_assert struct switch template this true typename union unsigned using void while'
  .split(' ').map(label => ({label, type: 'keyword'}));
const headers = ['array', 'cstddef', 'cstdint', 'iomanip', 'iostream', 'limits', 'string', 'string_view', 'utility', 'vector']
  .map(name => ({label: '<' + name + '>', type: 'namespace'}));
const members = [
  {label: 'cout', type: 'variable', detail: '<iostream>'},
  {label: 'cerr', type: 'variable', detail: '<iostream>'},
  {label: 'cin', type: 'variable', detail: '<iostream>'},
  {label: 'getline', type: 'function', detail: '<string>'},
  {label: 'string', type: 'type', detail: '<string>'},
  {label: 'string_view', type: 'type', detail: '<string_view>'},
  {label: 'array', type: 'type', detail: '<array>'},
  {label: 'vector', type: 'type', detail: '<vector>'},
  {label: 'move', type: 'function', detail: '<utility>'},
  {label: 'size_t', type: 'type', detail: '<cstddef>'},
];

const snippets = [
  snippetCompletion('if (#{condición}) {\n\t#{}\n}', {label: 'if', type: 'keyword', detail: 'Bloque if'}),
  snippetCompletion('for (auto& #{elemento} : #{rango}) {\n\t#{}\n}', {label: 'for', type: 'keyword', detail: 'Bucle por rango'}),
  snippetCompletion('class #{Nombre} {\npublic:\n\t#{}\n};', {label: 'class', type: 'keyword', detail: 'Clase'}),
  snippetCompletion('std::vector<#{int}> #{valores}{#{}};', {label: 'std::vector', type: 'type', detail: '<vector>'}),
];

function completionRange(context: CompletionContext, prefix: string, suffix: string, options: Completion[], validFor: RegExp) {
  const from = context.pos - prefix.length;
  if (!suffix) return {from, to: context.pos, options, validFor};
  return {from, to: context.pos + suffix.length, options: options.filter(option => option.label.startsWith(prefix)),
    filter: false as const};
}

export const cppSuggestions: CompletionSource = context => {
  const selection = context.state.selection.main;
  if (!selection.empty) {
    if (!context.explicit || /comment|string/i.test(syntaxTree(context.state).resolveInner(selection.from, 1).name)) return null;
    return {from: selection.from, to: selection.to, options: snippets, filter: false};
  }
  const line = context.state.doc.lineAt(context.pos);
  const offset = context.pos - line.from;
  const before = line.text.slice(0, offset);
  const after = line.text.slice(offset);
  const include = /^\s*#\s*include\s*(<[\w./-]*)$/.exec(before);
  if (include) return completionRange(context, include[1], /^[\w./-]*>?/.exec(after)![0], headers, /^<[\w./-]*$/);
  if (/comment|string/i.test(syntaxTree(context.state).resolveInner(context.pos, -1).name)) return null;
  const scope = /\b([a-zA-Z_]\w*)::(\w*)$/.exec(before);
  const suffix = /^\w*/.exec(after)![0];
  if (scope) return scope[1] === 'std' ? completionRange(context, scope[2], suffix, members, /^\w*$/) : null;
  const token = context.matchBefore(/[a-zA-Z_]\w*/);
  if (!token && !context.explicit) return null;
  return completionRange(context, token?.text ?? '', suffix, [...snippets, ...keywords], /^\w*$/);
};
