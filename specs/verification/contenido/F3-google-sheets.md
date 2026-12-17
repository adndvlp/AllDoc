# F3 · Google Sheets

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/google-sheets](../../../content/analisis-de-datos/google-sheets) hay 37 grupos, 265 fichas y 265 ejemplos. [Datos y fuentes](../../google-sheets.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool google-sheets --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer google-sheets`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-google-sheets-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `google-sheets-ironcalc`. La práctica conserva el libro de Sheets y la celda editada, separados de Excel.
- [Copia previa](../../archivo/google-sheets.md.gz) con SHA-256 del texto descomprimido `0274adac69f7806c7083a2bbf0d02da4007f65fa336b93f1361036e871adfc9a`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Power Query](F3-power-query.md).
