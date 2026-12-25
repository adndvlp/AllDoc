# G · Fichas para aprender desde cero

[Índice](../contenido-sdd.md) · Fase 8 · Depende de C4 y D4 · Decisiones del 18 de diciembre de 2026 · Base `3053813`

Esta fase convierte la revisión opcional de ejemplos en un contrato didáctico obligatorio. Al cerrarla, cada una de las 6.848 fichas cumple dos criterios:

1. **Nada es solo texto.** Cada concepto y cada ejemplo se ven en una maqueta que dibuja su estructura o su estado.
2. **Se aprende desde cero.** La ficha no da nada por sabido. Todo término que usa se explica dentro de ella, con una definición intuitiva y otra precisa.

## 1. Diagnóstico de partida

| Medida sobre `3053813` | Valor |
| --- | ---: |
| Fichas Markdown que conservan el formato heredado (`plantilla: curso`) | 4.797 de 4.797 |
| Fichas especializadas fuera de Markdown: SQL y ocho lenguajes | 2.051 en unos 252 grupos |
| Longitud media de `## Explicación` | 14 palabras |
| Explicaciones de 25 palabras o menos | 99 % |
| Fichas con ejercicio, con `requiere` o con apoyo visual | 0, 0 y 3 |
| «Para recordar» que repite literalmente otra línea de la ficha | 1.352 |
| Relleno automático «Practica este ejemplo en…» | 266 |

**Causa.** El contenido se escribió para recordar, no para aprender. La [guía histórica](../guia-apuntes-herramientas.md) pedía «encontrar un concepto, recordarlo con pocas líneas». `content:review` subestima el problema: cuenta el código como apoyo visual y no revisa los cursos especializados.

Casos representativos:

- `pandas/acumulados-y-secuencias/cummin-y-cummax` usa la variable `diario`, que nunca aparece.
- La primera ficha de Java explica Java con «bytecode», «máquina virtual» y «tipos estáticos», sin explicar ninguno.
- `excel/libro-hojas-y-celdas/definicion` anuncia «la celda que contiene 101», un valor que el lector nunca ve.

**Contraejemplo de referencia.** Una guía de COBOL de formato fijo escrita «desde cero» mejora las fichas actuales: explica cada línea del primer programa y aclara por contraste («el número de nivel no es el tipo»). Aun así falla en lo que este contrato debe impedir por construcción:

- usa `PIC`, `WORKING-STORAGE`, `IF` y «párrafo» antes de explicarlos;
- repite temas en dos secciones;
- presupone que el lector sabe C;
- no explica por qué existen las columnas;
- no muestra que `MOVE 30` sobre `PIC 9(3)` imprime `030`;
- no dibuja columnas, niveles ni memoria;
- deja todas las comprobaciones para el final.

## 2. Decisiones

| Tema | Decisión |
| --- | --- |
| Alcance | Las 6.848 fichas adoptan el contrato. Ninguna queda como chuleta. |
| Lector | Es la persona de §3. Los lenguajes y las herramientas de interfaz se enseñan desde cero absoluto. Las bibliotecas de Python suponen Python básico. Todo lo demás se explica en la ficha. |
| Visual | Las maquetas se dibujan con bloques registrados. No se usan capturas de pantalla. Ni el código ni las tablas Markdown cuentan como apoyo visual. |
| Conceptos compartidos | Cada concepto se enseña en una ficha completa. Un concepto que necesitan varias tecnologías se escribe una sola vez como **ficha compartida**. Esa ficha se monta como componente reutilizable en cada tecnología que lo usa, y la tecnología puede redefinir algunas de sus secciones (§5). |
| Ruta completa | Cada tecnología es una ruta que se entiende desde su primera ficha. Todo concepto usado lo enseña una ficha anterior de la misma ruta, propia o montada. |
| Definiciones | Cada concepto tiene una versión intuitiva y otra precisa, apoyada en una referencia oficial. |
| Orden | El orden de los conceptos se deduce de sus dependencias. Un ciclo es un error y un uso adelantado debe declararse. |
| Autoría | Claude redacta y verifica cada ficha. No se delega la redacción a modelos económicos. |
| Ficha modelo | Excel · «Libro, hojas y celdas». El responsable la aprueba antes de escalar. |
| Consulta rápida | Se apoya en «Para recordar» visible y en el índice de la página. No justifica omitir explicaciones. |
| Identidad | Se conservan los IDs de ficha y de ejemplo, las rutas, los favoritos y los borradores. |

## 3. El lector

**Sabe:**
- leer español;
- sumar, restar, multiplicar y dividir números enteros y decimales;
- usar un navegador: hacer clic, escribir con el teclado, desplazarse y pulsar una tecla.

**No sabe:**
- qué es un archivo, una carpeta, un programa, una terminal, una tabla de datos o una variable;
- ningún término en inglés;
- ninguna otra herramienta ni lenguaje del catálogo.

Cualquier comparación con otra tecnología va en la sección opcional `## Si vienes de…`. La ficha se entiende sin ella.

Los nombres de la interfaz aparecen primero en español. Entre paréntesis va el nombre en inglés y una indicación de dónde está en la maqueta: «Cuadro de nombres (Name Box), a la izquierda de la barra de fórmulas».

**Conocimientos que supone una tecnología.** Un lenguaje (COBOL, Java, C, SQL, R…) y una herramienta de interfaz (Excel, Power BI…) se enseñan desde cero absoluto.

Una biblioteca que se usa escribiendo código de un lenguaje supone las bases de ese lenguaje. Lo declara `_technology.md` con `supone: python-basico`. Los términos del paquete supuesto no exigen ficha ni generan avisos. «Antes de empezar» indica qué se supone. Todo lo demás se explica, incluido cualquier concepto propio de la biblioteca.

| Paquete | Se supone | Se explica en la ficha |
| --- | --- | --- |
| `python-basico` | Ejecutar un script. `print`. Variables. `int`, `float`, `str`, `bool` y `None`. Operadores. Listas, tuplas, diccionarios y conjuntos. Índices y rebanadas. `if`, `for`, `while` y `range`. Funciones con `def`, `return` y argumentos con nombre. `import`. Métodos y atributos con punto. f-strings. `try` y `except`. `with`. Comprensiones de listas. Instalar un paquete con `pip`. | Clases propias y herencia. Decoradores. Generadores. `async` y `await`. Anotaciones de tipo. Entornos virtuales. Todo lo propio de la biblioteca: DataFrame, conexión, transacción, pool… |

Usan `python-basico`: pandas, NumPy, SciPy, Matplotlib, Seaborn, openpyxl, requests, httpx, json, SQLAlchemy, sqlite3, psycopg, mysql-connector-python, PySpark y Airflow.

Por la misma regla, dbt y Snowflake usan `sql-basico`, y Databricks usa ambos paquetes. `sql-basico` supone lo que enseñan los primeros veinte grupos del curso de SQL, de `SELECT` al orden lógico de ejecución. Las consultas que modifican datos, el diseño de tablas, las subconsultas, las operaciones de conjuntos, `WITH`, las funciones de ventana y las transacciones se explican en la ficha. Los paquetes se versionan en `content/_supuestos/<paquete>.md` con `titulo`, `terminos` y la lista de lo que se supone. Sus `terminos` son formas propias del lenguaje, como `def` o `SELECT`, y nunca palabras comunes del español: en una tecnología sin el paquete, cada uno exige una ficha anterior que lo enseñe.

## 4. Estructura de una ficha

| Sección | Obligatoria | Contenido |
| --- | --- | --- |
| `## Qué aprenderás` | Sí | Una o dos frases con algo que el lector podrá hacer y comprobar. Solo usa palabras de §3 y el nombre del concepto que enseña. |
| `## Antes de empezar` | La genera el sistema | Enlaces a las fichas anteriores de la misma ruta que enseñan los conceptos que usa esta ficha, en orden de dependencias. Incluye el paquete supuesto, si existe (§5). El autor no la escribe. |
| `## Para qué sirve` | Sí | Una situación concreta que el concepto resuelve: por qué existe. |
| `## Idea intuitiva` | Sí | Definición informal, comparación cotidiana y al menos una maqueta. Su primer párrafo es el resumen del concepto. |
| `## Definición precisa` | Sí | Definición rigurosa con la terminología oficial. Se apoya en `referencia`. |
| `## Ejemplo [clave] · Título` | Al menos uno | Estado inicial dibujado. Pasos que dicen dónde actuar. Cada parte del código, la fórmula o la configuración, explicada. |
| `### Resultado` | Sí, en cada ejemplo | Resultado completo, dibujado o mostrado, y **por qué** sale así. Siempre visible. |
| `## Comprueba` | Sí | Una pregunta para aplicar o predecir, no para repetir una frase. `### Respuesta` va plegada y explica el razonamiento. |
| `## Error frecuente` | Sí | El intento equivocado, lo que ve el lector (mensaje real o estado en la maqueta), la causa y la corrección. Siempre visible. |
| `## Nota` | No | Diferencias de versión, plataforma o edición. |
| `## Para recordar` | Sí | Hasta tres frases nuevas. Nunca copia otra línea de la ficha. |
| `## Ejercicio` | Sí | Datos distintos de los del ejemplo. `### Solución` va plegada con el razonamiento. |
| `## Si vienes de…` | No | Comparación con otra herramienta o lenguaje. |

La cabecera añade tres campos:

- `ensena`: el **único** concepto que la ficha enseña.
- `terminos`: las formas en que ese concepto aparece en el texto.
- `referencia`: un enlace HTTPS a documentación oficial.

`requiere` deja de escribirse a mano. Las fichas relacionadas se calculan a partir de los conceptos. Si un tema necesita enseñar dos conceptos, se divide en dos fichas nuevas. Los IDs existentes se conservan.

Esqueleto de sintaxis. Los datos son ilustrativos, no el contenido final de la ficha modelo.

````markdown
---
titulo: Celdas y direcciones
orden: 15
ensena: celda
terminos: [celda, celdas, dirección de celda]
referencia: <URL HTTPS de la documentación oficial>
busqueda: [celda, A1, dirección]
---

## Qué aprenderás

A encontrar una celda a partir de su dirección, por ejemplo B3.

## Para qué sirve

Si alguien te dice «el total está en B3», necesitas saber exactamente qué casilla mirar.

## Idea intuitiva

Una celda es una casilla de la cuadrícula, como una casilla de un tablero de juego.

```interfaz
app: excel
resaltar: [cuadro-de-nombres, cuadricula]
valores:
  cuadro-de-nombres: B3
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:C4
  seleccionar: B3:B3
descripcion: La casilla resaltada está en la columna B y en la fila 3. Su dirección aparece en el cuadro de nombres.
```

## Definición precisa

…

## Ejemplo [1] · Encontrar el importe de un pedido

…

### Resultado

…

## Comprueba

¿Qué celda está justo debajo de B3?

### Respuesta

B4. La letra se mantiene porque sigues en la misma columna. El número aumenta porque bajas una fila.

## Error frecuente

…

## Para recordar

…

## Ejercicio

…

### Solución

…
````

## 5. Fichas compartidas y polimórficas

Cada concepto se enseña en una **ficha completa** con todas las secciones de §4. Una ficha propia vive en la carpeta de su tecnología, como hasta ahora.

**Ficha compartida.** Un concepto que necesitan varias tecnologías se escribe una sola vez en `content/_compartidas/<familia>/<ficha>.md`. Por sí sola no aparece en el menú. Se publica solo donde se monta.

| Familia | Ejemplos | La montan |
| --- | --- | --- |
| `base` | archivo, carpeta, tabla de datos, fila, columna, porcentaje | Cualquier tecnología |
| `hoja-de-calculo` | libro, hoja, celda, rango, fórmula | Excel y Google Sheets |
| `base-de-datos` | conexión, consulta, transacción, cursor | sqlite3, psycopg, mysql-connector-python y SQLAlchemy |
| `programacion` | programa, código fuente, compilar, ejecutar, terminal, variable | Los lenguajes |

**Montar una ficha.** Para incluirla en un grupo se crea en él un archivo con solo la cabecera.

```markdown
---
monta: base/columna
orden: 15
---
```

La ficha aparece en el menú, la paginación y la búsqueda de ese grupo, en la posición de `orden`. Puede ir antes de `definicion.md`, que es siempre la primera ficha **propia** del grupo (desde G5).

**Polimorfismo.** El archivo de montaje puede redefinir secciones de la ficha compartida:

- una sección escrita en el montaje sustituye la sección del mismo nombre;
- en los ejemplos, la sustitución se hace por clave;
- las secciones que no se escriben se heredan;
- también se pueden redefinir `titulo`, `busqueda` y `referencia`, la documentación oficial de esa tecnología.

Por ejemplo, `base/columna` define una columna como una lista vertical de datos del mismo tipo. Al montarla:

- en Excel se redefinen `## Ejemplo [1]` y `## Ejercicio` con la maqueta de Excel y las columnas nombradas con letras;
- en SQL se redefinen la definición precisa y el ejemplo, porque allí una columna tiene nombre y tipo;
- en Power BI se monta sin cambios.

**Identidad.**

| Caso | Identidad |
| --- | --- |
| Montaje sin redefiniciones | Comparte la identidad de la ficha compartida, con una ubicación por tecnología, mediante el mecanismo de ubicaciones que ya usa SQL (`placements` en [validate.mjs](../../scripts/content/validate.mjs)). La búsqueda la muestra una vez y el favorito es común. |
| Montaje con redefiniciones | Tiene identidad propia en su tecnología, porque su contenido difiere. Puede heredar la práctica de esa tecnología y usar `probar`. |
| Cambio de la ficha compartida | Se propaga a todos sus montajes salvo en las secciones redefinidas. La auditoría lista los montajes afectados. |

**Ruta completa.** El orden de lectura de una tecnología es su ruta: grupos por `orden` y, dentro de cada grupo, fichas propias y montadas por `orden`. Cada concepto que usa una ficha debe enseñarlo:

- la propia ficha;
- una ficha anterior de la misma ruta, propia o montada;
- o el paquete supuesto (§3).

Si falta, la auditoría falla y sugiere qué ficha compartida montar y dónde. Cada concepto se enseña **una sola vez** por ruta.

**Detección.**
- Cada ficha declara en `terminos` cómo aparece su concepto en el texto.
- Las formas en minúsculas se buscan como palabra completa, sin distinguir mayúsculas.
- Las formas con mayúsculas o símbolos (`PIC`, `I2:I9`, `DataFrame`) se buscan exactas en el texto y en el código.
- Dentro de una ruta, dos conceptos no pueden compartir un término.

**Dependencias y orden.** Las dependencias de una ficha son los conceptos cuyos términos aparecen en ella, salvo los declarados en `anticipa`. No se declaran a mano. Dos fichas que se usan entre sí forman un ciclo, y un ciclo es un error: hay que enseñar un concepto sin el otro o fusionarlos.

**Uso adelantado.** Usar un concepto que enseña una ficha posterior de la ruta es un error. La única excepción es declararlo en `anticipa: [concepto]`. Entonces el lector ve el aviso «Lo estudiarás en detalle en …» con su enlace. Esa mención es un anticipo, no una dependencia, así que la ficha posterior puede usar la anterior sin formar un ciclo. Un montaje puede añadir `anticipa` en su cabecera sin perder la identidad compartida, porque el orden depende de cada ruta.

**«Antes de empezar».** Sirve a quien llega a una ficha desde la búsqueda. Enlaza las fichas de la ruta que enseñan los conceptos usados, en el orden de la ruta. Indica también el paquete supuesto. Quien sigue la ruta ya las leyó. Como depende de la ruta, cada ubicación de una ficha montada tiene su propia lista.

## 6. Maquetas

Cada módulo de bloque exporta `visual: true` o `visual: false`. La auditoría solo cuenta como apoyo los bloques visuales.

- **Visuales:** `hoja` y `grafica`, y desde G3 `interfaz`, `diagrama`, `memoria`, `datos` y `terminal`.
- **No visuales:** `codigo`, `texto`, `lista` y `tabla`.

Todos los bloques nuevos siguen la [guía de extensiones](extensiones.md):
- validador con errores en español;
- vista que se dibuja en el servidor;
- alternativa textual;
- lectura en móvil;
- ninguna dependencia de la sesión de práctica.

| Bloque | Contrato | Uso típico |
| --- | --- | --- |
| `interfaz` | `app`, `resaltar`, `valores` por zona, `hoja` opcional para la cuadrícula y `descripcion`. Cada aplicación es un módulo de datos en `src/content/blocks/interfaz/apps/<app>.ts` que declara sus zonas con nombre en español e inglés y su plantilla de CSS grid. Es `.ts` y no `.tsx` porque el validador se ejecuta en Node al generar. Una zona desconocida produce un error que enumera las válidas. | Excel, Google Sheets, Power Query, Power BI, Tableau, Alteryx, Snowflake, Databricks y Airflow |
| `diagrama` | `tipo: contenedor`, `arbol` o `flujo`. Nodos y flechas con rótulo. Disposición propia en HTML o SVG, sin bibliotecas de terceros. En pantallas estrechas se apila en vertical. | Libro ⊃ hojas ⊃ celdas, niveles de COBOL, compilar y ejecutar, flujos de datos |
| `memoria` | Secuencia de casillas con índice, valor, agrupaciones con nombre y resaltado. Una posición sin casilla se indica de forma explícita. | Arrays, cadenas, bytes, registros, pila, `PIC S9(5)V99` |
| `datos` | Una o varias tablas con una `operacion` opcional entre ellas. Resalta filas, columnas o celdas. | Estado de entrada y salida en pandas, SQL, Power Query, dbt, Alteryx y Spark |
| `terminal` | Líneas que **escribe** el lector y líneas que **muestra** el programa, con el indicador de la terminal. | Compilar, ejecutar e instalar |

`interfaz` es polimórfico por aplicación. El lector y el validador comunes no conocen ninguna herramienta concreta. Añadir una aplicación es añadir un módulo con sus zonas y su prueba. Cada apariencia se crea cuando su tecnología entra en G8, no antes.

## 7. Auditoría automática

`npm run content:audit -- [área|tecnología|tecnología/grupo|tecnología/grupo/ficha]` sustituye a `content:review` y conserva ese nombre como alias. Solo lee archivos. Informa del avance por tecnología: fichas en el contrato nuevo, fichas pendientes y errores. Incluye las fichas especializadas como pendientes hasta que tengan su capa didáctica (G7).

| Regla | Error si… |
| --- | --- |
| A1 · Estructura | Falta o está desordenada una sección de §4. Falta `ensena`, `terminos` o `referencia`. Queda `plantilla: curso`. |
| A2 · Visual | La idea intuitiva de una ficha o de un concepto no tiene bloque visual. Un ejemplo carece de bloque visual en su contenido o en su resultado. |
| A3 · Ruta completa | Un concepto usado no lo enseña esta ficha ni una anterior de la misma ruta (la auditoría sugiere qué ficha compartida montar). Hay un ciclo. Un concepto se enseña dos veces en la ruta. Un término pertenece a dos conceptos de la ruta. Un montaje cita una ficha compartida inexistente o redefine una sección desconocida. |
| A4 · Orden | Se usa un concepto de una ficha posterior sin declararlo en `anticipa`. |
| A5 · Relleno | «Para recordar» copia otra línea. Aparece una frase de relleno registrada. |
| A6 · Jerga (aviso) | Una palabra de código en línea, en inglés o con mayúscula inicial dentro de una frase no se resuelve a ningún concepto. Se revisa a mano. |
| A7 · Datos | Una hoja, unos datos o una gráfica no coinciden con el conjunto registrado del que dicen provenir. Un resultado ejecutable no coincide con la salida del motor. |

**Cómo se aplican las reglas** ([audit.mjs](../../scripts/content/audit.mjs), desde G4):

- **Pendientes y errores.**
  - Una ficha con `plantilla: curso`, o una especializada sin capa didáctica, incumple A1 por su formato. Se cuenta como **pendiente**, no como error, y su motivo lleva la etiqueta A1. Así la base de partida da 6.848 pendientes y 0 errores.
  - El comando termina con código 1 si hay errores en la selección. Los pendientes y los avisos no cambian el código.
  - Una tecnología se cierra con cero errores y cero pendientes.
- **Errores de la validación.**
  - A1, A3 y A4, y las cifras de A7, los detecta `content:validate`, porque impiden generar la ficha. La auditoría los recoge con su regla en lugar de detenerse.
  - Un error de validación sin regla, como un enlace roto, se informa como «Validación».
- **A2.** Cuentan los bloques cuyo módulo exporta `visual = true`, también dentro de una lista. Un ejemplo cumple si tiene uno en su contenido o en su resultado.
- **A5.**
  - Una frase de «Para recordar» de tres palabras o más no puede repetir otra frase de la ficha. La comparación ignora mayúsculas y puntuación.
  - Las frases de relleno están en [relleno.json](../../scripts/content/relleno.json). Se buscan como palabras completas y sin distinguir mayúsculas.
- **A6, solo aviso.** Se revisan las palabras de los párrafos, las listas y las tablas, sin «Si vienes de…».
  - **Candidatas:**
    - las palabras del código en línea;
    - las de la lista `ingles` de [jerga.json](../../scripts/content/jerga.json);
    - las que empiezan con mayúscula fuera del inicio de una frase.
  - **No se revisan:** lo que va entre paréntesis (el nombre en inglés de §3), las palabras de una letra y las que llevan cifras, como `B3`.
  - **Una candidata se resuelve con:**
    - un término de la ruta;
    - un término de un paquete supuesto o de una ficha compartida;
    - el nombre de una tecnología del catálogo;
    - la lista `permitidas`;
    - un texto que el lector ve en una maqueta de la ficha.
  - El código no cuenta como maqueta: mostrar una palabra en un bloque de código no la explica.
- **A7 · Cifras.**
  - Una tabla de `datos` puede declarar `fuente: libro/pestaña`. Cada fila debe estar en esa pestaña con esas columnas.
  - Una `grafica` puede declarar `fuente` con `datos`, `pestana`, `etiqueta`, `valor` y un `filtro` opcional. Cada barra debe valer la suma de `valor` para su etiqueta.
  - `hoja` lee el libro registrado directamente, así que no puede discrepar.
  - Los libros son los recursos de práctica registrados, como `excel-ventas@1`.
- **A7 · Salidas.**
  - Cada tecnología registra en `content/<área>/<tecnología>/_salidas.json` la salida del motor de sus ejemplos con código. El archivo lleva `motor`, con el nombre y la versión, y `salidas`, cuyas claves son `grupo/ficha/clave` y cuyos valores tienen `codigo` y `salida`.
  - La auditoría no ejecuta nada. Compara el código del ejemplo con el registrado, y la salida con el primer bloque `text` o `terminal` del resultado.
  - Una clave que no corresponde a ningún ejemplo es un error de validación. Un ejemplo con `probar` y sin salida registrada genera un aviso.
  - Quien redacta el grupo en G8 ejecuta el ejemplo en su motor y registra la salida, según el punto 12 de §8.

## 8. Revisión de cada ficha

Se registra en la bitácora del grupo como lista de aprobados.

1. Un lector como el de §3 que siguió la ruta entiende cada palabra: la enseña esta ficha o una anterior, o pertenece a §3 o al paquete supuesto.
2. El problema aparece antes que la solución.
3. La idea intuitiva precede a la precisa. La precisa coincide con la referencia oficial.
4. La maqueta representa el concepto, no decora. Su descripción permite entenderla sin verla.
5. El ejemplo muestra la entrada y nombra dónde se actúa. Explica cada parte. El resultado está completo y justificado.
6. «Comprueba» obliga a aplicar el concepto.
7. El error frecuente es real. Su mensaje o su estado se comprobaron en el motor o en la documentación.
8. «Para recordar» resume con palabras nuevas.
9. El ejercicio usa otros datos y su solución explica el razonamiento.
10. La ficha enseña un solo concepto.
11. No hace falta conocer otra tecnología.
12. Las cifras se recalcularon de forma independiente a partir de los datos de la fuente, como en [D4](04-visuales.md#d4--publicar-dos-ejemplos-con-la-misma-vista). El código se ejecutó en su motor o en el entorno local.

**Lectura en frío.** Un agente que no participó en la redacción recibe solo el texto publicado del grupo, las fichas que enlaza «Antes de empezar» y §3. Debe:
- enumerar las palabras que no entiende;
- contestar «Comprueba» y «Ejercicio»;
- describir qué haría en cada paso.

**Cuándo se hace.**
- En todos los grupos de Excel (G5 y G6), para calibrar el contrato.
- Después, solo en el primer grupo de cada tecnología.
- Además, en uno de cada diez grupos, elegido al azar y anotado en la bitácora.

Cualquier fallo se corrige antes de cerrar. Si un hallazgo revela un defecto que se repite, se revisan los grupos ya cerrados de esa tecnología. La prueba con principiantes reales sigue siendo una decisión del responsable y se registra aparte.

## 9. Entregas

Se sigue la [regla común de entrega](../contenido-sdd.md#regla-común-de-entrega). G1 a G4 construyen la infraestructura. G5 y G6 validan el contrato con Excel. G7 incorpora los cursos especializados. G8 se repite por grupo hasta cubrir las 6.848 fichas.

### G1 · Contrato de ficha y lector

**Prueba inicial.** Una ficha con las secciones de §4 hoy se rechaza con «Encabezado desconocido». Una ficha sin «Comprueba», sin «Ejercicio» o sin `referencia` debe rechazarse con archivo y línea.

**Cambio.**
- Ampliar `headingNames` y `order` en [parse.mjs](../../scripts/content/parse.mjs) y el tipo `Note` en [contracts.ts](../../src/content/authoring/contracts.ts).
- Leer `### Respuesta` y `### Solución` igual que `### Resultado`.
- Aceptar `ensena`, `terminos`, `referencia` y `anticipa` en [validate.mjs](../../scripts/content/validate.mjs).
- Las fichas sin `plantilla: curso` deben cumplir el contrato nuevo. Las que lo llevan siguen como pendientes.
- En [ContentNote](../../src/components/ContentNote/index.tsx):
  - resultado y error frecuente, visibles;
  - respuesta y solución, plegadas;
  - «Para recordar» visible al final.
- Reescribir la muestra de [matemáticas](../../plantillas/contenido/matematicas), [ficha.md](../../plantillas/ficha.md) y [ficha-visual.md](../../plantillas/ficha-visual.md) con el contrato.

**Cierre.** Se ejecutan las pruebas del lector, `content:validate`, `content:generate` dos veces sin diferencias, `content:check` y la muestra de C4 en navegador. Se actualizan [formato-v1](formato-v1.md), las [plantillas](../../plantillas/README.md) y el encargo del [índice](../contenido-sdd.md#encargo-listo-para-copiar).

### G2 · Fichas compartidas y ruta completa

**Prueba inicial.** Con datos de prueba deben cumplirse estos casos:
- `base/columna` montada sin cambios en dos tecnologías produce una sola identidad con dos ubicaciones;
- montada con `## Ejemplo [1]` redefinido, solo cambia ese ejemplo y la ficha obtiene identidad propia;
- una ficha que usa «columna» sin una ficha anterior que la enseñe falla y sugiere montar `base/columna`;
- un ciclo entre dos fichas falla;
- un uso adelantado falla salvo que se declare en `anticipa`;
- «Antes de empezar» enlaza en orden de dependencias;
- `def` no exige ficha en una tecnología con `supone: python-basico` y sí la exige en una tecnología sin ese paquete;
- un cambio en la ficha compartida se refleja en sus montajes salvo en las secciones redefinidas.

**Cambio.**
- Descubrir `content/_compartidas/` y `content/_supuestos/`, y leer `monta` y `supone`.
- Resolver cada montaje heredando o sustituyendo secciones antes de validar.
- Registrar las ubicaciones de los montajes sin cambios con el mecanismo de `placements`.
- Construir la ruta de cada tecnología, detectar los términos según §5, deducir las dependencias y generar «Antes de empezar» como datos validados.
- Definir el contenido de `sql-basico` a partir de los primeros grupos del curso de SQL.

**Cierre.** Se ejecutan las pruebas de G2 y de G1, `content:check` dos veces sin diferencias y las pruebas de identidad de A1. Se comprueba en navegador que un montaje aparece en el menú, la paginación, la búsqueda y los favoritos de cada tecnología.

### G3 · Maquetas

**Prueba inicial.** Para cada bloque de §6 deben pasar tres casos:
- datos buenos;
- el error más probable (zona inexistente, nodo sin rótulo, tablas de distinto ancho, línea sin tipo);
- lectura sin color con su alternativa textual.

Dos apariencias de `interfaz`, la de `excel` y una de prueba, deben compartir el mismo contrato.

**Cambio.**
- Crear `interfaz` con la apariencia `excel`, `diagrama`, `memoria`, `datos` y `terminal`.
- Exportar `visual` en los seis bloques actuales.

**Cierre.** Se ejecutan las pruebas de cada bloque y la prueba visual en `celular-pequeno`, `celular` y `laptop` con zoom de texto al 200 %. Se mide que ningún bloque carga motores de práctica.

### G4 · Auditoría

**Prueba inicial.** Para cada regla A1–A7 deben cumplirse dos casos: una ficha de prueba que la incumple falla con archivo y línea, y la ficha corregida pasa. Las fichas especializadas aparecen como pendientes.

**Cambio.** Implementar `content:audit` sobre el catálogo leído por B y C. Mantener `content:review` como alias. La lista de frases de relleno y el diccionario de jerga se versionan junto al script.

**Cierre.** La salida coincide con el diagnóstico de §1 sobre la base actual: 6.848 fichas pendientes.

### G5 · Ficha modelo de Excel

**Prueba inicial.** `npm run content:audit -- excel/libro-hojas-y-celdas/definicion` la muestra pendiente por A1, porque lleva `plantilla: curso`. Si se quita `plantilla` sin reescribirla, la auditoría falla en A1 con archivo y línea.

**Cambio.**
- Reescribir `definicion.md` de «Libro, hojas y celdas» con el contrato. Si enseña más de un concepto, se divide en fichas nuevas y se conservan los IDs.
- Escribir las fichas compartidas que necesite y montarlas en el grupo antes de la definición. Por ejemplo: `base/archivo`, `base/tabla`, `hoja-de-calculo/hoja` y `hoja-de-calculo/celda`. Las que dependan de la interfaz se redefinen con la maqueta de Excel.
- Las cifras salen de `excel-ventas@1`. Las fórmulas se comprueban en IronCalc.

**Cierre.**
- La auditoría del grupo y la revisión de §8 quedan registradas.
- La lectura en frío no deja pendientes.
- Se toma una captura en celular y otra en laptop.
- **El responsable aprueba la ficha.** Sin esa aprobación no se empieza G6.
- Se registra en `specs/verification/contenido/G5.md` qué cambió del contrato después de la revisión.

### G6 · Grupo completo de Excel

Se aplica el procedimiento de G8 a las seis fichas de «Libro, hojas y celdas» y a las que surjan al dividir. Se comprueba que las fichas compartidas se montan sin duplicar texto, que el orden pasa A4 y que la ruta de Excel se entiende desde su primera ficha. Si el contrato necesita ajustes, se hacen aquí, antes de escalar.

### G7 · Capa didáctica para cursos especializados

**Prueba inicial.** Hoy, un Markdown con el ID de una ficha especializada (Java `introduccion/definicion`) se rechaza porque protege su ruta.

**Cambio.**
- Permitir un Markdown con el mismo ID que aporte todas las secciones de §4 y sus maquetas.
- El código ejecutable, las recetas de varios archivos, las entradas y los resultados esperados siguen en la fuente especializada, con sus pruebas propias. El ejemplo del Markdown cita la receta por su clave.
- Si el ejemplo histórico no sirve para enseñar, se reescribe en su fuente y se vuelve a verificar con el flujo de ese lenguaje.
- SQL conserva sus seis dialectos y sus dos ubicaciones.

**Cierre.** Se ejecutan las pruebas del lenguaje, las de SQL o de la práctica que correspondan, `content:check` y la lectura en navegador de la ficha piloto con su práctica.

### G8 · Reescritura por grupo (repetible)

Una entrega corresponde a **un grupo**.

1. Ejecutar `content:audit -- <tecnología>/<grupo>`. Leer solo las fichas del grupo y los conceptos que usan.
2. Asignar un concepto a cada ficha. Dividir si hace falta.
3. Montar las fichas compartidas que falten, o escribirlas si aún no existen.
4. Redactar las fichas y verificar los hechos según el punto 12 de §8. Los pasos de interfaz que no puedan ejecutarse se apoyan en `referencia` y se marcan «sin verificación en la herramienta».
5. Pasar la auditoría, `content:validate`, `content:generate`, `content:check`, las pruebas del curso y la prueba visual del grupo en celular y laptop. Esta última corre en GitHub con cada push a `checkpoints` ([content-review.yml](../../.github/workflows/content-review.yml)); el registro anota la ejecución y su resultado, y un fallo se corrige antes de empezar otro grupo.
6. Hacer la revisión de §8 y, cuando corresponda, la lectura en frío.
7. Añadir una fila a `specs/verification/contenido/G8-<tecnología>.md` con el grupo, las fichas, los conceptos nuevos, los resultados y los pendientes.

**Restricciones:**
- Conservar los IDs de ficha y las claves de ejemplo, como `[1]`, porque identifican borradores.
- Un cambio de `orden` se acompaña, en el mismo cambio, de la actualización justificada de [orden.json](../../tests/fixtures/content/orden.json).
- `busqueda` conserva sus palabras y suma los términos nuevos.

**Orden acordado de tecnologías:**

1. Excel
2. Google Sheets
3. Power Query
4. Power BI
5. Tableau
6. Alteryx
7. SQL
8. json
9. pandas
10. Resto de bibliotecas de Python
11. R
12. dbt, Snowflake, Databricks, PySpark y Airflow
13. Los ocho lenguajes, después de G7

**Cierre por tecnología.**
- La auditoría da cero errores y cero pendientes.
- Todas las fichas tienen su revisión registrada.
- Se ejecutan `npm test`, `npm run typecheck`, `npm run content:check` y `npm run build`.
- Se compara la carga de la portada y de una ficha con la [medición de lectura](../verification/contenido/README.md#lectura-bajo-demanda).

## 10. Cierre global

- Las 6.848 fichas pasan la auditoría.
- Se retiran `plantilla: curso`, el modo literal del lector y el alias `content:review`.
- La [guía histórica](../guia-apuntes-herramientas.md) se marca como sustituida.
- Se repite la [prueba final](../contenido-sdd.md#4-prueba-final-de-la-arquitectura) con una ficha nueva escrita con el contrato.

**Volumen.** Son unos 1.030 grupos: 776 en Markdown y unos 252 especializados. Prima la calidad sobre la velocidad. El avance se mide por grupo cerrado en las bitácoras de G8.

## 11. Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Una ruta acumula muchas fichas compartidas al principio. | Montar cada una en el grupo donde se usa por primera vez. La auditoría sugiere esa posición. |
| Una ficha compartida cambia y rompe un montaje especializado. | La auditoría lista los montajes afectados. Las secciones redefinidas no cambian. Las pruebas de G2 cubren la herencia. |
| La detección de términos da falsos positivos o negativos. | `terminos` cuidados por concepto, pruebas de G2, aviso A6 y revisión manual. |
| Los pasos de Power BI, Tableau o Alteryx no pueden ejecutarse. | Referencia oficial, zonas de la maqueta, cálculo independiente de las cifras y marca explícita en la bitácora. |
| Un cambio de orden rompe la protección de A1. | Se actualiza `orden.json` en el mismo cambio y se registra el motivo. Los IDs nunca cambian. |
| Las fichas largas se leen mal en el celular. | Prueba visual por grupo y maquetas que se apilan en vertical. |
