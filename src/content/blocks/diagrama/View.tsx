import type {Tree, validate} from './validate';
import styles from './styles.module.css';

type Datos = ReturnType<typeof validate>;

function Boxes({trees}: {trees: Tree[]}) {
  return <div className={styles.boxes}>{trees.map((tree, i) => <div key={i} className={styles.box}>
    <span className={styles.label}>{tree.rotulo}</span>
    {tree.hijos.length > 0 && <Boxes trees={tree.hijos} />}
  </div>)}</div>;
}

function Branches({trees}: {trees: Tree[]}) {
  return <ul className={styles.tree}>{trees.map((tree, i) => <li key={i}>
    <span className={styles.label}>{tree.rotulo}</span>
    {tree.hijos.length > 0 && <Branches trees={tree.hijos} />}
  </li>)}</ul>;
}

/** Diagrama dibujado con HTML: cajas anidadas, árbol con sangría o pasos unidos por flechas. */
export default function DiagramView({datos}: {datos: Datos}) {
  return <figure className={styles.diagram} data-content-diagram={datos.tipo}>
    {datos.tipo === 'contenedor' && <Boxes trees={datos.raices} />}
    {datos.tipo === 'arbol' && <Branches trees={datos.raices} />}
    {datos.tipo === 'flujo' && <ol className={styles.flow}>{datos.pasos.map((step, i) => <li key={i} className={styles.step}>
      {step.entradas.length > 0 && <span className={styles.arrow}>
        {step.entradas.map((edge, j) => <span key={j} className={styles.edge}>
          {step.entradas.length > 1 && <span>{edge.desde}: </span>}{edge.rotulo}
        </span>)}
        <span className={styles.glyph} aria-hidden="true" />
      </span>}
      <span className={styles.nodes}>{step.nodos.map((node, j) => <span key={j} className={styles.label}>{node.rotulo}</span>)}</span>
    </li>)}</ol>}
    {datos.relaciones.length > 0 && <ul className="sr-only">{datos.relaciones.map((text, i) => <li key={i}>{text}</li>)}</ul>}
    {/* La descripción es para quien no ve la maqueta: el texto de la ficha ya la explica a quien la ve. */}
    <figcaption className="sr-only">{datos.descripcion}</figcaption>
  </figure>;
}
