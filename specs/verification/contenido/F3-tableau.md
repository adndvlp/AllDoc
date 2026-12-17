# F3 · Tableau

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/tableau](../../../content/analisis-de-datos/tableau) hay 32 grupos, 189 fichas y 189 ejemplos. [Datos y fuentes](../../tableau.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool tableau --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer tableau`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-tableau-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. La vista de barras incluye las ocho líneas del CSV. Se cotejó el laboratorio ZIP.
- [Copia previa](../../archivo/tableau.md.gz) con SHA-256 del texto descomprimido `393526d17cee642ded5342ee2e0c57d616ba9f4e6246f2634c1a954b64f55281`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Google Sheets](F3-google-sheets.md).
