import CodeBlock from '@theme/CodeBlock';
import {TryExample} from '@site/src/components/ConceptNote/TryExample';
import type {validate} from './validate';
import styles from './styles.module.css';

export default function CodeView({datos}: {datos: ReturnType<typeof validate>}) {
  return <>
    <CodeBlock language={datos.language} className={datos.language === 'text' ? styles.salida : undefined}>{datos.code}</CodeBlock>
    {datos.probar && datos.exampleId && <TryExample language={datos.language}
      example={{id:datos.exampleId,title:datos.exampleTitle ?? 'Ejemplo',code:datos.code,practiceCode:datos.practiceCode}} />}
  </>;
}
