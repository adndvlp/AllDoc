# F3 · Matplotlib

Migración verificada · Node 26.13.1 · Base `327e95d`

- En [content/analisis-de-datos/matplotlib](../../../content/analisis-de-datos/matplotlib) hay 25 grupos, 131 fichas y 151 ejemplos. [Datos y fuentes](../../matplotlib.md).
- El ensayo `node --experimental-strip-types scripts/content/migrate.mjs --tool matplotlib --dry-run` comparó el contenido con la fuente anterior sin diferencias. El control de transferencia rechaza una página con huella modificada.
- En la activación se usó `npm run content:generate -- --transfer matplotlib`. La siguiente generación no cambió archivos. `node --experimental-strip-types scripts/prepare-matplotlib-notes.mjs --check` verificó la salida.
- `tests/ui/content-data-transition.spec.ts` comprobó la ida y la vuelta con el mismo perfil en Chromium. Se recuperaron la URL, el favorito y el reciente con el borrador de `python-matplotlib`. Se conservaron los ejemplos múltiples y las salidas gráficas.
- [Copia previa](../../archivo/matplotlib.md.gz) con SHA-256 del texto descomprimido `549687366c2ba4e982bf92ad3b5c00c04b0678495a1fff9334f629ce789da5d0`. Para volver usa el [procedimiento de reversión](README.md#reversión).
- La revisión con principiantes sigue abierta. Siguiente punto en la secuencia de F4 para [Seaborn](F3-seaborn.md).
