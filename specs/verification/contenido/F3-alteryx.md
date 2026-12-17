# F3 · Alteryx

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/alteryx](../../../content/analisis-de-datos/alteryx) hay 37 grupos, 235 fichas y 235 ejemplos. [Datos y fuentes](../../alteryx.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool alteryx --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer alteryx`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-alteryx-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. La comprobación incluye los procedimientos y archivos del laboratorio.
- [Copia previa](../../archivo/alteryx.md.gz) con SHA-256 del texto descomprimido `1ab108f442d8f48a9f90e325d8066be8b5e708dafb4585fbaab363c8f3b9d77f`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Apache Spark (PySpark)](F3-pyspark.md).
