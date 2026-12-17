# F3 · SQLAlchemy

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/sqlalchemy](../../../content/analisis-de-datos/sqlalchemy) hay 36 grupos, 235 fichas y 235 ejemplos. [Datos y fuentes](../../sqlalchemy.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool sqlalchemy --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer sqlalchemy`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-sqlalchemy-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-sqlalchemy`. La práctica conserva los datos de ventas y las leyendas de resultado.
- [Copia previa](../../archivo/sqlalchemy.md.gz) con SHA-256 del texto descomprimido `dedc43f02dfc6c67bc5daefb2aba4c45f7c6b413bef2cd13646b7f41992ae15d`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [sqlite3](F3-sqlite3.md).
