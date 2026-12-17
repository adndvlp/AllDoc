# F3 · R

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/r](../../../content/analisis-de-datos/r) hay 47 grupos, 213 fichas y 213 ejemplos. [Datos y fuentes](../../r.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool r --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer r`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-r-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `r-webr`. La página canónica mantiene el acceso desde Lenguajes y la descarga de datos para R.
- [Copia previa](../../archivo/r.md.gz) con SHA-256 del texto descomprimido `aa4a4a47a1e0131e6cde708fe3f4b16df3c3caa3f9298347ad5f100592975bcc`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 en [lenguajes compilados](F4.md).
