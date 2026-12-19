import type {validate} from './validate';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;
type Tabla = Datos['tablas'][number];

function Table({table}: {table: Tabla}) {
  return <div className={styles.scroll} role="region" aria-label={'Tabla ' + table.nombre} tabIndex={0}>
    <table className={styles.table}>
      <caption>{table.nombre}</caption>
      <thead><tr>{table.columnas.map(column => <th key={column.nombre} scope="col">
        {column.resaltada ? <mark>{column.nombre}</mark> : column.nombre}
      </th>)}</tr></thead>
      <tbody>
        {table.filas.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>
          {cell.resaltada ? <mark>{cell.valor}</mark> : cell.valor}
          {cell.resaltada && <span className="sr-only"> (resaltada)</span>}
        </td>)}</tr>)}
        {!table.filas.length && <tr><td colSpan={table.columnas.length}>Sin filas</td></tr>}
      </tbody>
    </table>
  </div>;
}

/** Estado de los datos antes y después de una operación, con filas, columnas o celdas resaltadas. */
export default function DataView({datos}: {datos: Datos}) {
  const inputs = datos.operacion ? datos.tablas.slice(0, -1) : datos.tablas;
  const output = datos.operacion ? datos.tablas.at(-1) : undefined;
  return <figure className={styles.data}>
    <div className={styles.flow}>
      <div className={styles.inputs}>{inputs.map(table => <Table key={table.nombre} table={table} />)}</div>
      {output && <>
        <p className={styles.operation}><span className="sr-only">Operación: </span><code>{datos.operacion}</code><span aria-hidden="true" className={styles.glyph} /></p>
        <Table table={output} />
      </>}
    </div>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
