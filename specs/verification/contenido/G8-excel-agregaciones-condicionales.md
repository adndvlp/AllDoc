# G8 · Excel · Agregaciones condicionales

Grupo completado · Node 26.13.1 · Base `ee99d52a` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/agregaciones-condicionales` indicó 9 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 9 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Las tablas de entrada enlazan las columnas originales de Sales y Leads en `excel-ventas@1`. Las sumas se cotejaron por pedido. 1200 completados más 600 cancelados y 300 pendientes dan 2100. Los completados de internet y tienda aportan 800 y 400. Los dos ejemplos de criterios conservan sus claves y se cuentan las filas de correo repetidas. La validación detectó el uso de «caracteres» en una ficha anterior de ISBLANK antes de su definición. Se aclaró la solución y se verificó también esa página en ambos tamaños.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Agregaciones condicionales](../../../content/analisis-de-datos/excel/agregaciones-condicionales/definicion.md) | agregación condicional | `1200` — Los seis importes elegidos suman 200 + 300 + 300 + 100 + 200 + 100 = 1200. La venta de 600 y la de 300 pendiente siguen en la tabla. | 1–12 |
| [SUMIF](../../../content/analisis-de-datos/excel/agregaciones-condicionales/sumif.md) | SUMIF | `1400` — Las cinco filas por internet dan 200 + 600 + 300 + 200 + 100 = 1400. Incluso el pedido cancelado de 600 cuenta porque solo se mira el canal. | 1–12 |
| [SUMIFS](../../../content/analisis-de-datos/excel/agregaciones-condicionales/sumifs.md) | SUMIFS | `800` — Los cuatro importes suman 200 + 300 + 200 + 100 = 800. El pedido por internet de 600 tiene estado cancelled (cancelado) y queda fuera. El estado pending significa pendiente y Store indica una tienda. | 1–12 |
| [COUNTIF](../../../content/analisis-de-datos/excel/agregaciones-condicionales/countif.md) | COUNTIF | `1` — Solo el pedido 103 lleva ese estado. La respuesta es 1, aunque su importe sea 600. | 1–12 |
| [COUNTIFS](../../../content/analisis-de-datos/excel/agregaciones-condicionales/countifs.md) | COUNTIFS | `4` — Hay cinco pedidos por internet. El 103 está cancelado y quedan cuatro completados. Cada uno genera un recibo. | 1–12 |
| [AVERAGEIF y AVERAGEIFS](../../../content/analisis-de-datos/excel/agregaciones-condicionales/averageif-y-averageifs.md) | AVERAGEIF | `200` — La suma es 300 + 100 = 400. Se divide entre los dos pedidos que aportaron esas cantidades. La media es 200. | 1–12 |
| [MINIFS y MAXIFS](../../../content/analisis-de-datos/excel/agregaciones-condicionales/minifs-y-maxifs.md) | MINIFS | `100` · `300` — Al comparar 200, 300, 300, 100, 200 y 100, el menor es 100 y el mayor es 300. Que se repitan no altera los extremos. La práctica usa A1 y A11. | 1–12 |
| [Criterios, operadores y comodines](../../../content/analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines.md) | comodín | `4` — Tres pedidos de 300 y uno de 600 alcanzan el mínimo. Se cuentan cuatro filas.<br>`3` — Hay tres filas que empiezan por ana. Aunque la misma dirección se repite, COUNTIF cuenta cada celda que coincide. | 1–12 |
| [SUMPRODUCT](../../../content/analisis-de-datos/excel/agregaciones-condicionales/sumproduct.md) | SUMPRODUCT | `2100` — Las ocho multiplicaciones dan 200, 300, 600, 300, 100, 200, 300 y 100. Al reunirlas obtienes 2100. Se incluyeron todos los estados. | 1–12 |

## Lectura en frío

Una lectura independiente con los requisitos publicados y §3 resolvió las 18 preguntas y reprodujo los pasos. Detectó que editar la tabla en las preguntas hipotéticas cambiaba los resultados de tres ejercicios. Se aclaró el uso de los datos originales, la posición del rango de suma, el tamaño de los rangos y el significado de carácter, promedio y error de valor. Se añadió una aplicación correcta de AVERAGEIF antes de mostrar el fallo por división entre cero.

## Verificación

- `npm run content:audit -- excel/agregaciones-condicionales` terminó con 9 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 68 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 10 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 26 casos de control.
- Playwright recorrió las 9 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 18 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 20 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/funciones-de-texto`.
