# G8 · Excel · Auditoría y rendimiento

Grupo reescrito · Node 22.24.0 · Base `a6f1e9f9` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/auditoria-y-rendimiento` indicó 6 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 6 fichas que ya existían, salvo los títulos que se indican abajo; cuatro son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y tres fichas mezclaban varios:

- «Auditoría y rendimiento» definía el tema y además enseñaba a ver las fórmulas. Nace «Mostrar fórmulas», en el orden 15.
- «Evaluar fórmula y errores» es ahora «Evaluar fórmula», y nace «Comprobación de errores», en el 35.
- «Rangos acotados y funciones volátiles» es «Rangos acotados». Nacen «Funciones volátiles», en el 55, y «Cálculos repetidos», en el 65.

Las seis fichas de antes conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda.

Cinco ejemplos cambian de título. «Mostrar fórmula» es «Revisar una factura», y lo que enseñaba pasa a la ficha nueva. «Evaluar condición» es «Encontrar el paso que falla». «Detectar ciclo» es «Encontrar el círculo», porque «ciclo» no se había explicado. «Probar recálculo» es «Probar el cálculo manual». «Evitar cálculo repetido» es «Contar las filas que recorre», y LET pasa a la nota de «Cálculos repetidos».

El lector trabaja en un libro nuevo, taller.xlsx, con la factura de un taller de bicicletas. Cada ficha le hace un cambio, y al terminar la hoja queda como la necesita la siguiente. «Rangos acotados» conserva su ejemplo ejecutable sobre ventas.xlsx, en la zona A2551:A2552 de Scratch.

## Maquetas nuevas

- La hoja de Excel puede dibujar las flechas de Rastrear precedentes y Rastrear dependientes, con el campo `flechas`, y los triángulos verdes, con `avisos`.
- Hay tres cuadros nuevos: Evaluar fórmula, Comprobación de errores y un aviso de Excel con sus botones.

Cada una se describe en `formato-v1.md`, tiene su alternativa textual y sus errores en español, y se comprueba en `tests/content-maquetas.test.mjs`. Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Auditoría y rendimiento](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/definicion.md) | auditoría | `143` y, corregido, `154` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Mostrar fórmulas](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/mostrar-formulas.md) | Mostrar fórmulas | `=SUM(D2:D5)` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Precedentes y dependientes](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes.md) | precedentes y dependientes | `140` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Evaluar fórmula](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/evaluar-formula-y-errores.md) | Evaluar fórmula | `147` y, corregido, `77` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Comprobación de errores](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/comprobacion-de-errores.md) | Comprobación de errores | `34` y, corregido, `61` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Referencias circulares](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/referencias-circulares.md) | referencia circular | `140` — El motor del curso también detecta el círculo y muestra `#CIRC!` en vez de 0. Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Cálculo automático y manual](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual.md) | cálculo automático y cálculo manual | `176` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Funciones volátiles](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/funciones-volatiles.md) | función volátil | un número del 1 al 4 — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Rangos acotados](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles.md) | rango acotado | `1048576 · 8` — El motor del curso da lo mismo. Python, también. | 1–12 |
| [Cálculos repetidos](../../../content/analisis-de-datos/excel/auditoria-y-rendimiento/calculos-repetidos.md) | cálculo repetido | `29%` · `14%` · `43%` · `14%` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las diez preguntas de «Comprueba» y los diez ejercicios y rehicieron las cuentas. No señalaron fallos graves. Una cifra estaba mal: en «Cálculos repetidos», las celdas que se leen en un año son 729 y no 728, porque el primer día también lee una.

Las correcciones que más afectaban al lector:

- «Auditoría y rendimiento» preguntaba «¿cuál no habría cambiado?» y la respuesta eran dos celdas. Ahora pide los dos valores. El paso de guardar dice dónde va el nombre.
- «Precedentes y dependientes» decía que los precedentes están «hacia arriba», y en la hoja están a la izquierda. Ahora solo dice qué son.
- «Comprobación de errores» da los nombres de las tres reglas también en inglés y explica Omitir error antes de preguntarlo. La hoja se llama Piezas, una palabra que el texto ya usaba.
- «Cálculo automático y manual» pedía en el ejercicio algo que no había mostrado: qué pasa con lo pendiente al volver a Automático. Ahora el ejemplo termina con ese paso. «Comprueba» pide imaginar el cambio, sin tocar la hoja. Se añadió que guardar el libro también calcula y que las versiones nuevas tachan los resultados viejos; las dos cosas están en la ayuda de Microsoft.
- «Rangos acotados» nombra SUMPRODUCT en sus preguntas, porque SUM se detiene en la última fila usada y con ella la respuesta sería otra.
- «Cálculos repetidos» repetía en «Comprueba» un resultado que ya estaba impreso en otra ficha. Ahora usa otro límite y otro descuento.
- Cuatro figuras mostraban seleccionada una celda que los pasos no pedían seleccionar. Los pasos y las figuras ya coinciden.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/auditoria-y-rendimiento` terminó con 10 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5724 archivos.
- Pasaron 105 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 1 ejemplo ejecutable cotejado con `_salidas.json` en IronCalc 0.9.1. Se hicieron además 212 comprobaciones: 118 fórmulas en el motor, leídas de las fichas publicadas, y 94 cuentas aparte, en Python. Cubren cada cifra de los ejemplos, las figuras, «Comprueba», «Error frecuente» y los ejercicios.
- Se dibujaron las 10 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51680053436](https://github.com/adndvlp/AllDoc/actions/runs/51680053436). Pasó completa, con 880 pruebas. Incluye las 20 lecturas de este grupo, 10 fichas en dos pantallas, y las 2 ejecuciones de práctica.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- El texto exacto del aviso de referencia circular, y el 0 que Excel muestra en esa celda. El motor del curso también detecta el círculo, pero muestra `#CIRC!`.
- La disposición de los cuadros Evaluar fórmula y Comprobación de errores, y que el 10% se vea como 0.1 con las fórmulas a la vista.
- En qué celdas dibuja Excel el triángulo verde. Las reglas se tomaron de la ayuda de Microsoft.
- Los textos de la barra de estado, el cálculo manual y los resultados tachados.
- El sorteo se probó en el motor, 60 veces, y salieron los cuatro números. Que cambie con cualquier edición se tomó de la documentación de Microsoft.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/archivos-colaboracion-y-proteccion`.
