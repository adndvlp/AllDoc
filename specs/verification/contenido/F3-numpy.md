# F3 · NumPy

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/numpy](../../../content/analisis-de-datos/numpy) hay 31 grupos, 198 fichas y 198 ejemplos. [Datos y fuentes](../../numpy.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool numpy --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer numpy`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-numpy-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-numpy`. Los resultados de texto conservan la alineación y la etiqueta de versión.
- [Copia previa](../../archivo/numpy.md.gz) con SHA-256 del texto descomprimido `d92b9183a7abf6a74667da9aca1ca38eb267cca5edc54a037211b6fb7117e5b5`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [SciPy](F3-scipy.md).
