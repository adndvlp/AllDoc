import type {CSSProperties} from 'react';
import type {validate} from './validate';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;

/** Casillas consecutivas con su índice. Las agrupaciones se dibujan debajo como una llave con nombre. */
export default function MemoryView({datos}: {datos: Datos}) {
  const columns = {gridTemplateColumns: `repeat(${datos.casillas.length}, minmax(2.5rem, 1fr))`} as CSSProperties;
  return <figure className={styles.memory}>
    <div className={styles.scroll} role="region" aria-label="Casillas de memoria" tabIndex={0}>
      <div className={styles.cells} style={columns} aria-hidden="true">
        {datos.casillas.map(cell => <span key={'i' + cell.indice} className={styles.index}>{cell.indice}</span>)}
        {datos.casillas.map(cell => <span key={'v' + cell.indice} className={styles.cell}
          data-missing={!cell.existe || undefined} data-highlight={cell.resaltada || undefined}>
          {cell.existe ? cell.valor : 'sin casilla'}
        </span>)}
        {datos.casillas.map(cell => <span key={'m' + cell.indice} className={styles.mark}>{cell.resaltada ? '▲' : ''}</span>)}
        {datos.grupos.map(group => <span key={group.nombre} className={styles.group}
          style={{gridRow: 4, gridColumn: `${group.columna} / span ${group.ancho}`}}>{group.nombre}</span>)}
      </div>
      <table className="sr-only">
        <thead><tr><th scope="col">Índice</th><th scope="col">Valor</th><th scope="col">Grupo</th><th scope="col">Estado</th></tr></thead>
        <tbody>{datos.casillas.map(cell => <tr key={cell.indice}>
          <th scope="row">{cell.indice}</th>
          <td>{cell.existe ? cell.valor : 'sin casilla'}</td>
          <td>{cell.grupo ?? ''}</td>
          <td>{cell.resaltada ? 'resaltada' : ''}</td>
        </tr>)}</tbody>
      </table>
    </div>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
