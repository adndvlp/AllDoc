# G8 · Excel · Fechas y horas

Grupo completado · Node 26.13.1 · Base `9a647001` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/fechas-y-horas` indicó 10 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 10 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

La primera auditoría tras la reescritura detectó el uso de DATE antes de su definición. Se enseña al crear la primera fecha. La clave de TODAY se conserva y compara el día con la parte entera de NOW para que la prueba no dependa de la fecha de publicación. Se cotejaron los números de serie con días de calendario, las ventas con Sales, el tiempo en minutos y los límites con un caso del 31 de enero a mediodía. Los ejemplos de DATE y DATEVALUE conservan las claves 1 y 2.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Fechas y horas](../../../content/analisis-de-datos/excel/fechas-y-horas/definicion.md) | fecha calculable | `2/5/2026` — La práctica usa mes, día y año al mostrar fechas con barras. Por eso 2/5/2026 representa el 5 de febrero de 2026. La presentación de tu Excel puede variar con el idioma. | 1–12 |
| [TODAY y NOW](../../../content/analisis-de-datos/excel/fechas-y-horas/today-y-now.md) | TODAY | `TRUE` — La parte entera de la fecha con hora coincide con el día del mismo reloj. Por eso la comparación devuelve TRUE al recalcular la hoja, incluso en otro día. | 1–12 |
| [YEAR, MONTH y DAY](../../../content/analisis-de-datos/excel/fechas-y-horas/year-month-y-day.md) | YEAR | `2026` · `1` · `5` — El año es 2026, enero es el mes 1 y el día es 5. Se obtienen números separados que puedes comparar. La práctica usa A1, A11 y A21. | 1–12 |
| [DATE y DATEVALUE](../../../content/analisis-de-datos/excel/fechas-y-horas/date-y-datevalue.md) | DATEVALUE | `2/1/2026` — La práctica muestra primero el mes, luego el día y finalmente el año. El segundo mes y su primer día aparecen como 2/1/2026.<br>`46054` — La práctica presenta el número de serie 46054. Corresponde al 1 de febrero de 2026. Con `=DATE(2026,2,1)=DATEVALUE("2026-02-01")` se obtiene TRUE y se comprueba que ambas formas guardan el mismo día. | 1–12 |
| [EDATE y EOMONTH](../../../content/analisis-de-datos/excel/fechas-y-horas/edate-y-eomonth.md) | EDATE | `46058` · `46081` — El resultado de EDATE es 46058, el 5 de febrero. EOMONTH da 46081, el 28 de febrero. La práctica muestra los números de serie en A1 y A11. En Excel puedes verlos como fechas con el formato de número Fecha. | 1–12 |
| [DAYS y DATEDIF](../../../content/analisis-de-datos/excel/fechas-y-horas/days-y-datedif.md) | DAYS | `31` · `13` — En la primera cuenta se recorren los 31 días que separan el 5 de enero del 5 de febrero. En la segunda pasan doce meses hasta enero de 2026 y uno más hasta febrero. La práctica muestra 31 en A1 y 13 en A11. | 1–12 |
| [NETWORKDAYS y WORKDAY](../../../content/analisis-de-datos/excel/fechas-y-horas/networkdays-y-workday.md) | NETWORKDAYS | `5` · `46034` — Del lunes 5 al viernes 9 se cuentan cinco días de trabajo. Cinco jornadas después del lunes 5 es lunes 12 de enero de 2026, que tiene el número de serie 46034. En la web se usan A1 y A11. | 1–12 |
| [WEEKDAY y WEEKNUM](../../../content/analisis-de-datos/excel/fechas-y-horas/weekday-y-weeknum.md) | WEEKDAY | `1` · `2` — El lunes es el primer día según la regla elegida. El jueves 1 de enero ya pertenecía a la semana 1, por eso el lunes 5 está en la semana 2. En la práctica se leen en A1 y A11. | 1–12 |
| [TIME, HOUR y MINUTE](../../../content/analisis-de-datos/excel/fechas-y-horas/time-hour-y-minute.md) | TIME | `1.5` — La diferencia es 0.0625 de un día. Al multiplicarla por 24 se obtienen 1.5 horas. La parte 0.5 equivale a 30 minutos porque 0.5 por 60 es 30. | 1–12 |
| [Rangos de fechas](../../../content/analisis-de-datos/excel/fechas-y-horas/rangos-de-fechas.md) | rango de fechas | `500` — Las dos primeras filas de enero aportan 200 y 300. La tercera está cancelada. El resto corresponde a febrero. El resultado de enero es 500. | 1–12 |

## Lectura en frío

La revisión independiente con §3 y los requisitos resolvió las 20 preguntas. Se aclararon los pasos para escribir DATE, el significado de recalcular y el comportamiento del día cero. Se completaron las jornadas de la semana. La ficha de horas enlaza «Argumentos y funciones». El lector no ubicaba tSales. Se explicaron la hoja y la columna en la ficha de intervalos y se revisaron los dos grupos anteriores que usan referencias de tabla. En cinco fichas de Agregaciones condicionales se completó la indicación. Se verificaron los seis enlaces a «Referencias estructuradas» y las diez vistas adicionales. La auditoría del grupo anterior sigue limpia.

## Verificación

- `npm run content:audit -- excel/fechas-y-horas` terminó con 10 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 11 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 40 casos de control.
- Playwright recorrió las 10 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 20 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 22 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/busquedas-clasicas`.
