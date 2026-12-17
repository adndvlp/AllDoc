import {getConcept} from '@site/src/content/concepts';
import {ConceptNote} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import {TryExample} from '../ConceptNote/TryExample';
import styles from '../SqlNotes/styles.module.css';

const languages: Record<string, string> = {excel: 'excel-formula', vba: 'visual-basic'};

export function CourseSetup({tool = 'excel'}: {tool?: 'excel' | 'google-sheets'}) {
  return <a className={styles.datasetLink} href={'/practice/' + tool + '/datos.json'} download>Descargar los datos del libro</a>;
}

export function SpreadsheetCourseCard({note, tool}: {note?: CourseNote; tool: 'excel' | 'google-sheets'}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha de hoja de cálculo desconocida');
  return <ConceptNote concept={{...metadata, ...note, examples: note.examples.map(example => ({
    ...example, language: languages[example.language ?? ''] ?? example.language,
  }))}} conceptId={note.id} kind={tool} language="excel-formula" formatText={inlineCode}
    renderAction={example => example.language === 'excel-formula' && !example.external ? <TryExample example={example} language="excel" /> : null}
    afterContent={<CourseSetup tool={tool} />} />;
}

export function ExcelCourseCard({note}: {note?: CourseNote}) {
  return <SpreadsheetCourseCard note={note} tool="excel" />;
}
