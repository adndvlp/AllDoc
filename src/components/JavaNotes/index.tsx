import {CompiledCourseCard, type CompiledNote} from '../CNotes';

export function JavaCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="java" />;
}
