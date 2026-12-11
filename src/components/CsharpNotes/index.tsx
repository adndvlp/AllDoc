import {CompiledCourseCard, type CompiledNote} from '../CNotes';
import {csharpPracticeExample, csharpPracticePreview} from '@site/src/practice/adapters/csharp/environment';

export function CsharpCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="csharp"
    practiceExample={csharpPracticePreview && note ? csharpPracticeExample(note.id) : undefined} />;
}
