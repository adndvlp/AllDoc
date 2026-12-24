# G8 · Excel · Limpieza y transformación de datos

Grupo reescrito · Node 22.24.0 · Base `0f8352d9` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/limpieza-y-transformacion-de-datos` indicó 7 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 7 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Las afirmaciones sobre Excel se cotejaron con las páginas oficiales de Microsoft sobre limpieza de datos, valores únicos y duplicados, distribuir el contenido de una celda, TRIM, números con formato de texto y ceros iniciales. La definición de imputar sigue el glosario de NIST.

Se añadieron dos maquetas: `excel-quitar-duplicados` y `excel-texto-en-columnas`, el asistente, que dibuja solo las zonas del paso que enseña la ficha. Están en `formato-v1.md` y en `tests/content-maquetas.test.mjs`.

Los ejemplos que cambian datos usan LeadsCopy, una copia de Leads, o Scratch, y terminan dejando la hoja como estaba. Se aclararon dos títulos y se amplió el código de dos ejemplos: «Detectar texto con espacios» compara ahora el texto con espacios y sin ellos, porque la salida Mexico no dejaba ver qué se había quitado; «Quitar un espacio de una página web» mide primero el texto que TRIM no limpia. Las claves son las mismas.

Dos fichas de «Funciones de texto» cambiaron una línea para respetar el orden de la ruta. LEN dice «código» en el título del ejemplo, porque «identificador» se enseña en este grupo. TEXTSPLIT declara `anticipa: [texto-en-columnas]` y enlaza así la ficha que la explica.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Limpieza y transformación de datos](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/definicion.md) | limpieza de datos | `FALSE` · `TRUE` — Con dos espacios delante y dos detrás, los textos son distintos. Al quitarlos con TRIM, son iguales. | 1–12 |
| [Detectar duplicados](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados.md) | fila duplicada | `TRUE` · `FALSE` · `TRUE` · `FALSE` · `TRUE` — El correo de Ana está tres veces, en los contactos 1, 3 y 5. Los de Luis y Eva, una. | 1–12 |
| [Quitar duplicados](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/quitar-duplicados.md) | Quitar duplicados | `1, 2 y 4` — Con solo email marcada queda el primer contacto de cada correo. Se van las filas del 3 y el 5. | 1–12 |
| [Texto en columnas](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/texto-en-columnas.md) | Texto en columnas | `C1 · MX · Online` — Dos guiones separan tres partes, en A1551, B1551 y C1551. | 1–12 |
| [Espacios invisibles](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/espacios-invisibles.md) | espacio de no separación | `4` · `Ana` — TRIM no quita el carácter 160 y LEN lo cuenta. Tras cambiarlo por un espacio normal, TRIM deja Ana, con 3. | 1–12 |
| [Valores vacíos e imputación](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/valores-vacios-e-imputacion.md) | imputación | `Unknown` — C5 de Customers está vacía y la fórmula devuelve la etiqueta. | 1–12 |
| [Tipos e identificadores](../../../content/analisis-de-datos/excel/limpieza-y-transformacion-de-datos/tipos-e-identificadores.md) | identificador | `00123` — Con el formato Texto puesto antes de escribir, la celda guarda los cinco caracteres. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las siete fichas resolvió «Comprueba» y los ejercicios, y rehízo las cifras. Todo coincidió con las respuestas publicadas. Señaló 26 puntos y se corrigieron los que afectaban al lector. «Tipos e identificadores» pedía guardar como texto todo identificador, y eso contradecía el libro de la ruta, donde los pedidos son números; ahora la regla se limita a los que empiezan por cero o pasan de 15 cifras. «Valores vacíos e imputación» aceptaba rellenar con la media y rechazaba rellenar con lo más frecuente sin explicar la diferencia; ahora muestra una imputación anotada y separa estimar una cantidad de afirmar algo de una persona. «Detectar duplicados» define la clave como una columna o un grupo de columnas y avisa de que también se marca la primera aparición. «Texto en columnas» explica que el destino y el formato de cada columna se pueden cambiar. El ejercicio de «Espacios invisibles» dice en qué celda está el dato. Se cambiaron tres comparaciones de «Idea intuitiva» y las frases de «Para recordar» que repetían el texto. Quedó sin cambiar una sugerencia: una sola figura con las columnas B, C y D no cabe en un celular, así que el correo y la respuesta se muestran juntos en una tabla aparte.

## Verificación

- `npm run content:audit -- excel/limpieza-y-transformacion-de-datos` terminó con 7 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 71 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 3 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 21 casos de control.
- Se dibujaron las 7 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni fórmula supera la anchura máxima estimada de los ocho grupos anteriores que pasaron la prueba en celular. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51467963232](https://github.com/adndvlp/AllDoc/actions/runs/51467963232). Terminó bien, con 498 pruebas superadas y ninguna fallida. Pasaron las 14 lecturas del grupo, 7 a 390 × 844 y 7 a 1280 × 800, y las 6 ejecuciones de práctica: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio: los pasos completos de los tres ejemplos de interfaz; el relleno automático de la columna repetido; el texto exacto del aviso final de Quitar duplicados, que la ficha no cita; la pregunta de Excel antes de reemplazar datos al separar un texto, que se menciona de forma condicional; el triángulo verde de los números guardados como texto; y la numeración de CHAR en Excel para Mac. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/validacion-de-datos`.
