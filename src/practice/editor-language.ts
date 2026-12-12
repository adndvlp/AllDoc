import type {Extension} from '@codemirror/state';
import type {RuntimeSchema} from './contracts.ts';
import type {CompletionSource} from '@codemirror/autocomplete';
import {StreamLanguage} from '@codemirror/language';
import {asmA64Language, asmThumbLanguage, isAsmArmLanguage} from './adapters/asm-arm/environment.ts';

export async function editorLanguage(languageId: string, schema: RuntimeSchema, semantic?: CompletionSource): Promise<Extension> {
  if (languageId === 'sql') {
    const [{sql,SQLite,schemaCompletionSource},{sqlSchemaCompletion}]=await Promise.all([
      import(/* webpackChunkName: "practice-sql-language" */ '@codemirror/lang-sql'),
      import(/* webpackChunkName: "practice-sql-language" */ './sql-completion.ts'),
    ]);
    const tables=Object.fromEntries(schema.entities.map(entity=>[entity.name,entity.columns.map(({name})=>name)]));
    return [sql({dialect:SQLite,upperCaseKeywords:true}),SQLite.language.data.of({
      autocomplete:sqlSchemaCompletion(schema,schemaCompletionSource({dialect:SQLite,schema:tables})),
    })];
  }
  if (languageId === 'python') {
    const {python, pythonLanguage, localCompletionSource} = await import(/* webpackChunkName: "practice-python-language" */ '@codemirror/lang-python');
    return [python(), pythonLanguage.data.of({autocomplete: localCompletionSource}),
      ...(semantic ? [pythonLanguage.data.of({autocomplete: semantic})] : [])];
  }
  if (languageId === 'r') {
    const {r} = await import(/* webpackChunkName: "practice-r-language" */ '@codemirror/legacy-modes/mode/r');
    const language = StreamLanguage.define(r);
    return [language, ...(semantic ? [language.data.of({autocomplete: semantic})] : [])];
  }
  if (languageId === 'rust') {
    const [{rust}, {rustSuggestions}] = await Promise.all([
      import(/* webpackChunkName: "practice-rust-language" */ '@codemirror/legacy-modes/mode/rust'),
      import(/* webpackChunkName: "practice-rust-language" */ './adapters/rust/completion.ts'),
    ]);
    const language = StreamLanguage.define(rust);
    return [language, language.data.of({autocomplete: rustSuggestions})];
  }
  if (languageId === 'go') {
    const [{go}, {createGoSuggestions, goSemanticContext}] = await Promise.all([
      import(/* webpackChunkName: "practice-go-language" */ '@codemirror/legacy-modes/mode/go'),
      import(/* webpackChunkName: "practice-go-language" */ './adapters/go/completion.ts'),
    ]);
    const language = StreamLanguage.define(go);
    const analyze: CompletionSource = context => semantic && goSemanticContext(context) ? semantic(context) : null;
    return [language, language.data.of({autocomplete: createGoSuggestions(!semantic)}),
      ...(semantic ? [language.data.of({autocomplete: analyze})] : [])];
  }
  if (languageId === 'c') {
    const [{c}, {cSuggestions}] = await Promise.all([
      import(/* webpackChunkName: "practice-c-language" */ '@codemirror/legacy-modes/mode/clike'),
      import(/* webpackChunkName: "practice-c-language" */ './adapters/c/completion.ts'),
    ]);
    const language = StreamLanguage.define(c);
    return [language, language.data.of({autocomplete: cSuggestions})];
  }
  if (languageId === 'cpp') {
    const [{cpp}, {cppSuggestions}] = await Promise.all([
      import(/* webpackChunkName: "practice-cpp-language" */ '@codemirror/legacy-modes/mode/clike'),
      import(/* webpackChunkName: "practice-cpp-language" */ './adapters/cpp/completion.ts'),
    ]);
    const language = StreamLanguage.define(cpp);
    return [language, language.data.of({autocomplete: cppSuggestions})];
  }
  if (languageId === 'csharp') {
    const [{csharp}, {createCsharpSuggestions}, {csharpCompletionVerified}] = await Promise.all([
      import(/* webpackChunkName: "practice-csharp-language" */ '@codemirror/legacy-modes/mode/clike'),
      import(/* webpackChunkName: "practice-csharp-language" */ './adapters/csharp/completion.ts'),
      import('./adapters/csharp/environment.ts'),
    ]);
    const language = StreamLanguage.define(csharp);
    const analyzed = csharpCompletionVerified && semantic;
    const analyze: CompletionSource = context => analyzed && context.state.selection.main.empty ? analyzed(context) : null;
    return [language, language.data.of({autocomplete: createCsharpSuggestions(!analyzed)}),
      ...(analyzed ? [language.data.of({autocomplete: analyze})] : [])];
  }
  if (languageId === 'nasm') return (await import('./adapters/asm/language.ts')).nasmLanguage;
  if (isAsmArmLanguage(languageId)) {
    const {armLanguage} = await import('./adapters/asm-arm/language.ts');
    return armLanguage(languageId === asmA64Language ? 'a64' : languageId === asmThumbLanguage ? 'thumb' : 'a32');
  }
  return [];
}
