# F3 · Power BI

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/powerbi](../../../content/analisis-de-datos/powerbi) hay 40 grupos, 229 fichas y 229 ejemplos. [Datos y fuentes](../../powerbi.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool powerbi --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer powerbi`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-powerbi-notes.mjs --check` verificó la salida.
- `tests/ui/content-course-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente y se confirmó la ausencia de editor local. La vista de barras usa solo pedidos completados. La comparación incluye el laboratorio ZIP.
- [Copia previa](../../archivo/powerbi.md.gz) con SHA-256 del texto descomprimido `b437cbd301b9de749ac37fc332c0e554f205d7048975a3bd873e67d2bc3173a2`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Tableau](F3-tableau.md).
