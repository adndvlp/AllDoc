# F3 · Excel

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/excel](../../../content/analisis-de-datos/excel) hay 37 grupos, 259 fichas y 265 ejemplos. [Datos y fuentes](../../excel.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool excel --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer excel`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-excel-notes.mjs --check` verificó la salida.
- `tests/ui/content-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `excel-ironcalc`. La vista resalta ocho importes. La hoja recupera Scratch!B2 con 42 y SUM calcula 2100.
- [Copia previa](../../archivo/excel.md.gz) con SHA-256 del texto descomprimido `dedce6b45577760dc81be533c122a3f8f69d5cb1c0318e204bd1dc2a9df22ef9`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Power BI](F3-powerbi.md).
