# G8 · Excel · Gráficos

Grupo reescrito · Node 22.24.0 · Base `de2aa67f` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/graficos` indicó 10 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 10 fichas que ya existían; 2 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

«Histograma, Pareto y caja» enseñaba tres gráficos distintos. §4 pide un concepto por ficha, así que esa ficha se queda con el histograma, con su ID y sus palabras de búsqueda, y nacen dos: «Diagrama de Pareto» y «Caja y bigotes», en los órdenes 72 y 74.

El bloque `grafica` solo dibujaba barras horizontales. Ahora dibuja columnas y barras, líneas, dispersión, circular, anillo, combinado con eje secundario, histograma, Pareto, cajas y cascada. Los números van en la fuente y el código calcula ejes, tramos, porcentajes acumulados y cuartiles. Cada gráfico lleva una tabla con sus cifras para quien no lo ve y una forma por serie, además del color. La maqueta de la hoja admite `minigraficos`. Se añadieron cuatro maquetas, `excel-insertar-grafico`, `excel-elementos-de-grafico`, `excel-panel-de-formato` y `excel-crear-minigraficos`, y el menú contextual puede abrirse sobre una pestaña o sobre una columna de un gráfico. Todo está en `formato-v1.md`, en `tests/content-chart.test.mjs` y en `tests/content-maquetas.test.mjs`.

Las afirmaciones sobre Excel se cotejaron con las páginas oficiales de Microsoft que enlaza cada ficha. El corte del eje cuando los números se parecen, que se ve en «Barras y columnas», sigue la regla publicada por Microsoft: el mínimo automático es cero si la diferencia entre el mayor y el menor pasa del 16.67 % del mayor. Los cuartiles de las cajas se calculan sin contar la mediana, una de las dos opciones que ofrece Excel.

Las claves de los ejemplos son las mismas. Cambiaron nueve títulos de ejemplo, para decir en palabras corrientes qué se dibuja, y los datos de varios. Las fichas que necesitan una tabla propia la escriben en una hoja nueva y la borran al acabar, con los pasos a la vista. «Gráficos» usa Targets, «Histograma» usa Sales y «Gráficos dinámicos» usa la hoja Resumen de «Tablas dinámicas»; las tres quedan como estaban.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Gráficos](../../../content/analisis-de-datos/excel/graficos/definicion.md) | gráfico | `enero: target 600 y actual 500; febrero: target 650 y actual 700` — Las cuatro celdas B2:C3 de Targets. | 1–12 |
| [Barras y columnas](../../../content/analisis-de-datos/excel/graficos/barras-y-columnas.md) | comparar con barras | `Mouse 100, Monitor 300, Cable 50; Mouse abajo y Cable arriba` — Precios de Products. Excel dibuja la primera fila abajo en un gráfico de barras. | 1–12 |
| [Líneas](../../../content/analisis-de-datos/excel/graficos/lineas.md) | gráfico de líneas | `500, 700, 650, 800, 900, 1100` — Las seis filas de la tabla del paso 1. Los dos primeros son las ventas de Targets. | 1–12 |
| [Dispersión](../../../content/analisis-de-datos/excel/graficos/dispersion.md) | gráfico de dispersión | `ocho parejas y seis puntos visibles` — (300, 1) y (50, 2) están repetidas en los ocho pedidos de Sales. | 1–12 |
| [Circular y anillos](../../../content/analisis-de-datos/excel/graficos/circular-y-anillos.md) | partes de un total | `Online 67 % y Store 33 %` — 800 ÷ 1200 y 400 ÷ 1200 en los pedidos completed, redondeado sin decimales. | 1–12 |
| [Combinado y eje secundario](../../../content/analisis-de-datos/excel/graficos/combinado-y-eje-secundario.md) | eje secundario | `columnas 500 y 700; línea 83 % y 108 %` — 500 ÷ 600 y 700 ÷ 650. | 1–12 |
| [Histograma](../../../content/analisis-de-datos/excel/graficos/histograma-pareto-y-caja.md) | histograma | `[100, 300] 7; (300, 500] 0; (500, 700] 1` — Ocho importes de Sales en tramos de 200 desde el menor, 100. | 1–12 |
| [Diagrama de Pareto](../../../content/analisis-de-datos/excel/graficos/diagrama-de-pareto.md) | Pareto | `Roto 90, Talla 60, Tarde 30, Color 12, Otro 8; línea 45, 75, 90, 96 y 100 %` — Los motivos ordenados de mayor a menor y su suma acumulada entre 200. | 1–12 |
| [Caja y bigotes](../../../content/analisis-de-datos/excel/graficos/caja-y-bigotes.md) | caja y bigotes | `caja 15 a 30, mediana 22, media 25, bigotes 10 y 35, atípico 60` — Puestos 3, 6 y 9 de once números; el límite de arriba es 30 + 1.5 × 15 = 52.5. | 1–12 |
| [Cascada](../../../content/analisis-de-datos/excel/graficos/cascada.md) | gráfico de cascada | `500, sube a 900, baja a 700, total 700` — 500 + 400 − 200 = 700 con las ventas completed de enero y febrero. | 1–12 |
| [Minigráficos](../../../content/analisis-de-datos/excel/graficos/minigraficos.md) | minigráfico | `Sur sube siempre; Este baja, sube y baja` — 10, 12, 15, 19 y 40, 38, 41, 39. | 1–12 |
| [Gráficos dinámicos](../../../content/analisis-de-datos/excel/graficos/graficos-dinamicos.md) | gráfico dinámico | `cancelled 600, completed 1200, pending 300; con el filtro, completed 1200` — Suma de amount por status en los ocho pedidos. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las doce fichas resolvió las preguntas de «Comprueba» y los ejercicios. Todas las respuestas coincidieron con las publicadas y todas las cuentas, con las hojas del libro. Encontró un problema grave y diecinueve dudas medias, que se corrigieron.

El grave estaba en «Circular y anillos». El ejercicio pedía añadir una fila a la tabla, pero un gráfico hecho sobre celdas sueltas no recoge una fila nueva, y el lector habría visto que nada cambiaba. Ahora escribe la tabla completa del segundo mes e inserta otro gráfico.

Las demás correcciones que afectaban al lector:

- «Gráficos» define la serie y la leyenda de forma que también valen para un círculo, dice cómo dejar fuera la fila del total y explica por qué el eje se ajusta solo.
- Los ejercicios que empiezan en D1 o E1 dicen en qué celda hacer clic antes de insertar el gráfico.
- «Líneas» avisa de que un eje corto exagera los cambios.
- «Dispersión» llama orden a los números del 1 al 8, y no número de fila.
- «Circular y anillos» y «Diagrama de Pareto» muestran la división que da cada porcentaje. En el Pareto las devoluciones suman 200, para que la altura de una columna no se confunda con su porcentaje.
- «Combinado y eje secundario» enseña a calcular las compras, y sus datos ya no permiten acertar mirando solo el punto o la columna más altos.
- «Histograma» dice que Excel llama rango a cada tramo y que el primero empieza en el número menor.
- «Caja y bigotes» explica de dónde salen los bordes de la caja y qué ocurre si quedan dos números en medio.
- «Minigráficos» usa una planta que no crece, para que la primera figura siga la misma regla que Excel.
- «Gráficos dinámicos» cambia la sombra, que solo obedece, por una lista compartida en dos teléfonos, donde el cambio va en los dos sentidos.

Estas correcciones se comprobaron de nuevo con la auditoría y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/graficos` terminó con 12 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5680 archivos.
- Pasaron 92 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Se comprobaron 76 cifras con fórmulas en IronCalc 0.9.1. Otras 15 cuentas, como los tramos, los porcentajes acumulados y los cuartiles, se rehicieron en un programa aparte, sin usar el código que dibuja las figuras.
- Se dibujaron las 12 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51599717590](https://github.com/adndvlp/AllDoc/actions/runs/51599717590). Pasaron 557 pruebas y falló una. De las 24 lecturas del grupo pasaron 23: las 12 a 1280 × 800 y 11 a 390 × 844.
- Falló «Minigráficos» a 390 × 844. La hoja de su primer paso, con seis columnas, medía 16 px más que la pantalla y había que desplazarla. Ahora se dibuja con la misma ventana de Excel que el resultado, que es más estrecha y ya cabía. La estimación de anchos no lo vio porque medía ese bloque con el margen de las tablas; se corrigió con esta medida y se volvieron a medir las hojas de todas las fichas nuevas de Excel, sin encontrar otra que se pase.
- La página corregida pasó la auditoría y las pruebas. La nueva revisión en Chromium, la [ejecución 51603920602](https://github.com/adndvlp/AllDoc/actions/runs/51603920602), terminó bien, con 558 pruebas superadas y ninguna fallida. Pasaron las 24 lecturas del grupo, a 390 × 844 y a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: los pasos completos de los doce ejemplos; los rótulos Combinado, X Y (Dispersión), Ancho del rango, Número de rangos, Dar formato a eje, Opciones del eje, Formato de etiquetas de datos, Opciones de etiqueta, Igual para todos los minigráficos y los nombres de los dibujos de cada tipo; las leyendas Aumento, Disminución y Total de la cascada y Valor y Porcentaje acumulado del Pareto; que el primer tramo del histograma empiece en el número menor y lo incluya; que Excel calcule los cuartiles sin contar la mediana si no se cambia la opción, y que separe los valores atípicos a una vez y media la altura de la caja; que el eje pase de 800 a 700 al corregir la venta de febrero; el título Total y los botones grises del gráfico dinámico; que las letras del título se vean en la barra de fórmulas mientras se escribe; y los clics que seleccionan una sola columna de la cascada. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/metricas-de-negocio`.
