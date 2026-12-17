# F3 · mysql-connector-python

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/mysql-connector-python](../../../content/analisis-de-datos/mysql-connector-python) hay 23 grupos, 142 fichas y 142 ejemplos. [Datos y fuentes](../../mysql-connector-python.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool mysql-connector-python --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer mysql-connector-python`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-mysql-connector-python-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. Las descargas de SQL y Python y la preparación de MySQL continúan en la ficha.
- [Copia previa](../../archivo/mysql-connector-python.md.gz) con SHA-256 del texto descomprimido `c57a5d5bd20989f7ecd7afded73584ea9150a89d51f0fe7792484a882287b426`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [psycopg](F3-psycopg.md).
