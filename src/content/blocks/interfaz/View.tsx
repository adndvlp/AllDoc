import type {CSSProperties} from 'react';
import type {Mini, validate} from './validate';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;
type Zona = Datos['zonas'][number];

const flechas = {'↑': 'hacia arriba', '→': 'de lado', '↓': 'hacia abajo'};
const lista = new Intl.ListFormat('es');
const tipos = {linea: 'líneas', columna: 'columnas', ganancias: 'ganancias o pérdidas'};

// Lo que pinta el formato condicional, en palabras: el color de cada celda, sus barras, su escala y sus iconos.
function painted(hoja: NonNullable<Datos['hoja']>) {
  const icons = hoja.rows.flatMap(row => row.cells.flatMap(cell => cell.dibujo?.icono ? [`${cell.ref} ${flechas[cell.dibujo.icono]}`] : []));
  return Object.entries(hoja.formato ?? {}).map(([name, refs]) => `; con formato ${name}: ${lista.format(refs)}`).join('')
    + (hoja.barras ? `; ${hoja.barras} lleva barras de datos, más largas cuanto mayor es el número` : '')
    + (hoja.escala ? `; ${hoja.escala} lleva una escala de color, del rojo del menor al verde del mayor` : '')
    + (icons.length ? `; flechas: ${icons.join(', ')}` : '')
    + (hoja.minigraficos ? `; ${hoja.minigraficos.celdas} lleva minigráficos de ${tipos[hoja.minigraficos.tipo]} con los números de ${hoja.minigraficos.datos}, ${
      hoja.minigraficos.igual ? 'todos con la misma escala' : 'cada uno con su propia escala'}` : '');
}

// Un minigráfico ocupa una celda: el número menor de su escala queda abajo y el mayor, arriba.
function Sparkline({mini: {tipo, valores, min, max, marcadores}}: {mini: Mini}) {
  const step = 48 / valores.length, y = (value: number) => max === min ? 12 : Math.round((20 - (value - min) / (max - min) * 16) * 100) / 100;
  const x = (i: number) => 4 + (i + .5) * step;
  return <svg className={styles.sparkline} viewBox="0 0 56 24" width="56" height="24">
    {tipo === 'linea' ? <path d={valores.map((value, i) => `${i ? 'L' : 'M'}${x(i)} ${y(value)}`).join('')} />
      : valores.map((value, i) => <rect key={i} x={x(i) - step * .35} width={step * .7} data-loss={value < 0 || undefined}
        {...(tipo === 'columna' ? {y: y(value), height: 22 - y(value)} : {y: value < 0 ? 13 : 3, height: value ? 8 : 0})} />)}
    {tipo === 'linea' && marcadores && valores.map((value, i) => <circle key={i} cx={x(i)} cy={y(value)} r="2.5" />)}
  </svg>;
}

// Texto de cada zona para quien no ve la maqueta: nombre, nombre en inglés, dónde está y qué muestra.
function describe(zone: Zona, hoja: Datos['hoja']) {
  const shown = zone.cuadricula && hoja
    ? hoja.rows.flatMap(row => row.cells.map(cell => `${cell.ref} ${cell.value || 'vacía'}${cell.selected ? ' (seleccionada)' : ''}`)).join(', ')
      + (hoja.inmovilizadas ? `; ${hoja.inmovilizadas === 1 ? 'la fila 1 queda inmovilizada' : `las filas 1 a ${hoja.inmovilizadas} quedan inmovilizadas`} encima de la parte desplazada` : '')
      + (hoja.relleno ? `; el controlador de relleno, un cuadrito, está en la esquina inferior derecha de ${hoja.relleno}` : '')
      + (hoja.propuesta ? `; ${hoja.propuesta} se ve en gris: es lo que Excel propone y aún no está escrito` : '')
      + (hoja.tabla ? `; ${hoja.tabla} es una tabla de Excel: su primera fila lleva los encabezados, cada uno con un botón de filtro (▾), y las filas alternan dos tonos` : '')
      + (hoja.filtro ? '; ' + (hoja.filtro.length === 1 ? `el botón de ${hoja.filtro[0]} muestra un embudo porque esa columna tiene un filtro`
        : `los botones de ${lista.format(hoja.filtro)} muestran un embudo porque esas columnas tienen un filtro`) : '')
      + (hoja.lista ? `; ${hoja.lista} lleva a su derecha el botón de su lista (▾)` : '')
      + (hoja.dinamica ? `; ${hoja.dinamica} es una tabla dinámica: sus encabezados y su total general van en negrita sobre un fondo azul` : '')
      + painted(hoja)
    : [zone.valor ?? ''].flat().map(item => item === zone.activa ? item + ' (activa)' : item === zone.elegido ? item + ' (elegida)' : item).join(', ');
  const button = zone.boton ? ` Al final, el botón ${zone.boton.es} (${zone.boton.en}): ${zone.boton.texto}.` : '';
  const hidden = zone.cuadricula && hoja?.ocultas ? ` Filas ocultas: ${hoja.ocultas.join(', ')}.` : '';
  return `${zone.es} (${zone.en}), ${zone.donde}${shown ? ': ' + shown : ''}.${hidden}${button}${zone.resaltada ? ' Resaltada.' : ''}`;
}

function Grid({hoja}: {hoja: NonNullable<Datos['hoja']>}) {
  // Como en Excel, el texto de una celda no se parte: si no cabe, la cuadrícula se desplaza. Solo se parten los encabezados de una tabla dinámica.
  return <div className={styles.scroll}><table className={styles.grid} data-fill={hoja.relleno ? true : undefined} data-pivot-table={hoja.dinamica ? true : undefined}>
    <thead><tr><td />{hoja.columns.map(name => <th key={name}>{name}</th>)}</tr></thead>
    <tbody>{hoja.rows.map((row, i) => <tr key={row.number} data-frozen-edge={row.fija && !hoja.rows[i + 1]?.fija || undefined}
      data-hidden-before={hoja.ocultas?.includes(row.number - 1) || undefined}>
      <th>{row.number}</th>
      {row.cells.map(cell => <td key={cell.ref} colSpan={cell.ocupa} data-pivot={cell.dinamica} data-selected={cell.selected || undefined}
        data-active-cell={cell.ref === hoja.selection.split(':')[0] || undefined}
        data-fill-handle={cell.ref === hoja.relleno || undefined} data-suggested={cell.propuesta || undefined} data-table={cell.tabla ?? undefined}
        data-format={cell.formato} data-scale={cell.dibujo?.escala ? true : undefined}
        style={cell.dibujo?.escala ? {backgroundColor: cell.dibujo.escala} : undefined}>
        {cell.dibujo?.barra !== undefined && <span className={styles.bar} style={{width: `${cell.dibujo.barra}%`}} />}
        {cell.dibujo?.icono && <span className={styles.icon} data-icon={cell.dibujo.icono}>{cell.dibujo.icono}</span>}
        {cell.dibujo?.mini && <Sparkline mini={cell.dibujo.mini} />}
        {cell.value}{(cell.tabla === 'encabezado' || cell.lista) && <span className={styles.filter} data-filtered={cell.filtrada || undefined}>
          {cell.filtrada ? <svg viewBox="0 0 12 12" width="1em" height="1em" fill="currentColor"><path d="M1 1h10L7.5 6v5L4.5 9V6z" /></svg> : '▾'}</span>}</td>)}
    </tr>)}</tbody>
  </table></div>;
}

/** Maqueta común a todas las aplicaciones. La apariencia llega en los datos validados. */
export default function InterfaceView({datos}: {datos: Datos}) {
  // Una zona sin nada que mostrar, como la lista de un botón que no la abre, no se dibuja ni se describe.
  const zonas = datos.zonas.filter(zone => zone.cuadricula || zone.valor !== null);
  const frame = {'--app-accent': datos.app.acento, gridTemplateAreas: datos.app.plantilla, gridTemplateColumns: datos.app.columnas} as CSSProperties;
  return <figure className={styles.mockup} data-content-interface={datos.app.id}>
    <div className={styles.frame} style={frame} aria-hidden="true">
      {zonas.map(zone => <div key={zone.id} className={styles.zone} style={{gridArea: zone.area}}
        data-zone={zone.id} data-highlight={zone.resaltada || undefined}>
        {zone.resaltada && <span className={styles.callout}>{`${zone.es} (${zone.en})`}</span>}
        {zone.cuadricula && datos.hoja ? <Grid hoja={datos.hoja} /> : <span className={styles.content} data-column={zone.columna || undefined}>
          {zone.prefijo && <span className={styles.prefix}>{zone.prefijo}</span>}
          {Array.isArray(zone.valor)
            ? zone.valor.map((item, i) => <span key={i} className={styles.item} data-active={item === zone.activa || item === zone.elegido || undefined}>{item}</span>)
            : <span className={styles.value}>{zone.valor}</span>}
          {zone.boton && <span className={styles.button} title={`${zone.boton.es} (${zone.boton.en})`}>{zone.boton.texto}</span>}
        </span>}
      </div>)}
    </div>
    <ul className="sr-only">
      <li>{`Maqueta de ${datos.app.nombre}.`}</li>
      {zonas.map(zone => <li key={zone.id}>{describe(zone, datos.hoja)}</li>)}
    </ul>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
