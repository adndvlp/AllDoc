# F3 · Databricks

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/databricks](../../../content/analisis-de-datos/databricks) hay 27 grupos, 231 fichas y 231 ejemplos. [Datos y fuentes](../../databricks.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool databricks --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer databricks`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-databricks-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. La prueba altera el ejemplo de ingesta en una copia y coteja el archivo incluido en el ZIP.
- [Copia previa](../../archivo/databricks.md.gz) con SHA-256 del texto descomprimido `1cdeecbb04ca5a0eefce64240f155b7d17ef9907f4a11cb7d4d3bc84338e6ec1`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Snowflake](F3-snowflake.md).
