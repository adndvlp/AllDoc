import type {validate} from './validate';
import styles from './styles.module.css';

/** Ventana de terminal: las órdenes que escribe el lector llevan el indicador y la salida no. */
export default function TerminalView({datos}: {datos: ReturnType<typeof validate>}) {
  return <figure className={styles.terminal}>
    <div className={styles.bar} aria-hidden="true"><span /><span /><span /></div>
    <pre className={styles.screen}>{datos.lineas.map((line, i) => <span key={i} className={styles.line} data-kind={line.tipo}>
      {line.tipo === 'escribe'
        ? <><span className={styles.prompt} aria-hidden="true">{datos.indicador}</span> <span className="sr-only">Escribes: </span>{line.texto}</>
        : <><span className="sr-only">La terminal muestra: </span>{line.texto}</>}
    </span>)}</pre>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
