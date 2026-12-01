import {AssemblyCourseCard, type AsmNote} from '../AsmNotes';
import {asmArmConcept, asmArmExample, asmArmLanguage, asmArmPreview} from '@site/src/practice/adapters/asm-arm/environment';

export function AsmArmCourseCard({note}: {note?: AsmNote}) {
  if (asmArmPreview && note?.id === asmArmConcept) {
    const example = {...asmArmExample, requirements: 'ARM1176 en navegador'};
    return <AssemblyCourseCard note={{...note, examples: [...note.examples, example]}} kind="asm-arm" language={asmArmLanguage} />;
  }
  return <AssemblyCourseCard note={note} kind="asm-arm" language="asm" />;
}
