# G8 · Excel · Office Scripts y automatización de flujos

Grupo reescrito · Node 22.24.0 · Base `9c069f91` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/office-scripts-y-automatizacion-de-flujos` indicó 3 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 3 fichas que ya existían; dos son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y las tres fichas mezclaban varios:

- «Office Scripts y automatización de flujos» enseñaba a grabar un script y a leer su código. Ahora solo graba y ejecuta. Nace «El código de un script», en el orden 15.
- «Leer y escribir matrices» conserva su concepto y se queda con lo que faltaba: qué es la matriz de un rango y cómo se pide un valor por su posición.
- «Power Automate» explicaba a la vez el flujo y el horario. Ahora enseña el flujo con botón. Nace «Programar un flujo», en el 35.

Las tres fichas de antes conservan su ID, su orden, las claves y los títulos de sus ejemplos y todas sus palabras de búsqueda.

El lector guarda ventas.xlsx como ventas-nube.xlsx en el OneDrive de su trabajo o su escuela y le añade una hoja, Informe. Un script le pone el título, otro copia los clientes, un flujo ejecuta los dos con el libro cerrado y otro lo hace cada lunes. Quien no tenga esa cuenta puede seguir el grupo con las figuras: los ejercicios se resuelven en papel.

## Maquetas nuevas

Hay siete cuadros nuevos: Grabar acciones, Detalles del script, el Editor de código con su mensaje de error, y cuatro de Power Automate: Crear un flujo, el flujo con sus acciones, la acción Ejecutar script y el desencadenador Periodicidad.

Cada uno se describe en `formato-v1.md`, tiene su alternativa textual y sus errores en español, y se comprueba en `tests/content-maquetas.test.mjs`.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Office Scripts y automatización de flujos](../../../content/analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/definicion.md) | script de Office Scripts | `Ventas` en A1, en negrita — Los pasos en Excel y en Power Automate se contrastaron con la documentación de Microsoft; no se ejecutaron. El código de la ficha se ejecutó en Node sobre un libro simulado con los datos del curso, no en Excel. | 1–12 |
| [El código de un script](../../../content/analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script.md) | código de un script | Sales no cambia e Informe dice `Ventas` — El código de la ficha se ejecutó en Node sobre un libro simulado con los datos del curso, no en Excel. Los pasos en Excel y en Power Automate se contrastaron con la documentación de Microsoft; no se ejecutaron. | 1–12 |
| [Leer y escribir matrices](../../../content/analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/leer-y-escribir-matrices.md) | matriz de un rango | cinco clientes en A3:B7 — El código de la ficha se ejecutó en Node sobre un libro simulado con los datos del curso, no en Excel. Los pasos en Excel y en Power Automate se contrastaron con la documentación de Microsoft; no se ejecutaron. | 1–12 |
| [Power Automate](../../../content/analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/power-automate.md) | flujo de Power Automate | `Ventas` y los cinco clientes — El código de la ficha se ejecutó en Node sobre un libro simulado con los datos del curso, no en Excel. El flujo no se ejecutó en Power Automate. | 1–12 |
| [Programar un flujo](../../../content/analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/programar-un-flujo.md) | flujo programado | 2, 9 y 16 de marzo a las 8:00 — Las fechas y las horas se calcularon con la base de zonas horarias de Node. Los pasos en Excel y en Power Automate se contrastaron con la documentación de Microsoft; no se ejecutaron. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las cinco preguntas de «Comprueba» y los cinco ejercicios y rehicieron las cuentas, las fechas y las horas. Todas coinciden. Señalaron cuatro fallos que podían confundir al lector o darle un resultado distinto:

- En «El código de un script», nada enseñaba que un texto sin comillas se toma como un nombre, y «Comprueba» lo preguntaba. Ahora está entre las reglas para escribirlo bien.
- En «Leer y escribir matrices», la comparación usaba una hoja de papel y se confundía con la hoja de Excel. Ahora es un papel.
- En «Programar un flujo», si Hora de inicio termina en Z, Power Automate no hace caso de la zona elegida. Hay un paso para mirarlo, y el campo está en la figura.
- La referencia del conector marca la acción Ejecutar script como en desuso, sin decir cuál la reemplaza. Los tutoriales de Microsoft la siguen usando. «Power Automate» lo avisa en su nota y dice qué buscar si tiene otro nombre.

Otras correcciones:

- La definición explica qué son los flujos del título, y sus casos ya no repiten el ejemplo del texto.
- «El código de un script» propone hacer la copia antes de editar, no al final.
- «Leer y escribir matrices» avisa de que C1 y C2 son códigos de clientes, y une cada posición con la celda donde queda.
- «Power Automate» distingue las dos acciones de nombre parecido, nombra los botones de la prueba y cambia «Comprueba» y el ejercicio, que repetían el texto.
- «Programar un flujo» usa una fecha que no se puede leer de dos maneras, y su error frecuente parte de un dato que el informe sí tiene.

Estas correcciones se comprobaron de nuevo con la auditoría, el código, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/office-scripts-y-automatizacion-de-flujos` terminó con 5 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5737 archivos.
- Pasaron 111 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables en la práctica del curso, que no admite scripts. Se hicieron 37 comprobaciones en Node: el código de los ejemplos, «Comprueba», «Error frecuente» y los ejercicios, sobre un libro simulado; los avisos del editor, con TypeScript; y las fechas y las horas, con su base de zonas horarias.
- Se dibujaron las 5 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51730795715](https://github.com/adndvlp/AllDoc/actions/runs/51730795715). Pasó completa, con 932 pruebas. Incluye las 10 lecturas de este grupo, 5 fichas en dos pantallas.

**Sin verificación en la herramienta**, porque aquí no hay Excel con Office Scripts ni Power Automate. El código de las fichas se ejecutó en Node, sobre un libro simulado con los datos del curso, y sus tipos se revisaron con TypeScript. Los pasos se tomaron de la documentación de Microsoft que enlaza cada ficha. No se ejecutaron:

- La grabadora. Las palabras del panel y las notas que añade al código se compusieron a partir de los ejemplos de Microsoft, y la ficha avisa de que pueden ser otras.
- El Editor de código. El mensaje «Line 4: Cannot read properties of undefined» une el formato que describe Microsoft con el texto que da Node. El de `setValues` se copió de un caso publicado en el foro de Power Platform.
- Los dos flujos. El aviso «El flujo se ejecutó correctamente.» y los rótulos Mostrar todo y Desactivar se escribieron de memoria.
- Que un flujo sin zona horaria use la hora UTC. Se dedujo de tres páginas de Microsoft: Power Automate trabaja en UTC, y sin zona la hora de inicio se escribe en UTC.
- El efecto de la Z en Hora de inicio, que lo cuenta un artículo de soporte de Microsoft (KA-26027).
- La acción que reemplaza a Ejecutar script. En las copias de diciembre de 2026 de la referencia del conector, en español y en inglés, no se nombra ninguna.
- La disposición de los siete cuadros.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue el [cierre de Excel](G8-excel-cierre.md).
