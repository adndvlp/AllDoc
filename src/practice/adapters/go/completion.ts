import {snippetCompletion, type Completion, type CompletionSource} from '@codemirror/autocomplete';
import {syntaxTree} from '@codemirror/language';

const keywords = 'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var'
  .split(' ').map(label => ({label, type: 'keyword'}));
const builtins = 'append cap clear close complex copy delete imag len make max min new panic print println real recover'
  .split(' ').map(label => ({label, type: 'function', detail: 'Predeclarado en Go'}));
const types = 'any bool byte comparable complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr'
  .split(' ').map(label => ({label, type: 'type'}));
const constants = ['true', 'false', 'iota', 'nil'].map(label => ({label, type: 'constant'}));
const fmt = ['Print', 'Printf', 'Println', 'Sprint', 'Sprintf', 'Sprintln', 'Errorf']
  .map(label => ({label, type: 'function', detail: 'fmt · Go 1.27.4'}));
const templates = [
  snippetCompletion('func main() {\n\t${}\n}', {label: 'func main', type: 'snippet', detail: 'Punto de entrada'}),
  snippetCompletion('if ${condition} {\n\t${}\n}', {label: 'if condición', type: 'snippet', detail: 'Condicional'}),
];
const reserved = [...keywords, ...builtins, ...types, ...constants, ...templates];
const hasFmt = (source: string) => /^[\t ]*import\s+"fmt"/m.test(source)
  || [...source.matchAll(/^[\t ]*import\s*\(([^)]*)\)/gm)].some(([, imports]) => /^\s*"fmt"\s*$/m.test(imports));

export const goSuggestions: CompletionSource = context => {
  const {pos, state} = context;
  if (/String|Comment/i.test(syntaxTree(state).resolveInner(pos, -1).name)) return null;
  const token = context.matchBefore(/[\p{L}_][\p{L}\p{Nd}_]*/u);
  const from = token?.from ?? pos;
  const line = state.doc.lineAt(pos);
  const qualifier = state.sliceDoc(line.from, from);
  let options: Completion[];
  if (/\.$/.test(qualifier)) {
    if (!/\bfmt\.$/.test(qualifier) || !hasFmt(state.doc.toString())) return null;
    options = fmt;
  } else {
    if (!token && !context.explicit) return null;
    options = reserved;
  }
  const suffix = /^[\p{L}\p{Nd}_]*/u.exec(state.sliceDoc(pos, line.to))?.[0] ?? '';
  return suffix ? {from, to: pos + suffix.length, filter: false,
    options: options.filter(option => option.label.startsWith(state.sliceDoc(from, pos)))}
    : {from, options, validFor: /^\w*$/};
};
