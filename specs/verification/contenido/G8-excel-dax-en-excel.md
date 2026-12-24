# G8 · Excel · DAX en Excel

Grupo reescrito · Node 22.24.0 · Base `f4625270` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/dax-en-excel` indicó 12 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 12 fichas que ya existían, salvo los dos títulos que se indican abajo; 4 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Cuatro de las doce fichas enseñaban dos conceptos. §4 pide uno por ficha. Cada una se queda con uno, con su ID y sus palabras de búsqueda, y nacen cuatro: «Medida de DAX», en el orden 15; «Contexto de fila», en el 25; «COUNTROWS», en el 45, y «DATEADD», en el 125.

Las claves de los ejemplos son las mismas. Cambian dos títulos: «Mostrar ImporteTotal por canal» es ahora «Mostrar el importe total por canal», y «Rankear canales», «Puesto de cada canal». El lector sigue con modelo.xlsx, el libro del grupo anterior. Las medidas se acumulan de ficha en ficha y se usan en las siguientes. Los cambios de «Comprueba» se imaginan, sin tocar el libro.

La maqueta `excel-power-pivot` gana la barra de fórmulas y el área de cálculo, y hay una nueva, `excel-medida`, para el cuadro Medida. Las dos tienen su prueba en `tests/content-maquetas.test.mjs` y su mención en `specs/contenido/formato-v1.md`.

Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha. Otras tres afirmaciones tienen su propia fuente. Que los nombres de DAX no distinguen mayúsculas sale de la referencia de sintaxis de Microsoft. Que al filtrar la fecha del calendario se quitan los demás filtros de esa tabla, y que un vacío entre un vacío da vacío, se leyó en SQLBI.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [DAX en Excel](../../../content/analisis-de-datos/excel/dax-en-excel/definicion.md) | DAX | `2100` — Se repitió en Python con las tablas del libro de práctica. SUM da lo mismo en el motor del curso. | 1–12 |
| [Medida de DAX](../../../content/analisis-de-datos/excel/dax-en-excel/medida.md) | medida | `127.27` · `80` · `300` · total `123.53` — Se repitió en Python con las tablas del libro de práctica. Las divisiones salen igual en el motor del curso. | 1–12 |
| [Columna calculada del modelo](../../../content/analisis-de-datos/excel/dax-en-excel/columnas-calculadas.md) | columna calculada del modelo | `8` importes, iguales que `amount` — Se repitió en Python con las tablas del libro de práctica. | 1–12 |
| [Contexto de fila](../../../content/analisis-de-datos/excel/dax-en-excel/contexto-de-fila.md) | contexto de fila | De `0.0476` a `0.2857` · suman `1` — Se repitió en Python con las tablas del libro de práctica. | 1–12 |
| [Contexto de filtro](../../../content/analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro.md) | contexto de filtro | `1400` · `700` · total `2100` — Se repitió en Python con las tablas del libro de práctica. SUMIFS da lo mismo en el motor del curso. | 1–12 |
| [SUMX](../../../content/analisis-de-datos/excel/dax-en-excel/sumx.md) | SUMX | `1400` · `700` · total `2100` — Se repitió en Python con las tablas del libro de práctica. SUMPRODUCT da el mismo total en el motor del curso. | 1–12 |
| [COUNTROWS](../../../content/analisis-de-datos/excel/dax-en-excel/countrows.md) | COUNTROWS | `5` · `3` · total `8` — Se repitió en Python con las tablas del libro de práctica. COUNTIFS da lo mismo en el motor del curso. | 1–12 |
| [DISTINCTCOUNT](../../../content/analisis-de-datos/excel/dax-en-excel/distinctcount-y-countrows.md) | DISTINCTCOUNT | `2` · `2` · total `4` — Se repitió en Python con las tablas del libro de práctica. UNIQUE da también 4 en el motor del curso. | 1–12 |
| [CALCULATE](../../../content/analisis-de-datos/excel/dax-en-excel/calculate.md) | CALCULATE | `800` · `400` · total `1200` — Se repitió en Python con las tablas del libro de práctica. SUMIFS da lo mismo en el motor del curso. | 1–12 |
| [DIVIDE](../../../content/analisis-de-datos/excel/dax-en-excel/divide.md) | DIVIDE | `133.33` · `300` · `250` · total `200` — Se repitió en Python con las tablas del libro de práctica. Los importes y los recuentos salen también de SUMIFS y COUNTIFS. | 1–12 |
| [RELATED](../../../content/analisis-de-datos/excel/dax-en-excel/related.md) | RELATED | `5` de Electronics · `3` de Accessories — Se repitió en Python con las tablas del libro de práctica. XLOOKUP y COUNTIFS confirman en el motor del curso las categorías y que ningún precio difiere del catálogo. | 1–12 |
| [FILTER en DAX](../../../content/analisis-de-datos/excel/dax-en-excel/filter.md) | FILTER en DAX | `300` · `300` · total `600` — Se repitió en Python con las tablas del libro de práctica. SUMIFS da lo mismo en el motor del curso. | 1–12 |
| [ALL y REMOVEFILTERS](../../../content/analisis-de-datos/excel/dax-en-excel/all-y-removefilters.md) | ALL | `66.67 %` · `33.33 %` · total `100 %` — Se repitió en Python con las tablas del libro de práctica. | 1–12 |
| [RANKX](../../../content/analisis-de-datos/excel/dax-en-excel/rankx.md) | RANKX | `1` · `2` — Se repitió en Python con las tablas del libro de práctica. RANK.EQ da los mismos puestos de clientes con Skip en el motor del curso. | 1–12 |
| [Inteligencia de tiempo](../../../content/analisis-de-datos/excel/dax-en-excel/inteligencia-de-tiempo.md) | inteligencia de tiempo | `500` · `1200` · en los meses siguientes, `1200` — Se repitió en Python con las tablas del libro de práctica. SUMIFS por fechas da 500 y 700 en el motor del curso. | 1–12 |
| [DATEADD](../../../content/analisis-de-datos/excel/dax-en-excel/dateadd.md) | DATEADD | Vacío · `500` · `700` · total `1200` — Se repitió en Python con las tablas del libro de práctica. | 1–12 |

## Lectura en frío

Dos lecturas independientes, una por cada mitad del grupo, con §3 y los prerrequisitos, resolvieron todas las preguntas de «Comprueba» y los ejercicios y rehicieron las cuentas. Todas cuadran. Señalaron 4 problemas graves, 20 medios y 48 leves. Las correcciones que afectaban al lector:

- Dos ejercicios pedían una medida con el nombre de una columna de su tabla, y Excel no lo admite. Ahora son «Vasos vendidos» y «Total alumnos», y «Medida de DAX» dice que las mayúsculas no distinguen dos nombres.
- El motivo de «DIVIDE» no daba el error que anunciaba, porque un vacío entre un vacío queda vacío. Ahora se dividen los pedidos entre los completados, que sí falla cuando un grupo no tiene ninguno. Su «Error frecuente» usa los clientes, para no dar la respuesta de «Comprueba».
- «Inteligencia de tiempo» no decía por qué febrero puede contar enero. Ahora lo dice, y con eso se entiende también por qué falla la fecha de la tabla de ventas.
- «Fila» nombraba dos cosas. Ahora es «fila del resumen» o «fila de la tabla».
- «Contexto de filtro» decía que el total general cuenta todas las filas. Cuenta las de todos los rótulos, y los demás filtros siguen puestos.
- «FILTER en DAX» justificaba la función con un caso que CALCULATE resuelve solo. Ahora dice para qué hace falta, una condición que mezcla columnas, y enseña la versión corta del ejemplo.
- «ALL y REMOVEFILTERS» explica por qué divide entre 1200 y no entre 2100: el filtro del estado está escrito dentro de la medida.
- «RANKX» explica qué hace ALL fuera de CALCULATE y en qué se diferencian Skip y Dense.
- Las fichas dicen cuándo cerrar la ventana de Power Pivot, qué medidas dejar marcadas y qué es el campo Valores que Excel añade a Columnas.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/dax-en-excel` terminó con 16 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5711 archivos.
- Pasaron 100 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Se hicieron 230 comprobaciones: 53 fórmulas en IronCalc 0.9.1 y 177 cuentas aparte, en Python. Las cuentas repiten cada medida y cada columna con las tablas del libro y comparan el resultado con las cifras de cada figura publicada.
- Se dibujaron las 16 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual. Para las fórmulas daba por hecho que siempre se parten en varias líneas, y solo se partían dentro de los ejemplos.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51651446261](https://github.com/adndvlp/AllDoc/actions/runs/51651446261). Pasaron 768 pruebas y fallaron 16, todas de este grupo: 14 de sus 16 fichas en el celular y 2 en la laptop. En todas, el único fallo era una fórmula suelta, fuera de los ejemplos, que no se partía y obligaba a desplazarla de lado.
- Se corrigió en el lector, `src/components/ContentNote/styles.module.css`, y no en las fichas: ahora el código se parte en varias líneas en toda la ficha, como ya hacía en los ejemplos. El cambio vale para todos los cursos con el formato nuevo. La nueva revisión, en la [ejecución 51654566158](https://github.com/adndvlp/AllDoc/actions/runs/51654566158), pasó completa, con 784 pruebas. Incluye las 32 lecturas de este grupo, 16 fichas en dos pantallas.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio ni otro programa que ejecute DAX:

- Todas las fórmulas de DAX. Su resultado se calculó aparte, en Python, con las tablas del libro y las reglas que describe la documentación, pero ninguna se escribió en Power Pivot.
- Las ventanas, los cuadros, los botones y los avisos de las dieciséis fichas. Las fichas cuentan los avisos con sus palabras, sin copiar el texto exacto.
- Que Excel marca solo una medida nueva en la tabla dinámica elegida, y que añade el campo Valores. La ficha dice qué hacer si la medida no sale marcada.
- El `#NUM!` de una división entre un vacío. Se leyó en una fuente que no es de Microsoft.
- La forma del botón Marcar como tabla de fechas. La ficha cuenta las dos posibles.
- El resultado de TOTALYTD con la fecha de la tabla de ventas.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/dashboards-y-reportes`.
