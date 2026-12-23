# G8 · Excel · Nulos, tipos y errores

Grupo completado · Node 26.13.1 · Base `480b0639` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/nulos-tipos-y-errores` indicó 8 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 8 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

La prueba de grupos registró 0 de 8. La prueba del motor detectó 126 ejemplos en vez de 125 al habilitar el segundo ejemplo del grupo como práctica. Se actualizó el recuento exacto en `tests/excel-engine.test.ts` y se verificaron ambas fórmulas nuevas. Los datos de Leo, Marta y las fechas se cotejaron con `static/practice/excel/datos.json`. Los controles incluyen una celda con espacio, el texto vacío, cero como dividendo, un error ajeno a IFNA y cambios de separador.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Nulos, tipos y errores](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/definicion.md) | dato ausente | `TRUE` — La celda de Leo no tiene contenido. ISBLANK devuelve TRUE, es decir, falta registrar el país. | 1–12 |
| [ISBLANK y texto vacío](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/isblank-y-texto-vacio.md) | ISBLANK | `TRUE` · `FALSE` — La primera respuesta es TRUE porque falta el país. La segunda es FALSE porque un texto de longitud cero sigue siendo texto. En la práctica web se leen en A1 y A11. | 1–12 |
| [ISNUMBER, ISTEXT e ISLOGICAL](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical.md) | ISNUMBER | `TRUE` · `TRUE` · `TRUE` — 200 es un número, C1 es texto y la comparación da TRUE, un valor lógico. Por eso las tres pruebas aciertan. En la web se ven en A1, A11 y A21. | 1–12 |
| [IFERROR](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/iferror.md) | IFERROR | `Sin base` — La división entre cero produce el error `#DIV/0!`. IFERROR lo sustituye por Sin base, sin inventar un coste por unidad. | 1–12 |
| [IFNA, ISNA e ISERROR](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/ifna-isna-e-iserror.md) | IFNA | `No encontrado` · `TRUE` — El primer caso produce el error que IFNA sabe sustituir. El segundo da TRUE porque `#DIV/0!` también es un error. La práctica usa A1 y A11. | 1–12 |
| [Errores frecuentes](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/errores-frecuentes.md) | error de fórmula | `#DIV/0!` — El divisor es 0. Ninguna cantidad multiplicada por 0 devuelve 5. Excel muestra `#DIV/0!` y conserva la fórmula para revisarla. | 1–12 |
| [VALUE y NUMBERVALUE](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/value-y-numbervalue.md) | función VALUE | `1200.5` — Mil doscientos más medio peso son 1200.5. La práctica usa punto decimal y omite el último cero porque no cambia la cantidad. | 1–12 |
| [TEXT](../../../content/analisis-de-datos/excel/nulos-tipos-y-errores/text.md) | TEXT | `2026-01` — El año aporta 2026. Enero es el mes 1, que ocupa dos lugares como 01. El guion queda entre ambas partes y la fecha de B2 permanece intacta. | 1–12 |

## Lectura en frío

El lector independiente resolvió las ocho comprobaciones y los ocho ejercicios con los datos visibles. Señaló dudas sobre A11 y A21, el comportamiento de ESBLANCO, el aviso Sin base, el código de cliente C1, los separadores de números y los códigos de error localizados. Se aclararon en sus fichas y se añadió una tabla de equivalencias basada en la documentación de Excel. Las 16 vistas se comprobaron de nuevo tras los ajustes.

## Verificación

- `npm run content:audit -- excel/nulos-tipos-y-errores` terminó con 8 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 68 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 8 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 37 casos de control.
- Playwright recorrió las 8 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 16 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 16 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/agregaciones-condicionales`.
