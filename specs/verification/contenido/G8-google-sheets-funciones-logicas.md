# G8 · Google Sheets · Funciones lógicas

Grupo reescrito · Node 22.24.0 · Base `ac1e4cf7` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/funciones-logicas` indicó 6 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 6 fichas que ya existían; 3 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de seis fichas a nueve. Son nuevas «AND», «OR» y «NOT». La ficha «AND OR NOT XOR» juntaba cuatro conceptos. Conserva su ID, su título y sus palabras de búsqueda, y enseña ahora XOR a partir de las otras tres, con una tabla que compara cómo contesta cada una.

Las seis que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Cambian dos ejemplos:

- «AND OR NOT XOR» comprobaba dos requisitos con `AND`. Esa fórmula es ahora el ejemplo de «AND», y el de esta ficha usa `XOR` con el mismo pedido.
- «TRUE y FALSE» añade un ejemplo, `tareas`, con TRUE y FALSE escritos en celdas. Se hace en Papelería, el archivo del lector.

Los nombres en español (SI, Y, O, NO, XO, SI.CONJUNTO, CAMBIAR) van entre paréntesis junto al inglés. Y, O y NO no se declaran como términos, porque coincidirían con palabras corrientes de cualquier ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Funciones lógicas](../../../content/analisis-de-datos/google-sheets/funciones-logicas/definicion.md) | función lógica | `Alto` — 600 llega a 500 | 1–12 |
| [IF](../../../content/analisis-de-datos/google-sheets/funciones-logicas/if.md) | función IF | `No venta` — H5 dice cancelled | 1–12 |
| [IFS](../../../content/analisis-de-datos/google-sheets/funciones-logicas/ifs.md) | función IFS | `Medio` — 200 no llega a 500 y sí a 200 | 1–12 |
| [SWITCH](../../../content/analisis-de-datos/google-sheets/funciones-logicas/switch.md) | función SWITCH | `Realizado` — H2 dice completed | 1–12 |
| [AND](../../../content/analisis-de-datos/google-sheets/funciones-logicas/and.md) | función AND | `TRUE` — completed y 200<br>`Sin cupón` — cancelled y 100 | 1–12 |
| [OR](../../../content/analisis-de-datos/google-sheets/funciones-logicas/or.md) | función OR | `TRUE` — store, pero 300 llega a 300 | 1–12 |
| [NOT](../../../content/analisis-de-datos/google-sheets/funciones-logicas/not.md) | función NOT | `TRUE` — lo contrario de FALSE, porque el pedido 104 no cumple | 1–12 |
| [AND OR NOT XOR](../../../content/analisis-de-datos/google-sheets/funciones-logicas/and-or-not-xor.md) | función XOR | `TRUE` — web, y 200 no llega a 300 | 1–12 |
| [TRUE y FALSE](../../../content/analisis-de-datos/google-sheets/funciones-logicas/true-y-false.md) | valor lógico | `FALSE` — lo contrario de TRUE<br>`lista, falta, lista` — TRUE, FALSE y TRUE de la columna hecha | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la comparación de «IFS», que era una máquina de naranjas con puertas que dejaban pasar las grandes y no las chicas, y ahora es una lista de premios; el error de «OR», que no decía qué da la fórmula corregida; y la comparación de «TRUE y FALSE», que repetía el interruptor de la ficha anterior para otra idea.

## Verificación

- `npm run content:audit -- google-sheets/funciones-logicas` terminó con 9 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5753 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 10 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 227 casos de control.
- Se dibujaron las 9 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 20 ejecuciones de práctica, se hizo en GitHub. La ejecución 51877952929, del commit `0a4a27ae`, pasó completa: 1134 comprobaciones, sin fallos ni reintentos, con 386 fichas en celular y en laptop y las 10 prácticas de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las cuentas se ejecutaron en el motor de la práctica. Queda por mirar en Google Sheets:

- El error `#VALUE!` de `IF` cuando la pregunta es un texto. Lo da el motor; la ayuda de Google lo documenta para `NOT`, no para `IF`.
- El error `#N/A` de `SWITCH` cuando ningún valor coincide y falta el resultado del final. Lo da el motor; la ayuda de Google no dice qué pasa.
- El FALSE de `=200<=Ventas!J2<=500`. Lo da el motor.

Lo que pasa al omitir el tercer argumento de `IF`, o al dar un texto a `AND` y `OR`, no se enseña: el motor y la ayuda de Google no coinciden.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/vacios-errores-y-diagnostico`.
