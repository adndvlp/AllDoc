# G8 · Excel · Formato condicional

Grupo reescrito · Node 22.24.0 · Base `f6068c91` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/formato-condicional` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Las afirmaciones sobre Excel se cotejaron con las páginas oficiales de Microsoft sobre formato condicional, fórmulas en las reglas, búsqueda de duplicados, prioridad de las reglas, y barras, escalas e iconos. De ahí salen que el formato de la regla se ve por encima del que se pone a mano, que la regla de duplicados cuenta cada valor en todo el rango, que las reglas nuevas entran arriba, que gana la primera si dos chocan y que tres iconos cortan en el 67 % y el 33 %. Los rótulos en español se contrastaron con la ayuda y con otras páginas en español; los que no se encontraron están en la lista del final.

La maqueta `hoja` admite ahora cuatro campos: `formato` pinta celdas de rojo, amarillo o verde, y `barras`, `escala` e `iconos` calculan el dibujo a partir de los números de la figura. Cada color lleva también un borde distinto y la descripción accesible dice qué celdas lo tienen, así que la figura se entiende sin ver los colores. Se añadieron tres maquetas: `excel-regla-para-resaltar`, `excel-nueva-regla-de-formato` y `excel-administrador-de-reglas`. Todo está en `formato-v1.md` y en `tests/content-maquetas.test.mjs`.

Los ejemplos usan SalesCopy y LeadsCopy y terminan quitando las reglas. Las claves y los títulos de los ejemplos son los mismos.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Formato condicional](../../../content/analisis-de-datos/excel/formato-condicional/definicion.md) | formato condicional | `Solo I4, que dice 600, se pinta` — 600 es el único importe mayor que 300. Los tres 300 no cumplen «mayor que 300». | 1–12 |
| [Reglas con fórmulas](../../../content/analisis-de-datos/excel/formato-condicional/reglas-con-formulas.md) | regla con fórmula | `La fila 4 se pinta de A4 a I4` — G4 dice cancelled y $G fija la columna del estado para toda la fila. | 1–12 |
| [Duplicados](../../../content/analisis-de-datos/excel/formato-condicional/duplicados.md) | resaltar duplicados | `B2, B4 y B6 se pintan` — ana@example.com está tres veces en B2:B6. Los otros dos correos están una vez. | 1–12 |
| [Barras, escalas e iconos](../../../content/analisis-de-datos/excel/formato-condicional/barras-escalas-e-iconos.md) | barras escalas e iconos | `La barra de 600 es la más larga; las de 100, las más cortas` — Cada barra mide su importe dividido entre 600, el mayor. | 1–12 |
| [Administrar reglas](../../../content/analisis-de-datos/excel/formato-condicional/administrar-reglas.md) | administrar reglas | `I3, I4, I5 e I8 se pintan de amarillo` — Son los importes mayores que 250 en I2:I9. Con I2:I5, I8 quedaba fuera. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las cinco fichas resolvió las diez preguntas de «Comprueba» y los ejercicios. Todo coincidió con las respuestas publicadas. Señaló unos veinte puntos y se corrigieron los que afectaban al lector. Las cinco fichas dicen ahora que las reglas se quitan al final, después del ejercicio, y que un valor cambiado para probar se deshace antes de seguir. «Formato condicional» aclara que los dos tonos de las filas son de la tabla. «Reglas con fórmulas» explica dónde está el campo de la fórmula y avisa de lo que hacen ahí las flechas del teclado. «Duplicados» trabaja en la copia, LeadsCopy, y muestra el cuadro con Único, que antes solo se nombraba. «Barras, escalas e iconos» dibuja los tres formatos en un libro de ejemplo, sin datos que el lector no tiene, y hace la cuenta de los límites paso a paso. «Administrar reglas» cambia la idea intuitiva, que hablaba de permisos y no de un orden, enseña a mostrar las reglas de toda la hoja y a eliminar una sola, y explica Detener si es verdad con un caso concreto.

## Verificación

- `npm run content:audit -- excel/formato-condicional` terminó con 5 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 73 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Las filas de cada resultado se recalcularon aparte y 28 recuentos se comprobaron con fórmulas en IronCalc 0.9.1.
- Se dibujaron las 5 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51473759955](https://github.com/adndvlp/AllDoc/actions/runs/51473759955). Terminó bien, con 516 pruebas superadas y ninguna fallida. Pasaron las 10 lecturas del grupo, 5 a 390 × 844 y 5 a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: los pasos completos de los cinco ejemplos y los colores exactos; los rótulos Es mayor que, Es menor que, las instrucciones de esos cuadros, Relleno amarillo con texto amarillo oscuro, los seis tipos de regla de la lista, Regla (aplicada en el orden mostrado), Mostrar reglas de formato para y Eliminar regla; el orden de los colores de Relleno sólido; que Excel proponga un número al abrir el cuadro; que las flechas del teclado añadan celdas en el campo de la fórmula; y cuántas veces hay que pulsar Ctrl+Z después de escribir un correo, que Excel puede convertir en enlace. Las barras de la figura se dibujan en proporción al mayor valor; Excel puede dejar un pequeño margen. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/tablas-dinamicas`.
