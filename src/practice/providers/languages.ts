import type {ProviderBinding} from './types.ts';
import type {CompletionSource} from '@codemirror/autocomplete';
import {StreamLanguage} from '@codemirror/language';
import {asmA64Language,asmArmLanguage,asmThumbLanguage} from '../adapters/asm-arm/environment.ts';

type Language = ProviderBinding['language'];
const arm = (target: 'a64'|'a32'|'thumb'): Language => async () =>
  (await import('../adapters/asm-arm/language.ts')).armLanguage(target);

export const languages: Readonly<Record<string,Language>> = {
  sql:async (schema,semantic) => {
    const [{sql,SQLite,schemaCompletionSource},{sqlSchemaCompletion}]=await Promise.all([
      import(/* webpackChunkName: "practice-sql-language" */ '@codemirror/lang-sql'),
      import(/* webpackChunkName: "practice-sql-language" */ '../sql-completion.ts'),
    ]);
    const tables=Object.fromEntries(schema.entities.map(entity=>[entity.name,entity.columns.map(({name})=>name)]));
    return [sql({dialect:SQLite,upperCaseKeywords:true}),SQLite.language.data.of({
      autocomplete:sqlSchemaCompletion(schema,schemaCompletionSource({dialect:SQLite,schema:tables})),
    })];
  },
  python:async (schema,semantic) => {
    const {python, pythonLanguage, localCompletionSource} = await import(/* webpackChunkName: "practice-python-language" */ '@codemirror/lang-python');
    return [python(), pythonLanguage.data.of({autocomplete: localCompletionSource}),
      ...(semantic ? [pythonLanguage.data.of({autocomplete: semantic})] : [])];
  },
  r:async (schema,semantic) => {
    const {r} = await import(/* webpackChunkName: "practice-r-language" */ '@codemirror/legacy-modes/mode/r');
    const language = StreamLanguage.define(r);
    return [language, ...(semantic ? [language.data.of({autocomplete: semantic})] : [])];
  },
  rust:async (schema,semantic) => {
    const [{rust}, {rustSuggestions}] = await Promise.all([
      import(/* webpackChunkName: "practice-rust-language" */ '@codemirror/legacy-modes/mode/rust'),
      import(/* webpackChunkName: "practice-rust-language" */ '../adapters/rust/completion.ts'),
    ]);
    const language = StreamLanguage.define(rust);
    return [language, language.data.of({autocomplete: rustSuggestions})];
  },
  go:async (schema,semantic) => {
    const [{go}, {createGoSuggestions, goSemanticContext}] = await Promise.all([
      import(/* webpackChunkName: "practice-go-language" */ '@codemirror/legacy-modes/mode/go'),
      import(/* webpackChunkName: "practice-go-language" */ '../adapters/go/completion.ts'),
    ]);
    const language = StreamLanguage.define(go);
    const analyze: CompletionSource = context => semantic && goSemanticContext(context) ? semantic(context) : null;
    return [language, language.data.of({autocomplete: createGoSuggestions(!semantic)}),
      ...(semantic ? [language.data.of({autocomplete: analyze})] : [])];
  },
  c:async (schema,semantic) => {
    const [{c}, {cSuggestions}] = await Promise.all([
      import(/* webpackChunkName: "practice-c-language" */ '@codemirror/legacy-modes/mode/clike'),
      import(/* webpackChunkName: "practice-c-language" */ '../adapters/c/completion.ts'),
    ]);
    const language = StreamLanguage.define(c);
    return [language, language.data.of({autocomplete: cSuggestions})];
  },
  cpp:async (schema,semantic) => {
    const [{cpp}, {cppSuggestions}] = await Promise.all([
      import(/* webpackChunkName: "practice-cpp-language" */ '@codemirror/legacy-modes/mode/clike'),
      import(/* webpackChunkName: "practice-cpp-language" */ '../adapters/cpp/completion.ts'),
    ]);
    const language = StreamLanguage.define(cpp);
    return [language, language.data.of({autocomplete: cppSuggestions})];
  },
  csharp:async (schema,semantic) => {
    const [{csharp}, {createCsharpSuggestions}, {csharpCompletionVerified}] = await Promise.all([
      import(/* webpackChunkName: "practice-csharp-language" */ '@codemirror/legacy-modes/mode/clike'),
      import(/* webpackChunkName: "practice-csharp-language" */ '../adapters/csharp/completion.ts'),
      import('../adapters/csharp/environment.ts'),
    ]);
    const language = StreamLanguage.define(csharp);
    const analyzed = csharpCompletionVerified && semantic;
    const analyze: CompletionSource = context => analyzed && context.state.selection.main.empty ? analyzed(context) : null;
    return [language, language.data.of({autocomplete: createCsharpSuggestions(!analyzed)}),
      ...(analyzed ? [language.data.of({autocomplete: analyze})] : [])];
  },
  nasm:async ()=>(await import('../adapters/asm/language.ts')).nasmLanguage,
  [asmA64Language]:arm('a64'), [asmArmLanguage]:arm('a32'), [asmThumbLanguage]:arm('thumb'),
};
