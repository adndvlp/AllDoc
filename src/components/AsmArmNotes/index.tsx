import {AssemblyCourseCard, type AsmNote} from '../AsmNotes';

export function AsmArmCourseCard({note}: {note?: AsmNote}) {
  return <AssemblyCourseCard note={note} kind="asm-arm" language="asm" />;
}
