import {usePractice} from '../PracticeProvider';
import styles from '../SqlNotes/styles.module.css';

type Example = {id: string; title: string; code: string; external?: boolean; practiceCode?: string};

// Solo la acción depende de la sesión. Los cambios del editor no vuelven a
// renderizar el contenido editorial, sus tablas ni el resaltado de código.
export function TryExample({example, language}: {example: Example; language: string}) {
  const practice = usePractice();
  if (example.external || practice.context?.profile.languageId !== language) return null;
  return <button className={styles.tryExample} type="button"
    data-practice-example={example.id} aria-label={'Probar este ejemplo: ' + example.title}
    aria-haspopup="dialog" aria-controls="alldoc-practice-panel" title="Probar este ejemplo"
    onClick={(event) => {event.currentTarget.focus({preventScroll: true}); void practice.openExample({id: example.id, code: example.practiceCode ?? example.code, languageId: language});}}>Probar</button>;
}
