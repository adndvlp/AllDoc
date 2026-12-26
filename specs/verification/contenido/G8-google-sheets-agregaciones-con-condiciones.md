# G8 · Google Sheets · Agregaciones con condiciones

Grupo reescrito · Node 22.24.0 · Base `3259374a` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/agregaciones-con-condiciones` indicó 7 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 7 fichas que ya existían; 3 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de siete fichas a diez. Son nuevas «SUMIF», «COUNTIF» y «Comodines». Las fichas «SUMIF y SUMIFS», «COUNTIF y COUNTIFS» y «Criterios con operadores y comodines» juntaban dos conceptos. Conservan su ID y su título, y enseñan ahora el segundo a partir del primero: varios criterios, y operadores.

Las siete que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Cambian dos ejemplos:

- «MINIFS y MAXIFS» escribía las dos funciones dentro de unas llaves. Las llaves se enseñan en «Arrays y expansión». Ahora son dos fórmulas, una en A1 y otra en A2, con los mismos resultados.
- «COUNTUNIQUEIFS» no se puede ejecutar en la práctica. Su ejemplo se hace en Papelería, el archivo del lector, sobre la hoja Clientela que creó en «COUNTUNIQUE».

«Criterios con operadores y comodines» añade un ejemplo, `limite`, con el límite en una celda. Es el caso en que hace falta el &.

En los ejemplos de Ventas, la ficha dice qué significan completed, cancelled, web y store la primera vez que aparecen, porque el lector no sabe inglés.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Agregaciones con condiciones](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/definicion.md) | agregación con condición | `2000` — 200 + 300 + 600 + 300 + 400 + 200 | 1–12 |
| [SUMIF](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/sumif.md) | función SUMIF | `280`, `120` y `200` — los recibos de cada persona; juntos, 600 | 1–12 |
| [SUMIF y SUMIFS](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/sumif-y-sumifs.md) | función SUMIFS | `1400` — 200 + 600 + 400 + 200 | 1–12 |
| [COUNTIF](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/countif.md) | función COUNTIF | `2` — los pedidos de las filas 5 y 9 | 1–12 |
| [COUNTIF y COUNTIFS](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/countif-y-countifs.md) | función COUNTIFS | `4` — los pedidos de las filas 2, 4, 7 y 8 | 1–12 |
| [AVERAGEIF y AVERAGEIFS](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/averageif-y-averageifs.md) | promedio con condición | `350` — 1400 ÷ 4 | 1–12 |
| [MINIFS y MAXIFS](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/minifs-y-maxifs.md) | extremo con condición | `200` y `600` — el menor y el mayor de los seis completados | 1–12 |
| [COUNTUNIQUEIFS](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/countuniqueifs.md) | función COUNTUNIQUEIFS | `3` — Ana, Luis y Eva; contado aparte, porque el motor no tiene la función | 1–12 |
| [Comodines](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/comodines.md) | comodín | `2` — Mouse y Monitor | 1–12 |
| [Criterios con operadores y comodines](../../../content/analisis-de-datos/google-sheets/agregaciones-con-condiciones/criterios-con-operadores-y-comodines.md) | criterio con operador | `5` — 300, 300, 300, 400 y 600<br>`3` — 120, 200 y 100; con 60 en E6, cinco | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la nota de «Comodines», que los daba por válidos en todas las funciones del grupo cuando la ayuda de Google solo los documenta en SUMIF y COUNTIF; la explicación del 0 de MINIFS, que no decía por qué el recuento también da 0; y el cartel de «Criterios con operadores y comodines», que no decía en qué unidad se mide.

## Verificación

- `npm run content:audit -- google-sheets/agregaciones-con-condiciones` terminó con 10 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5750 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 8 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 174 casos de control.
- Se dibujaron las 10 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 16 ejecuciones de práctica, se hizo en GitHub. La ejecución 51875305676, del commit `ac1e4cf7`, pasó completa: 1096 comprobaciones, sin fallos ni reintentos, con 377 fichas en celular y en laptop y las ocho prácticas de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las cuentas se ejecutaron en el motor de la práctica. `COUNTUNIQUEIFS` no existe en él: sus resultados se contaron aparte, a partir de la definición de la ayuda de Google. Queda por mirar en Google Sheets:

- El error `#DIV/0!` de `AVERAGEIF` cuando ninguna fila cumple. Lo da el motor; la ayuda de Google no lo menciona.
- El resultado 1300 de `SUMIF` con los rangos desplazados una fila. Lo da el motor.
- Los comodines en `SUMIFS` y `COUNTIFS`. La ayuda de Google los documenta en `SUMIF` y `COUNTIF`.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/funciones-logicas`.
