import {CompiledCourseCard, type CompiledNote} from '../CNotes';
import {goPracticeExample, goPracticePreview} from '@site/src/practice/adapters/go/environment';

export function GoCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="go"
    practiceExample={goPracticePreview && note ? goPracticeExample(note.id) : undefined} />;
}
