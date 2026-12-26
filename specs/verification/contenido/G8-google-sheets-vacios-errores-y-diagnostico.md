# G8 · Google Sheets · Vacíos, errores y diagnóstico

Grupo reescrito · Node 22.24.0 · Base `0a4a27ae` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/vacios-errores-y-diagnostico` indicó 9 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 9 fichas que ya existían; 6 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de nueve fichas a quince. Son nuevas:

- «Texto vacío», que «ISBLANK» usaba sin explicar.
- «Errores de fórmula», sobre cómo seguir un error hasta la celda donde empezó. Hace falta antes de «IFERROR», para no tapar un error sin entenderlo.
- «ISERROR», «ISFORMULA», «FORMULATEXT» e «ISREF». Cada una compartía ficha con otra función.

Las nueve que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Donde una ficha juntaba dos funciones, enseña la más avanzada y se apoya en la nueva para la otra. Cambian estos ejemplos:

- «ISNUMBER e ISTEXT», «ISERROR y ERROR.TYPE» y «TYPE e ISFORMULA» hacían dos preguntas en una sola fórmula con llaves, algo que el curso no ha enseñado todavía. Ahora son dos fórmulas, una por celda, con los mismos resultados.
- «FORMULATEXT, ISREF y CELL» añade a la fórmula que tenía otra con `CELL`, que es lo que enseña ahora.

Tres fichas de grupos anteriores mencionan palabras que se enseñan aquí, y ahora lo avisan en su cabecera con `anticipa`: «Tipos y formatos», «Números y texto» y «Funciones y argumentos». Su texto no cambia.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Vacíos, errores y diagnóstico](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/definicion.md) | dato faltante | `TRUE` — E6 de Clientes no tiene nada | 1–12 |
| [Texto vacío](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/texto-vacio.md) | texto vacío | `20, nada, 16` — la regla no tiene cantidad | 1–12 |
| [ISBLANK](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isblank.md) | función ISBLANK | `TRUE` y `FALSE` — B3 no tiene nada; D3 tiene una fórmula | 1–12 |
| [ISNUMBER e ISTEXT](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isnumber-e-istext.md) | prueba de tipo | `TRUE` y `TRUE` — 101 es un número y Ana, un texto | 1–12 |
| [Errores de fórmula](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-de-formula.md) | error de fórmula | `5, 3, 5` y `13` — 60 ÷ 12, 90 ÷ 30, 40 ÷ 8 y su suma | 1–12 |
| [IFERROR](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iferror.md) | función IFERROR | `Sin denominador` — 100 ÷ 0 no se puede | 1–12 |
| [ISERROR](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iserror.md) | función ISERROR | `bien, revisar, bien` — solo D3 divide entre una celda vacía | 1–12 |
| [IFNA e ISNA](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/ifna-e-isna.md) | error no disponible | `No encontrado` — NA() es el error que IFNA cambia | 1–12 |
| [ISERROR y ERROR.TYPE](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iserror-y-error-type.md) | código de error | `TRUE` y `2` — #DIV/0! es el 2 en la lista de Google | 1–12 |
| [Errores frecuentes](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-frecuentes.md) | mensaje de error | `#DIV/0!` — 1 ÷ 0 no se puede | 1–12 |
| [ISFORMULA](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isformula.md) | función ISFORMULA | `TRUE` — J2 contiene =E2*F2 | 1–12 |
| [TYPE e ISFORMULA](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/type-e-isformula.md) | código de tipo | `1` y `TRUE` — 200 es un número y sale de una fórmula | 1–12 |
| [FORMULATEXT](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/formulatext.md) | función FORMULATEXT | `=E2*F2` — la fórmula de J2 | 1–12 |
| [ISREF](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isref.md) | función ISREF | `TRUE` y `FALSE` — una referencia y un texto | 1–12 |
| [FORMULATEXT, ISREF y CELL](../../../content/analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/formulatext-isref-y-cell.md) | función CELL | `=E2*F2` y `200` — la fórmula de J2 y su valor | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la pregunta de «Texto vacío», que repetía lo que ya decía la ficha y ahora pide predecir dos celdas después de un cambio; el código de lavadora «E2» de una comparación, que se confundía con el nombre de una celda; el ejercicio de «Errores de fórmula», cuya solución no explicaba cada celda; y la tabla de «CELL», demasiado ancha para un celular, que queda en dos columnas.

## Verificación

- `npm run content:audit -- google-sheets/vacios-errores-y-diagnostico` terminó con 15 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5759 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 11 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 228 casos de control.
- Se dibujaron las 15 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 22 ejecuciones de práctica, se hizo en GitHub. La ejecución 51880554163, del commit `3c19eb95`, pasó completa: 1186 comprobaciones, sin fallos ni reintentos, con 401 fichas en celular y en laptop y las 11 prácticas de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las cuentas y los errores se ejecutaron en el motor de la práctica. Queda por mirar en Google Sheets:

- El recuadro que explica el error al dejar el mouse sobre la celda («Errores de fórmula»). Lo describe un artículo de Zapier, no la ayuda de Google.
- El `#N/A` de `ERROR.TYPE` cuando la celda no tiene ningún error. Lo da el motor; la ayuda de Google no lo dice.
- Las palabras de `CELL`. La ayuda de Google en español las traduce («fila», «columna») y el motor solo acepta las inglesas; la ficha enseña las inglesas y lo avisa.
- El `#NAME?` de `CELL` cuando faltan las comillas. Lo da el motor.
- El `#REF!` que queda en las fórmulas al eliminar la fila que usaban, y la opción Deshacer del menú Editar.

No se enseña lo que no se pudo comprobar o en lo que el motor y Google no coinciden: `ISFORMULA` con algo que no es una celda, un ejemplo ejecutado de `#NUM!`, `CELL` con "address", los códigos 64 y 128 de `TYPE`, e `IFERROR` sin su segundo argumento.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/busqueda-y-referencia`.
