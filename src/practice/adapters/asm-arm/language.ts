import {StreamLanguage} from '@codemirror/language';
import {armSuggestions} from './completion.ts';

const language = StreamLanguage.define({
  languageData: {commentTokens: {line: '@'}},
  token(stream) {
    if (stream.eatSpace()) return null;
    if (stream.peek() === '@') {stream.skipToEnd(); return 'comment';}
    if (stream.match(/^#[+-]?(?:0x[\da-f]+|\d+)/i)) return 'number';
    if (stream.match(/^(?:r(?:1[0-5]|\d)|sp|lr|pc)\b/i)) return 'variableName.special';
    if (stream.match(/^\.[a-z]+\b/i)) return 'atom';
    if (stream.match(/^[a-z_][\w.]*:/i)) return 'labelName';
    if (stream.match(/^[a-z]\w*\b/i)) return 'keyword';
    stream.next();
    return null;
  },
});

export const armLanguage = (thumb: boolean) => [language, language.data.of({autocomplete: armSuggestions(thumb)})];
