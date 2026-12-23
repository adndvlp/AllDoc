# G8 · Excel · Búsquedas clásicas

Grupo completado · Node 26.13.1 · Base `773d31c2` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/busquedas-clasicas` indicó 8 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 8 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

HLOOKUP y la búsqueda aproximada conservan las metas de 600 y 650 y los límites de 0, 100 y 500. Ahora admiten práctica directa con constantes de dos filas o dos columnas. Se verificó el fallo de recuento con 126 variantes antes de incorporar las dos nuevas y se dejó en 128 el valor exacto de `tests/excel-engine.test.ts`. Los productos y clientes se cotejaron con sus tablas. Se aclaró el error de referencia en «Errores frecuentes», se corrigió el enlace oficial de esa ficha y se repitieron sus dos vistas y la auditoría del grupo anterior.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Búsquedas clásicas](../../../content/analisis-de-datos/excel/busquedas-clasicas/definicion.md) | búsqueda en tabla | `300` — P2 está en la segunda fila del rango. Al leer la cuarta columna de esa fila obtienes 300. Se devuelve el precio y el código de la tabla se mantiene. | 1–12 |
| [VLOOKUP](../../../content/analisis-de-datos/excel/busquedas-clasicas/vlookup.md) | VLOOKUP | `Marta` — El código C3 aparece en A4. Al recorrer esa fila hasta la segunda columna llegas a B4 y recuperas Marta. | 1–12 |
| [HLOOKUP](../../../content/analisis-de-datos/excel/busquedas-clasicas/hlookup.md) | HLOOKUP | `650` — Feb está en la segunda columna. En la fila 2 de esa misma columna hay 650. Las llaves permiten llevar todos los datos en una sola fórmula. | 1–12 |
| [Coincidencia aproximada](../../../content/analisis-de-datos/excel/busquedas-clasicas/coincidencia-aproximada.md) | coincidencia aproximada | `0.05` — Se alcanzan 0 y 100, pero todavía no 500. La segunda fila aporta 0.05, el 5 %. Multiplicar 300 por 0.05 daría una comisión de 15 pesos. | 1–12 |
| [MATCH](../../../content/analisis-de-datos/excel/busquedas-clasicas/match.md) | MATCH | `3` — P3 se encuentra en la fila 4 de la hoja. Como la lista empieza en la fila 2, ese código ocupa la posición 3. | 1–12 |
| [INDEX](../../../content/analisis-de-datos/excel/busquedas-clasicas/index.md) | INDEX | `Monitor` — La segunda celda de B2:B4 es B3. Su contenido es Monitor. La palabra que ves es el valor encontrado. | 1–12 |
| [INDEX y MATCH](../../../content/analisis-de-datos/excel/busquedas-clasicas/index-y-match.md) | INDEX y MATCH | `P2` — MATCH devuelve 2. INDEX toma entonces el segundo código de A2:A4, que es P2. La columna de códigos puede estar a la izquierda de los nombres. | 1–12 |
| [Búsqueda bidimensional](../../../content/analisis-de-datos/excel/busquedas-clasicas/busqueda-bidimensional.md) | búsqueda bidimensional | `300` — La primera búsqueda devuelve 2 y la segunda 4. La segunda fila de datos es la 3 de la hoja. La cuarta columna es D. D3 contiene el precio 300. | 1–12 |

## Lectura en frío

La lectura con §3 y los requisitos publicados resolvió los 16 apartados sin errores de cálculo. Se precisaron los bordes de A2:D4, la hoja donde se busca con MATCH y la dependencia de la columna de códigos en el cruce de dos posiciones. Para nombres y separadores en español se dieron fórmulas con rangos de celdas que evitan editar las llaves. Las 16 vistas se volvieron a comprobar.

## Verificación

- `npm run content:audit -- excel/busquedas-clasicas` terminó con 8 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 8 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 25 casos de control.
- Playwright recorrió las 8 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 16 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 16 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/xlookup-y-xmatch`.
