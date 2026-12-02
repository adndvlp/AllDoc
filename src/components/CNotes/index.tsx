import CodeBlock from '@theme/CodeBlock';
import {getConcept} from '@site/src/content/concepts';
import {cPracticeExample} from '@site/src/practice/adapters/c/examples';
import {ConceptNote, type NoteContent} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import RelatedNotes from '../RelatedNotes';
import styles from '../SqlNotes/styles.module.css';

type CExample = Omit<Extract<NoteContent['examples'][number], {textOutput: string}>, 'hint'> & {
  filename: string;
  commands: string;
  requirements: string;
  expected: {stdout: string; stderr: string; status: number} | {line: number; fragment: string};
};
type CNote = Omit<CourseNote, 'examples'> & {examples: readonly CExample[]; related?: readonly string[]};

function formatExpected(expected: CExample['expected'], filename: string): string {
  if ('line' in expected) {
    return ['Error de compilación', `${filename}, línea ${expected.line}`, `El mensaje menciona ${expected.fragment}`].join('\n');
  }
  const {stdout, stderr, status} = expected;
  const channel = (value: string) => value ? JSON.stringify(value) : 'vacío';
  return [`stdout ${channel(stdout)}`, `stderr ${channel(stderr)}`, `Código de salida ${status}`].join('\n');
}

export function CCourseCard({note}: {note?: CNote}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha desconocida de C');
  const examples = note.examples.map(example => ({
    ...example, external: cPracticeExample(note.id) !== example.id,
    hint: '', verbatimOutput: true, textOutput: formatExpected(example.expected, example.filename),
  }));
  return <ConceptNote concept={{...metadata, ...note, examples}} conceptId={note.id} kind="c" language="c"
    formatText={inlineCode} afterContent={note.related && <RelatedNotes ids={note.related} />}
    renderCode={example => <>
      <CodeBlock language="c" title={example.filename}>{example.code}</CodeBlock>
      <details className={styles.more}>
        <summary>Ejecutar en tu entorno</summary>
        <p>{example.requirements}</p>
        <p>Guarda el código como <code>{example.filename}</code> y abre una terminal en esa carpeta.</p>
        <CodeBlock language="bash">{example.commands}</CodeBlock>
      </details>
    </>} />;
}
