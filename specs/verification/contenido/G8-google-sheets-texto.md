# G8 · Google Sheets · Texto

Grupo reescrito · Node 22.24.0 · Base `fdb7ea49` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/texto` indicó 12 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 12 fichas que ya existían; 5 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de doce fichas a diecisiete. Son nuevas:

- «LEFT y RIGHT», que toman un extremo del texto. «LEFT RIGHT MID» enseña `MID`, que toma la parte de en medio.
- «TRIM». «TRIM y CLEAN» enseña `CLEAN` y cómo se usan las dos juntas.
- «SUBSTITUTE», que busca un texto. «REPLACE y SUBSTITUTE» enseña `REPLACE`, que va a un lugar, y las compara.
- «CHAR y CODE» y «La función T», que compartían ficha con `REPT`.

Las doce que ya estaban conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Cambian tres ejemplos:

- «LEFT RIGHT MID»: las tres funciones iban entre llaves, algo que el curso no ha enseñado todavía. Ahora son tres fórmulas, una por celda. El código pasa de MX-123 a MX-123-A, porque con el anterior `MID` y `RIGHT` daban lo mismo.
- «UPPER LOWER PROPER»: sin llaves, en dos fórmulas y con los mismos resultados.
- «REPLACE y SUBSTITUTE»: solo usaba `SUBSTITUTE`. Se añade la fórmula con `REPLACE`, que da el mismo resultado.

La hoja dibujada quitaba los espacios repetidos y los saltos de línea de una celda, y varias fichas de este grupo tratan justo de ellos. Ahora los muestra tal como están escritos. El cambio está en los estilos de la hoja y vale para todas las fichas.

Tres frases de grupos anteriores usaban la palabra carácter antes de que se enseñe aquí. «Números y texto», «ISREF» y «Texto vacío» dicen ahora lo mismo sin ella.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Texto](../../../content/analisis-de-datos/google-sheets/texto/definicion.md) | función de texto | `ANA` — Ana con todas sus letras en mayúscula | 1–12 |
| [LEFT y RIGHT](../../../content/analisis-de-datos/google-sheets/texto/left-y-right.md) | función LEFT | `Mex` y `.com` — tres letras del principio y cuatro caracteres del final | 1–12 |
| [LEFT RIGHT MID](../../../content/analisis-de-datos/google-sheets/texto/left-right-mid.md) | función MID | `MX, 123` y `A` — dos, tres y un carácter; el número empieza en el cuarto | 1–12 |
| [LEN](../../../content/analisis-de-datos/google-sheets/texto/len.md) | función LEN | `6` — dos letras, un guion y tres cifras | 1–12 |
| [TRIM](../../../content/analisis-de-datos/google-sheets/texto/trim.md) | función TRIM | `Ana Paz` y `7` — de 12 caracteres se quitan 5 espacios | 1–12 |
| [CHAR y CODE](../../../content/analisis-de-datos/google-sheets/texto/char-y-code.md) | número de carácter | `65` y `B` — la A es el 65 y la B, el 66<br>`Ana` y `Mexico, en dos líneas` — el carácter 10 va entre los dos | 1–12 |
| [TRIM y CLEAN](../../../content/analisis-de-datos/google-sheets/texto/trim-y-clean.md) | función CLEAN | `Ana` — se quitan el salto y cuatro espacios | 1–12 |
| [UPPER LOWER PROPER](../../../content/analisis-de-datos/google-sheets/texto/upper-lower-proper.md) | función UPPER | `Ana Lopez` y `ana@example.com` — mayúscula inicial en dos palabras; todo en minúsculas | 1–12 |
| [FIND y SEARCH](../../../content/analisis-de-datos/google-sheets/texto/find-y-search.md) | función FIND | `4` — tres letras delante de la arroba | 1–12 |
| [SUBSTITUTE](../../../content/analisis-de-datos/google-sheets/texto/substitute.md) | función SUBSTITUTE | `5512345678` — las diez cifras sin los dos espacios | 1–12 |
| [REPLACE y SUBSTITUTE](../../../content/analisis-de-datos/google-sheets/texto/replace-y-substitute.md) | función REPLACE | `MX_123` y `MX_123` — el guion es el tercer carácter | 1–12 |
| [CONCAT y CONCATENATE](../../../content/analisis-de-datos/google-sheets/texto/concat-y-concatenate.md) | función CONCATENATE | `MX-123` — las tres piezas en orden | 1–12 |
| [TEXTJOIN y JOIN](../../../content/analisis-de-datos/google-sheets/texto/textjoin-y-join.md) | función TEXTJOIN | `Ana, Luis, Marta` — dos separadores entre tres nombres | 1–12 |
| [SPLIT](../../../content/analisis-de-datos/google-sheets/texto/split.md) | función SPLIT | `CDMX` y `Mexico` — partir por el guion da dos trozos | 1–12 |
| [EXACT](../../../content/analisis-de-datos/google-sheets/texto/exact.md) | función EXACT | `FALSE` — cambian las mayúsculas | 1–12 |
| [La función T](../../../content/analisis-de-datos/google-sheets/texto/t.md) | función T | `web` y `vacío` — web es un texto y 2, un número | 1–12 |
| [CHAR CODE REPT T](../../../content/analisis-de-datos/google-sheets/texto/char-code-rept-t.md) | función REPT | `#####` — cinco veces un signo | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: el ejemplo de «LEFT RIGHT MID», en el que dos funciones daban lo mismo; una respuesta de «La función T» que decía que la función convierte, cuando su error frecuente explica que no lo hace; la frase para recordar de esa ficha, que solo valía para los números; y cuatro hojas demasiado anchas para un celular, en «LEFT y RIGHT», «FIND y SEARCH», «CONCAT y CONCATENATE» y «SPLIT».

## Verificación

- `npm run content:audit -- google-sheets/texto` terminó con 17 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5768 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 17 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 213 casos de control.
- Se dibujaron las 17 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 34 ejecuciones de práctica, se hizo en GitHub. La ejecución 51908101813, del commit `a207b4db`, pasó completa: 1316 comprobaciones, sin fallos ni reintentos, con 434 fichas en celular y en laptop y las 17 prácticas de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Los resultados se ejecutaron en el motor de la práctica, menos los de `SPLIT` y `JOIN`, que ese motor no tiene. Los de `SPLIT` se calcularon con un programa aparte, que sigue la regla de la ayuda de Google; por eso su ejemplo no lleva botón para probar y se hace en un archivo propio. Queda por mirar en Google Sheets:

- Cómo reparte `SPLIT` los trozos, también cuando el separador es una palabra.
- Que `JOIN` no se salta las celdas vacías.
- Cómo se ve una celda con dos líneas, y que `TRIM` no quita el salto de línea.
- Que `SUBSTITUTE` distingue mayúsculas de minúsculas. Lo hace el motor; la ayuda no lo dice.
- Que `CONCATENATE` une 0.25 cuando la celda muestra 25%. En el motor se comprobó con el valor de la celda.
- La opción Dividir el texto en columnas del menú Datos.

Vienen de la ayuda de Google, sin ejecutarse: el límite de 32,000 caracteres de `REPT` y el espacio especial de las páginas web que `TRIM` no quita.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/conversiones`.
