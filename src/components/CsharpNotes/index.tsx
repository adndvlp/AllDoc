import {CompiledCourseCard, type CompiledNote} from '../CNotes';

export function CsharpCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="csharp" />;
}
