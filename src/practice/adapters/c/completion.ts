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
  {label: 'malloc', type: 'function', detail: 'void *malloc(size_t bytes) · <stdlib.h>'},
  {label: 'calloc', type: 'function', detail: 'void *calloc(size_t count, size_t size) · <stdlib.h>'},
  {label: 'realloc', type: 'function', detail: 'void *realloc(void *ptr, size_t bytes) · <stdlib.h>'},
  {label: 'free', type: 'function', detail: 'void free(void *ptr) · <stdlib.h>'},
  {label: 'qsort', type: 'function', detail: 'void qsort(void *base, size_t count, size_t size, int (*cmp)(const void *, const void *)) · <stdlib.h>'},
  {label: 'bsearch', type: 'function', detail: 'void *bsearch(const void *key, const void *base, size_t count, size_t size, int (*cmp)(const void *, const void *)) · <stdlib.h>'},
  {label: 'rand', type: 'function', detail: 'int rand(void) · <stdlib.h>'},
  {label: 'srand', type: 'function', detail: 'void srand(unsigned int seed) · <stdlib.h>'},
  {label: 'abs', type: 'function', detail: 'int abs(int x) · <stdlib.h>'},
  {label: 'labs', type: 'function', detail: 'long labs(long x) · <stdlib.h>'},
  {label: 'sqrt', type: 'function', detail: 'double sqrt(double x) · <math.h>'},
  {label: 'pow', type: 'function', detail: 'double pow(double base, double exponent) · <math.h>'},
  {label: 'floor', type: 'function', detail: 'double floor(double x) · <math.h>'},
  {label: 'ceil', type: 'function', detail: 'double ceil(double x) · <math.h>'},
  {label: 'fabs', type: 'function', detail: 'double fabs(double x) · <math.h>'},
  {label: 'difftime', type: 'function', detail: 'double difftime(time_t end, time_t start) · <time.h>'},
  {label: 'offsetof', type: 'function', detail: 'offsetof(type, member) · <stddef.h>'},
  {label: 'va_start', type: 'function', detail: 'va_start(va_list args, last) · <stdarg.h>'},
  {label: 'va_arg', type: 'function', detail: 'va_arg(va_list args, type) · <stdarg.h>'},
  {label: 'va_end', type: 'function', detail: 'va_end(va_list args) · <stdarg.h>'},
];
const headers = ['math.h', 'stdarg.h', 'stddef.h', 'stdint.h', 'stdio.h', 'stdlib.h', 'string.h', 'time.h']
  .map(name => ({label: '<' + name + '>', type: 'namespace'}));
const stdio = ['stdin', 'stdout', 'stderr', 'EOF'].map(label => ({label, type: 'constant', detail: '<stdio.h>'}));
const symbols = [...stdio,
  {label: 'size_t', type: 'type', detail: '<stddef.h>'},
  {label: 'SIZE_MAX', type: 'constant', detail: '<stdint.h>'},
  {label: 'RAND_MAX', type: 'constant', detail: '<stdlib.h>'},
  {label: 'va_list', type: 'type', detail: '<stdarg.h>'},
  {label: 'time_t', type: 'type', detail: '<time.h>'},
];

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
    [...keywords, ...functions, ...symbols], /^\w*$/);
};
