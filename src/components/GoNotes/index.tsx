import {CompiledCourseCard, type CompiledNote} from '../CNotes';

export function GoCourseCard({note}: {note?: CompiledNote}) {
  return <CompiledCourseCard note={note} language="go" />;
}
