# F3 · Pandas

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/pandas](../../../content/analisis-de-datos/pandas) hay 33 grupos, 224 fichas y 224 ejemplos. [Datos y fuentes](../../pandas.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool pandas --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer pandas`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-pandas-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-pandas-comercio`. Las 224 fichas del temario comparten el entorno de comercio. La página adicional de DataFrame conserva su URL, su lugar y su borrador de productos.
- [Copia previa](../../archivo/pandas.md.gz) con SHA-256 del texto descomprimido `9f9fb6858a613df53a8514c001867df91bdcad0d0357ed88c2ef0e61287839af`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [openpyxl](F3-openpyxl.md).
