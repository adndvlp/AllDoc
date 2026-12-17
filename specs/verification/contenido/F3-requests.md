# F3 · requests

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/requests](../../../content/analisis-de-datos/requests) hay 19 grupos, 127 fichas y 127 ejemplos. [Datos y fuentes](../../requests.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool requests --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer requests`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-requests-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-requests`. Se mantuvieron las solicitudes simuladas y la descarga para el servidor de práctica local.
- [Copia previa](../../archivo/requests.md.gz) con SHA-256 del texto descomprimido `b9a7f0e1d5df9d1ac33395dbdbf06af5ed290228baa335e7585417bf71b3a25a`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [httpx](F3-httpx.md).
