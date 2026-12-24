# G8 · Excel · Análisis de escenarios

Grupo reescrito · Node 22.24.0 · Base `2a2f47f9` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/analisis-de-escenarios` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían, salvo los títulos que se indican abajo; una es nueva. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

«Data Tables» enseñaba la tabla con una lista y la de dos. §4 pide un concepto por ficha. Se queda con la de una lista, con su ID y sus palabras de búsqueda. Nace «Tabla de datos con dos entradas», en el orden 45.

Los títulos pasan al español, como en la interfaz de Excel: «Goal Seek» es «Buscar objetivo»; «Scenario Manager», «Administrador de escenarios», y «Data Tables», «Tabla de datos». Los nombres en inglés siguen en el texto y en las palabras de búsqueda. Las claves de los ejemplos son las mismas. Cambian cuatro títulos: «Alcanzar ingreso» es ahora «Alcanzar una ganancia»; «Comparar supuestos», «Comparar tres escenarios»; «Sensibilidad a precio», «Cinco precios de una vez», y «Maximizar utilidad», «Maximizar la ganancia».

El lector trabaja en un libro nuevo, feria.xlsx: las tazas que se venden en una feria. Es un modelo de siete filas que cabe en un celular, y las seis fichas usan los mismos números. Los ejercicios usan otra hoja, Clase, con una clase de cocina.

Hay diez maquetas nuevas, una por cada cuadro: `excel-buscar-objetivo`, `excel-estado-de-la-busqueda`, `excel-administrador-de-escenarios`, `excel-agregar-escenario`, `excel-valores-del-escenario`, `excel-resumen-del-escenario`, `excel-tabla-de-datos`, `excel-solver`, `excel-agregar-restriccion` y `excel-resultados-de-solver`. Tienen su prueba en `tests/content-maquetas.test.mjs` y su mención en `specs/contenido/formato-v1.md`.

Dos fichas de otros grupos cambian una línea. En «Campos y elementos calculados», «en la tabla de datos» es ahora «en la propia tabla», porque ese nombre es de este grupo. «Herramientas para análisis» declara que anticipa Solver, que aparece en su figura.

Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Análisis de escenarios](../../../content/analisis-de-datos/excel/analisis-de-escenarios/definicion.md) | análisis de escenarios | `600` · `320` · `280` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. Python da lo mismo. | 1–12 |
| [Buscar objetivo](../../../content/analisis-de-datos/excel/analisis-de-escenarios/goal-seek.md) | Buscar objetivo | `12.4` · `620` · `300` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. La misma herramienta de LibreOffice da lo mismo. | 1–12 |
| [Administrador de escenarios](../../../content/analisis-de-datos/excel/analisis-de-escenarios/scenario-manager.md) | Administrador de escenarios | `180` · `440` · `-20` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. Python da lo mismo. | 1–12 |
| [Tabla de datos](../../../content/analisis-de-datos/excel/analisis-de-escenarios/data-tables.md) | tabla de datos | `80` · `130` · `180` · `230` · `280` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. La misma herramienta de LibreOffice da lo mismo. | 1–12 |
| [Tabla de datos con dos entradas](../../../content/analisis-de-datos/excel/analisis-de-escenarios/tabla-de-datos-con-dos-entradas.md) | tabla de datos con dos entradas | `0` · `80` · `160` · `60` · `180` · `300` · `120` · `280` · `440` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. La misma herramienta de LibreOffice da lo mismo. | 1–12 |
| [Solver](../../../content/analisis-de-datos/excel/analisis-de-escenarios/solver.md) | Solver | 20 tazas y 10 platos, `220` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. Python probó todas las combinaciones enteras y ninguna deja más. La misma herramienta de LibreOffice da lo mismo. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las seis preguntas de «Comprueba» y los seis ejercicios y rehicieron las cuentas. Todas las cifras cuadran. Señalaron una explicación falsa y un consejo que no servía, los dos en «Solver». Las correcciones que afectaban al lector:

- «Para recordar» de «Solver» decía que buscar una mezcla mejor descubre un límite olvidado. No es así: sin el límite, la respuesta sale más alta. Ahora se compara primero la fila Total con la fila Límite.
- La respuesta de su «Comprueba» decía que con 60 horas sobra tiempo. Son justo las que gastan 30 platos, y así se cuenta ahora.
- «Solver» explica por qué la ganancia no descuenta el alquiler, nombra cada campo del cuadro en su paso y dice qué hacen Mín y Valor de. Su ejercicio pregunta por una hoja que el lector imagina, en lugar de pedir una celda que no existe.
- «Análisis de escenarios» dice dónde guardar el libro y qué hacer si los nombres se ven cortados. Los números que hay que devolver a la hoja estaban solo dentro de las respuestas plegadas; ahora están a la vista. La pregunta «¿y si cada taza cuesta 12?» se confundía con el costo por taza, y ahora habla del precio de venta.
- «Buscar objetivo» dice cuándo cerrar con Cancelar, también en el ejercicio, y cómo volver a escribir la fórmula borrada.
- «Administrador de escenarios» usa tres planes con un motivo: el día normal, con sol y con lluvia. Explica por qué Excel escribe `$B$1` y por qué la columna Valores actuales repite uno de ellos.
- «Tabla de datos» dice que los resultados se recalculan solos, que la celda de entrada tiene que estar en la misma hoja y por qué el campo equivocado repite los precios.
- «Tabla de datos con dos entradas» llamaba cuadro a dos cosas distintas. El de la pared es ahora un cartel.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/analisis-de-escenarios` terminó con 6 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5713 archivos.
- Pasaron 103 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Se hicieron 154 comprobaciones: 73 fórmulas en IronCalc 0.9.1 y 81 cuentas aparte, en Python. Las fórmulas se leen de las fichas publicadas y se calculan con cada juego de supuestos, también con los de «Comprueba», «Error frecuente» y los ejercicios. Las cuentas comparan cada cifra de cada figura.
- Buscar objetivo, la tabla de datos con una y dos entradas y Solver se repitieron con las herramientas equivalentes de LibreOffice 24.2.7. Coincidieron los 16 resultados. No es Excel: confirma las cifras, no los cuadros.
- Se dibujaron las 6 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51662936356](https://github.com/adndvlp/AllDoc/actions/runs/51662936356). Pasó completa, con 806 pruebas. Incluye las 12 lecturas de este grupo, 6 fichas en dos pantallas, con los diez cuadros nuevos.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- Los menús, los cuadros, los botones y los mensajes de las seis fichas. «Definir la celda», «Con el valor» y los nombres de los campos de Solver se vieron también en páginas de terceros con Excel en español. Los demás nombres, la hoja Resumen del escenario y los mensajes no.
- Lo que hace cada herramienta al pulsar Aceptar. Sus resultados se calcularon aparte.
- El «Error frecuente» de «Tabla de datos». LibreOffice, al abrir un libro con el campo de la fila mal puesto, repite los precios en las dos filas que rellena.
- Que Excel para la web y el celular no tengan estas herramientas. Por eso la ficha dice que pueden faltar.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/funciones-financieras-y-presupuestos`.
