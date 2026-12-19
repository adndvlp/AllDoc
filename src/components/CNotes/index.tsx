import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {getConcept} from '@site/src/content/concepts';
import {cPracticeExample} from '@site/src/practice/adapters/c/examples';
import {ConceptNote, type NoteContent} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import RelatedNotes from '../RelatedNotes';
import styles from '../SqlNotes/styles.module.css';

export type CExample = Omit<Extract<NoteContent['examples'][number], {textOutput: string}>, 'hint'> & {
  filename: string;
  commands: string;
  requirements: string;
  inputFiles?: readonly string[];
  sourceFiles?: readonly {path: string; language: string; code: string}[];
  archive?: string;
  projectArchive?: string;
  expectedFiles?: Readonly<Record<string, string | readonly number[] | null>>;
  minimumLanguageVersion?: string;
  targetFramework?: string;
  expected: {stdout: string; stderr: string; status: number} | {line: number; fragment: string}
    | {line: number; id: string; severity: string}
    | {phase: string; fragment: string}
    | {description: string};
};
export type CompiledNote = Omit<CourseNote, 'examples'> & {examples: readonly CExample[]; related?: readonly string[]; reference?: string};

function formatExpected({expected, filename, expectedFiles}: CExample): string {
  if ('description' in expected) return expected.description;
  if ('id' in expected) {
    const severity = expected.severity === 'error' ? 'Error' : 'Advertencia';
    return [`${severity} de compilación ${expected.id}`, `${filename}, línea ${expected.line}`].join('\n');
  }
  if ('line' in expected) {
    return ['Error de compilación', `${filename}, línea ${expected.line}`, `El mensaje menciona ${expected.fragment}`].join('\n');
  }
  if ('phase' in expected) {
    const labels: Readonly<Record<string, string>> = {enlace: 'Error de enlace', advertencia: 'Advertencia de compilación',
      ejecucion: 'Diagnóstico de ejecución', compilacion: 'Error de compilación'};
    return [labels[expected.phase], `El mensaje menciona ${expected.fragment}`].join('\n');
  }
  const {stdout, stderr, status} = expected;
  const channel = (value: string) => value ? JSON.stringify(value) : 'vacío';
  const files = Object.entries(expectedFiles ?? {}).map(([path, content]) => {
    if (content === null) return `${path} ausente`;
    const shown = typeof content === 'string' ? JSON.stringify(content)
      : content.map(byte => byte.toString(16).padStart(2, '0')).join(' ');
    return `${path} → ${shown}`;
  });
  return [`stdout ${channel(stdout)}`, `stderr ${channel(stderr)}`, `Código de salida ${status}`, ...files].join('\n');
}

export const languageLabels = {c: 'C', cpp: 'C++', csharp: 'C#', go: 'Go', java: 'Java'};

/** Código y «Ejecutar en tu entorno» de un ejemplo compilado. También lo usa el bloque receta (G7). */
export function CompiledExampleCode({example, language}: {example: CExample; language: keyof typeof languageLabels}) {
  const fixtureBase = useBaseUrl(`/practice/${language}/`);
  return <>
    <CodeBlock language={example.language ?? language} title={example.filename}>{example.code}</CodeBlock>
    <details className={styles.more}>
      <summary>Ejecutar en tu entorno</summary>
      <p>{example.requirements}</p>
      {example.minimumLanguageVersion && example.targetFramework &&
        <p>Este ejemplo requiere C# {example.minimumLanguageVersion} o posterior. El proyecto usa <code>{example.targetFramework}</code>.</p>}
      {example.projectArchive ? <>
        <p><a href={fixtureBase + example.projectArchive} download>
          {example.projectArchive.endsWith('/todo-console.zip') ? 'Descargar solución ZIP' : 'Descargar proyecto ZIP'}
        </a></p>
        <p>Descomprime el ZIP y abre una terminal en la carpeta <code>{example.projectArchive.split('/').at(-1)?.slice(0, -4)}</code>.</p>
      </> : example.archive ? <>
        <p><a href={fixtureBase + example.archive} download>Descargar proyecto ZIP</a></p>
        <p>Descomprime el ZIP y abre una terminal en la carpeta del proyecto.</p>
        {example.sourceFiles?.map(file => <details key={file.path} className={styles.more}>
          <summary>{file.path}</summary>
          <CodeBlock language={file.language} title={file.path}>{file.code}</CodeBlock>
        </details>)}
      </> : <p>Guarda el código como <code>{example.filename}</code> y abre una terminal en esa carpeta.</p>}
      {example.inputFiles && <p>{example.archive ? 'El ZIP incluye los datos de entrada.'
        : 'Guarda los datos con la ruta indicada junto al código.'}</p>}
      {example.inputFiles && <ul>{example.inputFiles.map(path => <li key={path}>
        <a href={fixtureBase + path} download>Descargar {path}</a>
      </li>)}</ul>}
      {example.language !== 'bash' && <CodeBlock language="bash">{example.commands}</CodeBlock>}
    </details>
  </>;
}

export function CompiledCourseCard({note, language, practiceExample}: {note?: CompiledNote;
  language: keyof typeof languageLabels; practiceExample?: string}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error(`Ficha desconocida de ${languageLabels[language]}`);
  const examples = note.examples.map(example => ({
    ...example, external: practiceExample !== example.id,
    hint: '', verbatimOutput: !('description' in example.expected), textOutput: formatExpected(example),
  }));
  return <ConceptNote concept={{...metadata, ...note, examples}} conceptId={note.id} kind={language} language={language}
    formatText={inlineCode} afterContent={<>
      {note.related && <RelatedNotes ids={note.related} />}
      {note.reference && <p><a href={note.reference}>Referencia oficial</a></p>}
    </>}
    renderCode={example => <CompiledExampleCode example={example} language={language} />} />;
}

export function CCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="c" practiceExample={note && cPracticeExample(note.id)} />;
}
