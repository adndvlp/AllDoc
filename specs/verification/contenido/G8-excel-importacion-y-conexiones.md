# G8 · Excel · Importación y conexiones

Grupo reescrito · Node 22.24.0 · Base `0c2bfec4` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/importacion-y-conexiones` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 5 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Cuatro de las cinco fichas enseñaban varios conceptos. §4 pide uno por ficha. Cada una se queda con el primero, con su ID y sus palabras de búsqueda, y nacen cinco: «Codificación UTF-8», en el orden 22; «Detección del tipo de datos», en el 25; «Importar una carpeta», en el 35; «ODBC», en el 45, y «Cambiar el origen de una conexión», en el 55.

Cuatro títulos nombran ahora un solo concepto: «Archivos CSV y delimitadores», «Importar de otro libro», «Importar de una base de datos» y «Actualizar una conexión».

Las claves de los ejemplos son las mismas. Cambiaron sus títulos y sus datos. El lector prepara sus propios archivos y los importa en un solo libro, importaciones.xlsx. ventas.xlsx no se toca. Las fichas que cambian products.csv lo dejan como estaba al final de su ejercicio. Los ejemplos de la base de datos y de ODBC se leen y no se practican, porque necesitan un servidor. El grupo no tiene fórmulas ejecutables.

Los cuadros de Excel se dibujan con siete maquetas nuevas: `excel-guardar-como`, `excel-importar-texto`, `excel-navegador`, `excel-consultas-y-conexiones`, `excel-origen-de-datos`, `excel-conectar-base-de-datos` y `excel-editor-de-power-query`. Tienen su prueba en `tests/content-maquetas.test.mjs` y su mención en `specs/contenido/formato-v1.md`.

Las definiciones y los caminos de los menús se cotejaron con las páginas oficiales que enlaza cada ficha y con las de Excel para Mac y para la web.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Importación y conexiones](../../../content/analisis-de-datos/excel/importacion-y-conexiones/definicion.md) | importación | `3` productos · `4` columnas — El CSV de Products leído con Python y con LibreOffice 24.2: 4 líneas, 3 de datos, 4 columnas. | 1–12 |
| [Archivos CSV y delimitadores](../../../content/analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores.md) | archivo CSV | `4` columnas con coma · `1` con punto y coma — El mismo archivo cortado con cada delimitador en Python y en LibreOffice. | 1–12 |
| [Codificación UTF-8](../../../content/analisis-de-datos/excel/importacion-y-conexiones/codificacion-utf-8.md) | codificación de texto | `cafÃ©` · `piÃ±a` · `jamÃ³n` — Los bytes UTF-8 de cada palabra leídos con la tabla 1252 en Python. | 1–12 |
| [Detección del tipo de datos](../../../content/analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos.md) | detección del tipo de datos | `00123` · `00045`, con `200` · `80` — Como número quedan 123 y 45. SUM de los importes guardados como texto da 0 en el motor del curso. | 1–12 |
| [Importar de otro libro](../../../content/analisis-de-datos/excel/importacion-y-conexiones/otros-libros-y-carpetas.md) | importar de un libro | `3` productos · `4` columnas — La tabla tProducts, A1:D4, leída de un .xlsx hecho aparte. | 1–12 |
| [Importar una carpeta](../../../content/analisis-de-datos/excel/importacion-y-conexiones/importar-una-carpeta.md) | importar una carpeta | `4` filas · `3` columnas — Los dos archivos leídos y apilados en Python por el nombre del encabezado, con el archivo de cada fila. | 1–12 |
| [Importar de una base de datos](../../../content/analisis-de-datos/excel/importacion-y-conexiones/bases-de-datos-y-odbc.md) | importar de una base de datos | `3` productos · `4` columnas — Los datos de Products; la conexión se describe con la ayuda de Microsoft. | 1–12 |
| [ODBC](../../../content/analisis-de-datos/excel/importacion-y-conexiones/odbc.md) | ODBC | `3` productos · `4` columnas — Los datos de Products; la conexión se describe con la ayuda de Microsoft. | 1–12 |
| [Actualizar una conexión](../../../content/analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones.md) | actualizar una conexión | `4` productos en products · `3` en tProducts — El CSV con la línea de P4, leído otra vez entero. | 1–12 |
| [Cambiar el origen de una conexión](../../../content/analisis-de-datos/excel/importacion-y-conexiones/cambiar-origen.md) | cambiar el origen de una conexión | `3` productos · `4` columnas — Los mismos datos con otro nombre de archivo; los pasos siguen la ayuda de Microsoft. | 1–12 |

## Lectura en frío

Una lectura independiente con §3, los prerrequisitos y las diez fichas resolvió las preguntas de «Comprueba» y los ejercicios, y rehízo las cuentas con archivos de verdad. Todas cuadran. Encontró un problema grave, que afectaba a dos fichas, quince medios y unos treinta leves. Las correcciones que afectaban al lector:

- El grave: la instrucción de quitar P4 de products.csv estaba dentro de la solución plegada. Quien no la abriera veía después 4 productos y no los 3 que dice «Cambiar el origen de una conexión». Ahora esa instrucción, y la de devolver su nombre a products-2026.csv, están a la vista al final del ejercicio.
- «Importación y conexiones» explica qué relación hay entre una consulta y una conexión, y pide guardar importaciones.xlsx después de cada carga. La nota sobre el punto y coma ya no parece una orden.
- «Archivos CSV y delimitadores» dice antes de empezar qué cambia si tu Excel guarda con punto y coma. Avisa de mirar los decimales con coma en la vista previa.
- «Codificación UTF-8» ya no dice que la ñ lleva un solo número.
- «Detección del tipo de datos» dice qué es Power Query, qué cuadro sale al cambiar el tipo y las tres opciones de la lista, no dos.
- «Importar de otro libro» aclara que el cuadro Navegador no es el de internet. El panel muestra también las consultas de las fichas anteriores.
- «Importar una carpeta» avisa de que hace falta Excel para Windows, dice qué pasa si un encabezado es distinto y que Source.Name puede salir en español.
- «Importar de una base de datos» compara la tabla con una revista y no con un libro, que en este curso es un archivo de Excel. Explica por qué conviene traer solo lo que se usa.
- «ODBC» explica qué son 32 y 64 bits y qué botón pulsar.
- «Actualizar una conexión» dice cómo abrir la carpeta fuera de Excel y que actualizar trae también los archivos nuevos de una carpeta.
- «Cambiar el origen de una conexión» explica las barras de la ruta y por qué la carpeta puede salir en inglés.

Estas correcciones se comprobaron de nuevo con la auditoría y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/importacion-y-conexiones` terminó con 10 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5692 archivos.
- Pasaron 94 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables: son pasos en la ventana de Excel. Se hicieron 43 comprobaciones: 6 celdas de hojas montadas en IronCalc 0.9.1 y 37 cuentas aparte, con Python y LibreOffice 24.2.
- Se dibujaron las 10 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla, hoja ni fórmula supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium se hizo después, en GitHub, con la [ejecución 51621435155](https://github.com/adndvlp/AllDoc/actions/runs/51621435155). Terminó bien, con 688 pruebas superadas y ninguna fallida. Pasaron las 20 lecturas del grupo, a 390 × 844 y a 1280 × 800: sin texto cortado, elementos fuera de la pantalla ni errores de la página. Las capturas quedan en la ejecución.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- Los cuadros, los botones y los avisos de las diez fichas. Los caminos y la mayoría de los nombres se cotejaron con la ayuda de Microsoft. En las traducciones que no aparecen allí, la ficha da también el nombre en inglés.
- El nombre en español de la columna Source.Name.
- Qué lee Excel en 1,20 cuando usa el punto para los decimales.

Con archivos de verdad se comprobaron, en Python y en LibreOffice 24.2, los delimitadores, las comillas, los bytes de cada letra, los ceros que se pierden y las filas y columnas de cada resultado.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/power-query`.
