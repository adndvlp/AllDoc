# G8 · Excel · XLOOKUP y XMATCH

Grupo completado · Node 26.13.1 · Base `ca308d84` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/xlookup-y-xmatch` indicó 6 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 6 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

El ejemplo de dos criterios usa marcas visibles en A1:A8 y la consulta en A11. Así se puede inspeccionar el quinto acierto y reproducir el pedido 105 en el motor, que devolvía `#N/A` al pasar el producto directamente a la consulta. El control de prácticas falló primero con 128 variantes y pasó con 129. Se verificaron además los cambios a C4 y C3 con P3 y la solución de Eva con la posición en otra celda. Se acortaron los encabezados de las marcas para eliminar 27 píxeles de desplazamiento en celular y se repitió la prueba visual.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [XLOOKUP y XMATCH](../../../content/analisis-de-datos/excel/xlookup-y-xmatch/definicion.md) | XLOOKUP | `Luis` — C2 está en segundo lugar entre los códigos. El segundo nombre de la tabla es Luis. Las dos columnas empiezan en la misma fila. | 1–12 |
| [Búsqueda en cualquier dirección](../../../content/analisis-de-datos/excel/xlookup-y-xmatch/busqueda-en-cualquier-direccion.md) | búsqueda inversa | `P3` — Cable ocupa el tercer lugar de los nombres. XLOOKUP toma la tercera posición de los códigos y devuelve P3. | 1–12 |
| [Valor si no se encuentra](../../../content/analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra.md) | valor si no se encuentra | `No existe` — La columna de códigos termina en P3 y ninguna entrada coincide con P9. XLOOKUP devuelve el texto elegido, No existe. | 1–12 |
| [Primera o última coincidencia](../../../content/analisis-de-datos/excel/xlookup-y-xmatch/primera-o-ultima-coincidencia.md) | sentido de búsqueda | `106` — Desde el final pasas por 108 y 107. El 106 es el primer pedido de C1 que encuentras en esa dirección. | 1–12 |
| [Múltiples criterios](../../../content/analisis-de-datos/excel/xlookup-y-xmatch/multiples-criterios.md) | búsqueda con varios criterios | `0` · `0` · `0` · `0` · `1` · `0` · `0` · `0` · `105` — A1:A8 muestra ocho marcas. Solo A5 contiene 1, de modo que la segunda fórmula devuelve en A11 el quinto pedido de la lista, 105. La fila del 102 acierta el cliente pero falla en el producto. | 1–12 |
| [XMATCH](../../../content/analisis-de-datos/excel/xlookup-y-xmatch/xmatch.md) | XMATCH | `3` — C1 ocupa el primer lugar y C2 el segundo. La coincidencia C3 queda en el tercero. La fila de la hoja es la 4 porque la fila de encabezados se excluye. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los enlaces previos y las seis fichas publicadas identificó los pasos y resolvió las doce preguntas. Se aclaró por qué el código `"C2"` lleva comillas y cómo escribir `"P9"`. Se separó la consulta hacia la izquierda del recorrido desde abajo. Se indicó que al escribir solo en A1 se rellenan las siete posiciones siguientes. Se incorporó la solución de dos celdas para Eva, que da la posición 5 y el código C5. Se revisó también el uso de «búsqueda inversa» en el grupo anterior.

## Verificación

- `npm run content:audit -- excel/xlookup-y-xmatch` terminó con 6 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 6 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 20 casos de control.
- Playwright recorrió las 6 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 12 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 12 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/matrices-dinamicas`.
