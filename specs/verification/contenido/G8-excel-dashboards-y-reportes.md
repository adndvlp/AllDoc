# G8 · Excel · Dashboards y reportes

Grupo reescrito · Node 22.24.0 · Base `16dcb930` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/dashboards-y-reportes` indicó 4 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 4 fichas que ya existían, salvo los títulos que se indican abajo; una es nueva. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

«Diseño y actualización» enseñaba dos conceptos. §4 pide uno por ficha. Se queda con la actualización, con su ID y sus palabras de búsqueda, y su título es ahora «Actualizar un dashboard». Nace «Diseño de un dashboard», en el orden 35.

Las claves de los ejemplos son las mismas. Cambian dos títulos: «Controlar dos pivots» es ahora «Controlar dos tablas dinámicas», y «Actualizar reporte», «Actualizar el tablero». El lector trabaja en tablero.xlsx, una copia del libro de práctica, y la hoja Tablero crece de ficha en ficha. Los cambios de «Comprueba» se imaginan, sin tocar el libro.

Hay cuatro maquetas nuevas: `excel-tablero`, con tarjetas, segmentación y gráfico; `excel-tarjeta`, `excel-conexiones-de-informe` y `excel-mover-grafico`. Para dibujarlas, el bloque `interfaz` gana una zona de tarjetas y otra de gráfico, que no dependen de ningún programa. Tienen su prueba en `tests/content-maquetas.test.mjs` y su mención en `specs/contenido/formato-v1.md`.

Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha. Que una segmentación solo controla tablas dinámicas con el mismo origen, y que lo hace también en otras hojas, sale de dos páginas de Microsoft: la de segmentaciones y la de crear un dashboard. El camino de Mover gráfico, de la página de mover o cambiar el tamaño de un gráfico.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Dashboards y reportes](../../../content/analisis-de-datos/excel/dashboards-y-reportes/definicion.md) | dashboard | `1200` · `6` · `200` — Las fórmulas de la hoja Tablero se calcularon en el motor del curso, en un libro con esa hoja. Python da lo mismo con las tablas del libro. | 1–12 |
| [Tarjetas KPI y metas](../../../content/analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas.md) | tarjeta de KPI | `700` · `Meta: 650` · `8%` — Las fórmulas de la hoja Tablero se calcularon en el motor del curso, en un libro con esa hoja. Python da lo mismo. | 1–12 |
| [Interactividad](../../../content/analisis-de-datos/excel/dashboards-y-reportes/interactividad.md) | dashboard interactivo | `1400` en las dos tablas dinámicas — Se repitió en Python con las tablas del libro de práctica. | 1–12 |
| [Diseño de un dashboard](../../../content/analisis-de-datos/excel/dashboards-y-reportes/diseno-de-un-dashboard.md) | diseño de un dashboard | `1200` · `Meta: 1250` · `-4%` · `6` · `200` — Las fórmulas de la hoja Tablero se calcularon en el motor del curso, en un libro con esa hoja. Las cuatro columnas del gráfico son las de la hoja Targets. | 1–12 |
| [Actualizar un dashboard](../../../content/analisis-de-datos/excel/dashboards-y-reportes/diseno-y-actualizacion.md) | actualizar un dashboard | `1250` · `Meta: 1250` · `0%` · `7` · `178.57` — Las fórmulas de la hoja Tablero se calcularon en el motor del curso, en un libro con esa hoja. Se añadió al libro el pedido 109 y se escribió 750 en C3 de Targets. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron todas las preguntas de «Comprueba» y los ejercicios y rehicieron las cuentas. Todas cuadran. Las correcciones que afectaban al lector:

- La copia del libro puede traer la hoja Resumen, de «Tablas dinámicas», y la hoja nueva se llamaba Resúmenes. Ahora la primera ficha dice cómo quitarla de la copia, y la hoja nueva se llama Canales.
- El «Error frecuente» de «Tarjetas KPI y metas» no podía ocurrir con la fórmula de la ficha, porque la diferencia no leía la cifra de la tarjeta. Ahora la lee, y se explica por qué la meta se vuelve a leer en su hoja.
- El de la primera ficha repetía un error ya contado en «Ticket promedio». Ahora es un tablero que cuenta ocho pedidos y suma seis.
- «Interactividad» dice que se practica en una hoja aparte, sin tocar el tablero, y su ejercicio ya no da la cifra que pide.
- «Diseño de un dashboard» explica por qué sobra la tarjeta de febrero, qué es la pestaña Diseño de gráfico y qué hacer si el gráfico no cabe.
- «Actualizar un dashboard» cambia de analogía. Una pantalla de estación se actualiza sola, y no se parecía a un número escrito a mano. Ahora compara el marcador de un estadio con la pizarra de un bar.
- Esa ficha dice también de dónde sale el 750 y por qué los totales de las tablas dinámicas no son 1250. Su tabla de resultado ya no adelanta la respuesta de «Comprueba».
- Cada ficha recuerda qué queda en la hoja para la siguiente y cuándo guardar.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/dashboards-y-reportes` terminó con 5 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5712 archivos.
- Pasaron 102 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Se hicieron 88 comprobaciones: 33 fórmulas en IronCalc 0.9.1 y 55 cuentas aparte, en Python. Las fórmulas se leen de las fichas publicadas y se calculan en el libro original, con el pedido 109 y con los cambios que imaginan «Comprueba» y «Error frecuente». Las cuentas comparan cada figura con las tablas del libro.
- Se dibujaron las 5 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51657690336](https://github.com/adndvlp/AllDoc/actions/runs/51657690336). Pasó completa, con 794 pruebas. Incluye las 10 lecturas de este grupo, 5 fichas en dos pantallas, con el tablero, la tarjeta y los dos cuadros nuevos.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- Los menús, los cuadros y los botones de las cinco fichas, entre ellos Conexiones de informe, Mover gráfico y el campo Nombre de tabla dinámica.
- El filtro de las segmentaciones y `GETPIVOTDATA`. Sus resultados se calcularon aparte, en Python, con las tablas del libro.
- Que la tabla tSales crece al escribir en su primera fila libre. Las cifras con el pedido 109 se calcularon en un libro que ya lo tenía.
- El aspecto del tablero terminado en Excel. Las figuras son maquetas.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/analisis-de-escenarios`.
