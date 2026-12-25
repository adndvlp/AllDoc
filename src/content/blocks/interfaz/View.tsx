import {Fragment} from 'react';
import type {CSSProperties} from 'react';
import ChartView from '../grafica/View';
import type {Mini, validate} from './validate';
import {alineacion} from '../hoja/alineacion';
import {trazar} from './modelo';
import type {Modelo} from './modelo';
import {tiposDeColumna} from './vista';
import type {TipoDeColumna, Vista} from './vista';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;
type Zona = Datos['zonas'][number];

const flechas = {'↑': 'hacia arriba', '→': 'de lado', '↓': 'hacia abajo'};
const lista = new Intl.ListFormat('es');
const tipos = {linea: 'líneas', columna: 'columnas', ganancias: 'ganancias o pérdidas'};

// Lo que pinta el formato, en palabras: el color de cada celda, su letra negrita o cursiva, sus barras, su escala y sus iconos.
function painted(hoja: NonNullable<Datos['hoja']>) {
  const icons = hoja.rows.flatMap(row => row.cells.flatMap(cell => cell.dibujo?.icono ? [`${cell.ref} ${flechas[cell.dibujo.icono]}`] : []));
  return Object.entries(hoja.formato ?? {}).map(([name, refs]) => `; con formato ${name}: ${lista.format(refs)}`).join('')
    + Object.entries(hoja.letra ?? {}).map(([name, refs]) => `; en ${name}: ${lista.format(refs)}`).join('')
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
function describe(zone: Zona, {hoja, vista, modelo, grafica}: Datos) {
  const shown = zone.grafico && grafica
    ? 'bars' in grafica ? `${grafica.title}, con ${lista.format(grafica.bars.map(bar => `${bar.label} ${bar.value}`))}` : `${grafica.titulo}. ${grafica.descripcion.replace(/\.$/, '')}`
    : zone.diagrama && modelo
    ? modelo.tablas.map(table => `tabla ${table.nombre}, con ${lista.format(table.columnas)}`).join('; ')
      + modelo.relaciones.map(({de, a}) => `; una línea une ${de.columna} de ${de.tabla}, con un asterisco (*), y ${a.columna} de ${a.tabla}, con un 1`).join('')
    : zone.previa && vista
    ? `columnas ${vista.columnas.map(column => `${column.nombre}${zone.sinTipos ? '' : `, de tipo ${tiposDeColumna[column.tipo].nombre}`}${column.elegida ? ' (elegida)' : ''}`).join('; ')}`
      + vista.filas.map((row, i) => `; fila ${i + 1}: ${row.map(cell => cell.valor || 'vacía').join(', ')}`).join('')
    : zone.cuadricula && hoja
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
      + (hoja.texto ? `; ${lista.format(hoja.texto)} ${hoja.texto.length === 1 ? 'guarda su cifra como texto, así que va' : 'guardan sus cifras como texto, así que van'} a la izquierda de la celda` : '')
      + (hoja.avisos ? `; ${lista.format(hoja.avisos)} ${hoja.avisos.length === 1 ? 'lleva' : 'llevan'} un triángulo verde en la esquina superior izquierda` : '')
      + (hoja.flechas ?? []).map(([from, to]) => `; una flecha azul va de ${from.includes(':') ? `${from}, dentro de un marco,` : from} a ${to}`).join('')
      + (hoja.comentarios ? `; ${lista.format(hoja.comentarios)} ${hoja.comentarios.length === 1 ? 'lleva' : 'llevan'} en la esquina superior derecha la marca de un comentario` : '')
      + Object.entries(hoja.personas ?? {}).map(([name, ref]) => `; ${name} tiene seleccionada ${ref} en su pantalla`).join('')
    : [zone.valor ?? ''].flat().map(item => item === zone.activa ? item + ' (activa)' : item === zone.elegido ? item + ' (elegida)' : zone.apagados?.includes(item) ? item + ' (en gris)' : item).join(', ');
  const button = zone.boton ? ` Al ${zone.boton.inicio ? 'principio' : 'final'}, el botón ${zone.boton.es} (${zone.boton.en}): ${zone.boton.texto}.` : '';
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
      {row.cells.map(cell => <td key={cell.ref} colSpan={cell.ocupa} data-pivot={cell.dinamica} data-align={alineacion(cell.value, cell.texto)} data-selected={cell.selected || undefined}
        data-active-cell={cell.ref === hoja.selection.split(':')[0] || undefined}
        data-fill-handle={cell.ref === hoja.relleno || undefined} data-suggested={cell.propuesta || undefined} data-person={cell.persona ? true : undefined} data-table={cell.tabla ?? undefined}
        data-bold={cell.letra?.includes('negrita') || undefined} data-italic={cell.letra?.includes('cursiva') || undefined}
        data-format={cell.formato} data-scale={cell.dibujo?.escala ? true : undefined}
        style={cell.dibujo?.escala ? {backgroundColor: cell.dibujo.escala} : undefined}>
        {cell.dibujo?.barra !== undefined && <span className={styles.bar} style={{width: `${cell.dibujo.barra}%`}} />}
        {cell.dibujo?.icono && <span className={styles.icon} data-icon={cell.dibujo.icono}>{cell.dibujo.icono}</span>}
        {cell.dibujo?.mini && <Sparkline mini={cell.dibujo.mini} />}
        {cell.aviso && <span className={styles.flag} />}
        {cell.comentario && <span className={styles.comment} />}
        {cell.persona && <span className={styles.person}>{cell.persona}</span>}
        {cell.marco && <span className={styles.region} data-sides={cell.marco.join(' ')} />}
        {cell.trazos?.map(({eje, tramo}) => <span key={eje + tramo} className={styles.trace} data-axis={eje} data-part={tramo} />)}
        {cell.value}{(cell.tabla === 'encabezado' || cell.lista) && <span className={styles.filter} data-filtered={cell.filtrada || undefined}>
          {cell.filtrada ? <svg viewBox="0 0 12 12" width="1em" height="1em" fill="currentColor"><path d="M1 1h10L7.5 6v5L4.5 9V6z" /></svg> : '▾'}</span>}</td>)}
    </tr>)}</tbody>
  </table></div>;
}

// Los tipos con número o letras llevan su rótulo; la fecha, el reloj y la tabla se dibujan.
function TypeIcon({tipo}: {tipo: TipoDeColumna}) {
  const text = tiposDeColumna[tipo].icono;
  return <span className={styles.type}>{text ?? <svg viewBox="0 0 16 14" width="16" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
    {tipo === 'tabla' ? <path d="M1 1h14v12H1zM1 5h14M1 9h14M6 5v8" /> : <path d="M1 2.5h11V13H1zM1 6h11M4 0v4M9 0v4" />}
    {tipo === 'fecha-hora' && <><circle cx="11.5" cy="9.5" r="3.7" fill="#000" /><path d="M11.5 7.5v2h1.7" /></>}
  </svg>}</span>;
}

// La vista previa del Editor de Power Query no tiene letras de columna: cada encabezado lleva el icono de su tipo, el nombre y su botón.
function Preview({vista, sinTipos}: {vista: Vista; sinTipos: boolean}) {
  return <div className={styles.scroll}><table className={styles.grid} data-preview="true">
    <thead><tr><td />{vista.columnas.map(column => <th key={column.nombre} data-chosen={column.elegida || undefined}>
      {!sinTipos && <><TypeIcon tipo={column.tipo} />{' '}</>}{column.nombre.split(/(?<=_)/).map((part, i) => <Fragment key={i}>{i > 0 && <wbr />}{part}</Fragment>)}
      {'\u00a0'}{column.tipo === 'tabla' ? <svg className={styles.expand} viewBox="0 0 16 12" width="16" height="12" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 11V3H2M4.5.5 2 3l2.5 2.5M9 11V3h5M11.5.5 14 3l-2.5 2.5" /></svg> : <span className={styles.arrow}>▾</span>}</th>)}</tr></thead>
    <tbody>{vista.filas.map((row, i) => <tr key={i}><th>{i + 1}</th>{row.map((cell, j) =>
      <td key={j} data-type={vista.columnas[j].tipo} data-kind={cell.clase} data-chosen={vista.columnas[j].elegida || undefined}>{cell.valor}</td>)}</tr>)}</tbody>
  </table></div>;
}

// Vista de diagrama: una caja por tabla y una línea por relación, con un asterisco en el lado que repite valores y un 1 en el que no.
// La flecha apunta a la tabla central: hacia allí pasa lo que se elige en las demás.
function Model({modelo}: {modelo: Modelo}) {
  const {ancho, alto, caja, titulo, fila, cajas, lineas} = trazar(modelo);
  return <svg className={styles.model} viewBox={`0 0 ${ancho} ${alto}`}>
    {lineas.map((line, i) => <g key={i}>
      <path className={styles.link} d={line.trazo} /><path className={styles.pointer} d={line.flecha} />
      <text className={styles.end} x={line.varios[0]} y={line.varios[1] + 4}>*</text><text className={styles.end} x={line.uno[0]} y={line.uno[1]}>1</text>
    </g>)}
    {cajas.map(box => <g key={box.nombre}>
      <rect className={styles.table} x={box.x} y={box.y} width={caja} height={box.alto} />
      <rect className={styles.tableName} x={box.x} y={box.y} width={caja} height={titulo - 2} />
      <text className={styles.name} x={box.x + 6} y={box.y + 14}>{box.nombre}</text>
      {box.columnas.map(column => <g key={column.nombre}>
        {column.clave && <rect className={styles.key} x={box.x + 2} y={column.y} width={caja - 4} height={fila - 1} />}
        <text className={styles.field} data-key={column.clave || undefined} x={box.x + 6} y={column.y + 12}>{column.nombre}</text>
      </g>)}
    </g>)}
  </svg>;
}

const button = ({texto, es, en}: NonNullable<Zona['boton']>) => <span className={styles.button} title={`${es} (${en})`}>{texto}</span>;

/** Maqueta común a todas las aplicaciones. La apariencia llega en los datos validados. */
export default function InterfaceView({datos}: {datos: Datos}) {
  // Una zona sin nada que mostrar, como la lista de un botón que no la abre, no se dibuja ni se describe.
  const zonas = datos.zonas.filter(zone => zone.cuadricula || zone.previa || zone.diagrama || zone.grafico || zone.valor !== null);
  const frame = {'--app-accent': datos.app.acento, gridTemplateAreas: datos.app.plantilla, gridTemplateColumns: datos.app.columnas} as CSSProperties;
  return <figure className={styles.mockup} data-content-interface={datos.app.id}>
    <div className={styles.frame} style={frame} aria-hidden="true">
      {zonas.map(zone => <div key={zone.id} className={styles.zone} style={{gridArea: zone.area}}
        data-zone={zone.id} data-highlight={zone.resaltada || undefined}>
        {zone.resaltada && <span className={styles.callout}>{`${zone.es} (${zone.en})`}</span>}
        {zone.grafico && datos.grafica ? <ChartView datos={datos.grafica} /> : zone.diagrama && datos.modelo ? <Model modelo={datos.modelo} /> : zone.previa && datos.vista ? <Preview vista={datos.vista} sinTipos={zone.sinTipos} /> : zone.cuadricula && datos.hoja ? <Grid hoja={datos.hoja} /> : <span className={styles.content} data-column={zone.columna || zone.tarjeta || undefined} data-card={zone.tarjeta}>
          {zone.prefijo && <span className={styles.prefix}>{zone.prefijo}</span>}
          {zone.boton?.inicio && button(zone.boton)}
          {Array.isArray(zone.valor)
            ? zone.valor.map((item, i) => <span key={i} className={styles.item} data-active={item === zone.activa || item === zone.elegido || undefined}
              data-off={zone.apagados?.includes(item) || undefined}>{item}</span>)
            : <span className={styles.value}>{zone.valor}</span>}
          {zone.boton && !zone.boton.inicio && button(zone.boton)}
        </span>}
      </div>)}
    </div>
    <ul className="sr-only">
      <li>{`Maqueta de ${datos.app.nombre}.`}</li>
      {zonas.map(zone => <li key={zone.id}>{describe(zone, datos)}</li>)}
    </ul>
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
