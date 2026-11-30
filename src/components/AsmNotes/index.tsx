import CodeBlock from '@theme/CodeBlock';
import {getConcept} from '@site/src/content/concepts';
import {ConceptNote, type NoteContent} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import styles from '../SqlNotes/styles.module.css';

type AsmExample = Extract<NoteContent['examples'][number], {textOutput: string}> & {
  filename: string;
  cSource?: {filename: string; code: string};
  commands: string;
  requirements: string;
};
type AsmNote = Omit<CourseNote, 'examples'> & {examples: readonly AsmExample[]};

function AsmExampleCode({example}: {example: AsmExample}) {
  return <>
    <CodeBlock language="nasm" title={example.filename}>{example.code}</CodeBlock>
    {example.cSource && <CodeBlock language="c" title={example.cSource.filename}>{example.cSource.code}</CodeBlock>}
    <details className={styles.more}>
      <summary>Ejecutar en tu entorno</summary>
      <p>{example.requirements}. {example.cSource
        ? <>Guarda <code>{example.filename}</code> y <code>{example.cSource.filename}</code> en la misma carpeta y abre una terminal allí.</>
        : <>Guarda el código como <code>{example.filename}</code> y abre una terminal en esa carpeta.</>}</p>
      <CodeBlock language="bash">{example.commands}</CodeBlock>
    </details>
  </>;
}

export function AsmCourseCard({note}: {note?: AsmNote}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha desconocida de ASM');
  return <ConceptNote concept={{...metadata, ...note}} conceptId={note.id} kind="asm" language="nasm"
    formatText={inlineCode} renderCode={example => <AsmExampleCode example={example} />} />;
}
