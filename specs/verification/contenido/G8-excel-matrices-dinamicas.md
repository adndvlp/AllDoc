# G8 · Excel · Matrices dinámicas

Grupo reescrito · Node 22.24.0 · Base `d774b983` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/matrices-dinamicas` indicó 11 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 11 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Los nombres en español, las versiones y los argumentos se cotejaron con las páginas oficiales de Microsoft. Las fichas de dos fórmulas o dos ejemplos se comprobaron con el derrame completo. El segundo ejemplo de VSTACK y HSTACK empieza en A1228 para que la primera lista pueda crecer sin chocar con él. La suma de condiciones en FILTER se escribe sin `>0`, porque la función conserva cualquier fila cuya cuenta no sea cero, como en el ejemplo oficial con `+`.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Matrices dinámicas](../../../content/analisis-de-datos/excel/matrices-dinamicas/definicion.md) | matriz dinámica | `completed` · `cancelled` · `pending` — Los tres estados se muestran en el orden en que aparecen por primera vez. Hay seis pedidos completados y el texto completed aparece una sola vez en la lista. En la web el resultado ocupa A1:A3. | 1–12 |
| [Derrame y operador #](../../../content/analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador.md) | operador de rango derramado | `completed` · `cancelled` · `pending` · `3` — La primera fórmula ocupa A1:A3 y la segunda cuenta esas tres filas. Las celdas A4:A10 se dejan libres para que el resultado pueda crecer. | 1–12 |
| [UNIQUE](../../../content/analisis-de-datos/excel/matrices-dinamicas/unique.md) | UNIQUE | `C1` · `C2` · `C3` · `C4` — De los ocho pedidos surgen cuatro clientes. Aparecen en el orden de su primera compra dentro de la tabla. La práctica muestra la lista en A1:A4. | 1–12 |
| [FILTER](../../../content/analisis-de-datos/excel/matrices-dinamicas/filter.md) | FILTER | `103` — El estado de la tercera fila de datos es el único que coincide con cancelled. FILTER toma de esa misma fila el número 103. La lista tiene una sola entrada. | 1–12 |
| [FILTER con varias condiciones](../../../content/analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones.md) | FILTER con varias condiciones | `102` · `104` — En el 102 y el 104 aciertan las dos pruebas y 1 por 1 da 1. El 103 llega al importe, pero está cancelado, y 0 por 1 da 0. Con el 107 pasa lo mismo porque está pendiente. Los demás están completados y se quedan por debajo de 300, así que 1 por 0 da 0. | 1–12 |
| [SORT y SORTBY](../../../content/analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby.md) | SORT | `103` · `102` · `104` · `107` · `101` · `106` · `105` · `108` — El 103 va primero con 600. Siguen 102, 104 y 107 con 300. Los pedidos 101 y 106 valen 200. Los de 100 son 105 y 108. El número crece dentro de cada conjunto, aunque el importe disminuye de un conjunto al siguiente. | 1–12 |
| [SEQUENCE y RANDARRAY](../../../content/analisis-de-datos/excel/matrices-dinamicas/sequence-y-randarray.md) | SEQUENCE | `10` · `12` · `14` · `16` — La lista contiene el valor inicial y tres aumentos. El 16 es la cuarta etiqueta. Una suma más daría una quinta etiqueta que no pediste. | 1–12 |
| [TAKE y DROP](../../../content/analisis-de-datos/excel/matrices-dinamicas/take-y-drop.md) | TAKE | `103` · `102` — La lista ordenada comienza por 103, 102, 104 y 107. El recorte conserva solo 103 y 102. Los otros dos pedidos de 300 quedan fuera porque ya se completaron las dos plazas. | 1–12 |
| [CHOOSECOLS y CHOOSEROWS](../../../content/analisis-de-datos/excel/matrices-dinamicas/choosecols-y-chooserows.md) | CHOOSECOLS | `101 · 200` · `102 · 300` — La primera posición aporta 101 y 102. La novena aporta 200 y 300. Se conservan juntas las dos cifras de cada pedido. El resultado ocupa dos filas y dos columnas. | 1–12 |
| [VSTACK y HSTACK](../../../content/analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack.md) | VSTACK | `Ana` · `Luis` · `Marta` · `Leo` — Cada rango aporta dos filas, así que la lista ocupa cuatro. El orden es el de los argumentos, primero Ana y Luis y después Marta y Leo. Si corriges un nombre en Customers, también cambia aquí.<br>`C1 · Ana` · `C2 · Luis` — Cada rango aporta una columna, así que el resultado tiene dos. Los dos empiezan en la fila 2 y por eso cada código queda junto a su nombre. | 1–12 |
| [TOCOL, TOROW y TRANSPOSE](../../../content/analisis-de-datos/excel/matrices-dinamicas/tocol-torow-y-transpose.md) | TOCOL | `2` · `100` · `1` · `300` · `2 · 1` · `100 · 300` — TOCOL lee entera la fila del pedido 101 y después la del 102. Por eso alterna cantidad y precio. TRANSPOSE mantiene un bloque con los mismos cuatro números. Su primera columna, 2 y 100, era la fila del 101. La segunda, 1 y 300, era la del 102. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, las 14 fichas previas y las once fichas publicadas no encontró datos que contradijeran sus tablas. Resolvió las once preguntas de «Comprueba» y siete ejercicios sin dudas. En los de Derrame, UNIQUE, SORT y VSTACK faltaba una explicación o un dato. Las correcciones de esta entrega parten de esa lectura. El ejercicio de Derrame pedía una función dentro de otra y ahora practica el signo `#` en dos celdas. UNIQUE explica qué hacen FALSE y TRUE y su ejercicio nombra la tabla tLeads. SORT indica sus argumentos y su orden predeterminado. SEQUENCE ya no invita a escribir 10 y 2 en celdas distintas y aclara cómo se llena un bloque. FILTER con varias condiciones explica que TRUE vale 1 y FALSE vale 0 y muestra la cuenta de cada pedido. TAKE describe dónde va la lista de SORTBY y la coma. VSTACK dice que una parte puede ser un texto entre comillas. TOCOL explica el 0 de su segundo argumento. Se avisa de que C1 a C4 son códigos de cliente y no direcciones de celda.

## Verificación

- `npm run content:audit -- excel/matrices-dinamicas` terminó con 11 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 12 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 37 casos de control.
- Se dibujaron las 11 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51458611748](https://github.com/adndvlp/AllDoc/actions/runs/51458611748). Pasaron las 22 lecturas, 11 a 390 × 844 y 11 a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las 24 ejecuciones de práctica dieron el resultado de `_salidas.json`. La ejecución completa terminó con error por tres fichas de otros grupos, que se corrigieron aparte. Las capturas quedaron en su artefacto `fichas-celular-y-laptop`, sin repaso a la vista.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/formulas-reutilizables-y-matrices`.
