# G8 · Excel · Control de calidad y conciliación

Grupo reescrito · Node 22.24.0 · Base `b4345e21` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/control-de-calidad-y-conciliacion` indicó 6 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 6 fichas que ya existían, salvo los títulos que se indican abajo; dos son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y dos fichas tenían dos. «Completitud y rangos» es ahora «Completitud», y nace «Valores válidos», en el orden 45. «Cruces y conciliación» es «Conciliación», y nace «Cruzar dos listas», en el 55. El nombre «valores válidos» evita que «rango» signifique dos cosas: en este curso ya es un grupo de celdas.

«Unicidad y granularidad» es ahora «Granularidad», porque la clave única se enseñó en «Clave principal y clave externa». «Control de errores y excepciones» es «Lista de excepciones»: los errores de las fórmulas tienen su propio grupo. Las seis fichas de antes conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda.

Cambian dos cosas en los ejemplos. «Encontrar clientes sin compras» pasa a ser «Separar los encargos que no cuadran», porque un cliente sin compras no es una excepción: la ficha «Integridad referencial» explica que no rompe nada. «Comprobar pedidos únicos» cuenta las filas con ROWS en vez de COUNTA, que se salta las celdas vacías; el resultado es el mismo.

El lector trabaja en un libro nuevo, encargos.xlsx, con los pasteles por encargo de una tía. Los datos traen fallos a propósito y cada ficha encuentra uno: un cliente que no existe, un importe con un cero de más, un pago distinto, uno que falta y uno que sobra. Las cuatro fichas que ya tenían ejemplo ejecutable lo conservan sobre ventas.xlsx.

No hay maquetas nuevas. Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Control de calidad y conciliación](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion.md) | control de calidad | `0` — El motor del curso da lo mismo. Python, también. | 1–12 |
| [Granularidad](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/unicidad-y-granularidad.md) | granularidad | `0 · 4` — El motor del curso da lo mismo. Python, también. | 1–12 |
| [Integridad referencial](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial.md) | integridad referencial | `1` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Completitud](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos.md) | completitud | `1 · 0.8` — El motor del curso da lo mismo. Python, también. | 1–12 |
| [Valores válidos](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/valores-validos.md) | valores válidos | `1` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Conciliación](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion.md) | conciliación | `0` — El motor del curso da lo mismo. Python, también. | 1–12 |
| [Cruzar dos listas](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruzar-dos-listas.md) | cruzar dos listas | `195` · `199` · `-4` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Lista de excepciones](../../../content/analisis-de-datos/excel/control-de-calidad-y-conciliacion/control-de-errores-y-excepciones.md) | lista de excepciones | encargos `2` · `3` · `7` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las ocho preguntas de «Comprueba» y los ocho ejercicios y rehicieron las cuentas. Todas las cifras cuadran. Señalaron dos fallos graves:

- «Valores válidos» decía «Borra por error C3», y se leía como un paso. Quien lo siguiera estropeaba los datos de «Cruzar dos listas». Ahora pide imaginarlo, sin tocar la hoja.
- La nota de «Cruzar dos listas» describía mal lo que pasa cuando los números de una lista están guardados como texto. No sale «falta» en todas las filas: cada encargo aparece dos veces. Se corrigió y se comprobó en el motor.

Las demás correcciones que afectaban al lector:

- «Granularidad» daba por demostrada la frase cuando la resta da 0. Ahora dice que los datos no la contradicen y que decide quien sabe qué se anota en cada fila.
- «Integridad referencial» afirmaba que un código sin dueño casi nunca da error, y XLOOKUP sí lo da. Su segundo ejercicio repetía una frase de la definición y ahora pide qué pasa al quitar un taller.
- «Completitud» decía «réstalos» sin decir de dónde. Su última pregunta daba la respuesta.
- «Valores válidos» suponía que a 367 le falta un punto. Ahora solo dice que está mal y que hay que preguntarlo.
- «Conciliación» terminaba siempre en 0, y la ficha siguiente enseña que dos fallos pueden taparse. Ahora avisa. La tabla muestra los meses como están en la hoja, con fechas.
- «Cruzar dos listas» exige una clave que no se repita, aclara que donde falta se cuenta 0 y explica el signo de cada diferencia. El encargo de 45 y 54 se comprueba en la libreta antes de dar por buena una cifra.
- «Lista de excepciones» llamaba «qué hice» a cosas que están por hacer. La columna se llama ahora «decisión», y se dice cómo llegar del encargo al nombre del cliente.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/control-de-calidad-y-conciliacion` terminó con 8 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5720 archivos.
- Pasaron 103 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 4 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se hicieron además 205 comprobaciones: 121 fórmulas en el motor, leídas de las fichas publicadas, y 84 cuentas aparte, en Python. Cubren cada cifra de los ejemplos, las figuras, «Comprueba», «Error frecuente» y los ejercicios.
- Se dibujaron las 8 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La primera revisión en Chromium a 390 × 844 y 1280 × 800, en la [ejecución 51672237919](https://github.com/adndvlp/AllDoc/actions/runs/51672237919), terminó con 857 pruebas superadas y 1 fallida. Pasaron las 8 ejecuciones de práctica y 15 de las 16 lecturas de este grupo.
- Falló «Valores válidos» a 390 × 844. La hoja de su resultado, con diez filas y cuatro columnas, medía 4 px más que su recuadro y había que desplazarla.
- Se corrigió en las maquetas, `src/content/blocks/interfaz/styles.module.css`, y no en la ficha: en un recuadro estrecho, cada celda deja 4 px a los lados en vez de 6. Vale para las hojas dibujadas de todos los cursos. La estimación de anchos contaba igual los números de fila de una cifra y los de dos; se ajustó con esta medida y se volvieron a medir las hojas de todas las fichas nuevas de Excel, sin encontrar otra que se pase. La nueva revisión, en la [ejecución 51676981101](https://github.com/adndvlp/AllDoc/actions/runs/51676981101), pasó completa, con 858 pruebas. Entre ellas están las 8 fichas de este grupo en las dos pantallas y sus 8 pruebas de práctica.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- Los pasos en la ventana de Excel: crear y guardar el libro, añadir hojas, arrastrar las fórmulas y pegar los valores sobre la lista de excepciones.
- El cruce y la lista de excepciones se calcularon en el motor del curso con los números de encargo ya escritos, porque el motor no calcula sobre celdas derramadas al crear el libro. La fórmula que los reúne se comprobó aparte.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/auditoria-y-rendimiento`.
