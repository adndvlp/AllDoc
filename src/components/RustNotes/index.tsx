import CodeBlock from '@theme/CodeBlock';
import {getConcept} from '@site/src/content/concepts';
import {rustEdition} from '@site/src/content/rust/curriculum';
import {ConceptNote, type NoteContent} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import styles from '../SqlNotes/styles.module.css';

export type RustExample = Extract<NoteContent['examples'][number], {textOutput: string}> & {
  files: readonly {path: string; language: string; code: string}[];
  commands?: string;
  resultKind: string;
};
type RustNote = CourseNote & {examples: readonly RustExample[]};

/** Código y «Ejecutar en tu entorno» de un ejemplo de Rust. También lo usa el bloque receta (G7). */
export function RustExampleCode({example}: {example: RustExample}) {
  const compile = `rustc ${example.resultKind === 'prueba' ? '--test ' : ''}--edition=${rustEdition} main.rs -o ejemplo`;
  const commands = example.commands ?? (example.resultKind === 'error-compilacion' ? compile : `${compile}\n./ejemplo`);
  const simple = !example.commands;
  return <>
    {example.files.map(file => <CodeBlock key={file.path} title={file.path} language={file.language}>{file.code}</CodeBlock>)}
    <details className={styles.more}>
      <summary>Ejecutar en tu entorno</summary>
      {simple && <p>Guarda el código como <code>main.rs</code> y compílalo en una terminal.
        {example.resultKind !== 'error-compilacion' && <> En PowerShell, ejecuta <code>{'.\\ejemplo.exe'}</code>.</>}
      </p>}
      {example.resultKind === 'procedimiento' && <p>Instala <a href="https://rustup.rs/">rustup</a> si aún lo necesitas y abre una terminal.</p>}
      {example.files.some(file => file.path === 'Cargo.toml') && <p>Crea los archivos con las rutas indicadas y abre la carpeta que contiene <code>Cargo.toml</code>.</p>}
      {!simple && example.files.length === 1 && <p>Guarda el archivo con el nombre indicado y ejecuta estos comandos desde su carpeta.</p>}
      <CodeBlock language="bash">{commands}</CodeBlock>
    </details>
  </>;
}

export function RustCourseCard({note}: {note?: RustNote}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha desconocida de Rust');
  return <ConceptNote concept={{...metadata, ...note}} conceptId={note.id} kind="rust" language="rust"
    controls={<p className={styles.note}>Edición Rust {rustEdition}</p>} formatText={inlineCode}
    renderCode={example => <RustExampleCode example={example} />} />;
}
