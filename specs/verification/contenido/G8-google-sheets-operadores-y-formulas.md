# G8 · Google Sheets · Operadores y fórmulas

Grupo reescrito · Node 22.24.0 · Base `5d838ecc` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/operadores-y-formulas` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 2 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de cinco fichas a siete:

- «Prioridad y paréntesis» es nueva. Las fichas antiguas de definición y de aritmética mencionaban el orden de las cuentas en su última línea, sin enseñarlo, y «Porcentajes» lo necesita para `(1-20%)`.
- «Funciones y argumentos» es nueva. El grupo siguiente empieza con `SUM` y nadie había explicado qué es una función ni qué va entre sus paréntesis. Usa `QUOTIENT`, que no repite ninguna función que tenga ficha propia más adelante.

Las cinco que ya estaban conservan su ID, su orden, la clave y la fórmula de su ejemplo y todas sus palabras de búsqueda. Los ejemplos usan el archivo Tienda, que es el de los botones Probar. Los errores se muestran con lo que da el motor: `#ERROR!` en una fórmula a medias y en `=>`, `#DIV/0!` al dividir entre una celda vacía, `#VALUE!` al unir textos con `+` y `#NAME?` en un nombre mal escrito.

Tres fichas de «Tipos y formatos» usan antes palabras que se enseñan aquí. «Tipos y formatos» y «Números y texto» anuncian ahora TRUE y FALSE con `anticipa: [comparacion]`, y «Configuración regional», `anticipa: [funcion]`. Su texto no cambia; solo aparece el aviso «Aquí aparece…» con el enlace.

La ayuda de Google no publica la prioridad de los operadores. El orden de «Prioridad y paréntesis», el lugar de `&` y el de `%` salen de ejecutar las fórmulas en el motor, y se cotejaron con la tabla de precedencia de Ablebits y la página de paréntesis de W3Schools. La ficha enlaza la ayuda de Google sobre fórmulas.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Operadores y fórmulas](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/definicion.md) | operador | `200` — 2 × 100 | 1–12 |
| [Aritmética](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica.md) | operador aritmético | `80` — 200 − 120 | 1–12 |
| [Prioridad y paréntesis](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis.md) | prioridad de operadores | `350` y `250` — 200 + 150 frente a 500 ÷ 2 | 1–12 |
| [Comparaciones](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones.md) | comparación | `TRUE` — 600 es mayor que 500 | 1–12 |
| [Concatenación con &](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con.md) | concatenación | `Ana - Mexico` — nombre, guion con espacios y país | 1–12 |
| [Porcentajes](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/porcentajes.md) | operador de porcentaje | `160` — 200 × 0.8 | 1–12 |
| [Funciones y argumentos](../../../content/analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos.md) | función | `2` — 250 cabe dos veces completas en 600 | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: la analogía del aeropuerto, que mezclaba una fila con una puerta; el «Para recordar» de «Porcentajes», que era un juego de palabras; y las fichas que «Antes de empezar» no nombraba: «Aritmética» en la de prioridad, «Autorrelleno» en las dos que piden copiar una fórmula, y «Prioridad y paréntesis» en las de concatenar y de funciones.

## Verificación

- `npm run content:audit -- google-sheets/operadores-y-formulas` terminó con 7 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5746 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 7 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 90 casos de control.
- Se dibujaron las 7 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 14 ejecuciones de práctica, se hizo en GitHub. La ejecución 51846786520, del commit `1897ffa9`, pasó completa: 1014 comprobaciones, sin fallos ni reintentos, con 354 fichas en celular y en laptop y las siete prácticas de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las cuentas y los errores se ejecutaron en el motor de la práctica, que sigue a Excel en lo que comparten. Queda por mirar en Google Sheets:

- El orden de los operadores, por lo dicho arriba.
- El aviso que acompaña a cada error al pasar el mouse por la celda. Las fichas solo nombran el error.
- Si Google Sheets propone una corrección al escribir una fórmula a medias.
- El recuadro de ayuda que se abre al escribir el nombre de una función. Se tomó de la ayuda de Google.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/agregacion`.
