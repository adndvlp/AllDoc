import {getConcept} from '@site/src/content/concepts';
import {ConceptNote} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import {CourseSetup} from '../CourseDownload';

export function RCourseCard({note}: {note?: CourseNote}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha de R desconocida');
  return <ConceptNote concept={{...metadata, ...note}} conceptId={note.id} kind="r" language="r" formatText={inlineCode}
    afterContent={<CourseSetup tool="r" extension="R" />} />;
}
