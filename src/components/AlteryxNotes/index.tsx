import {getConcept} from '@site/src/content/concepts';
import {ConceptNote} from '../ConceptNote';
import {inlineCode, type CourseNote} from '../PythonCourseNote';
import styles from '../SqlNotes/styles.module.css';

export function CourseSetup() {
  return <details className={styles.more}>
    <summary>Preparar los datos de Alteryx</summary>
    <p>Los pasos se siguen en Alteryx Designer Desktop para Windows, con los nombres de las herramientas en inglés. Cada ficha indica cuándo hace falta Server, Alteryx One o algún complemento. Las salidas que ves en AllDoc son los resultados esperados.</p>
    <ol>
      <li>Descarga y descomprime <a href="/practice/alteryx/alteryx-laboratorio.zip" download>alteryx-laboratorio.zip</a>.</li>
      <li>Crea una rama con <strong>Input Data</strong> por cada CSV que use la ficha. Selecciona UTF-8, coma como delimitador y la primera fila como encabezados.</li>
      <li>Consulta <code>preparar-datos.md</code> para asignar tipos con <strong>Select</strong>, convertir <code>__NULL__</code> en un nulo y generar los datos adicionales con <strong>Generate Rows</strong>.</li>
    </ol>
    <p><a href="https://help.alteryx.com/designer/current/en/tools/in-out-tools/input-data-tool.html">Configurar Input Data</a> · <a href="https://help.alteryx.com/designer/current/en/file-types-support/file-format-options.html">Opciones de los archivos CSV</a></p>
  </details>;
}

export function AlteryxCourseCard({note}: {note?: CourseNote}) {
  const metadata = note && getConcept(note.id);
  if (!note || !metadata) throw new Error('Ficha desconocida de Alteryx');
  return <ConceptNote concept={{...metadata, ...note}} conceptId={note.id} kind="alteryx" language="text"
    controls={<CourseSetup />} formatText={inlineCode} />;
}
