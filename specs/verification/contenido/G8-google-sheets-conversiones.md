# G8 · Google Sheets · Conversiones

Grupo reescrito · Node 22.24.0 · Base `a207b4db` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/conversiones` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 2 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de cinco fichas a siete. Son nuevas:

- «TO_TEXT», que conserva la forma de la celda. «TEXT y TO_TEXT» enseña `TEXT`, en la que la forma la eliges tú, y dice cuándo basta con la otra.
- «TO_PURE_NUMBER», que quita el formato. «TO_PURE_NUMBER y N» enseña `N`, que convierte TRUE y FALSE en 1 y 0, y las distingue.

Las cinco que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Cambia un ejemplo: «TO_PURE_NUMBER y N» escribía las dos fórmulas entre llaves, algo que el curso no ha enseñado todavía. Ahora son dos fórmulas, una por celda, con los mismos resultados.

La versión anterior avisaba de que `NUMBERVALUE` no estaba en la lista de funciones de Google Sheets. La página de esa lista llega cortada y no se pudo volver a comprobar, así que la ficha de separadores solo compara en «Si vienes de Excel» cómo se hace en cada programa.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Conversiones](../../../content/analisis-de-datos/google-sheets/conversiones/definicion.md) | conversión de tipo | `300` — el texto 300 leído como número | 1–12 |
| [VALUE](../../../content/analisis-de-datos/google-sheets/conversiones/value.md) | función VALUE | `1200.5` — la coma de los miles no cuenta y el cero final sobra | 1–12 |
| [TO_TEXT](../../../content/analisis-de-datos/google-sheets/conversiones/to-text.md) | función TO_TEXT | `Con tarjeta: 25.00%` — se lee la celda, no el 0.25 que guarda | 1–12 |
| [TEXT y TO_TEXT](../../../content/analisis-de-datos/google-sheets/conversiones/text-y-to-text.md) | función TEXT | `2026-08` — el año, un guion y el mes de 2026-08-01 | 1–12 |
| [TO_PURE_NUMBER](../../../content/analisis-de-datos/google-sheets/conversiones/to-pure-number.md) | función TO_PURE_NUMBER | `46027` — días desde el 30 de diciembre de 1899 hasta el 5 de enero de 2026 | 1–12 |
| [TO_PURE_NUMBER y N](../../../content/analisis-de-datos/google-sheets/conversiones/to-pure-number-y-n.md) | función N | `1` y `0` — verdadero cuenta 1 y falso, 0 | 1–12 |
| [Conversión de separadores regionales](../../../content/analisis-de-datos/google-sheets/conversiones/conversion-de-separadores-regionales.md) | separadores regionales | `1234.5` — sin punto de miles y con la coma cambiada por punto | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la explicación del error de «TO_PURE_NUMBER», que enseñaba una fórmula sin decir qué preguntaba; la idea de «Conversión de separadores regionales», que hablaba de «los dos países» sin haberlos nombrado; el error de esa misma ficha, donde «dos puntos» podía leerse como el signo; y una frase de «TEXT y TO_TEXT» que presentaba como consejo lo que la ayuda da como regla.

## Verificación

- `npm run content:audit -- google-sheets/conversiones` terminó con 7 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5770 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 5 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 75 casos de control.
- Se dibujaron las 7 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 10 ejecuciones de práctica, se hace en GitHub al publicar este commit. **Su resultado se anota aquí en la entrega siguiente.**

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Los resultados se ejecutaron en el motor de la práctica, menos los de `TO_TEXT` y `TO_PURE_NUMBER`, que ese motor no tiene. Sus fichas siguen la ayuda de Google, usan hojas de Papelería en lugar del botón para probar, y del motor solo se cotejaron los números guardados. Queda por mirar en Google Sheets:

- Que `TO_TEXT` conserva los dos decimales de 25.00% y de $80.00, y que con un número escrito en la fórmula devuelve ese número sin formato.
- Que `TO_PURE_NUMBER` devuelve el texto 001 sin cambios.
- Que el error de `VALUE` con «12 kg» es `#VALUE!`. Lo da el motor; la ayuda dice que muestra un error, sin nombrarlo.
- Que `N` da 0 con un número guardado como texto. Lo da el motor, y la ayuda dice que cualquier otro valor da 0.
- Que en un archivo que sigue a Estados Unidos `VALUE` no reconoce 1.234,50.

Viene de la ayuda de Google, sin ejecutarse, que `VALUE` también entiende las horas: el motor no las acepta.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/expresiones-regulares`.
