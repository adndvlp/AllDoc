# G8 · Excel · Tablas dinámicas

Grupo reescrito · Node 22.24.0 · Base `5a1bdb3a` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/tablas-dinamicas` indicó 9 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 9 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Las afirmaciones sobre Excel se cotejaron con las páginas oficiales de Microsoft que enlaza cada ficha: crear la tabla dinámica, las áreas del panel, agrupar fechas, las formas de mostrar los valores, los campos calculados, las segmentaciones y la escala de tiempo, el origen de datos y GETPIVOTDATA. De ahí salen que el campo calculado aplica la fórmula a las sumas y no a cada pedido, que solo algunas versiones actualizan por su cuenta y que GETPIVOTDATA da `#REF!` si el dato no está a la vista. El motor de la práctica no crea tablas dinámicas, así que las figuras se escribieron a mano y cada número se recalculó aparte desde Sales, con fórmulas.

La maqueta `hoja` admite ahora `dinamica`, que dibuja una tabla dinámica con sus encabezados, sus totales y sus sangrías. Se añadieron ocho maquetas: `excel-crear-tabla-dinamica`, `excel-campos-de-tabla-dinamica`, `excel-menu-contextual`, `excel-agrupar`, `excel-campo-calculado`, `excel-insertar-segmentacion`, `excel-segmentacion` y `excel-escala-de-tiempo`. Todo está en `formato-v1.md` y en `tests/content-maquetas.test.mjs`.

Los ejemplos comparten la hoja Resumen, que se crea en la primera ficha. Cada ficha dice cómo debe estar al empezar y cómo se deja al acabar. La de actualizar trabaja aparte, con SalesCopy y ResumenCopy. Las claves de los ejemplos son las mismas. Un título cambió: «Ticket por estado» es ahora «Promedio por estado», porque «ticket» no se usa en el resto de la ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Tablas dinámicas](../../../content/analisis-de-datos/excel/tablas-dinamicas/definicion.md) | tabla dinámica | `cancelled 600, completed 1200, pending 300; total general 2100` — Suma de amount de cada estado en los ocho pedidos de Sales. | 1–12 |
| [Filas, columnas y filtros](../../../content/analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros.md) | áreas de tabla dinámica | `completed: Online 800 y Store 400; cancelled: Online 600; pending: Store 300; total 2100` — Cada cruce suma los pedidos que tienen ese estado y ese canal. | 1–12 |
| [Suma, recuento y promedio](../../../content/analisis-de-datos/excel/tablas-dinamicas/suma-recuento-y-promedio.md) | Resumir valores por | `cancelled 600, completed 200, pending 300; total general 262.5` — completed es 1200 ÷ 6. El total es el promedio de los ocho pedidos, 2100 ÷ 8, no el promedio de los tres estados. | 1–12 |
| [Agrupar fechas](../../../content/analisis-de-datos/excel/tablas-dinamicas/agrupar-fechas.md) | agrupar fechas en tabla dinámica | `ene 500 y feb 700 dentro de 2026; total 1200` — Pedidos completed de enero y de febrero. | 1–12 |
| [Mostrar valores como](../../../content/analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como.md) | Mostrar valores como | `Online 66.67%, Store 33.33%, total 100%` — 800 ÷ 1200 y 400 ÷ 1200 en los pedidos completed. | 1–12 |
| [Campos y elementos calculados](../../../content/analisis-de-datos/excel/tablas-dinamicas/campos-y-elementos-calculados.md) | campo calculado | `cancelled 60, completed 120, pending 30; total 210` — El campo calculado aplica =amount*0.10 a la suma de cada grupo y al total. | 1–12 |
| [Segmentadores y escala de tiempo](../../../content/analisis-de-datos/excel/tablas-dinamicas/segmentadores-y-escala-de-tiempo.md) | segmentación de datos | `cancelled 600 y completed 800; total 1400` — Solo entran los pedidos Online. pending desaparece porque su pedido es de Store. | 1–12 |
| [Actualizar y cambiar origen](../../../content/analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen.md) | actualizar tabla dinámica | `completed 1250; total 2150` — El pedido 109 suma 50 a los 1200 y a los 2100 anteriores. | 1–12 |
| [GETPIVOTDATA](../../../content/analisis-de-datos/excel/tablas-dinamicas/getpivotdata.md) | GETPIVOTDATA | `1200` — Total de completed en la tabla dinámica. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las nueve fichas resolvió las preguntas de «Comprueba» y los ejercicios. Todo coincidió con las respuestas publicadas y las cifras de las figuras, con los pedidos de Sales. Su observación principal fue que la forma de devolver Resumen a su estado inicial solo estaba dentro de las soluciones plegadas. Ahora está a la vista, al final de cada ejercicio, y el primer paso de cada ficha dice qué debe haber en Filas, en Valores y en el filtro. También se corrigieron los puntos que afectaban al lector. «Filas, columnas y filtros» relaciona el horario con la tabla de frutas y pone un caso de dos campos en Filas. «Agrupar fechas» dice qué hacer con Días y avisa de los campos que crea Excel. «Mostrar valores como» y «Campos calculados» explican qué es un porcentaje antes de usarlo. «Segmentadores» da los pasos completos de la escala de tiempo. «Actualizar y cambiar origen» pone los datos del pedido nuevo en una tabla, con el nombre de cada columna, y explica por qué el cuadro no dice tSales. «GETPIVOTDATA» da el nombre español de la función y dice qué pasa si solo se escriben las dos primeras partes. Estas correcciones se comprobaron de nuevo con la auditoría y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/tablas-dinamicas` terminó con 9 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 74 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Las filas de cada resultado se recalcularon aparte y 57 recuentos se comprobaron con fórmulas en IronCalc 0.9.1.
- Se dibujaron las 9 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51592492506](https://github.com/adndvlp/AllDoc/actions/runs/51592492506). Terminó bien, con 534 pruebas superadas y ninguna fallida. Pasaron las 18 lecturas del grupo, 9 a 390 × 844 y 9 a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: los pasos completos de los nueve ejemplos; los rótulos De una tabla o rango, Tabla dinámica desde una tabla o rango, Total general, (Todas), Comenzar en, Terminar en, Más opciones, MESES e Insertar campo calculado con sus botones; los nombres de los meses, ene y feb, y FEB en la escala de tiempo; el orden de los menús que salen con el clic derecho; que no haya un número junto al año al agrupar; los campos que Excel añade al panel para los meses y los años; el nombre que da a la tabla de una hoja copiada; y los avisos que muestra cada versión. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/graficos`.
