import {TryExample} from '@site/src/components/ConceptNote/TryExample';
import {CompiledExampleCode, type CExample, type languageLabels} from '@site/src/components/CNotes';
import {RustExampleCode, type RustExample} from '@site/src/components/RustNotes';
import {AsmExampleCode, type AsmExample} from '@site/src/components/AsmNotes';
import {SqlRecipe} from '@site/src/components/SqlNotes';
import type {SqlConcept} from '@site/src/content/notes/sql/factory';
import {cPracticeExample} from '@site/src/practice/adapters/c/examples';
import {cppPracticeExample, cppPracticePreview} from '@site/src/practice/adapters/cpp/environment';
import {csharpPracticeExample, csharpPracticePreview} from '@site/src/practice/adapters/csharp/environment';
import {goPracticeExample, goPracticePreview} from '@site/src/practice/adapters/go/environment';
import type {validate} from '@site/src/content/blocks/receta/validate';
import {RecipeContext} from '@site/src/content/blocks/receta/context';
import type {ReactNode} from 'react';

// Igual que cada tarjeta de curso: el ejemplo que se puede probar en el navegador, si lo hay.
const browser: Readonly<Record<string, (id: string) => string | undefined>> = {
  c: id => cPracticeExample(id),
  cpp: id => cppPracticePreview ? cppPracticeExample(id) : undefined,
  csharp: id => csharpPracticePreview ? csharpPracticeExample(id) : undefined,
  go: id => goPracticePreview ? goPracticeExample(id) : undefined,
};

/** Receta de la fuente especializada (G7): el código y cómo ejecutarlo, como en la ficha histórica. */
function CourseRecipe({datos}: {datos: ReturnType<typeof validate>}) {
  if (datos.fuente === 'sql') return <SqlRecipe concept={datos.concepto as SqlConcept} exampleId={datos.ejemplo} />;
  const {ejemplo, herramienta, concepto} = datos;
  const compiled = herramienta in {c: 1, cpp: 1, csharp: 1, go: 1, java: 1};
  const external = compiled ? browser[herramienta]?.(concepto) !== ejemplo.id : ejemplo.external;
  // Como ConceptNote: el lenguaje del ejemplo y, si falta, el de la tarjeta del curso.
  const language = ejemplo.language ?? ({asm: 'nasm', 'asm-arm': 'asm'} as Record<string, string>)[herramienta] ?? herramienta;
  return <>
    {compiled ? <CompiledExampleCode example={ejemplo as unknown as CExample} language={herramienta as keyof typeof languageLabels} />
      : herramienta === 'rust' ? <RustExampleCode example={ejemplo as unknown as RustExample} />
      : <AsmExampleCode example={ejemplo as unknown as AsmExample} kind={herramienta} />}
    <TryExample language={language}
      example={{id: ejemplo.id, title: ejemplo.title, code: ejemplo.code, practiceCode: ejemplo.practiceCode, external}} />
  </>;
}

/**
 * Solo la página de una capa didáctica envuelve su ficha con esto. Así los componentes y la práctica de los
 * cursos se cargan en esa página y no en todas las fichas del contrato.
 */
export function CourseRecipes({children}: {children: ReactNode}) {
  return <RecipeContext.Provider value={CourseRecipe}>{children}</RecipeContext.Provider>;
}
