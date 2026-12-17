# F3 · json

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/json](../../../content/analisis-de-datos/json) hay 15 grupos, 90 fichas y 90 ejemplos. [Datos y fuentes](../../json.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool json --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer json`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-json-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-json`. Los ejemplos conservan la lectura del archivo de pedidos.
- [Copia previa](../../archivo/json.md.gz) con SHA-256 del texto descomprimido `9b1c37089b0cb85557cc19177374029609ebe30dafb80344bc51a36d81663bde`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [R](F3-r.md).
