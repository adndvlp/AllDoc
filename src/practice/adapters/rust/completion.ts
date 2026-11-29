import type {CompletionSource} from '@codemirror/autocomplete';

const keywords = 'as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while'
  .split(' ').map(label => ({label, type: 'keyword'}));
const templates = [
  {label: 'main', type: 'snippet', detail: 'función de entrada', apply: 'fn main() {\n    \n}'},
  {label: 'println!', type: 'snippet', detail: 'salida con salto de línea', apply: 'println!();'},
  {label: 'eprintln!', type: 'snippet', detail: 'salida de error', apply: 'eprintln!();'},
];

export const rustSuggestions: CompletionSource = context => {
  const token = context.matchBefore(/[a-zA-Z_][a-zA-Z0-9_]*!?/);
  if (!token && !context.explicit) return null;
  return {from: token?.from ?? context.pos, options: [...keywords, ...templates], validFor: /^[\w!]*$/};
};
