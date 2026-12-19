# G8 · Excel · Tablas de Excel

Implementado el 2026-12-19 · Node 26.13.1 · Base `6bb9b5b` · [Procedimiento de G8](../../contenido/07-didactica.md#g8--reescritura-por-grupo-repetible) · [Índice de Excel](G8-excel.md)

## Qué cambió

- **«Tablas de Excel» cumple entero el contrato desde cero.** Las cinco fichas se escribieron de nuevo, sin `plantilla: curso`. Cada una enseña un solo concepto. Se conservan:
  - los IDs, las claves `[1]` y las palabras de `busqueda`;
  - el único bloque `excel probar`, en Referencias estructuradas.

  | Orden | Ficha (ID) | Enseña | Términos | Dónde trabaja |
  | ---: | --- | --- | --- | --- |
  | 10 | definicion, «Tablas de Excel» | tabla de Excel | tabla de Excel, tablas de Excel | convierte las cinco hojas de datos en tSales, tCustomers, tProducts, tTargets y tLeads |
  | 20 | referencias-estructuradas | referencia estructurada | referencia estructurada, referencias estructuradas | Scratch, fila 81 |
  | 30 | columna-calculada-y | columna calculada | columna calculada, columnas calculadas | columna difference en tTargets |
  | 40 | fila-de-totales | fila de totales | fila de totales, filas de totales | tSales, fila 10 |
  | 50 | expansion-y-redimensionamiento | tamaño de la tabla | controlador de tamaño, cambiar tamaño de tabla | pedido 109 en tSales, que se borra al final; Scratch, filas 91 y 92 |

- **Las tablas quedan creadas para el resto del curso**, como pide la preparación común de [specs/excel.md](../../excel.md).
  - tSales termina como estaba. El pedido 109 se borra, la fila de totales se quita y la columna de prueba de tSales solo se razona, sin escribirla.
  - La columna calculada va a tTargets, que casi no se usa entera en los grupos siguientes.
- **Sin agregaciones todavía.** SUM llega en el grupo siguiente, así que los ejemplos usan MAX y MIN. La fila de totales elige la suma en su lista, sin escribir la fórmula. La ficha dice que Excel en español la llama SUBTOTALES y que 109 significa «suma sin las filas ocultas».
- **El ejemplo de la práctica cambia** de `=SUM(tSales[amount])` a `=MAX(tSales[amount])`. Su salida, 600, queda registrada en `_salidas.json`. `excel-engine` sigue en 126 ejemplos. La práctica traduce `tSales[columna]` a un rango fijo y no admite `[@columna]`, así que las demás fichas no tienen Probar.
- **Maquetas nuevas de `interfaz`:**
  - `hoja.tabla: A1:I9` dibuja una tabla de Excel: encabezados en azul con su botón de filtro (▾) y filas en dos tonos.
  - `hoja.lista: I10` dibuja el botón de lista de una celda, como el total de una tabla al seleccionarlo.
  - Las dos opciones se dicen en el texto alternativo, con prueba en `tests/content-maquetas.test.mjs`, y la regla está en [formato-v1](../../contenido/formato-v1.md).
  - Dos aplicaciones nuevas: `excel-crear-tabla`, el cuadro Crear tabla, y `excel-diseno-de-tabla`, la pestaña Diseño de tabla con Nombre de tabla, Cambiar tamaño de tabla y las opciones de estilo.
- **El importe de I2 se ve $200.00** en todas las maquetas de Sales y de SalesCopy. En G6, la ficha de formatos (orden 30) le pone formato Moneda, y la copia de la hoja (orden 60) llega después. Se corrigieron también dos maquetas de «Referencias», en Relativas y Rangos con nombre.

## Prueba inicial

Al empezar, `content:audit -- analisis-de-datos/excel/tablas-de-excel` daba 5 fichas, 0 en el contrato y 5 pendientes (A1 · `plantilla: curso`). Los problemas de partida:
- las fichas usaban SUM y SUBTOTAL sin enseñarlos;
- daban por hecha la tabla tSales;
- dejaban en tSales un pedido y una columna de prueba.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run content:audit -- analisis-de-datos/excel/tablas-de-excel` | 5 fichas · 5 en el contrato · 0 pendientes · 0 errores · 0 avisos |
| `npm run content:audit -- analisis-de-datos/excel/referencias` | 7 fichas · 7 en el contrato · 0 errores · 0 avisos, tras el cambio de formato |
| `npm run content:audit -- analisis-de-datos/excel` | 263 fichas · 34 en el contrato · 229 pendientes · 0 errores · 4 avisos, los ya revisados |
| `npm run content:audit` | 6860 fichas · 43 en el contrato · 6817 pendientes · 0 errores · 8 avisos |
| `npm run content:validate` | 4802 fichas, sin errores |
| `npm run content:generate` (dos veces) | la segunda, 0 archivos actualizados |
| `npm run content:check` | 5678 archivos verificados |
| `npm run typecheck` y `npm run typecheck:tests` | sin errores |
| Pruebas de contenido, catálogo, Excel y Google Sheets | 165/165 |
| `npm test`, tanda 1 (148 archivos) | 909/909 |
| `npm test`, tanda 2 (`c-foundation`, `c-modern`, `c-projects`, `cpp-foundation`), sola | 55 pruebas · 50 pasan · 0 fallan · 5 omitidas |

**Pruebas ajustadas.**
- `content-audit` exige el contrato completo a los cinco grupos reescritos.
- Como ejemplo de ficha pendiente, `content-audit` y `content-flow` pasan a usar `agregaciones/aggregate`.
- `content-maquetas` prueba `hoja.tabla`, `hoja.lista` y las dos aplicaciones nuevas.

**Búsqueda.** Las palabras de búsqueda antiguas siguen en `busqueda`.

## Revisión de §8

Columnas: T tabla de Excel, R referencia estructurada, C columna calculada, F fila de totales, X tamaño de la tabla.

| # | Punto | T | R | C | F | X | Cómo se comprobó |
| ---: | --- | :---: | :---: | :---: | :---: | :---: | --- |
| 1 | Se entiende cada palabra | ✔ | ✔ | ✔ | ✔ | ✔ | A6 sin avisos. Crear tabla, Diseño de tabla, la @, SUBTOTALES, el 109, la tabulación y el ▾ se explican donde aparecen. «Antes de empezar» se revisó en las cinco. |
| 2 | El problema antes que la solución | ✔ | ✔ | ✔ | ✔ | ✔ | Sales no tiene nombre ni límites; `Sales!I2:I9` no dice qué guarda; copiar la fórmula a cada mes; el total a la vista; un pedido nuevo fuera del cálculo. |
| 3 | Intuitiva antes que precisa, y la precisa coincide con la referencia | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |
| 4 | La maqueta representa el concepto y su descripción basta | ✔ | ✔ | ✔ | ✔ | ✔ | Carpeta con etiqueta; tabla, columna y celdas; la @ fila a fila; ticket con total; antes y después del pedido 109. Los resultados dibujan la tabla, y los cuadros, Crear tabla y Diseño de tabla. |
| 5 | El ejemplo muestra la entrada, dónde se actúa y un resultado justificado | ✔ | ✔ | ✔ | ✔ | ✔ | Pasos numerados hasta la celda que muestra la maqueta. |
| 6 | «Comprueba» obliga a aplicar | ✔ | ✔ | ✔ | ✔ | ✔ | Filas y columnas de tSales; las celdas de `tSales[quantity]`; por qué D3 da 50; el máximo en F10; el rango para sacar el pedido 109. |
| 7 | El error frecuente es real y se comprobó | ✔ | ✔ | ✔ | ✔ | ✔ | Encabezados desmarcados; un rango fijo que no crece; una celda distinta en la columna; un pedido bajo el total; una fila vacía antes del pedido. |
| 8 | «Para recordar» usa palabras nuevas | ✔ | ✔ | ✔ | ✔ | ✔ | A5 sin errores. |
| 9 | El ejercicio usa otros datos y razona | ✔ | ✔ | ✔ | ✔ | ✔ | Rango de Targets; MIN de unit_price; la fila 4 de tSales; I2 a 250; un pedido de 50. |
| 10 | Un solo concepto | ✔ | ✔ | ✔ | ✔ | ✔ | `ensena` único por ficha y términos de dos palabras o más. |
| 11 | No hace falta otra tecnología | ✔ | ✔ | ✔ | ✔ | ✔ | Solo Excel, la maqueta o la práctica. |
| 12 | Cifras recalculadas | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |

### Hechos verificados

- **Ayuda de Microsoft, leída en español:**
  - Trabajo con tablas:
    - el cuadro Crear tabla;
    - la casilla La tabla tiene encabezados;
    - Aceptar.
  - Descripción general de las tablas de Excel:
    - la fila de encabezado, con filtrado;
    - las filas con bandas;
    - la columna calculada se aplica de forma inmediata a toda la columna;
    - la lista de la fila de totales;
    - el controlador de tamaño de la esquina inferior derecha.
  - Usar referencias estructuradas:
    - combinan los nombres de tabla y de columna;
    - `Tabla[Columna]` excluye el encabezado y la fila de totales;
    - @ toma solo la misma fila;
    - al hacer clic en celdas de la tabla, Excel escribe la referencia;
    - Ctrl+T;
    - la pestaña Diseño de tabla y el cuadro Nombre de tabla.
  - Usar columnas calculadas:
    - la fórmula se rellena sola en toda la columna;
    - escribir a la derecha amplía la tabla.
  - Total de datos de una tabla:
    - la casilla Fila de totales;
    - `=SUBTOTAL(109,[columna])`;
    - SUBTOTAL incluye u omite las filas ocultas.
  - Cambiar el tamaño de una tabla:
    - escribir debajo de la última fila, o al lado, la expande;
    - Cambiar tamaño de tabla abre un cuadro con el rango.
- **Por conocimiento de Excel, sin fuente escrita:**
  - la pregunta del cuadro Crear tabla, ¿Dónde están los datos de la tabla?;
  - los rótulos Fila de encabezado, Filas con bandas y Botón de filtro;
  - el nombre SUBTOTALES en español y el significado del 109;
  - el ▾ de la celda de totales;
  - con La tabla tiene encabezados desmarcada, Excel añade Columna1, Columna2…;
  - una celda distinta en una columna calculada lleva el triángulo verde;
  - un pedido escrito bajo la fila de totales no entra en la tabla;
  - la tabulación en la última celda añade una fila.
- **Cifras calculadas en IronCalc 0.9.1** sobre el libro de práctica:
  - 600 con `=MAX(tSales[amount])`, 50 con `=MIN(tSales[unit_price])` y 300 con `=MAX(tSales[unit_price])`.
  - Las demás cifras se calcularon a mano sobre `static/practice/excel/datos.json`:
    - la suma 2100, y 2150 con I2 a 250;
    - -100 y 50 en tTargets;
    - 600 en el pedido 103;
    - 900 frente a 600 con el pedido 109;
    - 50 y 100 con un pedido de 50.

## Lectura en frío

El mismo agente de los grupos anteriores siguió la ruta con el texto de pantalla, la alternativa de cada maqueta y las capturas de celular. Resolvió los diez Comprueba y Ejercicios antes de abrir las soluciones y acertó todos.

**Primera ronda.** Nada bloquea, pero dos pasos podían dejar tSales distinta.

| Hallazgo | Corrección |
| --- | --- |
| **Error técnico.** Pasar de celda con la tabulación hasta el 900 añade otra fila a la tabla, que queda vacía al borrar el pedido. | Tras el 900, Entrar, con el porqué. |
| El ejercicio de expansión dejaba en tSales un pedido de 50. | «Sin escribirlo». |
| Redimensionar no se practicaba. | Comprueba con Cambiar tamaño de tabla y su cuadro. |
| SUBTOTAL sin nombre en español y el 109 sin explicar; la lista de F10 no se veía. | SUBTOTALES y el 109 explicados; el ▾ en los pasos y en la maqueta (`hoja.lista`). |
| La barra de fórmulas salía vacía con una celda llena seleccionada; faltaba Referencias estructuradas en «Antes de empezar» de la columna calculada. | Barra de fórmulas con quantity y 2; el término aparece en la idea. |
| I2 se veía 200 en las maquetas, cuando el grupo de edición dice $200.00. | $200.00 en todas las maquetas de Sales y de SalesCopy, también en dos de «Referencias». |
| «Rango con formato», «registros», «el 10 de la izquierda». | Reescritos. |

**Segunda ronda, de comprobación.** Las fichas 1 a 4 quedan bien. En la 5:
- la Comprueba venía después del borrado del pedido y no decía que el botón abre un cuadro;
- faltaba Referencias estructuradas en «Antes de empezar».

Las dos cosas se corrigieron. Además, la revisión propia añadió «tabla de Excel» al «Qué aprenderás» de las fichas 2 a 5, para que «Antes de empezar» enlace la primera ficha.

Las fichas quedan entre 187 y 320 palabras visibles. La de expansión es la más larga porque trae dos maquetas de resultado y el borrado del pedido.

## Capturas

- [Celular, 390 px: Fila de totales](capturas/g8-tablas-celular.png) y [laptop, 1280 px: Tablas de Excel](capturas/g8-tablas-laptop.png), a página completa y en tema oscuro.
- Las cinco fichas, y Relativas y Rangos con nombre de «Referencias», se capturaron en los dos tamaños, en su versión final. Ninguna tiene desbordamiento horizontal, desplazamiento interno ni errores en la página.
  - En la primera captura, las cuadrículas de cinco columnas con botón de filtro se desplazaban en celular. Ahora muestran dos o tres columnas.
  - Las bandas se oscurecieron de más en la primera versión y se aclararon.
- El disco se llenó una vez con la caché de webpack del servidor en marcha. Desde entonces el servidor se arranca para cada captura y la caché se borra al pararlo.

## Pendientes y reversión

- **Navegación de la primera ficha.** La miga de pan, «Anterior» y «Siguiente» llaman «Definición» a la ficha `definicion` en lugar de usar su título, como en los grupos anteriores. Cambiarlo afecta a todo el sitio y se hará aparte.
- **«Antes de empezar» enlaza Archivo** por la pestaña de la cinta, como en los grupos anteriores.
- **Comprobación en el sitio construido**, y **revisión del responsable** de las cinco fichas.
- **Sin verificación en Excel:** los hechos marcados como conocimiento de Excel y las cifras calculadas a mano.
- **Para revertir:**
  1. Devuelve las cinco fichas a su versión de `6bb9b5b`, junto con Relativas y Rangos con nombre de «Referencias».
  2. Quita la salida `tablas-de-excel/…` de `_salidas.json`.
  3. Borra `excel-crear-tabla.ts` y `excel-diseno-de-tabla.ts`, y quita `hoja.tabla` y `hoja.lista` de `interfaz` (validador, vista, estilos y prueba).
  4. Restaura `content-audit` y `content-flow` y ejecuta `npm run content:generate`.
