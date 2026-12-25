# G8 · Google Sheets · Tipos y formatos

Grupo reescrito · Node 22.24.0 · Base `5f90608c` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/tipos-y-formatos` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 3 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de cinco fichas a ocho. Las tres nuevas son fichas compartidas que ya usa Excel, montadas aquí con los pasos y la ayuda de Google Sheets:

- «Formato de número» y «Porcentaje» van antes que «Tipos y formatos». Así el lector ya ha cambiado un formato cuando aprende a distinguirlo del tipo.
- «Fecha como número» va antes que «Fechas y horas», que necesita saber que un día vale 1.

Las cinco que ya estaban siguen en su orden:

- «Tipos y formatos» usa `ISNUMBER` para ver qué guarda una celda, y explica por qué «25 pesos» da `#VALUE!`.
- «Números y texto» conserva los ceros de un código con un apóstrofo.
- «Moneda y decimales» pone una moneda distinta en cada celda y avisa de que elegir dólares no convierte los pesos.
- «Fechas y horas» explica la hora como una parte del día, y el error de multiplicar horas por un precio. Su ejemplo con el botón Probar cambia de fórmula: la resta de dos fechas se veía en la práctica como 12/31/1899, y no como 1. Ahora calcula `=12/24`.
- «Configuración regional» compara dos países y configura el archivo para que coincida con los dibujos del curso.

Los ejemplos siguen en el archivo Papelería, cada uno en su hoja: Compra, Resumen, Códigos, Cobros, Pedidos y Turnos. Conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda.

Hay tres maquetas nuevas, con su prueba y su línea en el formato: `google-sheets-menu`, un menú abierto con su submenú; `google-sheets-monedas`, el cuadro Monedas personalizadas; y `google-sheets-configuracion`, el cuadro Configuración.

La prueba del curso exigía que la definición fuera la primera ficha en todos los grupos menos el primero. Ahora nombra los dos grupos donde la preceden fichas compartidas y cuántas son.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Formato de número](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/formato-de-numero.md) | formato de número | `$75.00`, `$60.00` y `$36.00` — los importes 75, 60 y 36 con dos decimales y $ | 1–12 |
| [Porcentaje](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje.md) | porcentaje | `25.00%` — 1 ÷ 4 = 0.25, por 100 | 1–12 |
| [Tipos y formatos](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/definicion.md) | tipo de dato | `75.00%` y `TRUE` — 6 ÷ 8 = 0.75, que es un número | 1–12 |
| [Números y texto](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/numeros-y-texto.md) | apóstrofo inicial | `001` y `FALSE` — con el apóstrofo se guarda el texto 001 | 1–12 |
| [Moneda y decimales](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/moneda-y-decimales.md) | moneda personalizada | `MXN 2,000.50` — 2000.5 con dos decimales; el símbolo no se ha visto en Google Sheets | 1–12 |
| [Fecha como número](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero.md) | fecha como número | `46,027.00` — días del 30 de diciembre de 1899 al 5 de enero de 2026 | 1–12 |
| [Fechas y horas](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/fechas-y-horas.md) | fracción de día | `0.5` — 12 de 24 horas<br>`0.50` y `0.75` — 12 ÷ 24 y 18 ÷ 24 | 1–12 |
| [Configuración regional](../../../content/analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional.md) | configuración regional | `1/5/2026` — 5 de enero con el mes primero, según Intl en-US | 1–12 |

## Lectura en frío

Este grupo no salió en el sorteo de Google Sheets. La revisión con los doce criterios de §8 corrigió, entre otras cosas: el dólar del segundo cobro, que se quedaba sin formato; dónde se eligen los decimales de una moneda; el «Para recordar» de «Números y texto», que adelantaba la respuesta del ejercicio; y qué hacer con la casilla de los nombres de funciones en inglés.

## Verificación

- `npm run content:audit -- google-sheets/tipos-y-formatos` terminó con 8 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5744 archivos.
- Pasaron 129 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 1 ejemplo ejecutable cotejado con `_salidas.json` en IronCalc 0.9.1. Se probaron además 56 casos de control.
- Se dibujaron las 8 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 2 ejecuciones de práctica, se hizo en GitHub. La ejecución 51844404781, del commit `5d838ecc`, pasó completa: 986 comprobaciones, sin fallos ni reintentos, con 347 fichas en celular y en laptop y la práctica de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las cuentas se ejecutaron en el motor de la práctica. Los números con formato se calcularon aparte, y las fechas y los decimales de cada país se cotejaron con `Intl`. Los pasos se tomaron de la ayuda de Google que enlaza cada ficha. Queda por mirar en Google Sheets:

- Con qué símbolo aparece el peso mexicano en Moneda personalizada. La ficha avisa de que puede ser otro.
- La disposición de los tres cuadros, el nombre exacto de cada moneda en la lista y las opciones de su flecha. La ayuda de Google nombra el cuadro de texto, la flecha y el botón Aplicar, pero no muestra la lista.
- Si `ISNUMBER` contesta TRUE o VERDADERO en un archivo en español.
- Si una fórmula toma sola el formato de la celda que lee.
- Los nombres Texto sin formato, Automático y Hora del menú, que no salen en la ayuda enlazada.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/operadores-y-formulas`.
