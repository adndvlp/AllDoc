# G8 · Google Sheets · Búsqueda y referencia

Grupo reescrito · Node 22.24.0 · Base `3c19eb95` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/busqueda-y-referencia` indicó 12 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 12 fichas que ya existían; 4 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de doce fichas a dieciséis. Son nuevas:

- «MATCH», que «MATCH y XMATCH» e «INDEX y MATCH» daban por sabida.
- «Coincidencia aproximada», sobre cómo buscar en una lista de tramos. Hace falta antes de «LOOKUP», que siempre busca así.
- «OFFSET» y «ROW y COLUMN». Cada una compartía ficha con otras funciones.

Las doce que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Donde una ficha juntaba dos conceptos, enseña el más avanzado y se apoya en la nueva para el otro. Cambian estos ejemplos, porque escribían varios valores entre llaves, algo que el curso no ha enseñado todavía:

- «MATCH y XMATCH», «OFFSET e INDIRECT» y «ROW COLUMN ROWS COLUMNS» hacían dos preguntas en una sola fórmula. Ahora son dos fórmulas, una por celda, con los mismos resultados.
- «HLOOKUP»: la meta de febrero se busca ahora en una tabla que escribe quien lee, y sigue dando 120. El ejemplo que se puede probar busca la columna precio en Productos y da 300.
- «LOOKUP y coincidencia aproximada»: el ejemplo busca el último pedido de agosto y da 104. La clasificación de 350 en Bajo, Medio o Alto pasa al ejercicio y sigue dando Medio.

En «COUNTA», del grupo de agregación, se corrige una frase del error frecuente. Decía que un espacio suelto podía venir de tocar la barra espaciadora; la ayuda de `TRIM` dice que Google Sheets recorta los espacios de lo que se escribe en una celda. Ahora dice que puede llegar con una lista copiada de otro programa.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Búsqueda y referencia](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/definicion.md) | búsqueda en una tabla | `Luis` — el cliente 2 está en la fila 3, y su nombre es Luis | 1–12 |
| [VLOOKUP](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/vlookup.md) | función VLOOKUP | `300` — P2 está en la fila 3 y su precio, en la cuarta columna | 1–12 |
| [HLOOKUP](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/hlookup.md) | función HLOOKUP | `120` — Feb está en C1 y su meta, una fila más abajo<br>`300` — precio está en D1 y la tercera fila del rango es la del Monitor | 1–12 |
| [XLOOKUP](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/xlookup.md) | función XLOOKUP | `No existe` — no hay ningún cliente 99 | 1–12 |
| [INDEX](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/index.md) | función INDEX | `Monitor` — segunda fila y primera columna de B2:D5 | 1–12 |
| [MATCH](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/match.md) | función MATCH | `4` — John es el cuarto nombre de B2:B6 | 1–12 |
| [MATCH y XMATCH](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/match-y-xmatch.md) | función XMATCH | `3` y `3` — P3 es el tercer código | 1–12 |
| [INDEX y MATCH](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/index-y-match.md) | búsqueda por posición | `Spain` — MATCH da 3 y el tercer país es Spain | 1–12 |
| [Coincidencia aproximada](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/coincidencia-aproximada.md) | coincidencia aproximada | `30` — 350 está entre 200 y 500 | 1–12 |
| [LOOKUP y coincidencia aproximada](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/lookup-y-coincidencia-aproximada.md) | función LOOKUP | `104` — la última fecha hasta el 31 de agosto es el 6 | 1–12 |
| [CHOOSE](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/choose.md) | función CHOOSE | `Media` — la segunda opción | 1–12 |
| [OFFSET](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/offset.md) | función OFFSET | `600` — dos filas debajo de J2 está J4 | 1–12 |
| [OFFSET e INDIRECT](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/offset-e-indirect.md) | función INDIRECT | `300` y `300` — las dos llegan a J3 | 1–12 |
| [ROW y COLUMN](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/row-y-column.md) | posición en la hoja | `5` y `10` — fila 5 y décima letra | 1–12 |
| [ROW COLUMN ROWS COLUMNS](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/row-column-rows-columns.md) | tamaño de un rango | `8` y `10` — de la fila 2 a la 9 y de la A a la J | 1–12 |
| [ADDRESS](../../../content/analisis-de-datos/google-sheets/busqueda-y-referencia/address.md) | función ADDRESS | `J2` — fila 2 y décima letra | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la comparación de «MATCH», que hablaba de una fila de personas y se confundía con las filas de la hoja; el ejercicio de «MATCH», que ahora busca dos canciones escritas en la hoja; una frase de «OFFSET» que adelantaba la respuesta de su ejercicio; y la hoja del ejemplo de «OFFSET», demasiado ancha para un celular, que queda con una columna menos.

## Verificación

- `npm run content:audit -- google-sheets/busqueda-y-referencia` terminó con 16 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5763 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 15 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 196 casos de control.
- Se dibujaron las 16 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 30 ejecuciones de práctica, se hizo en GitHub. La ejecución 51904831128, del commit `fdb7ea49`, pasó completa: 1248 comprobaciones, sin fallos ni reintentos, con 417 fichas en celular y en laptop y las 15 prácticas de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las búsquedas y los errores se ejecutaron en el motor de la práctica. Queda por mirar en Google Sheets:

- El `#VALUE!` de `XLOOKUP` cuando los dos rangos tienen distinto tamaño. Lo da el motor.
- El `#REF!` de `INDIRECT` cuando faltan las comillas y la celda guarda un número. Lo da el motor.
- Que la referencia normal se corrige sola al insertar una fila encima y el texto de `INDIRECT` se queda igual.
- Que la numeración con `ROW` se corrige al eliminar una fila entera.

No se enseña aquello en lo que el motor y la ayuda de Google no coinciden. Con un número que no señala ninguna opción, `CHOOSE` da `#NUM!` según la ayuda y `#VALUE!` en el motor: la ficha dice solo que da un error. Con una fila que no existe, `HLOOKUP` da `#VALUE!` según la ayuda y `#REF!` en el motor: la ficha no lo menciona.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/texto`.
