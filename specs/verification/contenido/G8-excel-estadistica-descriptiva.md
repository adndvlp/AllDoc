# G8 · Excel · Estadística descriptiva

Grupo reescrito · Node 22.24.0 · Base `5b3d8b6b` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/estadistica-descriptiva` indicó 8 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 8 fichas que ya existían; 3 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

«MEDIAN y MODE.SNGL», «STDEV.S y STDEV.P» y «PERCENTILE.INC y QUARTILE.INC» enseñaban dos conceptos cada una. §4 pide uno por ficha. Las tres se quedan con el primero, con sus ID y sus palabras de búsqueda. Nacen tres fichas: «MODE.SNGL», en el orden 25; «Muestra y población», en el 35; y «QUARTILE.INC», en el 55.

Cuatro títulos nombran ahora un solo concepto: «MEDIAN y MODE.SNGL» es «MEDIAN», «STDEV.S y STDEV.P» es «Desviación estándar», «VAR.S y VAR.P» es «Varianza» y «PERCENTILE.INC y QUARTILE.INC» es «PERCENTILE.INC». «RANK.EQ y RANK.AVG» conserva el suyo: enseña el puesto en una lista, y la segunda función solo cambia el resultado de los empates.

Las claves de los ejemplos son las mismas. Cambiaron sus títulos y algunas fórmulas. «Estadística descriptiva» mostraba la mediana, que tiene su propia ficha, y ahora describe los importes con la media, el menor y el mayor. «PERCENTILE.INC» pide el percentil 90 en lugar del tercer cuartil. «Detección de valores atípicos» devuelve los pedidos que se salen, con FILTER, en lugar de una lista de TRUE y FALSE. «CORREL» no tenía fórmula que ejecutar y ahora la tiene, así que `tests/excel-engine.test.ts` cuenta 133 ejemplos y no 132.

Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Estadística descriptiva](../../../content/analisis-de-datos/excel/estadistica-descriptiva/definicion.md) | estadística descriptiva | `262.5` · `100` · `600` — Los ocho importes de Sales. | 1–12 |
| [MEDIAN](../../../content/analisis-de-datos/excel/estadistica-descriptiva/median-y-mode-sngl.md) | mediana | `250` — Entre el cuarto y el quinto importe ordenados, 200 y 300. | 1–12 |
| [MODE.SNGL](../../../content/analisis-de-datos/excel/estadistica-descriptiva/moda.md) | moda | `300` — Tres pedidos de ocho. | 1–12 |
| [Desviación estándar](../../../content/analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p.md) | desviación estándar | `149.478259289` — Los cuatro pasos de la ficha con los ocho importes, en un programa aparte. | 1–12 |
| [Muestra y población](../../../content/analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion.md) | muestra y población | `10` · `8.164965809` — 200 entre 2 y entre 3, con su raíz. | 1–12 |
| [Varianza](../../../content/analisis-de-datos/excel/estadistica-descriptiva/var-s-y-var-p.md) | varianza | `100` · `10` · `10` — 200 entre 2, su raíz y STDEV.S. | 1–12 |
| [PERCENTILE.INC](../../../content/analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc.md) | percentil | `390` — 6.3 pasos: 300 + 0.3 × 300. | 1–12 |
| [QUARTILE.INC](../../../content/analisis-de-datos/excel/estadistica-descriptiva/cuartiles.md) | cuartil | `175` · `250` · `300` — 1.75, 3.5 y 5.25 pasos. | 1–12 |
| [CORREL](../../../content/analisis-de-datos/excel/estadistica-descriptiva/correl.md) | correlación | `-0.663643409` — La definición de la correlación con las ocho parejas, en un programa aparte. | 1–12 |
| [RANK.EQ y RANK.AVG](../../../content/analisis-de-datos/excel/estadistica-descriptiva/rank-eq-y-rank-avg.md) | puesto en una lista | `2` · `3` — Un importe mayor que 300, y la media de los lugares 2, 3 y 4. | 1–12 |
| [Detección de valores atípicos](../../../content/analisis-de-datos/excel/estadistica-descriptiva/deteccion-de-valores-atipicos.md) | detección de valores atípicos | `175` · `300` · `103` — Límites −12.5 y 487.5; solo el pedido 103 queda fuera. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las once fichas resolvió las preguntas de «Comprueba» y los ejercicios, y rehízo las cuentas. No encontró cifras equivocadas. Señaló dos problemas graves, los dos en «Detección de valores atípicos», unos quince medios y unos veinticinco leves.

Los dos graves venían de mezclar dos formas de contar los cuartiles:

- La ficha definía el rango intercuartílico como lo que mide la caja del gráfico y después lo calculaba con QUARTILE.INC, que con aquellos datos daba otros números. Ahora se define con QUARTILE.INC, una nota avisa de que el gráfico cuenta de otra manera y el dibujo usa once tiempos en los que las dos formas coinciden.
- El ejercicio admitía varias respuestas según el método. Ahora pide contar los pasos, como QUARTILE.INC, y comprobar los 2 minutos con esos mismos límites.

Las demás correcciones que afectaban al lector:

- «Desviación estándar» pone los cuatro pasos antes de la tabla y explica por qué sale 5 cuando la media de las distancias es 4.
- «MEDIAN» y «MODE.SNGL» dicen «imagina, sin tocar la hoja» en sus preguntas. «MEDIAN» explica mejor por qué el valor más alto no la mueve.
- «Muestra y población» dice cómo se elige una muestra. Su pregunta compara ahora 400 pedidos con 50 de esos mismos.
- «PERCENTILE.INC» explica los demás percentiles y qué pasa cuando el camino acaba entre dos números.
- «QUARTILE.INC» hace la cuenta entera de 175 y fija el método en el ejercicio.
- «CORREL» ya no da la razón a nadie: habla de esos ocho pedidos y avisa de que son pocos.
- «RANK.EQ y RANK.AVG» llama «lugar» a la fila en la lista ordenada y «puesto» a lo que dan las funciones.
- «Detección de valores atípicos» añade a FILTER el aviso para cuando no hay ninguno, escribe entera la fórmula de la nota y admite que un valor raro puede ser un error al escribir.
- «Estadística descriptiva» dejó de usar la palabra «dispersión», que ya nombra un gráfico.

Quedan dos observaciones leves sin cambio. No se explica qué abrevia AVG en RANK.AVG, porque AVG es también una función de SQL que se enseña más adelante. Solo la primera ficha enlaza «Referencias estructuradas», porque las demás van detrás de ella.

Estas correcciones se comprobaron de nuevo con la auditoría y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/estadistica-descriptiva` terminó con 11 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5685 archivos.
- Pasaron 92 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 11 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se hicieron además 135 comprobaciones: 112 fórmulas sueltas y 13 celdas de hojas montadas en el motor, y 10 cuentas aparte.
- Se dibujaron las 11 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla, hoja ni fórmula supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51610729149](https://github.com/adndvlp/AllDoc/actions/runs/51610729149). Terminó bien, con 642 pruebas superadas y ninguna fallida. Pasaron las 22 lecturas del grupo y sus 22 ejecuciones de práctica, a 390 × 844 y a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: cuántos decimales caben en A2311, en A2322 y en A2361; que la caja del gráfico cuente los cuartiles sin la mediana si no se cambia la opción, porque la ayuda de Microsoft describe las dos opciones; y el derrame de MODE.MULT, una celda por cada valor. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/pronosticos-y-analisis-estadistico`.
