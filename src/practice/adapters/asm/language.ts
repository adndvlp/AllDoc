import type {CompletionSource} from '@codemirror/autocomplete';
import {StreamLanguage} from '@codemirror/language';

const instructions = 'add and call cmp dec div idiv imul inc int jmp je jne jg jl ja jb lea mov movsx movsxd movzx mul neg nop not or pop push ret sar shl shr sub syscall test xor'.split(' ');
const registers = 'rax rbx rcx rdx rsi rdi rbp rsp eax ebx ecx edx esi edi ebp esp ax bx cx dx si di bp sp al bl cl dl ah bh ch dh sil dil bpl spl rip'.split(' ')
  .concat(Array.from({length: 8}, (_, index) => ['','d','w','b'].map(suffix => 'r' + (index + 8) + suffix)).flat());
const directives = 'bits default rel abs global extern section segment equ db dw dd dq resb resw resd resq byte word dword qword times align %define %macro %endmacro %if %endif'.split(' ');
const words = new Map([
  ...instructions.map(word => [word, 'keyword'] as const),
  ...registers.map(word => [word, 'variableName.special'] as const),
  ...directives.map(word => [word, 'atom'] as const),
]);
const literalOrComment = /"[^"]*(?:"|$)|'[^']*(?:'|$)|`(?:[^\\`]|\\.)*(?:`|$)|;.*/g;
const labelAtStart = /^\s*([a-z_.$?][\w.$?]*):/i;

const language = StreamLanguage.define({
  languageData: {commentTokens: {line: ';'}},
  token(stream) {
    if (stream.eatSpace()) return null;
    if (stream.peek() === ';') {stream.skipToEnd(); return 'comment';}
    if (stream.match(/^(?:"[^"]*(?:"|$)|'[^']*(?:'|$)|`(?:[^\\`]|\\.)*(?:`|$))/)) return 'string';
    if (stream.match(/^(?:\$[\da-f]+|\d[\w.]*)/i)) return 'number';
    if (stream.match(/^\.?[a-z_$?][\w.$?]*(?=:)/i)) return 'labelName';
    if (stream.match(/^(?:[%.])?[a-z_$?][\w.$?]*/i)) return words.get(stream.current().toLowerCase()) ?? 'variableName';
    stream.next();
    return null;
  },
});

export const nasmSuggestions: CompletionSource = context => {
  const {state, pos} = context;
  const line = state.doc.lineAt(pos);
  const before = line.text.slice(0, pos - line.from);
  if ([...line.text.matchAll(literalOrComment)].some(token => {
    const offset = pos - line.from;
    const text = token[0];
    return offset > token.index && (offset < token.index + text.length
      || (offset === token.index + text.length && (text.startsWith(';') || !text.slice(1).endsWith(text[0]))));
  })) return null;
  const prefix = /[%.]?[a-z_$?][\w.$?]*$/i.exec(before)?.[0] ?? '';
  if (!prefix && !context.explicit) return null;
  const globals = new Set<string>();
  const locals = new Map<string, Set<string>>();
  let scope = '';
  let cursorScope = '';
  for (let index = 1; index <= state.doc.lines; index++) {
    const source = state.doc.line(index).text;
    const label = labelAtStart.exec(source)?.[1];
    if (label?.startsWith('.')) {
      if (!locals.has(scope)) locals.set(scope, new Set());
      locals.get(scope)!.add(label);
    } else if (label) {
      scope = label;
      globals.add(label);
    }
    const symbol = /^\s*([a-z_$?][\w.$?]*)\s+(?:equ|d[bwdq]|res[bwdq])\b/i.exec(source)?.[1];
    if (symbol) globals.add(symbol);
    if (index === line.number) cursorScope = scope;
  }
  const symbols = Array.from(globals).concat(Array.from(locals.get(cursorScope) ?? []));
  const options = [
    ...instructions.map(label => ({label, type: 'keyword'})),
    ...registers.map(label => ({label, type: 'variable', detail: 'registro'})),
    ...directives.map(label => ({label, type: 'keyword', detail: 'NASM'})),
    ...symbols.map(label => ({label, type: 'variable', detail: 'símbolo'})),
  ];
  return {from: pos - prefix.length, options, validFor: /^[\w.%$?]*$/};
};

export const nasmLanguage = [language, language.data.of({autocomplete: nasmSuggestions})];
