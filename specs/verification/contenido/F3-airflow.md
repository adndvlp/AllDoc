# F3 · Apache Airflow

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/airflow](../../../content/analisis-de-datos/airflow) hay 34 grupos, 200 fichas y 200 ejemplos. [Datos y fuentes](../../airflow.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool airflow --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer airflow`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-airflow-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. La prueba altera un ejemplo en una copia y comprueba que el DAG del ZIP recibe el cambio.
- [Copia previa](../../archivo/airflow.md.gz) con SHA-256 del texto descomprimido `089d53374966f5c5116118367c623eb44cbef73066c671b315d61167e642d8d8`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Databricks](F3-databricks.md).
