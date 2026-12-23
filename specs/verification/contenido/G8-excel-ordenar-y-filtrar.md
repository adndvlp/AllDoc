# G8 · Excel · Ordenar y filtrar

Grupo reescrito · Node 22.24.0 · Base `a5ec8092` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/ordenar-y-filtrar` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Los nombres, las opciones y su efecto se cotejaron con las páginas oficiales de Microsoft sobre ordenar datos, filtrar un rango o una tabla, filtro avanzado y valores únicos. La regla de los empates de Diez mejores sale de la especificación oficial MS-XLSB, registro `BrtTop10Filter`: se muestran los valores iguales o mayores que el último pedido.

Se añadieron seis maquetas: `excel-filtro`, `excel-autofiltro-personalizado`, `excel-diez-mejores`, `excel-ordenar`, `excel-filtro-avanzado` y `excel-advertencia-al-ordenar`. La hoja de `excel` admite `filtro`, que oculta filas sin renumerarlas y cambia ▾ por un embudo en las columnas filtradas. Las seis están en `formato-v1.md` y en `tests/content-maquetas.test.mjs`.

Cada ejemplo deja Sales y SalesCopy como estaban. Dos ejemplos cambiaron a propósito. En «Orden por varias columnas» el primer nivel va ahora de lo más reciente a lo más antiguo, porque el orden anterior dejaba la hoja igual y no se veía ningún cambio. En «Top N y filtro avanzado» la lista de países está en Scratch, A1431:A1435, con la copia en C1431, para no escribir en A1. También se aclararon los títulos de tres ejemplos; sus claves son las mismas.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Ordenar y filtrar](../../../content/analisis-de-datos/excel/ordenar-y-filtrar/definicion.md) | ordenar y filtrar | `101, 102, 104, 105, 106 y 108` — Son los seis pedidos con completed. Se ocultan las filas 4 y 8, los pedidos 103 y 107, y los ocho siguen en la hoja. | 1–12 |
| [Orden ascendente y descendente](../../../content/analisis-de-datos/excel/ordenar-y-filtrar/orden-ascendente-y-descendente.md) | orden ascendente y descendente | `103, 102, 104, 107, 101, 106, 105 y 108` — Importes 600, 300 tres veces, 200 dos veces y 100 dos veces. Cada fila conserva su fecha. | 1–12 |
| [Orden por varias columnas](../../../content/analisis-de-datos/excel/ordenar-y-filtrar/orden-por-varias-columnas.md) | orden por varias columnas | `108, 107, 105, 106, 104, 103, 102 y 101` — El 105 y el 106 comparten el 5 de febrero, y el segundo nivel pone antes el 105. | 1–12 |
| [Filtros por valor y condición](../../../content/analisis-de-datos/excel/ordenar-y-filtrar/filtros-por-valor-y-condicion.md) | filtro por condición | `101, 102, 104 y 106` — Cumplen completed y 200 o más. Quedan ocultas las filas 4, 6, 8 y 9. | 1–12 |
| [Top N y filtro avanzado](../../../content/analisis-de-datos/excel/ordenar-y-filtrar/top-n-y-filtro-avanzado.md) | top n y filtro avanzado | `102, 103, 104 y 107` — El segundo importe más alto es 300 y lo tienen tres pedidos.<br>`Mexico y Spain` — La copia deja un registro de cada país y la lista original no cambia. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las cinco fichas recalculó los resultados, los órdenes y las cifras, y todos coincidieron. Señaló 30 puntos: datos que faltaban, una afirmación falsa, una regla ambigua y una figura que parecía equivocada. Se corrigieron en esta entrega. La ficha de Top N decía que el menú no servía para ver los países sin repetir; ahora dice que ahí se ven, pero no se copian. Su figura numera los puestos y la regla explica que cada empatado ocupa el suyo. El ejemplo de criterios usa Store y `>=300`, donde la misma fila y dos filas distintas dan pedidos diferentes. El aviso al ordenar dice qué filas se muestran antes y después. «Orden por varias columnas» marca primero los encabezados y nombra las tres listas de cada nivel. «Filtros por valor y condición» usa una sola palabra, condición, explica las cuatro filas ocultas y muestra los importes que hacen falta para «Comprueba». Todas dicen en qué pestaña está cada botón y dan el nombre en inglés la primera vez.

## Verificación

- `npm run content:audit -- excel/ordenar-y-filtrar` terminó con 5 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 70 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Las filas de cada resultado se recalcularon aparte y 11 recuentos se comprobaron con fórmulas en IronCalc 0.9.1.
- Se dibujaron las 5 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51463629161](https://github.com/adndvlp/AllDoc/actions/runs/51463629161). Terminó bien, con 478 pruebas superadas y ninguna fallida. Pasaron las 10 lecturas del grupo, 5 a 390 × 844 y 5 a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: los pasos completos de los seis ejemplos; los textos exactos «es mayor o igual a», «superiores», «elementos», «Advertencia antes de ordenar» y `Borrar filtro de "status"`; el signo ■ de una selección parcial; el nombre de los botones de orden cuando la columna es de texto; el orden entre importes iguales, que se supone el que tenían; y el resultado del filtro avanzado cuando se selecciona la lista sin su encabezado. El aviso de Excel sobre la fila de encabezados se menciona en una Nota, de forma condicional: solo lo respaldan mensajes de usuarios en los foros de Microsoft. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/limpieza-y-transformacion-de-datos`.
