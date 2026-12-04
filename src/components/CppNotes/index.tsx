import {CompiledCourseCard, type CompiledNote} from '../CNotes';

export function CppCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="cpp" />;
}
