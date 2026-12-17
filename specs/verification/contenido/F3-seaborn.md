# F3 · Seaborn

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/seaborn](../../../content/analisis-de-datos/seaborn) hay 24 grupos, 163 fichas y 163 ejemplos. [Datos y fuentes](../../seaborn.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool seaborn --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer seaborn`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-seaborn-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-seaborn`. La práctica conserva las sucursales y la salida gráfica.
- [Copia previa](../../archivo/seaborn.md.gz) con SHA-256 del texto descomprimido `6a58d68868a41f4a4963c1e2fff8599c01e6208256d0a05183c5a2239a8e890b`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [SQLAlchemy](F3-sqlalchemy.md).
