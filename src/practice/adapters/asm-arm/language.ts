import {StreamLanguage} from '@codemirror/language';
import {armSuggestions, type ArmSyntax} from './completion.ts';

const language = StreamLanguage.define({
  languageData: {commentTokens: {line: '@'}},
  token(stream) {
    if (stream.eatSpace()) return null;
    if (stream.peek() === '@') {stream.skipToEnd(); return 'comment';}
    if (stream.match(/^#[+-]?(?:0x[\da-f]+|\d+)/i)) return 'number';
    if (stream.match(/^(?:r(?:1[0-5]|\d)|[xw](?:3[01]|[12]?\d|zr)|w?sp|lr|pc)\b/i)) return 'variableName.special';
    if (stream.match(/^\.[a-z]+\b/i)) return 'atom';
    if (stream.match(/^[a-z_][\w.]*:/i)) return 'labelName';
    if (stream.match(/^[a-z]\w*(?:\.[a-z]+)?\b/i)) return 'keyword';
    stream.next();
    return null;
  },
});

export const armLanguage = (mode: ArmSyntax) => [language, language.data.of({autocomplete: armSuggestions(mode)})];
