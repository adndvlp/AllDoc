# G8 · Excel · Agregaciones

G8 completado para este grupo el 22 de diciembre de 2026 · Node 26.13.1 · Rama `checkpoints` · Base `5553cebf` · [Índice de Excel](G8-excel.md) · [Cierre de G8](../../contenido/07-didactica.md#g8--reescritura-por-grupo-repetible)

**Las diez fichas de [Agregaciones](../../../content/analisis-de-datos/excel/agregaciones) cumplen el contrato desde cero.** La auditoría dio cero errores y cero avisos. La revisión cubrió el sitio de producción, las prácticas web y las siete fichas anteriores que explican importes. Los pasos propios de Excel de escritorio quedan identificados al final.

## Qué cambió

La comparación con `5553cebf` conserva los diez archivos, el orden de 10 a 100, todas las claves de ejemplo `[1]` y todas las palabras de `busqueda`. Se añadieron «barra de estado», «recuento», «valor extremo» y «valores extremos». Las columnas completas se nombran por tabla. Los rangos fijos delimitan fragmentos concretos, como los cuatro primeros pedidos.

| Orden y ficha | Concepto | Acción en el libro | Resultado | Comprueba | Ejercicio |
| --- | --- | --- | --- | --- | --- |
| 10 · [Agregaciones](../../../content/analisis-de-datos/excel/agregaciones/definicion.md) | Resumir valores | Seleccionar `Sales!E2:E9` y leer la barra de estado | 17 unidades, media 2.125 y recuento 8 | Los tres importes de I3 a I5 suman 1200 | Los tres nombres de `Products!B2:B4` dan un recuento de 3 |
| 20 · [SUM](../../../content/analisis-de-datos/excel/agregaciones/sum.md) | SUMA | A111 de Scratch, sumar `tSales[amount]` | 2100 | Los precios unitarios suman 1250 | `SUM(Sales!I2:I5)` suma 1400 |
| 30 · [AVERAGE](../../../content/analisis-de-datos/excel/agregaciones/average.md) | PROMEDIO | A121, dividir el total de importes entre ocho | 262.5 | Con un cero en vez de 100 se obtendría 250 | La media de `unit_price` es 156.25 |
| 40 · [COUNT](../../../content/analisis-de-datos/excel/agregaciones/count.md) | CONTAR números | A131, contar `tSales[order_id]` | 8 | En `status` hay 0 números | Las ocho fechas cuentan, incluso las dos del 5 de febrero |
| 50 · [COUNTA y COUNTBLANK](../../../content/analisis-de-datos/excel/agregaciones/counta-y-countblank.md) | CONTARA y CONTAR.BLANCO | A141 y A142, comparar países escritos y vacíos | 4 y 1 | Hay 5 nombres | Los 5 correos incluyen tres apariciones del de Ana |
| 60 · [MIN y MAX](../../../content/analisis-de-datos/excel/agregaciones/min-y-max.md) | Valores extremos | A151 y A152, buscar los extremos de `quantity` | 1 y 4 | Los pedidos 102 y 107 comparten el mínimo | Los precios extremos difieren en 250 |
| 70 · [PRODUCT](../../../content/analisis-de-datos/excel/agregaciones/product.md) | PRODUCTO | A161, multiplicar `Sales!E2:F2` | 200 | El pedido 102 da 300 | El 90 % del importe del pedido 104 da 270 |
| 80 · [LARGE y SMALL](../../../content/analisis-de-datos/excel/agregaciones/large-y-small.md) | K.ESIMO.MAYOR y K.ESIMO.MENOR | A171, buscar el segundo importe más alto | 300 | El séptimo mayor es 100 | El tercer menor es 200 |
| 90 · [SUBTOTAL](../../../content/analisis-de-datos/excel/agregaciones/subtotal.md) | SUBTOTALES | Ocultar 4 y 8 de Sales, comparar A181 y A182 de Scratch y mostrar las filas | 1200 y 2100, después ambos 2100 | El código 9 incluye las filas ocultas y da 2100 | El máximo visible con 104 era 300 |
| 100 · [AGGREGATE](../../../content/analisis-de-datos/excel/agregaciones/aggregate.md) | AGREGAR | Escribir 10, `=1/0` y 20 en A191:A193 y comparar B191 con C191 | 30 frente a `#DIV/0!` | El máximo sin el error es 20 | La media sin el error es 15 |

La definición usa la selección y la barra de estado, sin escribir una fórmula. Así se explica el cambio de 126 a 125 ejemplos ejecutables de Excel. MIN y MAX ya aparecían en «Argumentos y funciones». Ahora se usan para entender empates. «Fila de totales» anticipa `funcion-subtotal`. En SUBTOTAL se ocultan filas a mano porque el curso enseña los filtros más adelante.

## Qué falló y cómo se corrigió

Al comienzo había 10 pendientes por `plantilla: curso`. La práctica predeterminada apuntaba al ID antiguo de SUM. La prueba de ejemplos detectó el enlace roto. El [perfil](../../../src/practice/providers/courses.ts) abre `analisis-de-datos/excel/agregaciones/sum/1` y conserva «Probar este ejemplo: Sumar pedidos».

- **Datos lejanos.** Una dirección inválida producía `RangeError: Invalid array length`. [El validador de hoja](../../../src/content/blocks/hoja/validate.ts) coloca los datos escritos desde una celda y genera la ventana visible. Con libros registrados el origen ya es A1. En la interfaz se comprueban los límites de 8 columnas y 12 filas antes de dibujar. La prueba incluye `XFD1048576` y las filas inmovilizadas.
- **Filas ocultas.** Faltaba la vista de Sales y el validador rechazaba `ocultas`. [La maqueta de interfaz](../../../src/content/blocks/interfaz) conserva la numeración, dibuja una línea doble ante 5 y 9 y anuncia las filas ocultas. Rechaza filas repetidas, fuera de la ventana, inmovilizadas o seleccionadas. [Guía de autoría](../../contenido/formato-v1.md).
- **Requisitos.** `requiere` rechazaba el ID local de «Fecha como número». [El validador](../../../scripts/content/validate.mjs) acepta el identificador propio cuando la ficha compartida tiene cambios. Si la ficha se monta sin cambios, conserva el ID compartido. [Prueba de ambas rutas](../../../tests/content-route.test.mjs).
- **Resultados.** En una copia de prueba se cambió la segunda salida de COUNTA y COUNTBLANK de 1 a 2. [La comprobación del motor](../../../tests/excel-engine.test.ts) detectó la diferencia entre `4, 1` y `4, 2`. Ahora contrasta las 16 entradas de [`_salidas.json`](../../../content/analisis-de-datos/excel/_salidas.json) con IronCalc 0.9.1, incluidas las 7 nuevas.
- **Lectura en pantalla pequeña.** A 320 px se desplazaban las tablas de COUNT, PRODUCT, Operadores aritméticos y Formatos de número. La prueba detectó además que «Practicar» tapaba «Siguiente». Se acortó el título de una tabla, se redujo el espacio horizontal de las celdas estrechas y se respetó la reserva inferior del lector. [Pruebas de navegador](../../../tests/ui/excel.spec.ts).

## Lectura en frío

Un lector ajeno a la redacción revisó el texto de las diez fichas, las capturas de la primera y la última en celular y los datos del libro. Las cifras coincidían. Tras aplicar sus observaciones se hizo un segundo recorrido del contenido ya publicado, incluidos «Antes de empezar», los resultados, las alternativas y las soluciones desplegadas.

| Hallazgo | Comprobación tras el cambio |
| --- | --- |
| Se confundían las cantidades con los importes y la ventana con la tabla completa | «Cantidades de un vistazo» enmarca E2, la barra muestra 2 y la descripción distingue E1:F9 de la tabla A1:I9 |
| Las preguntas repetían resultados o invitaban a modificar Sales | SUM y AVERAGE usan precios unitarios. El cero y el hueco son hipótesis. I9 conserva 100. COUNT pregunta por los estados y enlaza «Fecha como número» |
| Las maquetas de dos fórmulas mostraban la primera celda con la segunda fórmula | Las celdas activas son A142 y A152. En Customers se ven B y C de la tabla A1:C6. Leo tiene C5 vacía |
| H1 resultaba ambigua y la expresión «k-ésimo» dificultaba seguir el ejemplo | PRODUCT especifica B161 de Scratch. LARGE y SMALL enlazan «MIN y MAX», cuentan por puestos y preguntan por uno fuera de la tabla de cinco filas |
| Sales podía terminar con filas ocultas | Se indica cómo arrastrar del número 3 al 9 y elegir Mostrar. Las dos preguntas siguientes se resuelven sin volver a ocultar filas. Se enlaza «Fila de totales» y se explica el 109 |
| Las dos descripciones de AGGREGATE terminaban antes de `#DIV/0!` | Las comillas protegen el texto en YAML. Las dos alternativas incluyen el error y el resultado 30. [Pruebas de las maquetas publicadas](../../../tests/content-sheet.test.mjs) |

**Estado del libro al terminar.** Sales queda con todas las filas visibles. En Scratch se escriben A111, A121, A131, A141:A142, A151:A152, A161, A171, A181:A182, A191:A193, B191 y C191. Los errores de A192 y C191 son intencionales. En la práctica web las fórmulas se abren en A1 y, cuando hay dos, también en A11.

## Revisión de las diez fichas

La tabla de resultados recoge la revisión individual del [apartado 8](../../contenido/07-didactica.md#8-revisión-de-cada-ficha). Los doce criterios se comprobaron en las diez fichas con el siguiente alcance.

| Criterio | Verificación |
| --- | --- |
| 1 · Vocabulario | Las diez rutas pasan A6. COUNT enlaza la ficha de fechas, LARGE y SMALL enlazan los extremos y SUBTOTAL enlaza la fila de totales. Se eliminaron dos enlaces accidentales a Archivo y Autorrelleno |
| 2 · Problema | Cada ficha presenta una decisión sobre pedidos, clientes o importes antes de dar la fórmula o los pasos |
| 3 · Idea y precisión | Se puede razonar con la selección, la lista, el reparto o los puestos antes de leer la definición. Las referencias se detallan abajo |
| 4 · Maquetas | Se compararon las vistas con sus descripciones, la celda activa, la selección, la barra de fórmulas y la numeración. El color se acompaña de texto o bordes |
| 5 · Ejemplo | Cada ejemplo identifica la hoja, las celdas de entrada y el resultado. La tabla inicial permite reconstruir las diez acciones |
| 6 · Comprueba | Las preguntas cambian la columna, el rango, el código o la condición. Sus respuestas se pueden deducir antes de abrirlas |
| 7 · Errores | Se comprobaron la selección temporal, los números como texto, los ceros, los huecos, el espacio, los empates y las filas ocultas. Para la opción 0 de AGGREGATE se usó la documentación de Microsoft |
| 8 · Para recordar | Cada cierre ofrece una regla aplicable a otros datos y pasa la comprobación A5 |
| 9 · Ejercicio | Hay diez soluciones razonadas. Cambian los datos o la operación, como pasar de la suma al máximo o a la media |
| 10 · Un concepto | Cada ficha tiene un `ensena` propio. Las parejas de funciones resuelven una misma pregunta desde dos extremos |
| 11 · Autonomía | El recorrido se hace con las hojas del libro y los conceptos anteriores de Excel |
| 12 · Cifras | Se recalcularon con los datos de origen y se contrastaron con los resultados del motor. El cálculo de AGGREGATE se verificó por separado con los dos números válidos |

### Datos, motor y referencias

Se comparó [el archivo de práctica](../../../static/practice/excel/datos.json) con las hojas que recibe el motor. A partir de los datos se multiplicó cada cantidad por su precio, se sumaron los importes y se ordenaron los ocho valores. De menor a mayor se obtienen 100, 100, 200, 200, 300, 300, 300 y 600. Los pedidos completados 101, 102, 104, 105, 106 y 108 suman 1200.

- [Barra de estado y suma](https://support.microsoft.com/es-es/excel/learn-more-about-sum) y [formas de contar](https://support.microsoft.com/es-es/excel/ways-to-count-values-in-a-worksheet). La selección permite leer suma, promedio y recuento. El menú contextual permite elegir los cálculos.
- [Formatos de número](https://support.microsoft.com/es-es/excel/get-started/available-number-formats-in-excel) y [formato General](https://support.microsoft.com/es-es/excel/reset-a-number-to-the-general-format). Las fichas distinguen el valor de su presentación. Por ejemplo, 2100 puede aparecer como $2,100.00 y 262.5 como $262.50. Se revisaron también Formatos de número, Operadores aritméticos, Referencias, Rangos con nombre, Referencias estructuradas, Fila de totales y Expansión y redimensionamiento.
- [SUM](https://support.microsoft.com/es-es/excel/functions/sum-function), [AVERAGE](https://support.microsoft.com/es-es/excel/functions/average-function) y [COUNT](https://support.microsoft.com/es-es/excel/functions/count-function). En una copia en memoria, un importe de 300 guardado como texto bajó el total a 1800. Un número de pedido escrito como texto dejó 7 números. El cero mantuvo el divisor 8. Un hueco lo redujo a 7 y la media redondeada fue 285.71.
- [COUNTA](https://support.microsoft.com/es-es/excel/functions/counta-function), [COUNTBLANK](https://support.microsoft.com/es-es/excel/functions/countblank-function) y [PRODUCT](https://support.microsoft.com/es-es/excel/functions/product-function). Un espacio en C5 cambió los recuentos de 4 y 1 a 5 y 0. Con B161 de Scratch vacía, la multiplicación directa dio 0 y PRODUCT dio 2. Con un cero escrito, PRODUCT también dio 0.
- [MIN](https://support.microsoft.com/es-es/excel/functions/min-function), [MAX](https://support.microsoft.com/es-es/excel/functions/max-function), [LARGE](https://support.microsoft.com/es-es/excel/functions/large-function) y [SMALL](https://support.microsoft.com/es-es/excel/functions/small-function). Se contrastaron los extremos y los puestos con las cantidades y la lista ordenada. Un cero cambió el mínimo de 1 a 0, mientras que un hueco lo dejó en 1.
- [SUBTOTAL](https://support.microsoft.com/es-es/excel/functions/subtotal-function) y [ocultar y mostrar filas](https://support.microsoft.com/es-es/excel/get-started/hide-or-show-rows-or-columns). En IronCalc se ocultaron las filas 4 y 8. El 109 dio 1200, el 9 dio 2100 y el 104 dio 300. Al mostrar las filas 3 a 9, el 109 volvió a 2100 y el 104 a 600.
- [AGGREGATE](https://support.microsoft.com/es-es/excel/functions/aggregate-function) y [división entre cero](https://support.microsoft.com/es-es/excel/how-to-correct-a-div-0-error). SUM propagó `#DIV/0!`. IronCalc devolvió `#NAME?` para AGGREGATE, por lo que la ficha indica hacer el ejemplo en Excel. Según la opción 6, al excluir el error quedan 10 y 20. Su suma, máximo y media se recalcularon de forma independiente. La opción 0 conserva el error.

## Pruebas y resultados

| Comprobación | Resultado |
| --- | --- |
| `npm run content:audit -- analisis-de-datos/excel/agregaciones` | 10 fichas en el contrato, 0 pendientes, 0 errores y 0 avisos |
| Auditorías de grupos anteriores | Tablas de Excel, Fórmulas y operadores y Referencias sin errores ni avisos. Libro, hojas y celdas conserva 3 avisos |
| `npm run content:audit -- analisis-de-datos/excel` | 263 fichas, 44 en el contrato, 219 pendientes, 0 errores y los 4 avisos A6 ya conocidos sobre Nuevo, Fecha, Abril y Tienda |
| `npm run content:audit` | 6860 fichas, 53 en el contrato, 6807 pendientes, 0 errores y 8 avisos |
| `npm run content:validate`, `content:generate` dos veces y `content:check` | 4802 fichas en Markdown v1, 0 cambios en la segunda generación y 5678 archivos verificados |
| `npm run typecheck` y `npm run typecheck:tests` | Ambas comprobaciones terminaron sin errores |
| `npm run build` y `npm run serve` | Compilación de producción correcta y lectura de las fichas en el sitio construido |
| Contenido, catálogo, Excel, Google Sheets y práctica | 43 archivos, 327 pruebas aprobadas. Este conjunto está incluido en la primera tanda general |
| Primera tanda del conjunto de `npm test` | 148 archivos, 919 aprobadas, 0 fallos y 0 omitidas |
| Segunda tanda aislada de `npm test` | 4 archivos (`c-foundation`, `c-modern`, `c-projects` y `cpp-foundation`), 55 pruebas, 50 aprobadas, 0 fallos y 5 omitidas |
| `tests/ui/excel.spec.ts` en los siete proyectos de Chromium | 28 de 28, incluidas las comparaciones con las capturas de referencia existentes |
| Botones «Probar» de Agregaciones | 7 ejemplos en celular y laptop, 14 de 14. En cada sesión se comprobó la fórmula, la salida y que el motor se cargara solo al abrir la práctica |

**En total, 969 pruebas de Node aprobadas, 0 fallos y 5 omisiones.** Las dos tandas usaron la lista de archivos de `npm test`. Se pasó `--test-concurrency=3` a la primera y `--test-concurrency=1` a la segunda. La unión de ambas listas coincide con los 152 archivos `tests/*.test.ts` y `tests/*.test.mjs`, sin duplicados. Para las pruebas de navegador se usó `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000` con `playwright test tests/ui/excel.spec.ts --workers=1 --update-snapshots=none` sobre el sitio de producción.

En macOS, `c++` y `clang++` identificaron Apple Clang 21. Las pruebas omitieron dos casos de C que requieren `threads.h`, un caso de WebAssembly que requiere `wasm-ld` o `WASM_CC` y dos casos de Windows que requieren MSVC (Win32 y Winsock).

### Capturas y accesibilidad

Se revisaron las diez fichas del grupo y las siete anteriores en 320, 390, 768 y 1280 px. Las 68 vistas conservaron la navegación despejada, sin desbordamiento horizontal, errores de página ni descargas anticipadas del motor. Las 24 figuras del grupo tienen descripción. Con el texto al 200 % se abrieron las respuestas y soluciones mediante el teclado en las diez fichas a 320, 390 y 1280 px, sin desbordar el lector.

- [SUBTOTAL en celular, 390 px](capturas/g8-agregaciones-celular.png) muestra los saltos en la numeración de Sales, los dos totales y la restauración del libro.
- [AGGREGATE en laptop, 1280 px](capturas/g8-agregaciones-laptop.png) permite comparar el error de A192 y C191 con el resultado de B191.

## Alcance y reversión

- **Sin verificación en la herramienta de escritorio.** macOS denegó la automatización de Microsoft Excel con el código `-1743` antes de crear el libro de prueba. Quedan sin observar directamente el menú de la barra de estado, los gestos de Ocultar y Mostrar, la posible herencia de Moneda de I2 y la ejecución nativa de AGGREGATE. La guía presenta el formato como una posibilidad y explica cómo elegir General.
- La prueba con principiantes reales corresponde al responsable del curso. En el sitio construido, la ruta de la primera ficha termina en «Definición» y el enlace de AGGREGATE al grupo siguiente también lleva ese rótulo.
- Para deshacer esta entrega, aplica `git revert` a sus commits en orden inverso, desde el de cierre hasta `e33141e6` inclusive. La base anterior es `5553cebf`. Vuelve a ejecutar `npm run content:generate`, `npm run content:check` y las pruebas de Excel.
- El grupo siguiente en la ruta es [Funciones lógicas](../../../content/analisis-de-datos/excel/funciones-logicas).
