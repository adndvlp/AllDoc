# G8 · Excel · Pronósticos y análisis estadístico

Grupo reescrito · Node 22.24.0 · Base `69ca0df6` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/pronosticos-y-analisis-estadistico` indicó 6 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 6 fichas que ya existían; 2 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

«Analysis ToolPak y regresión» y «Pruebas de hipótesis» enseñaban dos conceptos cada una. §4 pide uno por ficha. La primera se queda con el complemento y la segunda, con la prueba de hipótesis, con sus ID y sus palabras de búsqueda. Nacen dos fichas: «Regresión lineal», en el orden 45, y «T.TEST», en el 65.

Tres títulos nombran ahora un solo concepto: «FORECAST.LINEAR y TREND» es «FORECAST.LINEAR», «Analysis ToolPak y regresión» es «Herramientas para análisis» y «Pruebas de hipótesis» es «Prueba de hipótesis». TREND sigue en una nota de la primera.

Las claves de los ejemplos son las mismas. Cambiaron sus títulos y sus datos. «Pronósticos y análisis estadístico» empieza ahora por qué es un pronóstico, con dos suposiciones distintas, y deja la recta a su ficha. «Prueba de hipótesis» cuenta el valor p con una potencia, que el lector puede seguir a mano, y deja T.TEST a la ficha nueva. `tests/excel-engine.test.ts` cuenta 135 ejemplos y no 133.

Los pasos del complemento se dibujan con tres maquetas nuevas, `excel-complementos`, `excel-analisis-de-datos` y `excel-regresion`, con su prueba en `tests/content-maquetas.test.mjs` y su línea en `specs/contenido/formato-v1.md`.

Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha. La del valor p se cotejó con el manual del NIST.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Pronósticos y análisis estadístico](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion.md) | pronóstico | `120` · `160` — La media de 100, 120 y 140, y 140 más 20. | 1–12 |
| [FORECAST.LINEAR](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-linear-y-trend.md) | pronóstico lineal | `55` — 25 + 5 × 6. Esa recta, de 20301 probadas aparte, es la de menor suma de distancias al cuadrado. | 1–12 |
| [Promedio móvil](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/promedio-movil.md) | promedio móvil | `40` · `50` · `60` · `70` — La hoja montada con celdas y cada media por separado. | 1–12 |
| [FORECAST.ETS](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-ets.md) | pronóstico con estacionalidad | cerca de `120` · `87.937063` — FORECAST.ETS da 120 en LibreOffice 24.2 con la misma hoja, porque el motor del curso no la tiene. La recta, en el motor. | 1–12 |
| [Regresión lineal](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion.md) | regresión lineal | `3` · `10` · `0.9375` — Las definiciones de pendiente, intersección y R² en un programa aparte. | 1–12 |
| [Herramientas para análisis](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/analysis-toolpak-y-regresion.md) | Herramientas para análisis | `3` · `10` · `0.9375` · `5` — SLOPE, INTERCEPT, RSQ y COUNT con las mismas celdas. | 1–12 |
| [Prueba de hipótesis](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/pruebas-de-hipotesis.md) | prueba de hipótesis | `0.00390625` — Una de las 256 respuestas posibles a ocho vasos. | 1–12 |
| [T.TEST](../../../content/analisis-de-datos/excel/pronosticos-y-analisis-estadistico/t-test.md) | prueba t | `0.017071681` — La distribución t integrada paso a paso en un programa aparte da 0.017072, y LibreOffice, lo mismo. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las ocho fichas resolvió las preguntas de «Comprueba» y los ejercicios, y rehízo unas 50 cuentas. Todas cuadran. No encontró problemas graves. Señaló nueve medios y unos veinticinco leves. Las correcciones que afectaban al lector:

- «T.TEST» decía que un valor p pequeño «dice que hay diferencia». Ahora dice que es una señal. También explica qué son las colas y avisa de no elegir 1 solo porque el número salga más pequeño.
- «Prueba de hipótesis» añade que no poder descartar la casualidad no demuestra que sea cierta, y que con cuatro vasos no se puede bajar de 0.05. Avisa de que la cuenta no sirve si falla alguno.
- «FORECAST.LINEAR» usaba «lo que quieres pronosticar» para dos cosas. Ahora distingue la posición de la lista de zumos. Dice además qué hacer en un Excel que usa la coma para los decimales, igual que «Regresión lineal» y «T.TEST».
- «Regresión lineal» ya no promete una regla exacta: habla de unos 3 minutos por kilómetro y recuerda que el pedido real puede tardar más o menos.
- «Herramientas para análisis» escribe en el texto los dos rangos, que antes solo estaban en el dibujo, y nombra Administrar antes de Ir.
- «FORECAST.ETS» dice qué columna elegir para el gráfico de líneas y qué hacer si solo tienes Excel para la web o el celular. Su ejemplo ya no habla del verano, que no cae en los mismos meses en todos los países.
- «Promedio móvil» explica mejor la ventana de cartón y por qué conviene tomar 7 números en los datos diarios.
- «Pronósticos y análisis estadístico» dice que, para comparar dos errores, no se mira el signo.

Queda una observación leve sin cambio: «Para recordar» de FORECAST.LINEAR ayuda a responder su ejercicio. Se mantiene, porque el ejercicio pide aplicarlo.

Estas correcciones se comprobaron de nuevo con la auditoría y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/pronosticos-y-analisis-estadistico` terminó con 8 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5687 archivos.
- Pasaron 93 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 5 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se hicieron además 111 comprobaciones: 80 fórmulas sueltas y 20 celdas de hojas montadas en el motor, y 11 cuentas aparte.
- Se dibujaron las 8 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla, hoja ni fórmula supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51615713738](https://github.com/adndvlp/AllDoc/actions/runs/51615713738). Terminó bien, con 668 pruebas superadas y ninguna fallida. Pasaron las 16 lecturas del grupo y sus 10 ejecuciones de práctica, a 390 × 844 y a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- El resultado de FORECAST.ETS. IronCalc no tiene esa función. LibreOffice 24.2 da 120 y 50 con la misma hoja, y la ficha dice «120 o un número muy parecido».
- Los pasos para activar Herramientas para análisis, los cuadros y el informe de Regresión. Los caminos se cotejaron con la ayuda de Microsoft y los números, con SLOPE, INTERCEPT y RSQ.
- Cuántos decimales caben en A2421 y en A2431.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/importacion-y-conexiones`.
