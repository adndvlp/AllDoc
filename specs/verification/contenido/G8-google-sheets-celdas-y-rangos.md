# G8 · Google Sheets · Celdas y rangos

Grupo reescrito · Node 22.24.0 · Base `4744944f` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/celdas-y-rangos` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 3 son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

El curso empieza desde cero, así que el grupo monta primero las fichas que explican archivo, hoja y celda. Ya existían, porque Excel las usa. Google Sheets las muestra con su ventana, sus datos y su documentación oficial.

§4 pide un concepto por ficha. Las cinco que ya existían quedan así:

- «Celdas y rangos» enseña qué es una fórmula y cómo leer otra celda. Conserva su título, porque la primera ficha de un grupo lleva el nombre del grupo, y avisa de que los rangos vienen después.
- «Rango contiguo» monta la ficha compartida de los rangos y añade el rango abierto, como A2:A, que Excel no tiene.
- «Hojas y libros» separa el archivo, que Google llama hoja de cálculo, de cada una de sus hojas.
- «Seleccionar y editar» distingue reemplazar una celda entera de corregir una parte. Gana un segundo ejemplo, que corrige una sola letra.
- «Autorrelleno» lleva una fórmula de una fila a las demás.

Conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda. Los nombres de hoja con espacios solo se mencionan aquí: tendrán su ficha en «Referencias».

Cuatro fichas compartidas cambian de texto, y con ellas las de Excel: Archivo dice cómo deshacer el error de renombrar y avisa de que algunas computadoras ocultan la extensión; Hoja, Celda y Rango nombran la hoja de la que hablan y ya no repiten el cuerpo en «Para recordar».

## Lo que faltaba para empezar Google Sheets

El cierre de Excel anotó tres cosas. Las tres están hechas:

- **La ventana de Google Sheets.** La maqueta `google-sheets` dibuja el nombre del archivo, los menús, el cuadro de nombre, la barra de fórmulas, la cuadrícula y las pestañas, con el signo más a su izquierda. La celda muestra el resultado y la barra, la fórmula.
- **Los datos.** El libro del curso guarda fórmulas como `=E2*F2`. Las maquetas ahora muestran su resultado, calculado al cargar el libro. Solo se admiten productos de dos celdas; cualquier otra fórmula es un error.
- **La referencia oficial.** Una ficha montada puede llevar su propia `referencia`, y así Google Sheets enlaza la ayuda de Google y no la de Microsoft.

Hay además una prueba nueva: las salidas registradas en `_salidas.json` se vuelven a calcular en el motor de la práctica, como ya se hacía en Excel.

Al mostrar «Archivo» en dos cursos de la misma área aparecieron tres descuidos, ya corregidos:

- La portada contaba «Archivo» dos veces. Ahora una ficha que se ve en dos cursos cuenta como un solo concepto.
- El inventario de rutas solo esperaba una página por área.
- La lista de fichas que revisa el navegador habría vuelto a mirar las de Google Sheets cada vez que cambiara un resultado de Excel.

Tres pruebas cambian lo que esperan por la misma razón: la que cuenta las fichas de Google Sheets, porque ahora «Archivo», «Hoja» y «Celda» van antes de la definición del primer grupo; la que busca dónde se usa «Archivo», y la de Anterior y Siguiente, que ahora busca la página del curso que se está leyendo.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Archivo](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/archivo.md) | archivo | Contenido compartido: se comprobó con su ficha compartida | 1–12 |
| [Hoja](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/hoja.md) | hoja | `Productos!D3 = 300` — cruce de precio y Monitor<br>Se ve Clientes: cambiar de pestaña no cambia la hoja Ventas | 1–12 |
| [Celda](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/celda.md) | celda | `B4 = Marta` — escribir la dirección en el cuadro de nombre selecciona la celda<br>`D4` — el cuadro de nombre muestra la dirección de la celda activa | 1–12 |
| [Celdas y rangos](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/definicion.md) | fórmula | `200` — la fórmula lee J2 de Ventas | 1–12 |
| [Rango contiguo](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/rango-contiguo.md) | rango | `200` y `300` — el rango J2:J3 tiene dos celdas<br>`4 celdas` — en el ejemplo de la ficha compartida | 1–12 |
| [Hojas y libros](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/hojas-y-libros.md) | hoja de cálculo | `1` y `Ana` — C2 de Ventas guarda el número del cliente y Clientes lo relaciona con Ana | 1–12 |
| [Seleccionar y editar](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/seleccionar-y-editar.md) | editar una celda | J2 muestra `200` y guarda `=E2*F2`: doble clic enseña la fórmula y Esc no cambia nada<br>«Jabón de manos»: solo cambia la letra corregida | 1–12 |
| [Autorrelleno](../../../content/analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno.md) | autorrelleno | `60`, `50` y `32` — cada copia usa la cantidad y el precio de su fila | 1–12 |

## Lectura en frío

Es el primer grupo de la tecnología, así que lleva dos lecturas independientes, con §3 y los prerrequisitos. Una leyó como principiante y otra como revisor. Las dos resolvieron los ocho «Comprueba» y los ocho ejercicios y rehicieron las cuentas. Todas las cifras coinciden. Señalaron dos fallos que cortaban el paso:

- El ejercicio de «Celdas y rangos» escribía en A2 de Practica, y el ejemplo siguiente necesita A2 vacía. En Google Sheets habría dado un error. Ahora el ejercicio usa C1, y «Rango contiguo» dice qué celdas deben estar vacías.
- En «Hojas y libros» faltaba pulsar Entrar, y se pedía buscar un número antes de verlo. Los pasos se escribieron de nuevo.

Otras correcciones:

- «Hoja» dice que los dibujos enseñan solo una parte, que basta con seguirlos con la vista y que las pestañas de abajo no son las del navegador.
- «Celdas y rangos» explica que la cuenta se rehace sola cuando cambia un dato, y presenta el botón Probar antes de los pasos.
- «Rango contiguo» dice qué es `ARRAYFORMULA` y por qué va en inglés.
- «Seleccionar y editar» enseña a arrastrar para seleccionar varias celdas, que la ficha siguiente necesita.
- «Autorrelleno» dice de dónde sale la hoja vacía y cambia el ejercicio, que se podía copiar del ejemplo. Ahora la fórmula usa otras columnas.

No se adoptaron tres propuestas. Cambiar el título «Celdas y rangos», por la razón ya dicha. Enseñar juntas las columnas E, F y J, que no caben en un celular; el texto avisa de que E2 y F2 quedan fuera del dibujo. Quitar «notación A1», que es el nombre oficial de Google.

Estas correcciones se comprobaron de nuevo con la auditoría, el motor, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- google-sheets/celdas-y-rangos` terminó con 7 fichas en el contrato, sin pendientes, errores ni avisos. Un montaje sin cambios no se cuenta otra vez: es la misma ficha compartida.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5740 archivos.
- Pasaron 127 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- `npm test` ejecutó 1.027 pruebas y fallaron 41. Tres venían de mostrar «Archivo» en dos cursos: se corrigieron y pasaron al repetirlas. Las otras 38 son las que ya anotó el [cierre de Excel](G8-excel-cierre.md) y necesitan algo que esta máquina no puede descargar.
- 3 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 34 casos de control.
- Se dibujaron las 8 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 6 ejecuciones de práctica, se hizo en GitHub. La ejecución 51806244485, del commit `4f3426bc`, leyó bien las 333 fichas en celular y en laptop y falló las 3 prácticas de este grupo: la prueba esperaba la hoja Scratch, que solo existe en la práctica de Excel. Se corrigió la prueba en `edf6daab`, sin tocar las fichas, y la ejecución 51838185624 pasó completa: 954 comprobaciones, sin fallos ni reintentos, con las 3 prácticas en celular y en laptop.
- Al leer en frío el grupo siguiente se corrigió «Autorrelleno»: ahora dice cómo crear el archivo Papelería y ponerle nombre, porque las fichas siguientes lo usan.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las fórmulas se ejecutaron en el motor de la práctica. Los pasos y los nombres se tomaron de la ayuda y de la documentación de Google que enlaza cada ficha. Queda por mirar en Google Sheets:

- Que escribir sobre una celda llena después de un solo clic reemplace todo, y que Esc salga sin cambios. La ayuda de Google no lo dice.
- El nombre exacto de la primera pestaña de un archivo nuevo, «Hoja 1», y el del botón «Nueva» de sheets.google.com.
- La forma del puntero sobre la marca azul y la sugerencia en gris al escribir la primera fórmula.
- La disposición y los colores de la maqueta.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/referencias`.
