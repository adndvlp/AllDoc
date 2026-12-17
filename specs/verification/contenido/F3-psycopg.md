# F3 · psycopg

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/psycopg](../../../content/analisis-de-datos/psycopg) hay 25 grupos, 204 fichas y 205 ejemplos. [Datos y fuentes](../../psycopg.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool psycopg --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer psycopg`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-psycopg-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. Las comprobaciones incluyen la preparación de PostgreSQL y el laboratorio de Python.
- [Copia previa](../../archivo/psycopg.md.gz) con SHA-256 del texto descomprimido `cdcdd5b6aec41d8aa4383027ef51c25dcf22de616e4fb19b26571dc6d975a6c3`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [requests](F3-requests.md).
