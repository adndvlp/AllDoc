# F3 · dbt

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/dbt](../../../content/analisis-de-datos/dbt) hay 25 grupos, 189 fichas y 189 ejemplos. [Datos y fuentes](../../dbt.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool dbt --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer dbt`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-dbt-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. Se comprobó el proyecto para PostgreSQL. El selector de navegación distingue la tecnología de los enlaces a dbt.
- [Copia previa](../../archivo/dbt.md.gz) con SHA-256 del texto descomprimido `aee6fbafd7d490fdf89ef771130f092baebaf97026bfae58d42516d831eba823`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Alteryx](F3-alteryx.md).
