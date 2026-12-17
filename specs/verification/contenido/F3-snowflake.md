# F3 · Snowflake

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/snowflake](../../../content/analisis-de-datos/snowflake) hay 40 grupos, 231 fichas y 231 ejemplos. [Datos y fuentes](../../snowflake.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool snowflake --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer snowflake`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-snowflake-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. Los procedimientos y el laboratorio se consultan sin abrir un motor local.
- [Copia previa](../../archivo/snowflake.md.gz) con SHA-256 del texto descomprimido `be295a97a2ede0282df3739ed562b270aee74ec25b1d0a67acbbd6ea5f268fbc`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Pandas](F3-pandas.md).
