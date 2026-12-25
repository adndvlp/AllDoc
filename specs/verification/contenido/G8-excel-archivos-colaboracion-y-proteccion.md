# G8 · Excel · Archivos, colaboración y protección

Grupo reescrito · Node 22.24.0 · Base `2b05f2aa` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/archivos-colaboracion-y-proteccion` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían, salvo los títulos que se indican abajo; cinco son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y tres fichas mezclaban varios:

- «Protección de hoja y libro» es ahora «Proteger una hoja». Nace «Proteger la estructura del libro», en el orden 35.
- «Coautoría, comentarios e historial» es ahora «Coautoría». Nacen «Comentarios», en el 43, e «Historial de versiones», en el 46.
- La introducción trataba a la vez de guardar, compartir y proteger. Ahora explica qué es un libro en la nube y en qué se distingue de una copia. Nacen «Contraseña para abrir un libro», en el 37, y «Compartir un libro», en el 38.

Las cinco fichas de antes conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda.

Cuatro ejemplos cambian de título. «Guardar libro» es «Guardar un libro y su copia». «Exportar pedidos» es «Exportar los gastos», porque ahora exporta los gastos de un viaje. «Colaborar en copia» es «Corregir entre dos». «Crear y revisar vínculo» es «El libro que cambió de nombre», porque crear un vínculo ya se enseña en el grupo de referencias y aquí se aprende a mantenerlo.

El lector trabaja con los gastos de un viaje entre tres amigos, viaje.xlsx. De él salen una copia, un CSV, una versión con contraseña y otra en la nube, y al final un libro de vacaciones con vínculos a los dos viajes. Las fichas que necesitan una cuenta dicen qué hacer sin ella.

## Maquetas nuevas

- La hoja de Excel puede marcar las celdas que tienen un comentario, con el campo `comentarios`, y la celda en la que está cada persona, con `personas`. Una maqueta puede dibujar en gris las órdenes que no se pueden usar, con `apagar`.
- Hay nueve cuadros nuevos: Formato de celdas en su pestaña Proteger, Proteger hoja, Proteger estructura y ventanas, Cifrar documento, la página Información, Compartir, un comentario con sus respuestas, Historial de versiones y Vínculos de libro.

Cada una se describe en `formato-v1.md`, tiene su alternativa textual y sus errores en español, y se comprueba en `tests/content-maquetas.test.mjs`.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Archivos, colaboración y protección](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion.md) | libro en la nube | `324` y, en la copia, `354` — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [XLSX, XLSM y CSV](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv.md) | formato de archivo | siete líneas de texto — Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Proteger una hoja](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteccion-de-hoja-y-libro.md) | Proteger hoja | un aviso en la celda bloqueada, y `327` — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Proteger la estructura del libro](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteger-la-estructura-del-libro.md) | Proteger libro | las órdenes de hojas, en gris — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. | 1–12 |
| [Contraseña para abrir un libro](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/contrasena-de-apertura.md) | contraseña de apertura | Excel pide la contraseña — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. | 1–12 |
| [Compartir un libro](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/compartir-un-libro.md) | compartir libro | un libro, tres permisos — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. | 1–12 |
| [Coautoría](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial.md) | coautoría | `333` y `111` — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Comentarios](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/comentarios.md) | comentario de celda | `324` — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Historial de versiones](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/historial-de-versiones.md) | historial de versiones | `333` y `111` — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |
| [Vínculos externos](../../../content/analisis-de-datos/excel/archivos-colaboracion-y-proteccion/vinculos-externos.md) | mantener vínculos externos | `354` y `554` — Es un paso de Excel de escritorio o de la nube: se contrastó con la ayuda de Microsoft, no se ejecutó. Las fórmulas se calcularon en el motor del curso, en un libro con esas hojas. Python da lo mismo. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las diez preguntas de «Comprueba» y los diez ejercicios y rehicieron las cuentas. Todas las cifras coinciden. Señalaron cuatro fallos que podían confundir al lector:

- En «Coautoría» y en «Historial de versiones» cambiaba una celda Eva, que en «Compartir un libro» solo puede ver. Ahora la cambia Leo o Ana.
- «Proteger la estructura del libro» usaba una hoja oculta sin explicar qué es, y su ejercicio no se podía deducir de lo leído. Ahora explica ocultar y mostrar, y el ejercicio se reescribió.
- «Contraseña para abrir un libro» tenía una frase que se podía leer al revés, y no decía que una hoja oculta tampoco es secreta.
- En «Compartir un libro», el cuadro puede abrirse con «Cualquiera» ya elegido. Ahora un paso lo comprueba antes de enviar.

Otras correcciones:

- La comparación de «Proteger una hoja» es un mueble con ganchos y una palanca, porque la de antes no se comportaba como Excel.
- «XLSX, XLSM y CSV» avisa de que la pantalla conserva las dos hojas hasta cerrar el CSV, y de que en los países con coma decimal el separador es un punto y coma.
- «Compartir un libro» y «Coautoría» explican cómo probarlo sin otra persona, y dónde se cambia un permiso ya dado.
- «Historial de versiones» explica qué hacer si se restaura la versión equivocada, y qué hacer sin la nube.
- «Vínculos externos» pide romper los vínculos solo con los datos al día, porque no se puede deshacer.
- Se reescribieron varias preguntas y frases de «Para recordar» que repetían el texto o daban la respuesta.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/archivos-colaboracion-y-proteccion` terminó con 10 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5729 archivos.
- Pasaron 108 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel y en la nube. Se hicieron 81 comprobaciones: 31 fórmulas en el motor del curso, IronCalc 0.9.1, leídas de las fichas publicadas, y 50 cuentas aparte, en Python. Cubren cada cifra de los ejemplos, las figuras, «Comprueba», «Error frecuente» y los ejercicios.
- Se dibujaron las 10 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51684266710](https://github.com/adndvlp/AllDoc/actions/runs/51684266710). Pasó completa, con 900 pruebas. Incluye las 20 lecturas de este grupo, 10 fichas en dos pantallas.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio ni una cuenta de OneDrive. Los pasos se tomaron de la ayuda de Microsoft que enlaza cada ficha. No se ejecutaron:

- Guardar en la nube, compartir, editar entre dos personas, comentar y restaurar una versión.
- Proteger la hoja y la estructura, y poner y quitar la contraseña de apertura. Microsoft documenta cómo quitarla en Word y en Excel para Mac; para Excel en Windows se da el mismo camino, sin una página que lo confirme.
- El aviso de una celda bloqueada, los rótulos «Administrar acceso» y «Continuar», y el menú Archivo > Contraseñas de Mac.
- La disposición de los nueve cuadros. El CSV del ejemplo se exportó con LibreOffice y da las mismas siete líneas de valores, aunque LibreOffice pone los textos entre comillas.
- Cuántas versiones guarda el historial. Las páginas de Microsoft dan límites distintos, y la ficha solo dice que las más viejas se borran.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/macros-y-vba`.
