# G8 · Excel · Power Query

Grupo reescrito · Node 22.24.0 · Base `4156f796` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/power-query` indicó 11 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 11 fichas que ya existían; 11 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Siete de las once fichas enseñaban varios conceptos. §4 pide uno por ficha. Cada una se queda con uno, con su ID y sus palabras de búsqueda, y nacen once: «Pasos aplicados», en el orden 15; «Promover los encabezados», en el 18; «Configuración regional», en el 25; «Quitar otras columnas», en el 35; «Columna condicional», en el 45; «Recortar y limpiar el texto de una columna», en el 47; «Valor null», en el 48; «Tipos de combinación», en el 75; «Referencia de una consulta», en el 78; «Columna dinámica», en el 95, y «Parámetro de una consulta», en el 105.

Las claves de los ejemplos son las mismas. Cambiaron sus títulos y sus pasos. El lector guarda ventas.xlsx como consultas.xlsx y trabaja siempre en esa copia, así que el libro del curso no se toca. Ocho consultas se cargan y crecen de ficha en ficha: pedidos, completados, clientes, entregas, enero, febrero, meses y metas. Las demás prácticas se cierran sin guardar. El grupo no tiene fórmulas ejecutables.

El Editor de Power Query pasó de una lista de columnas a una vista previa con datos, tipos, menús, pasos y barra de fórmulas (`vista`). Por eso cambió también la figura de «Detección del tipo de datos», del grupo anterior, y su cabecera; su texto es el mismo. Hay doce maquetas nuevas: `excel-tipo-con-configuracion-regional`, `excel-filtrar-filas`, `excel-columna-personalizada`, `excel-columna-condicional`, `excel-reemplazar-valores`, `excel-agrupar-por`, `excel-combinar-consultas`, `excel-anexar`, `excel-columna-dinamica`, `excel-editor-avanzado`, `excel-administrar-parametros` y `excel-importar-datos`. Tienen su prueba en `tests/content-maquetas.test.mjs` y su mención en `specs/contenido/formato-v1.md`.

Las definiciones y los caminos de los menús se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Power Query](../../../content/analisis-de-datos/excel/power-query/definicion.md) | Power Query | `8` filas · `8` columnas — Los pasos se repitieron en Python con las tablas del libro de práctica. Son las 9 columnas de tSales sin unit_price. | 1–12 |
| [Pasos aplicados](../../../content/analisis-de-datos/excel/power-query/pasos-aplicados.md) | pasos aplicados | `9` columnas · `8` filas — Los pasos se repitieron en Python con las tablas del libro de práctica. Al quitar el último paso vuelve unit_price. | 1–12 |
| [Promover los encabezados](../../../content/analisis-de-datos/excel/power-query/encabezados.md) | promover los encabezados | `2` filas: `arroz` · `café` — La lista de Scratch, con y sin la primera fila como título, en Python. | 1–12 |
| [Tipo de una columna](../../../content/analisis-de-datos/excel/power-query/tipos-y-encabezados.md) | tipo de una columna | `8` fechas sin hora — Los pasos se repitieron en Python con las tablas del libro de práctica. 12.75 se redondea a 13 con los dos redondeos posibles. | 1–12 |
| [Configuración regional](../../../content/analisis-de-datos/excel/power-query/configuracion-regional.md) | configuración regional | `4 de marzo` · `25 de diciembre` — Los dos textos leídos en Python con el mes primero y con el día primero. | 1–12 |
| [Filtrar las filas de una consulta](../../../content/analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas.md) | Filtrar filas | `6` filas · suman `1200` — Los pasos se repitieron en Python con las tablas del libro de práctica. COUNTIFS y SUMIFS dan lo mismo en el motor del curso. | 1–12 |
| [Quitar otras columnas](../../../content/analisis-de-datos/excel/power-query/elegir-columnas.md) | Quitar otras columnas | `6` filas · `3` columnas — Los pasos se repitieron en Python con las tablas del libro de práctica. | 1–12 |
| [Columna personalizada](../../../content/analisis-de-datos/excel/power-query/columna-personalizada-y-condicional.md) | columna personalizada | `8` importes · suman `2100` — Los pasos se repitieron en Python con las tablas del libro de práctica. SUMPRODUCT da lo mismo en el motor del curso. | 1–12 |
| [Columna condicional](../../../content/analisis-de-datos/excel/power-query/columna-condicional.md) | columna condicional | `4` grandes · `2` medianos · `2` pequeños — Los pasos se repitieron en Python con las tablas del libro de práctica. | 1–12 |
| [Recortar y limpiar el texto de una columna](../../../content/analisis-de-datos/excel/power-query/recortar-y-limpiar-texto.md) | recortar el texto | `3` filas, las dos primeras idénticas — Los tres textos recortados y en minúsculas en Python. TRIM se comprobó en el motor del curso. | 1–12 |
| [Valor null](../../../content/analisis-de-datos/excel/power-query/valor-null.md) | valor null | `5` clientes · Leo, `sin país` — Los pasos se repitieron en Python con las tablas del libro de práctica. | 1–12 |
| [Quitar duplicados en una consulta](../../../content/analisis-de-datos/excel/power-query/limpiar-texto-null-y-duplicados.md) | quitar duplicados en una consulta | `3` correos — Los pasos se repitieron en Python con las tablas del libro de práctica. UNIQUE da los mismos tres en el motor del curso. | 1–12 |
| [Agrupar por](../../../content/analisis-de-datos/excel/power-query/group-by.md) | Agrupar por | `1200` · `600` · `300` — Los pasos se repitieron en Python con las tablas del libro de práctica. SUMIFS da los mismos tres totales en el motor del curso. | 1–12 |
| [Combinar consultas](../../../content/analisis-de-datos/excel/power-query/merge.md) | Combinar consultas | `8` filas con su nombre · `10` columnas — Los pasos se repitieron en Python con las tablas del libro de práctica. Con C1 repetido salen 11 filas y 3100. | 1–12 |
| [Tipos de combinación](../../../content/analisis-de-datos/excel/power-query/tipos-de-combinacion.md) | tipos de combinación | `1` fila: `Eva` — Los pasos se repitieron en Python con las tablas del libro de práctica. COUNTIFS confirma que C5 no tiene pedidos. | 1–12 |
| [Referencia de una consulta](../../../content/analisis-de-datos/excel/power-query/referencia-de-una-consulta.md) | referencia de una consulta | `3` filas · suman `1100` — Los pasos se repitieron en Python con las tablas del libro de práctica. COUNTIFS y SUMIFS dan lo mismo en el motor del curso. | 1–12 |
| [Anexar consultas](../../../content/analisis-de-datos/excel/power-query/append.md) | Anexar consultas | `8` filas · `9` columnas · suman `2100` — Los pasos se repitieron en Python con las tablas del libro de práctica. Enero tiene 3 pedidos y 1100; febrero, 5 y 1000. | 1–12 |
| [Anular dinamización de columnas](../../../content/analisis-de-datos/excel/power-query/pivot-y-unpivot.md) | anular la dinamización | `4` filas · `3` columnas — Los pasos se repitieron en Python con las tablas del libro de práctica. | 1–12 |
| [Columna dinámica](../../../content/analisis-de-datos/excel/power-query/pivot.md) | Columna dinámica | `800`, `400` · `600`, `null` · `null`, `300` — Los pasos se repitieron en Python con las tablas del libro de práctica. SUMIFS da los mismos cruces en el motor del curso, con 0 donde el editor pone null. | 1–12 |
| [Lenguaje M](../../../content/analisis-de-datos/excel/power-query/parametros-y-lenguaje-m.md) | lenguaje M | `6` filas · `9` columnas — Los pasos se repitieron en Python con las tablas del libro de práctica. El código del texto y el de la figura son iguales, línea por línea. | 1–12 |
| [Parámetro de una consulta](../../../content/analisis-de-datos/excel/power-query/parametros.md) | parámetro de una consulta | `6` filas con 200 · `4` con 300 — Los pasos se repitieron en Python con las tablas del libro de práctica. COUNTIFS da 6 y 4 en el motor del curso. | 1–12 |
| [Elegir dónde se carga una consulta](../../../content/analisis-de-datos/excel/power-query/carga-y-actualizacion.md) | elegir dónde se carga | enero y febrero, solo conexión · meses, `8` filas — Los pasos se repitieron en Python con las tablas del libro de práctica. | 1–12 |

## Lectura en frío

Dos lecturas independientes, con §3, los prerrequisitos y once fichas cada una, resolvieron todas las preguntas de «Comprueba» y los ejercicios y rehicieron las cuentas. Todas cuadran, también el estado del libro de una ficha a otra. Encontraron dos problemas graves, unos veintisiete medios y unos cuarenta leves. Las correcciones que afectaban al lector:

- El primero grave: «Filtrar las filas de una consulta» daba a entender que al enviar el libro solo viaja lo filtrado. El libro lleva la hoja Sales entera. Ahora «Quitar otras columnas» enseña a pegar el resultado como valores en un libro nuevo y enviar ese.
- El segundo grave: quien practicó «Columna calculada y @» conserva la columna difference en Targets, y al anular la dinamización le saldrían 6 filas y no 4. Ahora la ficha manda mirar y borrarla antes de empezar.
- «Pasos aplicados» explica qué pasa al hacer un cambio con un paso de en medio elegido, y que Excel junta a veces varios cambios en un solo paso.
- «Tipo de una columna» ya no da por bueno Número entero para un importe sin avisar de los decimales. Dice cómo se recuperan.
- «Columna personalizada» usa un descuento que sí da decimales, para que elegir el tipo tenga sentido.
- «Quitar duplicados en una consulta» avisa de que no promete conservar la primera fila, a diferencia del botón de la hoja.
- «Agrupar por» limita a Suma la prueba de comparar totales.
- «Combinar consultas» y «Tipos de combinación» dicen cuántas filas salen cuando hay varias parejas, y que un código repetido se revisa antes de borrarlo.
- «Anular dinamización de columnas» corrige qué orden convierte las columnas que lleguen después: lo hacen las dos principales.
- «Lenguaje M» explica que un paso ocupa varias líneas y que la coma de dentro del paréntesis no separa pasos.
- «Parámetro de una consulta» ya no pide que el tipo sea idéntico al de la columna: basta con que los dos sean números.
- «Elegir dónde se carga una consulta» dice que Excel puede negarse a eliminar una consulta que otra usa.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/power-query` terminó con 22 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5703 archivos.
- Pasaron 96 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Se hicieron 141 comprobaciones: 23 fórmulas en IronCalc 0.9.1 y 118 cuentas aparte, en Python. Las cuentas repiten cada consulta con las tablas del libro y comparan el resultado con las cifras de cada figura publicada.
- La auditoría de «Importación y conexiones» sigue sin errores ni avisos con la figura nueva.
- Se dibujaron las 22 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla, hoja ni fórmula supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51637551157](https://github.com/adndvlp/AllDoc/actions/runs/51637551157). Pasaron 731 pruebas y falló una. De las 44 lecturas del grupo pasaron 43: las 22 a 1280 × 800 y 21 a 390 × 844.
- La que falló es «Quitar otras columnas» a 390 × 844: la hoja del resultado, con tres encabezados de tabla, medía 5 px más que su caja. La estimación de anchura no contaba bien el botón de filtro de cada encabezado, y ahora sí. El margen antes de ese botón medía 6 px y baja a 2 px en todas las hojas, y la tabla mide ahora unos 312 px en una caja de 319. Es una estimación, ajustada con esa ejecución. La nueva revisión, [ejecución 51641600043](https://github.com/adndvlp/AllDoc/actions/runs/51641600043), pasó completa, con 732 pruebas. Incluye las 44 lecturas de este grupo, 22 fichas en dos pantallas, y «Quitar otras columnas» a 390 × 844 entre ellas.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio ni otro programa que ejecute Power Query:

- Las ventanas, los cuadros, los botones y los avisos de las 22 fichas. Los caminos y la mayoría de los nombres se cotejaron con la ayuda de Microsoft. En las traducciones que no aparecen allí, la ficha da también el nombre en inglés.
- El código M. Su forma se cotejó con la referencia oficial del lenguaje. El resultado se recalculó aparte, pero el código no se ejecutó.
- El orden de las filas después de agrupar y de crear una columna dinámica. La ficha dice que puede variar.
- El sitio donde vuelve una columna que se había quitado. Según los foros de Excel, depende de la versión, y la ficha lo dice.
- Que los null no lleguen a tener fila al anular la dinamización, que Excel se niegue a borrar una consulta que otra usa y que 1,50 pueda leerse como 150. Solo hay respuestas de la comunidad.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/modelo-de-datos-y-power-pivot`.
