import type {CSSProperties} from 'react';
import type {validate} from './validate';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;
type Zona = Datos['zonas'][number];

// Texto de cada zona para quien no ve la maqueta: nombre, nombre en inglés, dónde está y qué muestra.
function describe(zone: Zona, hoja: Datos['hoja']) {
  const shown = zone.cuadricula && hoja
    ? hoja.rows.flatMap(row => row.cells.map(cell => `${cell.ref} ${cell.value || 'vacía'}${cell.selected ? ' (seleccionada)' : ''}`)).join(', ')
    : [zone.valor ?? ''].flat().map(item => item === zone.activa ? item + ' (activa)' : item).join(', ');
  const button = zone.boton ? ` Al final, el botón ${zone.boton.es} (${zone.boton.en}): ${zone.boton.texto}.` : '';
  return `${zone.es} (${zone.en}), ${zone.donde}${shown ? ': ' + shown : ''}.${button}${zone.resaltada ? ' Resaltada.' : ''}`;
}

function Grid({hoja}: {hoja: NonNullable<Datos['hoja']>}) {
  // Como en Excel, el texto de una celda no se parte: si no cabe, la cuadrícula se desplaza.
  return <div className={styles.scroll}><table className={styles.grid}>
    <thead><tr><td />{hoja.columns.map(name => <th key={name}>{name}</th>)}</tr></thead>
    <tbody>{hoja.rows.map(row => <tr key={row.number}>
      <th>{row.number}</th>
      {row.cells.map(cell => <td key={cell.ref} data-selected={cell.selected || undefined}>{cell.value}</td>)}
    </tr>)}</tbody>
  </table></div>;
}

/** Maqueta común a todas las aplicaciones. La apariencia llega en los datos validados. */
export default function InterfaceView({datos}: {datos: Datos}) {
  const frame = {'--app-accent': datos.app.acento, gridTemplateAreas: datos.app.plantilla, gridTemplateColumns: datos.app.columnas} as CSSProperties;
  return <figure className={styles.mockup} data-content-interface={datos.app.id}>
    <div className={styles.frame} style={frame} aria-hidden="true">
      {datos.zonas.map(zone => <div key={zone.id} className={styles.zone} style={{gridArea: zone.area}}
        data-zone={zone.id} data-highlight={zone.resaltada || undefined}>
        {zone.resaltada && <span className={styles.callout}>{`${zone.es} (${zone.en})`}</span>}
        {zone.cuadricula && datos.hoja ? <Grid hoja={datos.hoja} /> : <span className={styles.content}>
          {zone.prefijo && <span className={styles.prefix}>{zone.prefijo}</span>}
          {Array.isArray(zone.valor)
            ? zone.valor.map((item, i) => <span key={i} className={styles.item} data-active={item === zone.activa || undefined}>{item}</span>)
            : <span className={styles.value}>{zone.valor}</span>}
          {zone.boton && <span className={styles.button} title={`${zone.boton.es} (${zone.boton.en})`}>{zone.boton.texto}</span>}
        </span>}
      </div>)}
    </div>
    <ul className="sr-only">
      <li>{`Maqueta de ${datos.app.nombre}.`}</li>
      {datos.zonas.map(zone => <li key={zone.id}>{describe(zone, datos.hoja)}</li>)}
    </ul>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
