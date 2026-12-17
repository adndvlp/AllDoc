# F3 · Power Query

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/power-query](../../../content/analisis-de-datos/power-query) hay 39 grupos, 179 fichas y 179 ejemplos. [Datos y fuentes](../../power-query.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool power-query --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer power-query`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-power-query-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. La comparación incluye las consultas M y el archivo de datos.
- [Copia previa](../../archivo/power-query.md.gz) con SHA-256 del texto descomprimido `d9574c423b7e328ec96280b8b98f3a80543ee62ba73eae3a20b1db06d4da969e`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [dbt](F3-dbt.md).
