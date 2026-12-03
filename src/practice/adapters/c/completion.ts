import type {Completion, CompletionContext, CompletionSource} from '@codemirror/autocomplete';

const keywords = 'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Alignas _Alignof _Atomic _Bool _Complex _Generic _Imaginary _Noreturn _Static_assert _Thread_local'
  .split(' ').map(label => ({label, type: 'keyword'}));
const functions = [
  {label: 'printf', type: 'function', detail: 'int printf(const char *format, ...) · <stdio.h>'},
  {label: 'fprintf', type: 'function', detail: 'int fprintf(FILE *stream, const char *format, ...) · <stdio.h>'},
  {label: 'fputs', type: 'function', detail: 'int fputs(const char *text, FILE *stream) · <stdio.h>'},
  {label: 'getchar', type: 'function', detail: 'int getchar(void) · <stdio.h>'},
  {label: 'fgets', type: 'function', detail: 'char *fgets(char *buffer, int size, FILE *stream) · <stdio.h>'},
  {label: 'scanf', type: 'function', detail: 'int scanf(const char *format, ...) · <stdio.h>'},
  {label: 'snprintf', type: 'function', detail: 'int snprintf(char *buffer, size_t size, const char *format, ...) · <stdio.h>'},
  {label: 'strlen', type: 'function', detail: 'size_t strlen(const char *text) · <string.h>'},
  {label: 'memmove', type: 'function', detail: 'void *memmove(void *dest, const void *src, size_t count) · <string.h>'},
  {label: 'strtol', type: 'function', detail: 'long strtol(const char *text, char **end, int base) · <stdlib.h>'},
  {label: 'strtoul', type: 'function', detail: 'unsigned long strtoul(const char *text, char **end, int base) · <stdlib.h>'},
];
const headers = ['stdio.h', 'stdlib.h', 'string.h'].map(name => ({label: '<' + name + '>', type: 'namespace'}));
const stdio = ['stdin', 'stdout', 'stderr', 'EOF'].map(label => ({label, type: 'constant', detail: '<stdio.h>'}));

function completeToken(context: CompletionContext, from: number, suffix: string, options: Completion[], validFor: RegExp) {
  const {pos, state} = context;
  if (!suffix) return {from, to: pos, options, validFor};
  const prefix = state.sliceDoc(from, pos);
  // CodeMirror filtra por todo el rango de reemplazo. Dentro de un token interesa solo el prefijo.
  return {from, to: pos + suffix.length, options: options.filter(option => option.label.startsWith(prefix)),
    filter: false as const};
}

export const cSuggestions: CompletionSource = context => {
  const line = context.state.doc.lineAt(context.pos);
  const offset = context.pos - line.from;
  const suffix = line.text.slice(offset);
  const include = /^\s*#\s*include\s*(<[\w./-]*)$/.exec(line.text.slice(0, offset));
  if (include) return completeToken(context, context.pos - include[1].length, /^[\w./-]*>?/.exec(suffix)![0], headers, /^<[\w./-]*$/);
  const token = context.matchBefore(/[a-zA-Z_]\w*/);
  if (!token && !context.explicit) return null;
  return completeToken(context, token?.from ?? context.pos, /^\w*/.exec(suffix)![0],
    [...keywords, ...functions, ...stdio], /^\w*$/);
};
