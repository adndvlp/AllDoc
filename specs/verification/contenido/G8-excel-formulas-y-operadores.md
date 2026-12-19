# G8 · Excel · Fórmulas y operadores

Implementado el 2026-12-19 · Node 26.13.1 · Base `b89c975` · [Procedimiento de G8](../../contenido/07-didactica.md#g8--reescritura-por-grupo-repetible) · [Índice de Excel](G8-excel.md)

## Qué cambió

- **«Fórmulas y operadores» cumple entero el contrato desde cero.** Las seis fichas se escribieron de nuevo, sin `plantilla: curso`. Cada una enseña un solo concepto. Se conservan:
  - los IDs, las claves `[1]` y las palabras de `busqueda`;
  - el bloque `excel probar` de cada ejemplo, con su práctica.

  | Orden | Ficha (ID) | Enseña | Términos | Columna de Scratch |
  | ---: | --- | --- | --- | --- |
  | 10 | definicion, «Fórmulas y operadores» | fórmula | fórmula, signo igual | U |
  | 20 | operadores-aritmeticos | operador aritmético | operador aritmético, operadores aritméticos | V |
  | 30 | comparaciones | comparación | comparación, TRUE, FALSE, VERDADERO, FALSO | W |
  | 40 | precedencia-y-parentesis | prioridad de los operadores | prioridad, paréntesis | X |
  | 50 | concatenacion-con | concatenación | concatenar, concatena | Y |
  | 60 | argumentos-y-funciones | función | función, argumento, MAX, MIN | Z |

- **Primeras salidas registradas de Excel.** [`content/analisis-de-datos/excel/_salidas.json`](../../../content/analisis-de-datos/excel/_salidas.json) guarda la salida de IronCalc 0.9.1 para los seis ejemplos. Cada `### Resultado` la muestra en un bloque `text`, junto a la maqueta con la celda y la barra de fórmulas. A7 compara las dos.
- **Cada ficha escribe en su columna de Scratch**, de la U a la Z, después de las de «Edición y pegado». La práctica abre aparte y escribe en A1, sin tocar el archivo del lector. Así lo explica la primera ficha junto al botón Probar.
- **Referencias a otra hoja desde la primera ficha.** La práctica escribe en Scratch, así que los ejemplos usan `Sales!E2`. La definición enseña la forma `hoja!celda` y la ficha de funciones, `hoja!rango`. La ficha «Entre hojas y libros», del grupo siguiente, tendrá que tenerlo en cuenta al reescribirse.
- **Convención de nombres** (de [specs/excel.md](../../excel.md)): las fórmulas usan nombres en inglés, coma y punto decimal. Dos fichas lo aclaran:
  - Comparaciones dice que en Excel en español se ve FALSO.
  - Argumentos y funciones explica que el separador depende de cómo escribe los decimales tu Excel.
- **Un cambio en G6:** el montaje `tipos-de-datos-y-formatos` declara `anticipa: [formula]`. La ficha compartida ya decía «hace falta una fórmula, que verás más adelante», y ahora la ruta enlaza a esta ficha.
- **Código en línea:** una fórmula corta (empieza por `=` y tiene hasta 32 caracteres) ya no se parte en dos líneas en celular. Se suma a las palabras con guion de G7. La regla está en `src/content/blocks/texto/wrap.ts`, con prueba en `tests/content-maquetas.test.mjs`.

## Prueba inicial

Al empezar, `content:audit -- analisis-de-datos/excel/formulas-y-operadores` daba 6 fichas, 0 en el contrato y 6 pendientes (A1 · `plantilla: curso`). Los seis ejemplos usaban `=Sales!E2*Sales!F2`, `=200*(1-10%)` y otras fórmulas sin explicar, y daban el resultado sin maqueta.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run content:audit -- analisis-de-datos/excel/formulas-y-operadores` | 6 fichas · 6 en el contrato · 0 pendientes · 0 errores · 0 avisos |
| `npm run content:audit -- analisis-de-datos/excel` | 263 fichas · 22 en el contrato · 241 pendientes · 0 errores · 4 avisos, los ya revisados en G6 y en Edición y pegado |
| `npm run content:audit` | 6860 fichas · 31 en el contrato · 6829 pendientes · 0 errores · 8 avisos |
| `npm run content:validate` | 4802 fichas, sin errores |
| `npm run content:generate` (dos veces) | la segunda, 0 archivos actualizados |
| `npm run content:check` | 5678 archivos verificados |
| `npm run typecheck` y `npm run typecheck:tests` | sin errores |
| Pruebas de contenido, catálogo, Excel y Google Sheets (las mismas de G6) | 165/165; `excel-engine` sigue calculando 126 ejemplos en IronCalc |
| `npm test`, tanda 1 (148 archivos) | 909/909 |
| `npm test`, tanda 2 (`c-foundation`, `c-modern`, `c-projects`, `cpp-foundation`), sola | 55 pruebas · 50 pasan · 0 fallan · 5 omitidas |

**Pruebas ajustadas.** `content-audit` exige el contrato completo a los tres grupos reescritos. Como ejemplo de ficha pendiente, `content-audit` y `content-flow` pasan a usar `referencias/relativas`.

**Búsqueda.** Las palabras de búsqueda antiguas de las seis fichas siguen en su `busqueda`.

## Revisión de §8

Columnas: F fórmula, O operadores aritméticos, C comparación, P prioridad, & concatenación, M función.

| # | Punto | F | O | C | P | & | M | Cómo se comprobó |
| ---: | --- | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| 1 | Se entiende cada palabra | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | A6 sin avisos. El asterisco, el signo de exclamación, las comillas, TRUE y FALSE, los argumentos y el botón Probar se explican donde aparecen. |
| 2 | El problema antes que la solución | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Rehacer a mano cada importe; descuento y meta; comparar a ojo; un total con descuento mal calculado; etiquetas de clientes; el mayor de varios importes. |
| 3 | Intuitiva antes que precisa, y la precisa coincide con la referencia | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |
| 4 | La maqueta representa el concepto y su descripción basta | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Cadena datos → fórmula → resultado; tabla de operadores; preguntas de sí o no; el mismo cálculo con y sin paréntesis; Customers y la etiqueta; MAX como máquina. Cada resultado se dibuja con la celda y la barra de fórmulas. |
| 5 | El ejemplo muestra la entrada, dónde se actúa y un resultado justificado | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Pasos con el cuadro de nombres; resultado del motor y por qué sale. |
| 6 | «Comprueba» obliga a aplicar | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Recalcular tras cambiar E2; escribir la resta de la meta; febrero en Targets, que la idea ya no responde; 8 y 3; C2C3; MIN sobre tres importes. |
| 7 | El error frecuente es real y se comprobó | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Sin = queda texto; 90 en lugar de 90% da 18000; un = en medio compara; 470 en lugar de 450; `=2&3` da 23; el separador según los decimales. Las cifras salen de IronCalc. |
| 8 | «Para recordar» usa palabras nuevas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | A5 sin errores. |
| 9 | El ejercicio usa otros datos y razona | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Pedido 102; precio por unidad del 106; pedido 103 contra 500; importe medio con paréntesis; «Marta (Spain)»; MAX sobre un rango. |
| 10 | Un solo concepto | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | `ensena` único por ficha. Los operadores llevan término de dos palabras para no chocar con el título del grupo. |
| 11 | No hace falta otra tecnología | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Solo Excel, la maqueta o la práctica. |
| 12 | Cifras recalculadas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |

### Hechos verificados

- **Ayuda de Microsoft, leída en español:**
  - Información general sobre fórmulas:
    - una fórmula puede llevar funciones, referencias, operadores y constantes;
    - se escribe = y se pulsa Entrar, y el resultado se ve en la celda;
    - la fórmula aparece en la barra de fórmulas;
    - el signo de exclamación separa la hoja del rango;
    - la función PI() devuelve un valor.
  - Operadores de cálculo y prioridad:
    - las fórmulas siempre empiezan por =;
    - la tabla de + - * / % ^;
    - las comparaciones dan VERDADERO o FALSO;
    - & concatena, y ="norte"&"viento" da norteviento;
    - el orden: negación, %, ^, * y /, + y -, &, comparaciones;
    - con el mismo nivel, de izquierda a derecha;
    - los paréntesis cambian el orden, con =5+2*3 y =(5+2)*3.
- **No se pudo leer** la página de funciones anidadas (404 en español y en inglés). La forma «nombre, paréntesis y argumentos separados por comas» y el separador según la configuración regional vienen de [specs/excel.md](../../excel.md) y del conocimiento de Excel.
- **Por conocimiento de Excel, sin fuente escrita:**
  - sin =, la entrada se guarda como texto (IronCalc lo confirma);
  - con decimales con coma, el separador suele ser punto y coma;
  - MAX y MIN se llaman igual en español;
  - la práctica abre una hoja aparte sin tocar el archivo del lector.
- **Cifras calculadas en IronCalc 0.9.1** sobre el libro de práctica:
  - 200, 300, 180, 18000, 100, 50;
  - FALSE, TRUE, FALSE, TRUE;
  - 14 y 20, 8, 470, 450, 250;
  - C1 - Ana, C2C3, 23, Marta (Spain);
  - 30, 200 y 600.
  - `=20%` se descartó para la tabla de la idea: IronCalc muestra 0.2 y Excel, 20%.
  - Los datos se compararon con `static/practice/excel/datos.json`: Sales filas 2 a 9, Targets filas 2 y 3, y Customers filas 2 a 4.

## Lectura en frío

El mismo agente de los grupos anteriores siguió la ruta con el texto de pantalla, la alternativa de cada maqueta y las capturas de celular. Resolvió los doce Comprueba y Ejercicios antes de abrir las soluciones y acertó todos.

**Primera ronda.** Nada bloquea, pero había dos errores técnicos y varios hallazgos más.

| Hallazgo | Corrección |
| --- | --- |
| **Error técnico.** «En un Excel en español el separador suele ser punto y coma»: el separador depende de la configuración regional. Con los decimales con punto que enseñó el grupo anterior, `;` da error. | El separador depende de cómo escribe los decimales tu Excel. |
| **Error técnico leve.** El orden de prioridad omitía el signo menos delante, & y las comparaciones. | Orden completo, en una lista por niveles. |
| La idea de Comparaciones resolvía el Comprueba (700 y 650). Las maquetas, en español, muestran FALSE. | La idea usa =5<=5; el resultado avisa «En Excel en español verás FALSO». |
| La solución usaba `Sales!I2:I5` sin haberlo enseñado. | La definición de funciones lo enseña. |
| «Probar» sin explicar; el diagrama de la primera ficha tenía dos flechas con el mismo rótulo; repeticiones en las fichas 1, 5 y 6. | Una línea junto al botón; cadena de tres pasos; repeticiones quitadas. |
| La frase de norteviento sobraba; «un espacio o un guion va entre comillas» no cubría los paréntesis del ejercicio. | Quitada; «Todo texto que escribes tú va entre comillas». |
| En celular, `=(Sales!I2+Sales!I3)*90%` se partía después del =. | Las fórmulas cortas en código no se parten. |

**Segunda ronda, de comprobación.** Todo resuelto. Los dos detalles nuevos se corrigieron:
- la explicación de Probar pasa a estar justo debajo del botón;
- el orden de prioridad se da en una lista por niveles.

Las fichas quedan entre 193 y 277 palabras visibles.

## Capturas

- [Celular, 390 px: Precedencia y paréntesis](capturas/g8-formulas-celular.png) y [laptop, 1280 px: Fórmulas y operadores](capturas/g8-formulas-laptop.png), a página completa y en tema oscuro.
- Las seis fichas se capturaron en los dos tamaños con el servidor de desarrollo y Playwright. Ninguna tiene desbordamiento horizontal, desplazamiento interno ni errores en la página.
  - En la primera captura, las tablas de Operadores y Comparaciones se desplazaban en celular y se estrecharon.
  - La paginación va de Buscar y reemplazar a la primera ficha de Referencias.
- La caché de webpack se borró después de cada captura.

## Pendientes y reversión

- **Botón de copiar en los resultados.** El bloque `text` de un resultado lleva el botón de copiar del sitio, que aquí no sirve de nada. Cambiarlo afecta a todos los bloques de código del sitio, así que se hará aparte.
- **Referencias entre hojas.** Al reescribir «Entre hojas y libros», sus términos no deben chocar con `Sales!E2`, que ya se usa aquí. Ese grupo puede centrarse en otros libros.
- **«Antes de empezar» enlaza Archivo** por la pestaña de la cinta, como en los grupos anteriores.
- **Comprobación en el sitio construido**, y **revisión del responsable** de las seis fichas.
- **Sin verificación en Excel:** los hechos marcados como conocimiento de Excel y las salidas, que salen de IronCalc.
- **Para revertir:**
  1. Devuelve las seis fichas a su versión de `b89c975`, quita `anticipa` del montaje `tipos-de-datos-y-formatos` y borra `content/analisis-de-datos/excel/_salidas.json`.
  2. Devuelve `texto/View.tsx` a la regla de G7 y borra `texto/wrap.ts` y su prueba.
  3. Restaura `content-audit` y `content-flow` y ejecuta `npm run content:generate`.
