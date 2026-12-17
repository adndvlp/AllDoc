# F3 · httpx

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/httpx](../../../content/analisis-de-datos/httpx) hay 28 grupos, 158 fichas y 158 ejemplos. [Datos y fuentes](../../httpx.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool httpx --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer httpx`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-httpx-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-httpx`. Las llamadas asíncronas conservan el código mostrado y la adaptación de ejecución en el editor.
- [Copia previa](../../archivo/httpx.md.gz) con SHA-256 del texto descomprimido `680619caff78fbd4cd83add28e675f164939af0ab253d2a5cfcd095ca7a5bfb6`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [json](F3-json.md).
