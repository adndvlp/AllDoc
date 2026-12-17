# F3 · Apache Spark (PySpark)

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/pyspark](../../../content/analisis-de-datos/pyspark) hay 42 grupos, 222 fichas y 222 ejemplos. [Datos y fuentes](../../pyspark.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool pyspark --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer pyspark`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-pyspark-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. El laboratorio de PySpark continúa disponible para descarga.
- [Copia previa](../../archivo/pyspark.md.gz) con SHA-256 del texto descomprimido `2dd1c57864e6cfb00439ccbc565725812e8cd98e75bf199ea09e56ea56da149e`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Apache Airflow](F3-airflow.md).
