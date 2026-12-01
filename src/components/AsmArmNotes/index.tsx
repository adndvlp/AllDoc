import {AssemblyCourseCard, type AsmNote} from '../AsmNotes';
import {asmArmPreviewExercise} from '@site/src/practice/adapters/asm-arm/environment';

export function AsmArmCourseCard({note}: {note?: AsmNote}) {
  const exercise = note && asmArmPreviewExercise(note.id);
  if (note && exercise) {
    const example = {...exercise.example, requirements: exercise.requirements};
    return <AssemblyCourseCard note={{...note, examples: [...note.examples, example]}} kind="asm-arm" language={exercise.profile.languageId} />;
  }
  return <AssemblyCourseCard note={note} kind="asm-arm" language="asm" />;
}
