import type {validate} from './validate';
import styles from './styles.module.css';

export default function BarView({datos}: {datos:ReturnType<typeof validate>}) {
  return <figure className={styles.chart} data-content-chart="barras">
    <figcaption>{datos.title}</figcaption>
    <div className={styles.plot} aria-hidden="true">
      {datos.bars.map(bar => <div className={styles.row} key={bar.label}>
        <span>{bar.label}</span>
        <div className={styles.track}><div className={styles.bar} data-bar={bar.label} style={{width:bar.percent+'%'}} /></div>
        <strong>{bar.value}</strong>
      </div>)}
    </div>
    <table className="sr-only">
      <caption>{datos.title}</caption>
      <thead><tr><th scope="col">Categoría</th><th scope="col">Valor</th></tr></thead>
      <tbody>{datos.bars.map(bar => <tr key={bar.label}><th scope="row">{bar.label}</th><td>{bar.value}</td></tr>)}</tbody>
    </table>
  </figure>;
}
