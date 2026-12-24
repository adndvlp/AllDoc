# G8 · Excel · Validación de datos

Grupo reescrito · Node 22.24.0 · Base `40c87e42` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/validacion-de-datos` indicó 4 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 4 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Las afirmaciones sobre Excel se cotejaron con las páginas oficiales de Microsoft sobre validación de datos, listas desplegables, opciones de pegado, círculos en datos no válidos y la validación en los complementos de Office. De ahí salen que la regla actúa al escribir, que copiar o rellenar no avisa, que un pegado normal lleva también la regla de la celda copiada, que solo el estilo Detener bloquea y que una lista basada en una tabla se actualiza sola.

Se añadieron tres maquetas: `excel-validacion-de-datos`, el cuadro, que dibuja solo los campos del caso que enseña la ficha; `excel-aviso-de-validacion`, el aviso de rechazo, y `excel-lista-en-celda`, la lista abierta bajo una celda. Están en `formato-v1.md` y en `tests/content-maquetas.test.mjs`.

Los ejemplos usan SalesCopy o Scratch y terminan quitando la regla y dejando los valores como estaban. «Validación de datos» usa la lista de estados completa, con cancelled y pending, y «Validación personalizada» cambia el título del ejemplo a «Evitar un número repetido», porque «id» no se había explicado. Las claves son las mismas.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Validación de datos](../../../content/analisis-de-datos/excel/validacion-de-datos/definicion.md) | validación de datos | `completed, cancelled y pending` — La lista de G8 ofrece los tres estados escritos en Origen. | 1–12 |
| [Listas desde rangos](../../../content/analisis-de-datos/excel/validacion-de-datos/listas-desde-rangos.md) | lista desde un rango | `P1, P2 y P3` — Son los valores de Products!A2:A4, que tienen el nombre ProductosID. | 1–12 |
| [Restricciones numéricas y fechas](../../../content/analisis-de-datos/excel/validacion-de-datos/restricciones-numericas-y-fechas.md) | validación con límites | `-1 se rechaza` — Es menor que el mínimo, 1. Con Cancelar, E3 conserva su 1. | 1–12 |
| [Validación personalizada](../../../content/analisis-de-datos/excel/validacion-de-datos/validacion-personalizada.md) | validación personalizada | `101 se rechaza en A3` — Habría dos 101, en A2 y A3, y la regla da FALSE. Con Cancelar, A3 conserva 102. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las cuatro fichas resolvió «Comprueba» y los ejercicios. Todo coincidió con las respuestas publicadas. Señaló unos cuarenta puntos y se corrigieron los que afectaban al lector. En tres fichas la regla se quitaba antes de la pregunta que la necesitaba; ahora se quita después, y se dice qué valor devolver a la celda. «Validación de datos» cuenta qué se ve cuando se rechaza un valor, explica las dos casillas, da el texto exacto de Origen con el aviso del punto y coma en el mismo paso, y advierte que pegar puede llevarse la regla. «Listas desde rangos» muestra un rango escrito en Origen y explica qué pasa al añadir un producto. «Restricciones numéricas y fechas» nombra los campos de las fechas, que el ejercicio pedía sin haberlos enseñado, y dicta el título y el mensaje. «Validación personalizada» reescribe la idea intuitiva, que se podía leer de dos formas. Quedaron sin cambiar dos sugerencias: los nombres de función siguen en inglés con el español al lado, como en todo el curso, y no se afirma que la lista distinga mayúsculas, porque la ayuda consultada no lo dice.

## Verificación

- `npm run content:audit -- excel/validacion-de-datos` terminó con 4 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 72 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Las filas de cada resultado se recalcularon aparte y 15 recuentos se comprobaron con fórmulas en IronCalc 0.9.1.
- Se dibujaron las 4 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51471250414](https://github.com/adndvlp/AllDoc/actions/runs/51471250414). Terminó bien, con 506 pruebas superadas y ninguna fallida. Pasaron las 8 lecturas del grupo, 4 a 390 × 844 y 4 a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: los pasos completos de los cuatro ejemplos; los rótulos Detener, Reintentar y Personalizada, que la ayuda traduce también de otras formas; el punto y coma en Origen; que un nombre sin el signo = dé una sola opción; que la lista crezca al escribir bajo tProducts cuando el nombre se creó con A2:A4; que un valor equivocado entre al pegarlo y que G8 pierda su regla; que Cancelar recupere el valor anterior; las fechas escritas como 2026-01-01 en el cuadro; y que Excel adapte la fórmula a cada celda, algo que el ejemplo oficial supone sin decirlo. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/formato-condicional`.
