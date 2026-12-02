import type {CompletionSource} from '@codemirror/autocomplete';

const keywords = 'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Alignas _Alignof _Atomic _Bool _Complex _Generic _Imaginary _Noreturn _Static_assert _Thread_local'
  .split(' ').map(label => ({label, type: 'keyword'}));
const functions = [
  {label: 'printf', type: 'function', detail: 'int printf(const char *format, ...) · <stdio.h>'},
  {label: 'fprintf', type: 'function', detail: 'int fprintf(FILE *stream, const char *format, ...) · <stdio.h>'},
  {label: 'fputs', type: 'function', detail: 'int fputs(const char *text, FILE *stream) · <stdio.h>'},
];

export const cSuggestions: CompletionSource = context => {
  const line = context.state.doc.lineAt(context.pos);
  const include = /^\s*#\s*include\s*(<[^<>]*)$/.exec(line.text.slice(0, context.pos - line.from));
  if (include) return {
    from: context.pos - include[1].length,
    options: [{label: '<stdio.h>', type: 'namespace', detail: 'Salida de texto'}],
    validFor: /^<[a-z.]*$/,
  };
  const token = context.matchBefore(/[a-zA-Z_]\w*/);
  if (!token && !context.explicit) return null;
  return {from: token?.from ?? context.pos, options: [...keywords, ...functions], validFor: /^\w*$/};
};
