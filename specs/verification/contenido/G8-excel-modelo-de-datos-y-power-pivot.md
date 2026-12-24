# G8 · Excel · Modelo de datos y Power Pivot

Grupo reescrito · Node 22.24.0 · Base `d33a4964` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/modelo-de-datos-y-power-pivot` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 4 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

Cuatro de las cinco fichas enseñaban varios conceptos. §4 pide uno por ficha. Cada una se queda con uno, con su ID y sus palabras de búsqueda, y nacen cuatro: «Ventana de Power Pivot», en el orden 15; «Clave principal y clave externa», en el 18; «Tablas de hechos y de dimensiones», en el 25, y «Recuento distinto», en el 55.

Las claves de los ejemplos son las mismas. «Contar clientes compradores» pasa de la tabla dinámica del modelo a «Recuento distinto», que es lo que enseña, y en su sitio queda «Ventas por país». El lector guarda ventas.xlsx como modelo.xlsx y trabaja siempre en esa copia. El modelo crece de ficha en ficha: una relación con los clientes, otra con los productos y otra con el calendario, y al final un resumen por países. Los cambios de «Comprueba» se imaginan, sin tocar el libro.

El formato aprende a dibujar un modelo: `modelo` pone una caja por tabla y una línea por relación, con el asterisco, el 1 y la flecha. Hay cuatro maquetas nuevas: `excel-power-pivot`, `excel-crear-relacion`, `excel-administrar-relaciones` y `excel-configuracion-de-campo-de-valor`. El panel de campos admite las pestañas Activo y Todos. Todo tiene su prueba en `tests/content-maquetas.test.mjs` y su mención en `specs/contenido/formato-v1.md`.

Las definiciones y los caminos de los menús se cotejaron con las páginas oficiales que enlaza cada ficha.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Modelo de datos y Power Pivot](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion.md) | modelo de datos | `1` relación activa, por `customer_id` — Se repitió en Python con las tablas del libro de práctica. Cada código de tSales tiene una sola fila en tCustomers. | 1–12 |
| [Ventana de Power Pivot](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot.md) | ventana de Power Pivot | `2` tablas unidas en el diagrama — Se repitió en Python con las tablas del libro de práctica. Las columnas y las filas de cada figura salen del libro. | 1–12 |
| [Clave principal y clave externa](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa.md) | clave principal y clave externa | `3` · `3` · `0` — IronCalc, en la hoja Scratch. Para tSales da 8, 3 y 0. | 1–12 |
| [Relación de uno a varios](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad.md) | relación de uno a varios | `2` relaciones · `2`, `3` y `3` pedidos por producto — Se repitió en Python con las tablas del libro de práctica. COUNTIFS da lo mismo en el motor del curso. | 1–12 |
| [Tablas de hechos y de dimensiones](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tablas-de-hechos-y-de-dimensiones.md) | tablas de hechos y de dimensiones | `tSales`, hechos · `tCustomers` y `tProducts`, dimensiones — Se repitió en Python con las tablas del libro de práctica. Tienen 8, 5 y 3 filas. Las sumas 450 y 2100 salen también del motor del curso. | 1–12 |
| [Esquema en estrella](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella.md) | esquema en estrella | `2` dimensiones unidas a `tSales` — Se repitió en Python con las tablas del libro de práctica. Las dos relaciones son de uno a varios. | 1–12 |
| [Tabla de calendario](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tabla-calendario.md) | tabla de calendario | `365` días · `3` dimensiones — Se repitió en Python con las tablas del libro de práctica. DATE, YEAR y MONTH se comprobaron en el motor del curso. | 1–12 |
| [Tabla dinámica del modelo](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo.md) | tabla dinámica del modelo | `1400` · `400` · `300` · total `2100` — Se repitió en Python con las tablas del libro de práctica. SUMIFS da los mismos importes por cliente y por producto en el motor del curso. | 1–12 |
| [Recuento distinto](../../../content/analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto.md) | Recuento distinto | `2` · `1` · `1` · total `4` — Se repitió en Python con las tablas del libro de práctica. | 1–12 |

## Lectura en frío

Una lectura independiente, con §3, los prerrequisitos y las nueve fichas, resolvió todas las preguntas de «Comprueba» y los ejercicios y rehízo las cuentas. Todas cuadran. No encontró nada grave; señaló 13 problemas medios y 26 leves. Las correcciones que afectaban al lector:

- «Ventana de Power Pivot» mandaba escribir el país que le falta a Leo, y con eso no saldría la fila (en blanco) de las fichas siguientes. Ahora corrige otro dato y pide no tocar ese.
- La comparación con la sala y el almacén de una tienda sugería que los datos se corrigen en el modelo. Ahora es una casa y su plano: el plano enseña lo que no se ve, y los arreglos se hacen en la casa.
- El camino para activar el complemento nombra los seis botones en orden. Antes, elegir Complementos COM quedaba fuera de la tabla.
- En «Clave principal y clave externa», el 125 de una solución se dibujaba como otra lista y no se leía. Se buscó el mismo fallo en todas las fichas de Excel ya reescritas, y ninguna otra lo tiene.
- «Relación de uno a varios» explica en la definición las otras dos cardinalidades y dónde va la clave externa en cada una, porque el ejercicio lo pregunta.
- «Tablas de hechos y de dimensiones» une la agenda y la libreta por un número, no por el nombre, como pide la ficha de claves.
- El consejo final de «Esquema en estrella» contradecía su ejercicio. Ahora distingue un dato más, que es otra columna, de algo nuevo, que es otra punta.
- «Tabla de calendario» dice en qué orden van sus fechas, cómo quitar el formato de fecha de los años y los meses en toda la columna, y que esa tabla no se ordena.
- «Tabla dinámica del modelo» recuerda que el resumen no cambia solo al corregir una hoja.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/modelo-de-datos-y-power-pivot` terminó con 9 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5707 archivos.
- Pasaron 99 pruebas con `node --experimental-strip-types --test --test-concurrency=2 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El ejemplo ejecutable, el de «Clave principal y clave externa», se cotejó con `_salidas.json` en IronCalc 0.9.1. Se hicieron 100 comprobaciones: 29 fórmulas en ese motor y 71 cuentas aparte, en Python. Las cuentas repiten las relaciones con las tablas del libro y comparan el resultado con las cifras de cada figura publicada.
- Se dibujaron las 9 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla, hoja ni fórmula supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51644987527](https://github.com/adndvlp/AllDoc/actions/runs/51644987527). Pasó completa, con 752 pruebas. Incluye las 18 lecturas de este grupo, 9 fichas en dos pantallas, el diagrama de tablas entre ellas, y el ejemplo ejecutable.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio ni otro programa que abra un modelo de datos:

- Las ventanas, los cuadros, los botones y los avisos de las nueve fichas. Los caminos y la mayoría de los nombres se cotejaron con la ayuda de Microsoft. Los rótulos que no aparecen allí en español llevan también el nombre en inglés: las pestañas del panel de campos, la opción del modelo de datos en el botón Tabla dinámica y la de crear la tabla dinámica con el modelo del libro.
- Los importes y recuentos de la hoja Países. Las relaciones se repitieron aparte, en Python, y SUMIFS da los mismos importes por cliente y por producto en el motor del curso, pero no se creó ninguna tabla dinámica.
- El sitio de la fila (en blanco). La ficha dice que cambia con la versión.
- Las palabras que Excel pone delante del nombre de una tabla en las listas de Crear relación, el aviso de valores duplicados y el formato que da a las columnas year y month. Las fichas dicen qué hacer en cada caso.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/dax-en-excel`.
