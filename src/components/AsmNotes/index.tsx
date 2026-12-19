import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {getConcept} from '@site/src/content/concepts';
import {ConceptNote, type NoteContent} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import RelatedNotes from '../RelatedNotes';
import styles from '../SqlNotes/styles.module.css';

export type AsmExample = Extract<NoteContent['examples'][number], {textOutput: string}> & {
  filename: string;
  cSource?: {filename: string; code: string};
  files?: readonly {filename: string; code: string; language: string}[];
  archive?: string;
  commands?: string;
  commandsLanguage?: string;
  requirements: string;
  resultKind?: string;
};
export type AsmNote = Omit<CourseNote, 'examples'> & {
  examples: readonly AsmExample[];
  related?: readonly string[];
};

/** Código y «Ejecutar en tu entorno» de un ejemplo de ensamblador. También lo usa el bloque receta (G7). */
export function AsmExampleCode({example, kind}: {example: AsmExample; kind: string}) {
  const archiveUrl = useBaseUrl(example.archive ? `/practice/${kind}/${example.archive}` : '');
  return <>
    <CodeBlock language={example.language ?? 'nasm'} title={example.filename}>{example.code}</CodeBlock>
    {example.cSource && <CodeBlock language="c" title={example.cSource.filename}>{example.cSource.code}</CodeBlock>}
    {example.files?.map(file => <CodeBlock key={file.filename} language={file.language} title={file.filename}>{file.code}</CodeBlock>)}
    {example.commands && <details className={styles.more}>
      <summary>{example.resultKind === 'inspeccion' ? 'Inspeccionar en tu entorno' : 'Ejecutar en tu entorno'}</summary>
      <p>{example.requirements}. {example.files
        ? <>Guarda los archivos con las rutas indicadas dentro de una carpeta de proyecto y abre una terminal allí.</>
        : example.cSource
        ? <>Guarda <code>{example.filename}</code> y <code>{example.cSource.filename}</code> en la misma carpeta y abre una terminal allí.</>
        : <>Guarda el código como <code>{example.filename}</code> y abre una terminal en esa carpeta.</>}</p>
      {example.archive && <p><a href={archiveUrl} download>Descargar proyecto ZIP</a></p>}
      <CodeBlock language={example.commandsLanguage ?? 'bash'}>{example.commands}</CodeBlock>
    </details>}
  </>;
}

export function AsmCourseCard({note}: {note?: AsmNote}) {
  return <AssemblyCourseCard note={note} kind="asm" language="nasm" />;
}

export function AssemblyCourseCard({note, kind, language}: {note?: AsmNote; kind: string; language: string}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha desconocida de ASM');
  return <ConceptNote concept={{...metadata, ...note}} conceptId={note.id} kind={kind} language={language}
    afterContent={note.related && <RelatedNotes ids={note.related} />}
    formatText={inlineCode} renderCode={example => <AsmExampleCode example={example} kind={kind} />} />;
}
