# G8 · Excel · Fórmulas reutilizables y matrices

Grupo reescrito · Node 22.24.0 · Base `36d0f1a9` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/formulas-reutilizables-y-matrices` indicó 7 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 7 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Los nombres en español, las versiones y los argumentos se cotejaron con las páginas oficiales de Microsoft. La de REDUCE cita solo Microsoft 365 y la ficha lo dice. El ejemplo de MAP sustituye al de BYROW con PRODUCT, porque el motor de la práctica no admite PRODUCT dentro de BYROW. Conserva la clave y los resultados 200 y 300, y ahora se puede ejecutar. El primer ejemplo pasó de `total*10%` a `total-total*10%` para que el nombre se use dos veces, que es lo que enseña la ficha. MAP y la fórmula matricial pasaron a ser prácticas de la web, así que el recorrido de ejemplos ejecutables de Excel sube de 130 a 132.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Fórmulas reutilizables y matrices](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/definicion.md) | fórmula reutilizable | `1890` — Los ocho importes suman 2100, y eso es lo que guarda total. En la última cuenta se multiplica antes de restar. El 10 % de 2100 es 210, y 2100 menos 210 son 1890. La suma está escrita una sola vez, aunque se usa dos. | 1–12 |
| [LET](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/let.md) | LET | `262.5` — 2100 entre 8 da 262.5, el importe medio de los ocho pedidos. Si entra un pedido nuevo en la tabla, cambian los dos datos y la división se actualiza sola. | 1–12 |
| [LAMBDA](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/lambda.md) | LAMBDA | `32` — El parámetro base recibe 200 y tasa recibe 16 %, que es 0.16. Su producto es 32. La cuenta solo pide el impuesto, así que no lo suma al importe. De momento la función vive en esta celda y así compruebas que está bien. El paso siguiente es ponerle un nombre, como explica la nota, para usarla con todos los importes sin copiar la cuenta. | 1–12 |
| [MAP y BYROW/BYCOL](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/map-y-byrow-bycol.md) | MAP | `200` · `300` — En la primera repetición, cantidad vale 2 y precio vale 100. Su producto es 200. En la segunda valen 1 y 300, y el producto es 300. MAP coloca los resultados en el mismo orden que los pedidos. | 1–12 |
| [REDUCE y SCAN](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/reduce-y-scan.md) | acumulador | `200` · `500` · `1100` — Con el primer pedido, acum vale 0 y valor vale 200, y su suma es 200. Con el segundo, 200 más 300 da 500. Con el tercero, 500 más 600 da 1100. Se pasa de 400 con el segundo pedido.¶Con los mismos argumentos, `=REDUCE(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))` da solo 1100, el último paso. | 1–12 |
| [Fórmulas matriciales clásicas](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/formulas-matriciales-clasicas.md) | fórmula matricial clásica | `500` — 2 por 100 da 200 y 1 por 300 da 300. Juntos suman 500. Las dos multiplicaciones se hacen dentro de la fórmula y no ocupan celdas. La imagen de este resultado es de un Excel actual, por eso la barra no muestra llaves. | 1–12 |
| [OFFSET e INDIRECT](../../../content/analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect.md) | OFFSET | `300` · `300` — OFFSET baja de I2 a I3. INDIRECT convierte el texto en la dirección de I3. Las dos muestran 300, el importe del pedido 102. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, las 15 fichas previas y las siete fichas recalculó a mano todas las cifras y no encontró ninguna que fallara. Resolvió las siete preguntas de «Comprueba» y los siete ejercicios. Señaló palabras y pasos que un principiante no seguiría, y las correcciones de esta entrega parten de esa lectura. Los importes de todos los pedidos ya no se llaman «lo vendido», porque incluyen uno cancelado y otro pendiente. La primera ficha muestra el nombre usado dos veces. LET usa el nombre pedidos en lugar de una letra suelta. LAMBDA avisa de cuándo pulsar Entrar y explica por qué conviene darle un nombre después de probarla. MAP distingue qué lee cada función, dice que BYROW y BYCOL reciben un solo rango y hacia dónde colocan sus resultados. SCAN muestra también el resultado de REDUCE y cuándo basta SUM. La fórmula matricial se distingue de una suma normal, explica las llaves la primera vez que aparecen y describe la tecla Mayús sin confundirla con las de dirección. OFFSET aclara que cuenta pasos y no números de fila.

## Verificación

- `npm run content:audit -- excel/formulas-reutilizables-y-matrices` terminó con 7 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 7 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 36 casos de control.
- Se dibujaron las 7 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51458611748](https://github.com/adndvlp/AllDoc/actions/runs/51458611748). Pasaron las 14 lecturas, 7 a 390 × 844 y 7 a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las 14 ejecuciones de práctica dieron el resultado de `_salidas.json`. La ejecución completa terminó con error por tres fichas de otros grupos, que se corrigieron aparte. Las capturas quedaron en su artefacto `fichas-celular-y-laptop`, sin repaso a la vista.

Quedan **sin verificación en la herramienta** estos gestos de Excel de escritorio, tomados de la documentación oficial: registrar IMPUESTO en el administrador de nombres y llamar a la función con él, confirmar con Ctrl + Mayús + Entrar en Excel 2019 o anterior, las llaves en la barra, el error de valor al pulsar solo Entrar y la fórmula que queda como texto si se teclean las llaves.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/ordenar-y-filtrar`.
