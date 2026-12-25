# G8 · Cierre de Excel

Tecnología cerrada · Node 22.24.0 · Base `92ef001d` · [Cierre por tecnología](../../contenido/07-didactica.md#cierre-por-tecnología) · [Registro de Excel](G8-excel.md)

Excel tiene 37 grupos y 323 páginas. De ellas, 322 son fichas con texto propio y una, Archivo, muestra sin cambios la ficha compartida. El curso empezó G8 con 259 fichas; las demás salieron de separar conceptos que compartían ficha y de montar fichas compartidas.

## Requisitos del cierre

| Requisito | Resultado |
| --- | --- |
| La auditoría da cero errores y cero pendientes | `npm run content:audit -- analisis-de-datos/excel`: 322 fichas, 322 en el contrato, 0 pendientes, 0 errores y 0 avisos |
| Todas las fichas tienen su revisión registrada | Las 323 páginas aparecen en la bitácora de su grupo. Se comprobó una por una, por título o por nombre de archivo |
| `npm test` | 1.023 pruebas: 981 pasan, 4 se omiten y 38 no se pueden ejecutar en este entorno. Ninguna es de Excel. Ver [Pruebas que no se pueden ejecutar aquí](#pruebas-que-no-se-pueden-ejecutar-aquí) |
| `npm run typecheck` y `npm run typecheck:tests` | Sin errores |
| `npm run content:check` | 777 grupos, 4.861 fichas y 5.737 archivos verificados |
| `npm run build` | El sitio se genera sin errores, con 7.182 páginas HTML, en 11 min 53 s. Las 323 páginas de Excel están y ninguna enlaza «Definición» en Anterior o Siguiente |
| Carga de la portada y de una ficha | Calculada sobre el sitio construido. Ver [Carga](#carga) |

La revisión en celular y laptop del último grupo pasó en GitHub, en la [ejecución 51730795715](https://github.com/adndvlp/AllDoc/actions/runs/51730795715), con 932 pruebas. Leyó las 323 páginas de Excel en las dos pantallas. Este cierre cambió el lector, así que GitHub volvió a leer todas las fichas reescritas al publicarlo, en la [ejecución 51769225138](https://github.com/adndvlp/AllDoc/actions/runs/51769225138). También pasó completa: 932 pruebas y ningún fallo, con las 323 páginas de Excel en las dos pantallas.

## Pendientes antiguos que se resuelven

Los primeros grupos anotaron cinco defectos que afectaban a todo el curso y dejaron su arreglo para una entrega aparte.

| Defecto | Anotado en | Arreglo |
| --- | --- | --- |
| «Anterior» y «Siguiente» llamaban «Definición» a la primera ficha de cada grupo | [Edición y pegado](G8-excel-edicion-y-pegado.md), [Tablas de Excel](G8-excel-tablas-de-excel.md) | Muestran el título de la ficha. En el menú y en la miga de pan sigue «Definición», porque allí se lee debajo del nombre del grupo. Cambia en 1.128 fichas de todo el sitio |
| «Antes de empezar» enlazaba Archivo por ver la pestaña Archivo en un dibujo | [Edición y pegado](G8-excel-edicion-y-pegado.md), [Fórmulas](G8-excel-formulas-y-operadores.md), [Referencias](G8-excel-referencias.md), [Tablas de Excel](G8-excel-tablas-de-excel.md) | Los rótulos que la aplicación dibuja siempre ya no cuentan como uso de un concepto, salvo que la ficha los elija o los resalte. Se quitan 67 enlaces a Archivo; quedan los 48 de las fichas que sí usan archivos. También se quitan uno a Importación y conexiones y otro a Formatos de número |
| Las hojas dibujadas alineaban a la derecha también el texto | [Edición y pegado](G8-excel-edicion-y-pegado.md), [Referencias](G8-excel-referencias.md) | Como en Excel, los números van a la derecha, el texto a la izquierda, y TRUE, FALSE y los errores al centro. `hoja.texto` nombra las celdas que guardan cifras como texto. La usa «LEFT, RIGHT y MID» |
| Los resultados llevaban un botón de copiar que no servía | [Fórmulas](G8-excel-formulas-y-operadores.md), [Referencias](G8-excel-referencias.md) | Los bloques `text`, que en las fichas reescritas son siempre resultados, ya no lo llevan |
| Tres avisos A6 en fichas publicadas: Nuevo, Fecha y Abril | [Primer grupo](G6.md), [Edición y pegado](G8-excel-edicion-y-pegado.md) | Se corrigió el texto de «Mover y copiar hojas» y de «Buscar y reemplazar» |

La «comprobación en el sitio construido» de los cinco primeros grupos también queda hecha: la revisión de GitHub construye el sitio y lee en él todas las fichas reescritas.

## Carga

`tests/ui/content-load.spec.ts` mide en Chromium los bytes de JavaScript descomprimidos. En este entorno no hay Chromium, así que la cifra se calculó sobre `build/`: los archivos que `client-manifest.json` asigna a la ruta de cada página, sumados sin comprimir.

| Página | Archivos | Cálculo de hoy | Medición anterior |
| --- | ---: | ---: | ---: |
| Portada | 5 | 7.282.203 | 7.205.588 |
| Excel, Rangos y selección | 15 | 11.310.461 | 14.806.547 |
| Google Sheets, Celdas y rangos | 15 | 11.188.281 | 14.807.435 |

- La portada sube un 1,1 % y sigue sin pedir ningún grupo de fichas.
- La ficha de Excel pide solo su grupo, `libro-hojas-y-celdas`, de 120.651 bytes. La diferencia con Google Sheets, que todavía no está reescrito, es de 122.180 bytes: casi todo es ese grupo, que ahora lleva dibujos.
- **Las dos columnas no se obtienen igual.** El navegador cuenta también lo que adelanta para los enlaces visibles, y este cálculo no. Por eso la bajada de las fichas no se toma como una mejora.
- El archivo más pesado de las fichas, de 3.772.314 bytes, es el índice de las 7.000 páginas que comparten todos los cursos. No depende de Excel.

La prueba esperaba el nombre antiguo del archivo de cada grupo y habría fallado con cualquier curso reescrito. Ahora reconoce los dos nombres. **Falta medirla en un navegador.**

## Pruebas que no se pueden ejecutar aquí

Las mismas 38 fallaban antes de este cierre. Todas necesitan algo que el entorno no tiene. Ninguna se quitó ni se cambió.

| Pruebas | Qué falta |
| --- | --- |
| 27 de Python en el navegador: pandas, NumPy, SciPy, Matplotlib, Seaborn, SQLAlchemy, sqlite3, openpyxl, json, Requests, HTTPX y el propio entorno | Los paquetes se descargan de cdn.jsdelivr.net, y la red de este entorno no permite ese sitio |
| 3 de R en el navegador | Los paquetes que descarga `npm run prepare:r`. No se han instalado, porque ningún curso reescrito los necesita todavía |
| 5 de C moderno: C23 y sus cuatro ejemplos | Un compilador con C23 completo. Aquí hay GCC 13 y Clang 18 |
| 1 de C++ moderno | La biblioteca de C++23 |
| 1 de C con ASan y UBSan, y 1 del proyecto de inventario en C | Las bibliotecas de ASan, y la orden `rm` en la ruta limitada de esa prueba |

## Pendientes

- **Excel de escritorio.** Los pasos de interfaz están contrastados con la ayuda de Microsoft y con el motor de la práctica, pero no se han ejecutado en Excel. Cada bitácora dice qué quedó sin verificar.
- **Lectura con principiantes reales y revisión del responsable.** Corresponden al autor del curso.
- **Medición de la carga en un navegador**, con la prueba ya corregida.
- **Pruebas de los otros lenguajes** en un equipo con los compiladores y los paquetes que faltan aquí.

## Cómo revertir

Cada grupo se revierte con su propio commit. Para deshacer solo este cierre basta con `git revert` de sus commits y `npm run content:generate`. Las fichas de Excel no cambian de dirección ni de ID.

## Siguiente

[Google Sheets](G8-google-sheets.md), en el orden de [07 · didáctica](../../contenido/07-didactica.md#g8--reescritura-por-grupo-repetible). Antes de su primer grupo hacían falta tres cosas, ya resueltas en [Celdas y rangos](G8-google-sheets-celdas-y-rangos.md): dibujar su ventana, permitir que una ficha montada tenga su propia referencia oficial y revisar los textos compartidos que hoy hablan solo de Excel.
