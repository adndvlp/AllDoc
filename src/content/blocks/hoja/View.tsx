import type {validate} from './validate';
import {alineacion} from './alineacion';
import styles from './styles.module.css';

export default function SheetView({datos}: {datos: ReturnType<typeof validate>}) {
  return <figure className={styles.sheet} data-content-sheet={datos.sheet}>
    <div className={styles.toolbar}>
      {/* Con un rango, el cuadro de nombres de Excel muestra solo la celda activa: la vista neutra lo llama selección. */}
      <span>{datos.count === 1 ? 'Cuadro de nombres' : 'Selección'}</span>
      <strong>{datos.selection}</strong>
      <span className={styles.tag}>Vista de ejemplo</span>
    </div>
    <div className={styles.scroll} role="region" aria-label={'Celdas de ' + datos.sheet} tabIndex={0}>
      <table>
        <caption className="sr-only">{datos.sheet}. {datos.count === 1 ? 'Celda seleccionada' : 'Rango seleccionado'} {datos.selection}.{datos.frozen ? ` ${datos.frozen === 1 ? 'La fila 1 está inmovilizada y se ve' : `Las filas 1 a ${datos.frozen} están inmovilizadas y se ven`} encima de la parte desplazada.` : ''}</caption>
        <thead><tr><td aria-hidden="true" />{datos.columns.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>{datos.rows.map(({number,cells,fija},i) =>
          <tr key={number} data-frozen-edge={fija && !datos.rows[i+1]?.fija || undefined}>
            <th scope="row">{number}</th>
            {cells.map(({ref,value,selected},j) =>
              <td key={ref} data-cell={ref} data-align={alineacion(value)} data-selected={selected || undefined}
                data-top={selected && !datos.rows[i-1]?.cells[j].selected || undefined}
                data-bottom={selected && !datos.rows[i+1]?.cells[j].selected || undefined}
                data-left={selected && !cells[j-1]?.selected || undefined}
                data-right={selected && !cells[j+1]?.selected || undefined}>
                {selected && <span className="sr-only">Seleccionada, </span>}{value}
              </td>)}
          </tr>)}</tbody>
      </table>
    </div>
    <div className={styles.status}>
      <strong>{datos.sheet}</strong>
      <span>{datos.count === 1 ? '1 celda seleccionada' : datos.count + ' celdas seleccionadas'}</span>
    </div>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.description}</figcaption>
  </figure>;
}
