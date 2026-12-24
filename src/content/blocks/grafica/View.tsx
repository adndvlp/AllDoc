import type {validate} from './validate';
import {ANCHO, dibujar, numero, partes, porciento, type Forma, type Grafico, type Marca} from './dibujo';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;

function BarView({datos}: {datos: Extract<Datos, {bars: unknown}>}) {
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

// Cada serie lleva una forma además de su color, para distinguirla sin verlo.
function Punto({x, y, forma}: {x: number; y: number; forma: Forma}) {
  if (forma === 'cuadrado') return <rect className={styles.dot} x={x - 4} y={y - 4} width="8" height="8" />;
  if (forma === 'rombo') return <path className={styles.dot} d={`M${x} ${y - 5.5}l5.5 5.5l-5.5 5.5l-5.5 -5.5Z`} />;
  if (forma === 'aspa') return <path className={styles.cross} d={`M${x - 4.5} ${y - 4.5}l9 9m0 -9l-9 9`} />;
  return <circle className={styles.dot} cx={x} cy={y} r="4.5" />;
}

function Dibujo({mark}: {mark: Marca}) {
  switch (mark.k) {
    case 'barra': return <rect className={styles.fill} data-series={mark.serie} x={mark.x} y={mark.y} width={mark.w} height={mark.h} />;
    case 'trazo': return <path className={styles[mark.estilo]} data-series={mark.serie} d={mark.d} />;
    case 'punto': return <g data-series={mark.serie}><Punto {...mark} /></g>;
    case 'numero': return <g className={styles.badge}><circle cx={mark.x} cy={mark.y} r="8.5" /><text x={mark.x} y={mark.y + 4} textAnchor="middle">{mark.n}</text></g>;
    case 'texto': return <text className={styles[mark.rol]} x={mark.x} y={mark.y} textAnchor={mark.ancla}
      transform={mark.giro ? `rotate(-90 ${mark.x} ${mark.y})` : undefined}>{mark.texto}</text>;
  }
}

/** Las mismas cifras del dibujo, en una tabla para quien no lo ve. */
function tabla(g: Grafico): {columnas: string[]; filas: string[][]} {
  if (g.tipo === 'dispersion') return {columnas: [g.ejes.horizontal ?? 'X', g.ejes.vertical ?? 'Y'], filas: g.puntos.map(point => point.map(numero))};
  if (g.tipo === 'cascada') return {columnas: ['Paso', 'Valor', 'Empieza en cero'], filas: g.pasos.map(step => [step.nombre, numero(step.valor), step.total ? 'sí' : 'no'])};
  if (g.tipo === 'caja') return {columnas: ['Lista', 'Bigote de abajo', 'Borde inferior', 'Mediana', 'Media', 'Borde superior', 'Bigote de arriba', 'Valores atípicos'],
    filas: g.cajas.map((box, i) => [g.categorias[i], ...[box.bigotes[0], box.q1, box.mediana, box.media, box.q3, box.bigotes[1]].map(numero), box.atipicos.map(numero).join(', ') || 'ninguno'])};
  const shares = (serie: number) => g.tipo === 'pareto' || g.tipo === 'combinado' && 'porcentaje' in g && g.porcentaje ? serie === 1 : 'porcentaje' in g && g.porcentaje;
  return {columnas: [g.tipo === 'histograma' ? 'Intervalo' : 'Categoría', ...g.series.map(serie => serie.nombre)],
    filas: g.categorias.map((name, i) => [name, ...g.series.map((serie, j) => serie.valores[i] === null ? 'sin dato' : shares(j) ? porciento(serie.valores[i]) : numero(serie.valores[i]))])};
}

function Chart({datos}: {datos: Grafico}) {
  const {alto, marcas, leyenda} = dibujar(datos), {columnas, filas} = tabla(datos);
  const mark = (part: string) => datos.partes.includes(part) && <span className={styles.number}>{datos.partes.indexOf(part) + 1}</span>;
  return <figure className={styles.figure} data-content-chart={datos.tipo}>
    <div className={styles.sheet} aria-hidden="true">
      <p className={styles.title}>{mark('titulo')}{datos.titulo}</p>
      {datos.botones.length > 0 && <p className={styles.fields}>{datos.botones.map(name => <span key={name}>{name}</span>)}</p>}
      <svg viewBox={`0 0 ${ANCHO} ${alto}`}>{marcas.map((item, i) => <Dibujo key={i} mark={item} />)}</svg>
      {leyenda.length > 0 && <p className={styles.legend}>{mark('leyenda')}{leyenda.map(item => <span key={item.nombre}>
        <svg viewBox="0 0 24 12" width="24" height="12" data-series={item.serie}>
          {item.forma === 'color' ? <rect className={styles.key} x="6" width="12" height="12" />
            : <><path className={styles.linea} data-series={item.serie} d="M0 6h24" /><Punto x={12} y={6} forma={item.forma} /></>}
        </svg>{item.nombre}</span>)}</p>}
    </div>
    {datos.partes.length > 0 && <ol className={styles.parts}>{datos.partes.map(part => <li key={part}>{`${partes[part][0]} (${partes[part][1]})`}</li>)}</ol>}
    <table className="sr-only">
      <caption>{datos.titulo}</caption>
      <thead><tr>{columnas.map(name => <th scope="col" key={name}>{name}</th>)}</tr></thead>
      <tbody>{filas.map((row, i) => <tr key={i}>{row.map((cell, j) => j ? <td key={j}>{cell}</td> : <th scope="row" key={j}>{cell}</th>)}</tr>)}</tbody>
    </table>
    {/* La descripción es para quien no ve el gráfico: el texto de la ficha ya lo explica a quien lo ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}

export default function ChartView({datos}: {datos: Datos}) {
  return 'bars' in datos ? <BarView datos={datos} /> : <Chart datos={datos} />;
}
