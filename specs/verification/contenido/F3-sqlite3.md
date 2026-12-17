# F3 · sqlite3

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/sqlite3](../../../content/analisis-de-datos/sqlite3) hay 21 grupos, 133 fichas y 133 ejemplos. [Datos y fuentes](../../sqlite3.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool sqlite3 --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer sqlite3`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-sqlite3-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-sqlite3`. La práctica conserva la base de datos de la biblioteca Python y su borrador independiente de SQL.
- [Copia previa](../../archivo/sqlite3.md.gz) con SHA-256 del texto descomprimido `71a27d600718973a9bdf2546a827ad16a0bbee36e3649b7efd8ad886d462e23c`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [mysql-connector-python](F3-mysql-connector-python.md).
