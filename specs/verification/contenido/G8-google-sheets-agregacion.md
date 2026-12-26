# G8 · Google Sheets · Agregación

Grupo reescrito · Node 22.24.0 · Base `1897ffa9` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/agregacion` indicó 12 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 12 fichas que ya existían; 1 es nueva. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de doce fichas a trece. «PRODUCT» es nueva: la ficha «PRODUCT y SUMSQ» enseñaba dos funciones a la vez. Ahora multiplicar tiene su ficha, y la otra, que conserva su ID y su título, enseña la suma de cuadrados comparándola con el producto.

Las doce que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Cambian cuatro ejemplos:

- «MIN y MAX» y «PRODUCT y SUMSQ» escribían dos funciones dentro de unas llaves, `={MIN(…),MAX(…)}`. Las llaves se enseñan en «Arrays y expansión», mucho más adelante. Ahora son dos fórmulas, una en A1 y otra en A2, con los mismos resultados.
- «COUNTUNIQUE» y «AVERAGE.WEIGHTED» no se pueden ejecutar en la práctica. Sus ejemplos se hacen ahora en el archivo Papelería del lector, con una tabla pequeña y los pasos para escribirla. La segunda usaba también llaves.

«SUBTOTAL» se enseña con una fila ocultada a mano, porque los filtros llegan diez grupos después. No tenía ninguna fórmula; ahora tiene un ejemplo completo en Papelería.

«Agregación» añade un ejemplo, `seleccion`: el resumen que Google Sheets muestra abajo a la derecha al seleccionar números. Para dibujarlo hay una maqueta nueva, `google-sheets-resumen`, con su prueba y su línea en el formato.

«Rangos con nombre», del segundo grupo, cita esta ficha en su nota. Declara ahora `anticipa: [agregacion]`; su texto no cambia.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Agregación](../../../content/analisis-de-datos/google-sheets/agregacion/definicion.md) | agregación | `Suma: 2400` — Los ocho importes; promedio 300, mínimo 100, máximo 600 y 8 celdas<br>`2400` — 200 + 300 + 600 + 100 + 300 + 400 + 200 + 300 | 1–12 |
| [SUM](../../../content/analisis-de-datos/google-sheets/agregacion/sum.md) | función SUM | `13` — 2 + 1 + 2 + 1 + 3 + 2 + 1 + 1 | 1–12 |
| [AVERAGE](../../../content/analisis-de-datos/google-sheets/agregacion/average.md) | función AVERAGE | `300` — 2400 ÷ 8 | 1–12 |
| [COUNT](../../../content/analisis-de-datos/google-sheets/agregacion/count.md) | función COUNT | `8` — los pedidos 101 a 108 | 1–12 |
| [COUNTA](../../../content/analisis-de-datos/google-sheets/agregacion/counta.md) | función COUNTA | `5` — Ana, Luis, Marta, John y Diego | 1–12 |
| [COUNTBLANK](../../../content/analisis-de-datos/google-sheets/agregacion/countblank.md) | función COUNTBLANK | `1` — solo falta el correo de Diego | 1–12 |
| [COUNTUNIQUE](../../../content/analisis-de-datos/google-sheets/agregacion/countunique.md) | función COUNTUNIQUE | `4` — Ana, Luis, Marta y Eva; contado aparte, porque el motor no tiene la función | 1–12 |
| [MIN y MAX](../../../content/analisis-de-datos/google-sheets/agregacion/min-y-max.md) | valor extremo | `100` y `600` — el menor y el mayor de los ocho importes ordenados | 1–12 |
| [PRODUCT](../../../content/analisis-de-datos/google-sheets/agregacion/product.md) | función PRODUCT | `200` — 2 × 100 | 1–12 |
| [PRODUCT y SUMSQ](../../../content/analisis-de-datos/google-sheets/agregacion/product-y-sumsq.md) | suma de cuadrados | `24` y `29` — 2 × 3 × 4, y 4 + 9 + 16 | 1–12 |
| [SUMPRODUCT](../../../content/analisis-de-datos/google-sheets/agregacion/sumproduct.md) | función SUMPRODUCT | `2400` — cantidad por precio de los ocho pedidos | 1–12 |
| [AVERAGE.WEIGHTED](../../../content/analisis-de-datos/google-sheets/agregacion/average-weighted.md) | promedio ponderado | `166.6666667` — (100 × 2 + 300 × 1) ÷ 3; calculado aparte, porque el motor no tiene la función | 1–12 |
| [SUBTOTAL](../../../content/analisis-de-datos/google-sheets/agregacion/subtotal.md) | función SUBTOTAL | `2000` — 700 + 500 + 800, con la fila 4 oculta en LibreOffice | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la diferencia entre Recuento y Contar números, que la lista mostraba sin explicar; la pregunta de «AVERAGE», que hablaba de clientes cuando la cuenta es por pedido; el «Para recordar» de «COUNTBLANK», que no decía qué cambia al pasarse de filas; y cómo se hace clic con el botón derecho, que el curso no había usado todavía.

## Verificación

- `npm run content:audit -- google-sheets/agregacion` terminó con 13 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5747 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 10 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 151 casos de control.
- Se dibujaron las 13 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 20 ejecuciones de práctica, se hizo en GitHub. La ejecución 51872349537, del commit `3259374a`, pasó completa: 1060 comprobaciones, sin fallos ni reintentos, con 367 fichas en celular y en laptop y las diez prácticas de este grupo en los dos tamaños. Su primer intento se detuvo antes de abrir ninguna ficha, porque GitHub respondió con un error 503 al descargar un archivo de la práctica de Rust; se lanzó otra vez sin cambiar nada.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las cuentas se ejecutaron en el motor de la práctica. `COUNTUNIQUE` y `AVERAGE.WEIGHTED` no existen en él: sus resultados se calcularon aparte, a partir de la definición de la ayuda de Google. Las filas ocultas tampoco existen en la práctica: los cuatro resultados de «SUBTOTAL» se comprobaron en LibreOffice 24.2. Queda por mirar en Google Sheets:

- El aspecto del botón Suma y de su lista. La ayuda de Google da los nombres de los cálculos, sin una imagen.
- Con cuántos decimales se ve 500 ÷ 3. La ficha muestra 166.6666667.
- La posición de Ocultar fila en la lista del botón derecho, y la flecha que queda en su lugar.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/agregaciones-con-condiciones`.
