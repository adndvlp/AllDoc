import {getConcept} from '@site/src/content/concepts';
import {ConceptNote} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import styles from '../SqlNotes/styles.module.css';

function DatabricksSetup() {
  return <details className={styles.more}>
    <summary>Preparar el laboratorio de Databricks</summary>
    <p>Los ejemplos se ejecutan en tu workspace de Databricks con Unity Catalog. Los resultados de las fichas son los esperados para los datos de ejemplo.</p>
    <ol>
      <li>Descarga <a href="/practice/databricks/databricks-laboratorio.zip" download>databricks-laboratorio.zip</a> y descomprímelo.</li>
      <li>En <code>preparar.sql</code>, sustituye <code>{'<catalogo>'}</code> por un catálogo de desarrollo donde puedas crear o usar un esquema exclusivo de práctica. Ejecuta las sentencias en SQL Editor con un SQL Warehouse compatible. El script crea <code>alldoc_lab</code> y repone las tablas <code>customers</code>, <code>orders</code>, <code>products</code> y <code>order_items</code>.</li>
      <li>Para PySpark, ejecuta <code>preparar-notebook.py</code> en un notebook con una sesión Spark. Sustituye <code>{'<catalogo>'}</code> por el mismo nombre. <code>spark.table('orders').count()</code> debe devolver 8.</li>
      <li>Para ejercicios con archivos, ejecuta <code>preparar-archivos.py</code> en ese notebook. Necesitas <code>CREATE VOLUME</code> si aún falta el volumen y <code>WRITE VOLUME</code> para escribir los CSV. El script reemplaza el directorio de práctica <code>orders_csv</code>.</li>
    </ol>
    <p>Los ejemplos de Lakeflow se ejecutan en un pipeline o en una tarea según la ficha. Para Lakebase usa una conexión PostgreSQL a la instancia de prueba.</p>
    <p><a href="https://docs.databricks.com/aws/en/compute/sql-warehouse/">SQL Warehouse</a> · <a href="https://docs.databricks.com/aws/en/volumes/">Volúmenes de Unity Catalog</a></p>
  </details>;
}

export function DatabricksCourseCard({note}: {note?: CourseNote}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha desconocida de Databricks');
  return <ConceptNote concept={{...metadata, ...note}} conceptId={note.id} kind="databricks" language="sql"
    controls={<DatabricksSetup />} formatText={inlineCode} />;
}
