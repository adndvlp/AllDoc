import {cppPracticeExample, cppPracticePreview} from '@site/src/practice/adapters/cpp/environment';
import {CompiledCourseCard, type CompiledNote} from '../CNotes';

export function CppCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="cpp" practiceExample={cppPracticePreview && note ? cppPracticeExample(note.id) : undefined} />;
}
