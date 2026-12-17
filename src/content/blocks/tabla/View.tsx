import {RichText} from '../texto/View';
import styles from '@site/src/components/SqlNotes/styles.module.css';
import type {validate} from './validate';

export default function TableView({datos}: {datos:ReturnType<typeof validate>}) {
  return <div className={styles.tableWrapper} role="region" aria-label="Tabla del ejemplo" tabIndex={0}>
    <table>
      <thead><tr>{datos.head.map((cell,i) => <th scope="col" key={i}><RichText items={cell} /></th>)}</tr></thead>
      <tbody>{datos.rows.map((row,i) => <tr key={i}>
        {row.map((cell,j) => <td key={j}><RichText items={cell} /></td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}
