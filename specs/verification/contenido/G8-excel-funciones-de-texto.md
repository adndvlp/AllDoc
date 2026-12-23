# G8 · Excel · Funciones de texto

Grupo completado · Node 26.13.1 · Base `0b2b2fda` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/funciones-de-texto` indicó 11 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 11 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Se conservaron los dos ejemplos de limpieza y los dos de sustitución. Los datos se cotejaron con las hojas Customers y Leads. La prueba de salidas falló al leer solo `C1` en vez de `C1`, `MX` y `Online`. Ahora `tests/excel-engine.test.ts` consulta las dimensiones del resultado de IronCalc y compara las filas y columnas completas. Se verificaron también una matriz de 2 × 3, el bloqueo con `#SPILL!` y los separadores de TEXTJOIN ante una celda vacía. Las 13 fórmulas o conjuntos de fórmulas se probaron desde las páginas.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Funciones de texto](../../../content/analisis-de-datos/excel/funciones-de-texto/definicion.md) | función de texto | `ANA` — La primera letra de Ana ya era mayúscula. La función convierte la n y la a finales. B2 conserva Ana y la etiqueta muestra ANA. | 1–12 |
| [UPPER, LOWER y PROPER](../../../content/analisis-de-datos/excel/funciones-de-texto/upper-lower-y-proper.md) | UPPER | `ana@example.com` — Todas las letras de la dirección pasan a minúsculas. La arroba y el punto conservan su lugar. La dirección de ejemplo queda como ana@example.com. | 1–12 |
| [LEFT, RIGHT y MID](../../../content/analisis-de-datos/excel/funciones-de-texto/left-right-y-mid.md) | LEFT | `P` · `123` · `12` — Del código P123 salen la letra P, el texto 123 y el texto 12. La tercera fórmula se detiene antes de la última cifra. En la web aparecen en A1, A11 y A21. | 1–12 |
| [LEN](../../../content/analisis-de-datos/excel/funciones-de-texto/len.md) | LEN | `4` — Hay una letra, dos ceros y un uno. Son cuatro caracteres, aunque solo aparezcan tres signos distintos. | 1–12 |
| [TRIM y CLEAN](../../../content/analisis-de-datos/excel/funciones-de-texto/trim-y-clean.md) | TRIM | `Ana Ruiz` — Los espacios de los extremos desaparecen y de los tres interiores queda uno. Ana, el espacio y Ruiz ocupan ocho caracteres en total.<br>`AnaRuiz` — CLEAN elimina el tabulador. Como no había espacios ordinarios junto a él, quedan siete letras seguidas.¶Si ya recibiste ese nombre en una celda, por ejemplo A2, prueba en otra celda `=MID(A2,4,1)=CHAR(9)`. Extrae el cuarto carácter, justo después de Ana, y devuelve TRUE si es un tabulador. | 1–12 |
| [SUBSTITUTE y REPLACE](../../../content/analisis-de-datos/excel/funciones-de-texto/substitute-y-replace.md) | SUBSTITUTE | `C001` — La única coincidencia es el guion. Al sustituirlo por texto vacío, la C queda unida a 001 y se conservan ambos ceros.<br>`NEW001` — La función cambia los tres primeros lugares por NEW. Los últimos tres conservan el texto 001. | 1–12 |
| [FIND y SEARCH](../../../content/analisis-de-datos/excel/funciones-de-texto/find-y-search.md) | FIND | `4` · `1` — Hay tres letras antes de la arroba, por eso FIND da 4. SEARCH reconoce ANA al comienzo de ana@example.com y devuelve 1. La web muestra los resultados en A1 y A11. | 1–12 |
| [CONCAT y TEXTJOIN](../../../content/analisis-de-datos/excel/funciones-de-texto/concat-y-textjoin.md) | CONCAT | `C1-Ana` · `Ana, Luis, Marta` — La primera etiqueta incluye el guion pedido entre C1 y Ana. La lista de tres nombres tiene dos separaciones, una después de Ana y otra después de Luis. La web usa A1 y A11. | 1–12 |
| [EXACT](../../../content/analisis-de-datos/excel/funciones-de-texto/exact.md) | EXACT | `FALSE` — Las tres letras tienen distinta forma en mayúsculas y en minúsculas. La primera diferencia ya basta para obtener FALSE. | 1–12 |
| [TEXTBEFORE y TEXTAFTER](../../../content/analisis-de-datos/excel/funciones-de-texto/textbefore-y-textafter.md) | TEXTBEFORE | `ana` · `example.com` — La primera fórmula devuelve las tres letras anteriores a la arroba. La segunda conserva todo lo posterior, incluido el punto de example.com. La web usa A1 y A11. | 1–12 |
| [TEXTSPLIT](../../../content/analisis-de-datos/excel/funciones-de-texto/textsplit.md) | TEXTSPLIT | `C1 · MX · Online` — Dos guiones producen tres partes. En la maqueta, la fórmula está en A601. Las columnas B y C reciben MX y Online automáticamente. En la práctica web se usan A1, B1 y C1. | 1–12 |

## Lectura en frío

La lectura independiente con los requisitos y §3 pudo resolver los ejercicios. En dos comprobaciones señaló que había que adivinar qué hace SUBSTITUTE sin cuarto argumento y qué devuelve TEXTSPLIT si falta el delimitador. Se hicieron explícitas las dos reglas. Se añadió una prueba del carácter de tabulación, se aclaró cuándo imaginar cambios sin alterar el libro, se distinguió el código C1 de la dirección de una celda y se corrigió la instrucción para elegir una fila libre. Se volvieron a revisar las 22 vistas.

## Verificación

- `npm run content:audit -- excel/funciones-de-texto` terminó con 11 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 13 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 44 casos de control.
- Playwright recorrió las 11 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 22 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 26 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/funciones-numericas`.
