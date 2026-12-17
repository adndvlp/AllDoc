# F3 · SciPy

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/scipy](../../../content/analisis-de-datos/scipy) hay 32 grupos, 178 fichas y 178 ejemplos. [Datos y fuentes](../../scipy.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool scipy --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer scipy`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-scipy-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-scipy`. Se preservaron términos de búsqueda repetidos en tres fichas heredadas. La plantilla normal rechaza duplicados.
- [Copia previa](../../archivo/scipy.md.gz) con SHA-256 del texto descomprimido `e587d01fefeed6c2bed54779eaf0d1f5423f718fd437c520de5773ede8954c05`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Matplotlib](F3-matplotlib.md).
