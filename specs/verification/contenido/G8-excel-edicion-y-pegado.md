# G8 · Excel · Edición y pegado

Implementado el 2026-12-19 · Node 26.13.1 · Base `98cb1cb` · [Procedimiento de G8](../../contenido/07-didactica.md#g8--reescritura-por-grupo-repetible) · [Índice de Excel](G8-excel.md)

## Qué cambió

- **«Edición y pegado» cumple entero el contrato desde cero.** Las seis fichas se escribieron de nuevo, sin `plantilla: curso`. Cada una enseña un solo concepto y ninguna se divide. Se conservan sus IDs, las claves `[1]` y las palabras de `busqueda`.

  | Orden | Ficha (ID) | Enseña | Maquetas | Zona de Scratch |
  | ---: | --- | --- | ---: | --- |
  | 10 | definicion, «Edición y pegado» | copiar y pegar (Pegar, Esc) | 3 | A y B |
  | 20 | pegado-especial | Pegado especial | 4 | C a E |
  | 30 | transponer | Transponer | 3 | G a I |
  | 40 | autorrelleno-y-series | controlador de relleno, serie | 3 | K a M |
  | 50 | flash-fill, «Relleno rápido» | Relleno rápido | 5 | O a S |
  | 60 | buscar-y-reemplazar | Reemplazar con, Reemplazar todos | 6 | SalesCopy |

- **Cada ficha escribe en sus propias columnas de Scratch.** Así el estado que deja una ficha no cambia el resultado de la siguiente. En la primera versión, B1 conservaba el formato Moneda de la ficha anterior y Valores lo mantenía, de modo que el ejemplo no salía. No se vacía la hoja: la página de ayuda sobre Borrar no se pudo leer (404).
- **Pasos con su maqueta:** la lista de Pegar ▾, el cuadro Pegado especial, el botón Relleno rápido en Datos y el cuadro Buscar y reemplazar, cerrado y con Opciones desplegadas. Cada resultado se dibuja en la cuadrícula, con la barra de fórmulas.
- **Un cambio en G6:** `ir-al-final-de-los-datos` añade `Ctrl` a sus términos. Esa ficha ya enseñaba Ctrl, pero la ruta no lo sabía y avisaba en cada uso posterior de Ctrl+C.
- **Títulos:** la definición se llama como el grupo y «Flash Fill» pasa a «Relleno rápido», el nombre de la cinta en español.

### Cambios del contrato

| Cambio | Por qué |
| --- | --- |
| App `excel-pegado-especial`: título, la lista Pegar en columna (con `elegir`), la casilla Transponer y los botones Aceptar y Cancelar. | Elegir Valores o Formatos ocurre en ese cuadro. |
| App `excel-buscar-y-reemplazar`: pestañas del cuadro, los cuadros `buscar` y `reemplazar-con` con su rótulo, el botón `boton-opciones` y las casillas `opciones`, ocultas hasta desplegarlas, y los botones. | El error frecuente depende de una casilla que Excel oculta tras Opciones >>. |
| Los rótulos de Buscar y reemplazar son los del cuadro de Excel en español: Reemplazar con, Reemplazar todos y Coincidir con el contenido de toda la celda. | La ayuda traducida dice «Reemplazar por» y «Reemplazar todo». El lector verá los rótulos del cuadro. |
| En `excel-menu`, `lista` es opcional. | Relleno rápido es un botón que no abre lista. |
| Una zona sin valor ni valor por defecto no se dibuja ni se describe. | El texto alternativo de `excel-menu` anunciaba una lista vacía. |
| `interfaz.hoja.relleno: true` dibuja el controlador de relleno en la esquina inferior derecha de la selección, deja sitio en las celdas y lo dice en el texto alternativo. | «El cuadrito de la esquina» no se veía en ninguna maqueta. |
| `interfaz.hoja.propuesta: P4:P6` pinta en gris y cursiva lo que Excel propone sin escribirlo, como la vista previa de Relleno rápido. Las celdas deben verse en la ventana. En colores forzados usa GrayText. | La lectura en frío no conocía la propuesta en gris que se acepta con Entrar. |

Están documentados en [formato-v1.md](../../contenido/formato-v1.md) y [extensiones.md](../../contenido/extensiones.md), con la prueba «interfaz · los cuadros Pegado especial y Buscar y reemplazar…» en `tests/content-maquetas.test.mjs`.

## Prueba inicial

Al empezar, `content:audit -- analisis-de-datos/excel/edicion-y-pegado` daba 6 fichas, 0 en el contrato y 6 pendientes (A1 · `plantilla: curso`). La auditoría completa daba 19 fichas en el contrato.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run content:audit -- analisis-de-datos/excel/edicion-y-pegado` | 6 fichas · 6 en el contrato · 0 pendientes · 0 errores · 1 aviso (A6, revisado abajo) |
| `npm run content:audit -- analisis-de-datos/excel` | 263 fichas · 16 en el contrato · 247 pendientes · 0 errores · 4 avisos |
| `npm run content:audit -- _compartidas` | 7 fichas · 7 en el contrato · 0 errores · 0 avisos |
| `npm run content:audit` | 6860 fichas · 25 en el contrato · 6835 pendientes · 0 errores · 8 avisos |
| `npm run content:validate` | 4802 fichas, sin errores |
| `npm run content:generate` (dos veces) | la segunda, 0 archivos actualizados |
| `npm run content:check` | 5678 archivos verificados |
| `npm run typecheck` y `npm run typecheck:tests` | sin errores |
| Pruebas de contenido, catálogo, Excel y Google Sheets (`tests/catalog.test.ts`, `tests/content-*.test.mjs`, `tests/excel-*.test.ts`, `tests/google-sheets.test.ts`, `tests/practice-examples.test.ts`, `tests/practice-providers.test.ts`) | 164/164 |
| `npm test`, tanda 1 (148 archivos) | 908/908 |
| `npm test`, tanda 2 (`c-foundation`, `c-modern`, `c-projects`, `cpp-foundation`), sola | 55 pruebas · 50 pasan · 0 fallan · 5 omitidas |

**Avisos A6 revisados.** En el grupo queda uno: «Tienda», el texto que el ejercicio escribe en lugar de Store. Es un valor de los datos, no jerga. Los otros tres de Excel son de G6 y ya estaban revisados.

Tres palabras se resolvieron en el texto o en una maqueta: Entrar, en la descripción del resultado; Aceptar, en la del cuadro tras el aviso; y Opciones, con el botón dibujado.

**Pruebas ajustadas.** `content-audit` exige el contrato completo a los dos grupos reescritos. Como ejemplo de ficha pendiente, `content-audit` y `content-flow` pasan a usar `formulas-y-operadores/operadores-aritmeticos`, del grupo siguiente.

**Búsqueda.** Las palabras de búsqueda antiguas de las seis fichas siguen en su `busqueda`. Se comprobó comparándolas con `excel-search-keywords.ts` de la base. El grupo sale del currículo antiguo generado, como en G6.

## Revisión de §8

Columnas: C copiar y pegar, E Pegado especial, T Transponer, A controlador de relleno, R Relleno rápido, B Buscar y reemplazar.

| # | Punto | C | E | T | A | R | B | Cómo se comprobó |
| ---: | --- | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| 1 | Se entiende cada palabra | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | A6 con un solo aviso, revisado arriba. Esc, el botón izquierdo del ratón, la cruz del puntero, la propuesta en gris y Opciones >> se explican donde aparecen. |
| 2 | El problema antes que la solución | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Escribir a mano el primer pedido; pegar normal arrastra el formato Moneda; anotar encabezados uno debajo de otro; numerar cien filas; sacar el usuario de quinientos correos; buscar a ojo en miles de filas. |
| 3 | Intuitiva antes que precisa, y la precisa coincide con la referencia | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |
| 4 | La maqueta representa el concepto y su descripción basta | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Diagrama del borde punteado; valor y formato separados en dos tablas; fila → columna; el cuadrito sobre K2; la propuesta gris en P4:P6; el cuadro con Opciones cerrado y desplegado. |
| 5 | El ejemplo muestra la entrada, dónde se actúa y un resultado justificado | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Pasos numerados con la zona en español y en inglés; las columnas lejanas se alcanzan con el cuadro de nombres; cada «Resultado» se dibuja y dice por qué. |
| 6 | «Comprueba» obliga a aplicar | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | $200.00 en la celda y 200 en la barra; Formatos sobre 50; 2×5 a 5×2; salto de 10; P5 no cambia al cambiar O5; seis completed. La definición ya no da la respuesta de Relleno rápido. |
| 7 | El error frecuente es real y se comprobó | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Pegar encima sin aviso (Ctrl+Z); Valores en una celda vacía pierde $ y 25% llega como 0.25; transponer sobre datos; arrastrar desde una sola celda repite 1; un correo con punto o guion; ana dentro de los correos. |
| 8 | «Para recordar» usa palabras nuevas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | A5 sin errores; se quitó la línea que repetía la definición de Valores. |
| 9 | El ejercicio usa otros datos y razona | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Customers B2:B4 de una vez; formato a E1:E3 con una sola celda copiada; Products A1:D1 a I1:I4; pares hasta M5; iniciales de Customers; Store → Tienda en H2:H9. |
| 10 | Un solo concepto | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | `ensena` único por ficha. Pegado especial ya no menciona Transponer ni lo anticipa. |
| 11 | No hace falta otra tecnología | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Solo Excel o la maqueta. |
| 12 | Cifras recalculadas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |

### Hechos verificados

- **Ayuda de Microsoft, leída en español:**
  - Mover o copiar celdas: Ctrl+C y Ctrl+V; la copia queda rodeada por un borde punteado que se mueve; Esc lo quita.
  - Opciones de pegado:
    - Pegado especial está al final de la lista de Pegar, en Inicio.
    - Valores pega solo los valores; Formatos pega solo el formato de celda.
    - El cuadro tiene la casilla Transponer.
    - Las páginas no coinciden en el nombre de otras opciones («Omitir espacios en blanco» y «Saltar blancos»), así que la ficha solo usa Todo, Fórmulas, Valores y Formatos.
  - Transponer:
    - la copia es nueva y queda aunque borres el original;
    - escribe encima del destino;
    - «las columnas y filas no se pueden superponer».
  - Rellenar datos automáticamente: con 1 y 2 seleccionados, el controlador sigue la serie; con un solo número, lo repite.
  - Relleno rápido:
    - rellena los datos cuando detecta un patrón;
    - está en Datos > Relleno rápido;
    - la vista previa se acepta con Entrar.
  - Buscar o reemplazar:
    - Inicio > Buscar y seleccionar > Reemplazar;
    - Opciones >> despliega Coincidir mayúsculas y minúsculas y la coincidencia con toda la celda;
    - Reemplazar todos cambia todas las coincidencias.
  - Seleccionar el contenido de celdas: el botón Seleccionar todo y los atajos de la hoja entera. Se leyó para vaciar Scratch, pero no se usó porque cada ficha tiene sus columnas.
- **Por conocimiento de Excel, sin fuente escrita:**
  - Con Valores, la celda de destino conserva su formato. Con una celda vacía en General, 25% llega como 0.25.
  - Una sola celda copiada se pega en cada celda del rango seleccionado.
  - Relleno rápido escribe textos fijos. Las dos páginas de ayuda, en español y en inglés, no lo dicen; se comprobó que no está.
  - La lista de Pegar ▾ muestra iconos con su nombre al pasar el ratón; la maqueta escribe los nombres.
  - El puntero se vuelve una cruz fina sobre el controlador. Al soltar aparece un botón pequeño de opciones; la ficha no lo nombra.
  - Los rótulos del cuadro en español (Reemplazar con, Reemplazar todos, Coincidir con el contenido de toda la celda) y el aviso de reemplazos con Aceptar.
  - Con una sola celda seleccionada, Buscar y reemplazar recorre la hoja entera.
  - Supr borra el contenido de las celdas seleccionadas.
- **Cifras recalculadas contra `static/practice/excel/datos.json`:**
  - I2 de Sales = 200.
  - Status de G2:G9: seis completed; cancelled en G4 (pedido 103) y pending en G8 (pedido 107).
  - Channel: Store en los pedidos 102, 105 y 107, tres celdas.
  - Leads B2:B6: ana, luis, ana, eva y ana @example.com.
  - Customers B2:B6: Ana, Luis, Marta, Leo y Eva.
  - Products A1:D1: product_id, product_name, category y price.
  - Series: 1 y 2 hasta K5; 10 y 20 dan 30 y 40; 2 y 4 hasta M5 dan 2, 4, 6, 8 y 10.
  - Transponer: 2×5 da 5×2; A1:C1 va a G1:G3 y A1:D1 a I1:I4.
- **Sin verificación en la herramienta.** No hay Excel en este equipo. Los pasos se apoyan en `referencia` y en las páginas anteriores, y los atajos son los de Windows.

## Lectura en frío

El mismo agente sin contexto de G6 leyó las seis fichas en orden, en el papel del lector de §3. Usó el texto de pantalla con la alternativa de cada maqueta y las capturas de celular, y comparó sus respuestas con las soluciones plegadas.

**Primera ronda.** Hubo dos bloqueos y unos treinta hallazgos.

| Hallazgo | Corrección |
| --- | --- |
| **Bloquea.** Scratch acumulaba lo de cada ficha: B1 tenía Moneda de la ficha 1 y Valores lo conservaba. Relleno rápido chocaba también con B4:B6. | Cada ficha tiene sus columnas de Scratch. |
| **Error técnico.** «Valores deja el formato General»: en realidad, la celda de destino conserva su formato. | La tabla de la idea parte de C1 vacía; la definición y el error frecuente lo dicen. |
| «Con un solo valor, lo repite» no vale para fechas ni para textos con número. La idea usaba 2 y 4, que daban la respuesta del ejercicio. | «un solo número»; la idea usa 1 y 2. |
| La regla de la esquina superior izquierda solo se insinuaba. El ejercicio de la ficha 1 tenía la barra de fórmulas vacía. Esc se decía dos veces y «A2 sigue igual», tres. | Regla en la definición; la barra muestra Ana; las repeticiones se quitaron. |
| Por qué usar el cuadro si Valores ya está en la lista; faltaba C1 con 50; el aparte de Ctrl+X; los encabezados de Products. | Lo explica el paso 3; el Comprueba escribe 50 en D1; el aparte se quitó; «Products está en A1:D1». |
| Relleno rápido: no mencionaba la propuesta en gris; el Comprueba era trivial; la maqueta resaltaba la columna de correos; el texto alternativo nombraba una lista inexistente. | Propuesta y Entrar; Comprueba nuevo; el resultado solo selecciona P2:P6; las zonas vacías no se describen. |
| Buscar y reemplazar: «sin seleccionar nada»; faltaban el aviso final y los rótulos reales; cancelled parecía una errata. | «con una sola celda seleccionada»; el aviso con Aceptar y Cerrar; rótulos del cuadro; «unificar la grafía». |

**Segunda ronda.** Nada bloquea, pero quedaban un error técnico y siete arreglos más.

| Hallazgo | Corrección |
| --- | --- |
| **Error técnico.** El Comprueba de Relleno rápido preguntaba por P2, que escribe el lector, y «vuelve a ejecutarlo» no arregla una celda llena. | Pregunta por O5 y P5; para corregirlo, borra P4:P6 y vuelve a ejecutarlo. |
| La propuesta en gris no se veía. | `hoja.propuesta`. |
| «Una celda copiada se pega en todo el rango» aparecía solo en la solución. | Se enseña en la definición de la ficha 1. |
| La lista de Pegar son iconos, pero la maqueta muestra palabras. | «la maqueta escribe los nombres», en las fichas 2 y 3. |
| Opciones >> no se dibujaba y «cierra el aviso» no decía cómo. | Botón dibujado y casillas solo al desplegar; «Pulsa Aceptar en el aviso». |
| El cuadrito casi no se veía; Promedio, Recuento y Suma sin explicar; faltaba el botón de opciones. | Cuadrito verde más grande; la barra de estado vuelve a «Listo»; «puedes ignorarlo». |
| Frase de Transponer y repetición en Para recordar. | Quitadas, y Pegado especial deja de anticipar Transponer. |
| Las columnas K a S quedan fuera de la pantalla. | Se llega a K1 y a O2 con el cuadro de nombres. |

**Tercera ronda, de comprobación.** Siete arreglos resueltos y uno parcial: «Siguiente: Definición», que queda pendiente abajo. Los dos detalles nuevos se corrigieron:
- «llegas a K1 aunque no se vea» pasa a «Excel salta a K1 aunque estuviera fuera de la pantalla»;
- el cuadrito tapaba el número: con controlador, las celdas dejan sitio a la derecha.

Las fichas quedan entre 234 y 296 palabras visibles.

## Capturas

- [Celular, 390 px: Relleno rápido](capturas/g8-edicion-celular.png) y [laptop, 1280 px: Buscar y reemplazar](capturas/g8-edicion-laptop.png), a página completa y en tema oscuro.
- Las seis fichas se capturaron en los dos tamaños con el servidor de desarrollo y Playwright. Ninguna tiene desbordamiento horizontal, desplazamiento interno ni errores en la página. La paginación va de Mover y copiar hojas a la primera ficha de Fórmulas y operadores.
- El servidor llenó el disco dos veces con la caché de webpack. Se borró al pararlo.

## Pendientes y reversión

- **«Siguiente: Definición»** al final del grupo parece volver al principio. Se resuelve al reescribir Fórmulas y operadores, cuya definición tomará el nombre del grupo, como en G6 y aquí.
- **«Antes de empezar» enlaza Archivo** en las fichas cuya maqueta muestra la cinta: el término «archivo» coincide con la pestaña Archivo. Ya pasaba en G6. Corregirlo cambia la ruta de todas las tecnologías, así que se hará aparte: que el valor de la cinta no cuente como uso del concepto.
- **La cuadrícula alinea a la derecha también el texto.** Excel lo alinea a la izquierda. Ya pasaba en G5 y G6.
- **Comprobación en el sitio construido**, cuando haya disco y memoria para `npm run build`.
- **Revisión del responsable** de las seis fichas.
- **Sin verificación en la herramienta:** los hechos de arriba marcados como conocimiento de Excel y los atajos de Mac.
- **Para revertir:**
  1. Devuelve las seis fichas a su versión de `98cb1cb` y `Ctrl` a los términos de `ir-al-final-de-los-datos`.
  2. Borra las apps `excel-pegado-especial` y `excel-buscar-y-reemplazar` y quítalas de `apps/index.ts`.
  3. Quita `relleno`, `propuesta`, la lista opcional de `excel-menu` y el filtro de zonas vacías de `interfaz`.
  4. Restaura las tres pruebas y ejecuta `npm run content:generate`.
