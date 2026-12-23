# G8 · Excel · Funciones lógicas

Grupo completado · Node 26.13.1 · Base `ee3e36d2` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/funciones-logicas` indicó 7 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 7 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

La prueba de grupos registrados falló inicialmente con 0 de 7. Ahora coteja por tecnología la cantidad y el contrato de cada grupo en `tests/fixtures/content/grupos-g8.json`. Las pruebas de la plantilla pendiente eligen una ficha que aún la usa. Los importes y estados se cotejaron con `static/practice/excel/datos.json`. Entre los controles figuran la igualdad al límite, dos pruebas verdaderas en distinto orden, un estado desconocido y la posición cero.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Funciones lógicas](../../../content/analisis-de-datos/excel/funciones-logicas/definicion.md) | condición | `No cumple` — Los 500 logrados quedan por debajo de 600. La comparación da FALSE e IF elige el segundo mensaje. | 1–12 |
| [IF](../../../content/analisis-de-datos/excel/funciones-logicas/if.md) | IF | `Bajo` — La prueba `200>=300` da FALSE. Excel toma el tercer argumento y muestra Bajo sin las comillas. | 1–12 |
| [AND](../../../content/analisis-de-datos/excel/funciones-logicas/and.md) | AND | `TRUE` — La primera comparación reconoce el estado y la segunda admite el importe exacto de 200. Ambas dan TRUE. | 1–12 |
| [OR y NOT](../../../content/analisis-de-datos/excel/funciones-logicas/or-y-not.md) | OR | `TRUE` · `TRUE` — OR da TRUE porque coincide el primer estado. En la segunda fórmula, comparar pending con completed da FALSE y NOT lo invierte. En la web verás ambas respuestas en A1 y A11. | 1–12 |
| [IF anidado e IFS](../../../content/analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs.md) | IF anidado | `Medio` — La primera comparación falla. La segunda se cumple porque el importe es exactamente 200, así que IFS devuelve Medio. | 1–12 |
| [SWITCH](../../../content/analisis-de-datos/excel/funciones-logicas/switch.md) | SWITCH | `Cerrado` — El contenido de G2 coincide con el primer texto de la lista. El resultado es Cerrado y la celda G2 sigue diciendo completed. | 1–12 |
| [CHOOSE](../../../content/analisis-de-datos/excel/funciones-logicas/choose.md) | CHOOSE | `Q2` — El segundo texto de la lista es Q2, el trimestre de abril a junio. El número que fija la posición queda fuera del recuento. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, las fichas enlazadas y el grupo con las respuestas plegadas resolvió las siete comprobaciones. Detectó la falta de los valores de E7 e I6 en dos ejercicios y de los límites en el de AND. Se incluyeron los datos en cada pregunta, se aclaró la escritura de IF, se tradujeron los encabezados y se movió la tabla de canales al ejercicio de SWITCH. Se verificaron por separado las dos líneas de OR y NOT en la página y los importes de Sales. Las cuatro unidades dan envío gratuito y el valor 100 corresponde a Bajo.

## Verificación

- `npm run content:audit -- excel/funciones-logicas` terminó con 7 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 68 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 7 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 24 casos de control.
- Playwright recorrió las 7 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 14 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 14 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/nulos-tipos-y-errores`.
