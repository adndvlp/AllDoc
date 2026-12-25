# G8 · Excel · Macros y VBA

Grupo reescrito · Node 22.24.0 · Base `92cdcc11` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/macros-y-vba` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; seis son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y las cinco fichas mezclaban varios:

- «Macros y VBA» enseñaba a grabar, a abrir libros con macros y a leer el código. Ahora solo graba. Nacen «Abrir un libro con macros», en el orden 15, y «El código de una macro», en el 17.
- «Editor VBA y procedimientos» es ahora «Escribir un procedimiento Sub».
- «Objetos, rangos y variables» es ahora «Objetos y propiedades». Nace «Variables con Dim y Option Explicit», en el 35.
- «Condiciones y bucles» es ahora «Repetir con For Each». Nacen «Decidir con If», en el 37, y «Recorrer filas con For y Cells», en el 45.
- «Eventos y formularios» es ahora «Eventos». Nace «Un formulario propio con UserForm», en el 55.

Las cinco fichas de antes conservan su ID, su orden, las claves y los títulos de sus ejemplos y todas sus palabras de búsqueda.

El lector parte de ventas.xlsx, lo guarda como ventas-macros.xlsm y le añade una hoja, Panel, que crece ficha a ficha: el rótulo, el total, el valor medio, la meta, los pedidos completados, la hora de apertura y quién revisó. Las fichas dicen qué hacer en Mac y en la web cuando algo no se puede hacer ahí.

Cuatro fichas publicadas usaban antes una palabra que se enseña aquí. Solo cambia su encabezado, que ahora lo declara con `anticipa`; su texto es el mismo:

- «XLSX, XLSM y CSV», la palabra macro.
- «Vínculos externos» y «Actualizar una conexión», el botón Habilitar contenido.
- «Herramientas para análisis», el nombre VBA.

## Maquetas nuevas

- La hoja de Excel puede poner celdas en negrita y en cursiva, con el campo `letra`, porque la macro grabada cambia justo eso.
- Hay seis cuadros nuevos: Grabar macro, la lista Macro, las barras de avisos de Excel, el editor de Visual Basic, el diseñador de formularios con su Cuadro de herramientas y Propiedades, y un formulario abierto.

Cada una se describe en `formato-v1.md`, tiene su alternativa textual y sus errores en español, y se comprueba en `tests/content-maquetas.test.mjs`.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Macros y VBA](../../../content/analisis-de-datos/excel/macros-y-vba/definicion.md) | macro | A1 en negrita y cursiva — Es un paso de Excel de escritorio: se contrastó con la ayuda de Microsoft, no se ejecutó. El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. | 1–12 |
| [Abrir un libro con macros](../../../content/analisis-de-datos/excel/macros-y-vba/habilitar-contenido.md) | Habilitar contenido | la macro vuelve a funcionar — Es un paso de Excel de escritorio: se contrastó con la ayuda de Microsoft, no se ejecutó. | 1–12 |
| [El código de una macro](../../../content/analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro.md) | VBA | A1 en negrita, sin cursiva — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. | 1–12 |
| [Escribir un procedimiento Sub](../../../content/analisis-de-datos/excel/macros-y-vba/editor-vba-y-procedimientos.md) | procedimiento Sub | `Total` y `2100` — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. | 1–12 |
| [Objetos y propiedades](../../../content/analisis-de-datos/excel/macros-y-vba/objetos-rangos-y-variables.md) | objeto y propiedad | `2100` — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. La misma cifra sale con una fórmula en el motor del curso. | 1–12 |
| [Variables con Dim y Option Explicit](../../../content/analisis-de-datos/excel/macros-y-vba/variables.md) | variable de VBA | `262.5` — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. La misma cifra sale con una fórmula en el motor del curso. | 1–12 |
| [Decidir con If](../../../content/analisis-de-datos/excel/macros-y-vba/if-then-else.md) | If de VBA | `cumplida` — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. La misma cifra sale con una fórmula en el motor del curso. | 1–12 |
| [Repetir con For Each](../../../content/analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles.md) | For Each | `6` — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. La misma cifra sale con una fórmula en el motor del curso. | 1–12 |
| [Recorrer filas con For y Cells](../../../content/analisis-de-datos/excel/macros-y-vba/for-next-y-cells.md) | For y Cells | A8 en amarillo — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. | 1–12 |
| [Eventos](../../../content/analisis-de-datos/excel/macros-y-vba/eventos-y-formularios.md) | evento | la fecha y la hora de apertura — El código de la ficha se ejecutó en LibreOffice 24.2 con su compatibilidad VBA, no en Excel. El evento de apertura no se probó en Excel. | 1–12 |
| [Un formulario propio con UserForm](../../../content/analisis-de-datos/excel/macros-y-vba/userform.md) | UserForm | `Ana` en B8 — Es un paso de Excel de escritorio: se contrastó con la ayuda de Microsoft, no se ejecutó. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las once preguntas de «Comprueba» y los once ejercicios y rehicieron las cuentas. Todas las cifras coinciden. Señalaron seis fallos que podían confundir al lector o hacerle perder datos:

- El remedio «cierra sin guardar» no sirve en un libro de OneDrive con el Autoguardado encendido. «Macros y VBA» lo dice ahora entre los cuidados, y pide guardar antes de ejecutar.
- Un archivo de internet se abre primero en Vista protegida. «Abrir un libro con macros» no la explicaba.
- La celda seleccionada en las figuras de resultado no era la que dejaban los pasos. Ahora cada ficha pide el clic que falta.
- En «Eventos», al reabrir el libro, Panel puede no estar delante. Ahora un paso vuelve a ella.
- Entre If y Then, el signo igual compara en vez de dar un valor. «Decidir con If» lo explica.
- La macro de «Escribir un procedimiento Sub» escribe en la hoja que esté delante, y con Sales delante estropeaba un pedido. «Objetos y propiedades» parte de ese peligro y la borra.

Otras correcciones:

- «El código de una macro» explica la línea que selecciona, los paréntesis vacíos, la tecla Fn y cómo volver a Excel.
- «Variables con Dim y Option Explicit» distingue el nombre de la variable del mismo texto entre comillas.
- «Repetir con For Each» avisa de que el rango escrito no crece solo.
- «Eventos» explica qué es Now, por qué Excel pide guardar al cerrar y qué pasa si el código falla con los eventos apagados.
- «Un formulario propio con UserForm» dice al principio que en Mac no se puede diseñar, y corrige qué controles tienen dos nombres.
- Se reescribieron siete «Para recordar» y varias preguntas que repetían el texto o daban la respuesta. Los ejercicios que se prueban en Excel piden hacerlo en un libro nuevo.

Estas correcciones se comprobaron de nuevo con la auditoría, el código, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/macros-y-vba` terminó con 11 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5735 archivos.
- Pasaron 110 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- El grupo no tiene ejemplos ejecutables en la práctica del curso, que no admite macros. Se hicieron 92 comprobaciones: 78 con el código de las fichas, ejecutado en LibreOffice 24.2.7 con su compatibilidad VBA, y 14 fórmulas en el motor del curso, IronCalc 0.9.1. Cubren el código de los ejemplos, «Comprueba», «Error frecuente» y los ejercicios.
- Se dibujaron las 11 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Una línea de código de 139 caracteres, en «Objetos y propiedades», se parte dentro de su bloque, y la ficha lo dice. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51724994217](https://github.com/adndvlp/AllDoc/actions/runs/51724994217). Pasó completa, con 922 pruebas. Incluye las 22 lecturas de este grupo, 11 fichas en dos pantallas.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio. El código se ejecutó en LibreOffice 24.2.7, que admite VBA pero no es Excel, y los pasos se tomaron de la ayuda de Microsoft que enlaza cada ficha. No se ejecutaron:

- La grabadora, la lista de macros, las barras de avisos, la Vista protegida ni el Autoguardado con un .xlsm en la nube.
- El editor de Visual Basic, el UserForm y la puesta en marcha de los eventos. De los eventos se ejecutó solo el código de dentro.
- Los avisos de error. LibreOffice da otros textos. Los títulos salen de la ayuda de VBA, y dos frases se escribieron de memoria: «Se esperaba: separador de lista o )» y «No se ha definido la variable».
- El texto completo de la barra amarilla, el del aviso de Mac y el nombre EsteLibro, que también se escribieron de memoria. Ninguna página leída los confirma.
- Que reiniciar Excel vuelva a encender los eventos: lo cuenta un usuario en el foro de Microsoft.
- La disposición de los seis cuadros.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/office-scripts-y-automatizacion-de-flujos`.
