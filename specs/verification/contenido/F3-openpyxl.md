# F3 · openpyxl

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/openpyxl](../../../content/analisis-de-datos/openpyxl) hay 27 grupos, 172 fichas y 172 ejemplos. [Datos y fuentes](../../openpyxl.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool openpyxl --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer openpyxl`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-openpyxl-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-openpyxl`. Se conservan el libro de ventas y la separación de la sesión de pandas.
- [Copia previa](../../archivo/openpyxl.md.gz) con SHA-256 del texto descomprimido `c9b8fb847768653f407071609c312ec683305dbf65c1552c679e0e4c2e618379`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [NumPy](F3-numpy.md).
