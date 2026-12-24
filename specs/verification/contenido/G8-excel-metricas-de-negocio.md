# G8 · Excel · Métricas de negocio

Grupo reescrito · Node 22.24.0 · Base `d22641ac` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/metricas-de-negocio` indicó 10 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 10 fichas que ya existían; 2 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

«Acumulado y comparación con anterior» enseñaba dos cálculos y «Conversión y retención», otros dos. §4 pide un concepto por ficha. La primera se queda con el total acumulado y la segunda, con la retención, con sus ID y sus palabras de búsqueda. Nacen dos fichas: «Comparar con la fila anterior», en el orden 45, y «Conversión», en el 85.

Cuatro títulos nombran ahora un solo concepto: «Volumen y ticket promedio» es «Ticket promedio», «Acumulado y comparación con anterior» es «Acumulado», «Conversión y retención» es «Retención» y «Margen y rentabilidad» es «Margen bruto». El volumen de pedidos se explica como la otra parte de la división.

Las claves de los ejemplos son las mismas. Cambiaron títulos de ejemplo y algunos datos. Las cifras salen de Sales, Targets y Customers siempre que el libro las tiene. «Comparar con la fila anterior», «Acumulado», «Conversión» y «Retención» necesitan una lista que el libro no guarda: el lector la escribe en una hoja nueva y la borra al acabar, con los pasos a la vista. No se escribe junto a la tabla de Targets, porque se ampliaría. El margen usa un coste inventado, y la ficha lo dice.

Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Métricas de negocio](../../../content/analisis-de-datos/excel/metricas-de-negocio/definicion.md) | métrica | `1200` — Los importes de los seis pedidos completed de Sales. | 1–12 |
| [Ticket promedio](../../../content/analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio.md) | ticket promedio | `200` — 1200 entre los seis pedidos completed. | 1–12 |
| [Porcentaje y ratio](../../../content/analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio.md) | ratio | `0.125`, que se ve 13 % y 12.5 % con un decimal — 1 pedido cancelled entre 8. | 1–12 |
| [Crecimiento y variación](../../../content/analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion.md) | variación absoluta y porcentual | `200` · `0.4` — 700 − 500 y 700 ÷ 500 − 1, con C2 y C3 de Targets. | 1–12 |
| [Comparar con la fila anterior](../../../content/analisis-de-datos/excel/metricas-de-negocio/comparar-con-la-fila-anterior.md) | comparar con la fila anterior | 200, −50, 150, 100 y 200 — La tabla del paso 1 montada en el motor con la fórmula copiada de C3 a C7. | 1–12 |
| [Cumplimiento de meta](../../../content/analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta.md) | cumplimiento de meta | `1.076923077`, que se ve 108 % · `50` — 700 ÷ 650 y 700 − 650, con la fila 3 de Targets. | 1–12 |
| [Clientes únicos](../../../content/analisis-de-datos/excel/metricas-de-negocio/clientes-unicos.md) | clientes únicos | `3` — C1, C2 y C3 en los pedidos completed. | 1–12 |
| [Media ponderada](../../../content/analisis-de-datos/excel/metricas-de-negocio/media-ponderada.md) | media ponderada | `123.529411765` — 2100 entre 17 unidades, con los ocho pedidos de Sales. | 1–12 |
| [Acumulado](../../../content/analisis-de-datos/excel/metricas-de-negocio/acumulado-y-comparacion-con-anterior.md) | total acumulado | 500, 1200, 1850, 2650, 3550 y 4650 — La tabla del paso 1 montada en el motor con la fórmula copiada de C2 a C7. | 1–12 |
| [Conversión](../../../content/analisis-de-datos/excel/metricas-de-negocio/tasa-de-conversion.md) | tasa de conversión | 20 %, 25 % y 5 % — La tabla del paso 1 montada en el motor con sus tres fórmulas. | 1–12 |
| [Retención](../../../content/analisis-de-datos/excel/metricas-de-negocio/conversion-y-retencion.md) | retención | TRUE, TRUE, TRUE, FALSE y 75 % — La tabla del paso 1 montada en el motor con sus cinco fórmulas. | 1–12 |
| [Margen bruto](../../../content/analisis-de-datos/excel/metricas-de-negocio/margen-y-rentabilidad.md) | margen bruto | `0.3` — (500 − 350) ÷ 500. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las doce fichas resolvió las 24 preguntas de «Comprueba» y los ejercicios. Todas las respuestas coincidieron con las publicadas y no encontró cuentas mal hechas. Señaló un problema grave, doce medios y diecisiete leves. Se corrigieron todos menos dos, que se explican al final.

«Margen bruto» daba por hecho que A2271 seguía seleccionada al pulsar el botón %. Al pulsar Entrar la selección baja una celda, así que el 0.3 se habría quedado igual. Ahora la ficha pide volver a seleccionarla. Las que muestran la fórmula en la barra dicen también que hay que volver a la celda.

Las demás correcciones que afectaban al lector:

- «Porcentaje y ratio» avisa de que un porcentaje que compara con un punto de partida sí puede pasar del 100 %, y «Cumplimiento de meta» explica por qué el suyo pasa.
- Todas las fórmulas de los pasos dicen cuándo pulsar Entrar, y «Métricas de negocio» recuerda cómo llegar a A2171.
- «Clientes únicos» explica cómo se escribe «distinto de vacío» y señala en la tabla qué filas son de cada mes.
- «Acumulado» pregunta por el mes que falta en una foto de la hoja, para que haya que restar.
- «Conversión» dice «una parte mayor» y «una parte menor» donde «más» y «menos» se podían leer de dos maneras.
- «Retención» explica qué sujetan los $ y pregunta por los socios que se fueron del grupo del principio.
- «Cumplimiento de meta» pide el cumplimiento de los dos meses juntos, que no es la media de los dos.
- «Margen bruto» toma los ingresos de Targets y dice qué precio da el 30 %.
- Cinco fichas enlazan las anteriores que necesitan: referencias relativas, referencias absolutas, «Crecimiento y variación» y «Porcentaje y ratio».

Quedan dos observaciones sin cambio. «Comparar con la fila anterior» y «Acumulado» usan la misma lista de ventas, porque cada ejemplo se puede hacer sin el otro. «Ticket promedio» conserva la expresión «volumen de pedidos», porque es una de sus palabras de búsqueda.

Estas correcciones se comprobaron de nuevo con la auditoría y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/metricas-de-negocio` terminó con 12 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5682 archivos.
- Pasaron 92 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 8 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se hicieron además 153 comprobaciones: 111 fórmulas sueltas y 38 celdas de hojas montadas en el motor, y 4 cuentas aparte.
- Se dibujaron las 12 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla, hoja ni fórmula supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51607474030](https://github.com/adndvlp/AllDoc/actions/runs/51607474030). Terminó bien, con 598 pruebas superadas y ninguna fallida. Pasaron las 24 lecturas del grupo y sus 16 ejecuciones de práctica, a 390 × 844 y a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: el botón % y el de aumentar decimales, con su nombre al dejar el ratón encima; que 0.125 se vea como 13% al pulsar %, porque el motor de la práctica lo escribe 12% y se siguió la regla de redondeo de Excel; cuántos decimales caben en A2221 y en A2241; arrastrar el controlador de relleno; añadir y borrar una hoja; y el triángulo verde de «Acumulado», que sí describe la ayuda de Microsoft. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/estadistica-descriptiva`.
