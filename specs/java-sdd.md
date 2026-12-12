# AllDoc — SDD de Java

**Estado:** propuesta para revisión; no implica implementación aprobada ni práctica integrada acreditada.  
**Referencia:** Java SE 21 / OpenJDK 21, sin características preview; variantes históricas y Java 25 identificadas por versión.  
**Fecha de revisión:** 2026-11-29.  
**Fuente editorial prevista:** `specs/java.md`.

Convenciones: **Hecho** = respaldado por las referencias indicadas; **Decisión** = propuesta de diseño de AllDoc; **Pendiente** = requiere comprobación o aprobación. Los códigos `[A01]`–`[A13]` identifican los adjuntos; `[O01]`–`[O09]` y `[R01]`–`[R08]` identifican referencias externas de la sección 8. Los números de página de los PDF corresponden a su índice o paginación impresa, salvo que se indique lo contrario.

## 1. Punto de partida y alcance

### 1.1. Objetivo y entorno

Java será una referencia de consulta rápida para escribir, comprender y corregir código, desde un programa de consola hasta aplicaciones organizadas en tipos, colecciones, paquetes y proyectos. El núcleo será Java SE; no se confundirá el lenguaje con JavaScript, un IDE, una JVM concreta o un framework.

- **Lenguaje:** sintaxis y semántica definidas en la JLS [O01].
- **JVM:** especificación de ejecución de bytecode, carga de clases y áreas de datos [O02]. Una JVM puede interpretar y compilar dinámicamente; no se promete una representación concreta de objetos o una estrategia de GC como regla del lenguaje.
- **Java SE:** plataforma y API estándar. **JDK:** implementación y herramientas de desarrollo, como `javac`, `java`, `jar`, `jshell`, `javadoc` y `javap`. JRE designa el entorno de ejecución; no presupone que cada distribución moderna ofrezca un instalador JRE separado [O03, O04].
- **Herramientas y ecosistema:** Maven, JUnit, JDBC con driver, Jakarta EE y frameworks; no forman parte de la sintaxis. JDBC es API de Java SE, pero el driver y la base de datos son requisitos separados.

**Decisión:** elegir 21 como base estable, no como afirmación de que sea la versión más reciente. Permite records, sealed classes, pattern matching y virtual threads sin preview, mantiene continuidad con los materiales de 2021–2022 y es una versión que los candidatos de navegador permiten investigar. Incluir Java 25 como variante explícita, sin duplicar todo el temario. Si se adopta 25 como base después, actualizar metadatos, comandos y pruebas sin cambiar las identidades de las fichas. [O05, O06, R01, R04]

**Requisitos del lector:** saber manejar archivos y un editor; lógica elemental y matemáticas básicas recomendables, no POO previa. Para práctica local, instalar un JDK 21, verificar `java -version` y `javac -version` y disponer de terminal. Maven, base de datos o servidor solo cuando el ejemplo lo requiera. Los primeros ejemplos no requieren IDE ni internet una vez instalado el JDK.

**Contrato del sitio:** Docusaurus, React, TypeScript, MDX, CodeMirror; publicación en Cloudflare Pages y recursos estáticos de práctica en origen separado mediante Cloudflare Workers Static Assets. El código editado solo se procesa localmente en el navegador cuando se habilita práctica integrada. No se añadirá un servicio remoto de compilación ni se enviará código a terceros. La guía adjunta es el contrato disponible; no se ha inspeccionado el repositorio de AllDoc ni los SDD de SQL/Rust a los que remite.

### 1.2. Política de versiones

| Versión mínima | Cambios relevantes para las fichas | Tratamiento |
| --- | --- | --- |
| 5–7 | Generics, enums, annotations, autoboxing, enhanced for; después diamond, multi-catch y try-with-resources | Contexto de compatibilidad; no instalar JDK obsoletos para aprender. |
| 8 | Lambdas, method references, default methods, `Stream`, `Optional`, `java.time` | Variante de compatibilidad de gran parte del material. |
| 9–11 | JPMS y JShell (9), `var` local (10), lanzamiento de archivo fuente (11), `HttpClient` (11) | Fichas correspondientes; no confundir `var` con tipado dinámico. |
| 14–17 | Switch expressions (14), text blocks (15), records y pattern matching de `instanceof` (16), sealed classes (17) | Sintaxis estándar, junto a sus formas clásicas. |
| 21 | Record patterns, pattern matching de `switch`, sequenced collections y virtual threads | Base; probar semántica y APIs por separado. |
| 22–25 | Lanzamiento multifichero (22); unnamed variables/patterns (22); compact source files, instance `main`, module imports y flexible constructor bodies (25) | Variantes etiquetadas, no preview en 21; pruebas con JDK 25 independiente cuando proceda. |

Referencias de versiones: [O05, O06]. Las versiones de APIs se comprobarán con la marca `Since` de [O03] o la API de la versión específica, y con `javac --release N` cuando sea posible. Ejemplo: `Stream.toList()` exige 16; no usarlo en una ficha etiquetada Java 8. `List.of()` exige 9. La compatibilidad de compilación no garantiza la de ejecución en una JVM anterior; registrar ambas.

No usar `--enable-preview` en el perfil principal. Las novedades posteriores a 25 y las previews quedan fuera de esta edición del SDD, salvo futura ampliación aprobada.

### 1.3. Inventario de los materiales adjuntos y su destino

Los materiales se emplean principalmente para cobertura, progresión y diseño de ejercicios propios; JLS/API y documentación de herramientas gobiernan afirmaciones normativas. No se reutilizan literalmente textos, diagramas, código o ejercicios protegidos. Varias obras restringen uso comercial y adaptaciones; revisar licencia de cada recurso antes de incorporar material ajeno.

| Fuente | Edición / contenido consultado | Destino y decisión |
| --- | --- | --- |
| [A01] Iniciando en Java | 2025; PDF pp. 3–5, secuencia de cuatro sesiones | Conservar progresión sintaxis → control → métodos → datos/errores → proyecto; corregir `elif` a `else if`; listas y mapas Java no son diccionarios o tuplas nativos de otro lenguaje. |
| [A02] Cabanes | v0.40, 2015; índice y caps. 1–11 | Base introductoria, comandos, variables, control, `StringBuilder`, arrays, métodos, clases y archivos. Separar instalación de sintaxis; modernizar herramientas sin copiar capturas. |
| [A03] Toro Bonilla | 2022, índice pp. 9–12; temas de tipos, colecciones, streams y casos de diseño | Columna vertebral intermedia: records/interfaces, diseño de tipos, igualdad/orden, excepciones, colecciones, lambdas, streams, procesamiento de datos y comparación imperativo/funcional. |
| [A04] Camacho | Maven 2/3, tutorial con Maven 3.0 y Java 5; pp. 1–5 y capítulos del índice | POM, lifecycle, JAR/WAR, dependencias transitivas y módulos. Modernizar versión de Java/plugins; no trasladar comandos de IDE ni rangos de dependencias como estándar reproducible. |
| [A05] Otero | 2010, Java EE, índice pp. 3–7 | HTTP/Servlet, ciclo de vida, request/session/context, JDBC, filtros, JSP y MVC/DAO. Bloque de ecosistema local; migrar ejemplos modernos a `jakarta.servlet`, no duplicar HTML/CSS. |
| [A06] Reyes Almagro | 2012, OCJP 1.6, índice pp. 2–3 | Casos negativos de declaraciones, acceso, overload/override, arrays, referencias y constructores; texto parcial e histórico, no autoridad para reglas modernas. |
| [A07] @picodotdev | 2019, edición 1.4.2, Tapestry 5.4; prefacio e índice | Framework independiente: componentes, plantillas, IoC, validación, persistencia, seguridad y pruebas. Referencia histórica y enlace a futura sección propia, no incluir Tapestry en el núcleo. |
| [A08] Pérez Cabrera | v1.0.1, 2016, Java 8; índice y prefacio | Lambdas, métodos default, anotaciones, modelado y eventos/concurrencia. Conservar estrategia de proyecto incremental; elaborar un dominio nuevo y sin dependencias de interfaz gráfica. |
| [A09] Pérez Montes | 2011; boletines 1–6, apéndice de `Entrada` | Ejercicios graduales de control, arrays, matrices y métodos. Usar datos propios y `Scanner` estándar en lugar de depender de su clase auxiliar. |
| [A10] Llobet et al. | 2009, 1.ª ed., rev. 1.0.1, caps. 1–4 del índice | Objetos, estado, constructores, miembros, encapsulación, herencia, polimorfismo, paquetes; applets solo contexto histórico. |
| [A11] Abanto et al. | 2021, 1.ª ed., vol. 1, caps. 1–7 | Fundamentos, recursividad, clases, interfaces y excepciones. Revisar terminología «paso por referencia» y «sobreescritura de constructores» contra JLS. |
| [A12] López Vargas | septiembre de 2021; índice pp. 3–5 y flujo pp. 6–9 | Sintaxis, JShell, lanzamiento fuente, switch expression, text blocks, métodos, arrays y archivos. Mantener ejemplos autocontenidos; no hacer depender el temario de JShell. |
| [A13] lista de fuentes | Un URL de SlideShare | No accesible en esta revisión; no se le atribuye ninguna afirmación ni se usa como evidencia. |

Huecos completados con referencias oficiales: genéricos avanzados, inferencia, `Optional`, `Path`/`Files`, módulos, annotations/reflection, records, sealed types, pattern matching, APIs de Java 21, recursos, pruebas reproducibles y compatibilidad de versiones. Se añadirá una ficha de error donde el lector pueda reconocer un diagnóstico en lugar de reproducir una trampa de certificación sin explicación.

**Correcciones normativas:** Java pasa argumentos por valor, también cuando ese valor es una referencia (JLS §8.4.1, §15.12.4.5); los constructores no se heredan ni se sobrescriben (§8.8); `_` no es identificador ordinario en 21 (§3.9); `==` compara identidad de referencias (§15.21.3); `equals` puede definir igualdad lógica según su contrato. No se recomienda `finalize()` para liberar recursos. Applets, plugins y Java Web Start no serán mecanismos de ejecución de AllDoc. [O01, O03, O06]

### 1.4. Bloques de publicación

| Bloque | Alcance |
| --- | --- |
| A | Fundamentos, operadores, control, arrays, métodos, texto y consola; práctica local completa desde su publicación. |
| B | POO, jerarquías, igualdad, genéricos, colecciones y excepciones. |
| C | Programación funcional, streams, APIs estándar, archivos, paquetes/módulos y pruebas. |
| D | Concurrencia, JVM, anotaciones/reflection, Maven, JDBC, web y ejercicio integrador. |
| E | Variantes Java 25 y referencias de ecosistema; cobertura integrada ampliada solo si se acredita. |

Se excluye inicialmente un curso completo de Android, Swing/JavaFX, Spring Boot, Tapestry, Jakarta EE empresarial, optimización JVM o JNI. Se conservan fichas de orientación y requisitos cuando proceda, para futuras secciones sin duplicación.

## 2. Temario y dependencias

### 2.1. Árbol de grupos y fichas

Cada bloque siguiente representa un grupo en **Lenguajes → Java → Grupo → Ficha**. Formato: título del grupo (`clave`), bloque, prerrequisitos expresados con claves de grupos. Cada ficha aparece como `Título [clave]`; las claves son relativas al grupo. `definicion` es la primera ficha en todos los grupos. En publicación no se mostrarán los códigos de bloque ni numeración. El orden es pedagógico, pero cada ficha puede consultarse de manera independiente mediante enlaces a sus prerrequisitos.

#### Introducción y entorno (`introduccion`)

**Bloque:** A. **Prerrequisitos:** ninguno. **Base:** [A01, A02, A11, A12; O02–O04]. **Fichas (10):**

- Definición [`definicion`]
- Java, JVM, JDK y JRE [`java-jvm-jdk-jre`]
- Instalar y verificar JDK [`instalacion`]
- Hola mundo y main [`main`]
- Compilar con javac y ejecutar con java [`compilar-ejecutar`]
- Bytecode y archivos .class [`bytecode`]
- Ejecutar archivo fuente [`archivo-fuente`]
- JShell [`jshell`]
- IDE y documentación de API [`ide-api`]
- Versiones y --release [`versiones`]

#### Sintaxis (`sintaxis`)

**Bloque:** A. **Prerrequisitos:** introduccion. **Base:** [A02, A06, A11, A12; O01 §3, §14]. **Fichas (6):**

- Definición [`definicion`]
- Estructura de un archivo .java [`archivo-java`]
- Identificadores y palabras reservadas [`identificadores`]
- Comentarios y Javadoc [`comentarios`]
- Sentencias, bloques y separadores [`sentencias`]
- Convenciones de nombres [`convenciones`]

#### Tipos y variables (`tipos-variables`)

**Bloque:** A. **Prerrequisitos:** sintaxis. **Base:** [A02, A03, A06, A11; O01 §4–5]. **Fichas (12):**

- Definición [`definicion`]
- Tipos primitivos [`primitivos`]
- Literales numéricos [`literales`]
- boolean y char [`boolean-char`]
- Tipos de referencia y null [`referencias-null`]
- Declaración, inicialización y asignación [`declaracion`]
- Ámbito y duración [`ambito`]
- final y constantes [`final`]
- Inferencia local var [`var`]
- Conversiones widening y narrowing [`conversiones`]
- Wrappers y autoboxing [`wrappers`]
- Valores por defecto y asignación definida [`inicializacion`]

#### Operadores (`operadores`)

**Bloque:** A. **Prerrequisitos:** tipos-variables. **Base:** [A02, A03, A06, A12; O01 §15]. **Fichas (11):**

- Definición [`definicion`]
- Aritméticos y división entera [`aritmeticos`]
- Asignación y asignación compuesta [`asignacion`]
- Incremento y decremento [`incremento-decremento`]
- Relacionales [`relacionales`]
- Igualdad == y != [`igualdad`]
- Lógicos y cortocircuito [`logicos`]
- Bit a bit y desplazamientos [`bits`]
- Operador ternario ?: [`ternario`]
- Precedencia y orden de evaluación [`precedencia`]
- Overflow y precisión [`overflow-precision`]

#### Entrada y salida de consola (`consola`)

**Bloque:** A. **Prerrequisitos:** tipos-variables, operadores. **Base:** [A02, A09, A12; O03]. **Fichas (7):**

- Definición [`definicion`]
- System.out.print y println [`print-println`]
- printf y formato [`printf`]
- System.err [`stderr`]
- Scanner y entrada de datos [`scanner`]
- Parseo y validación de entradas [`parseo`]
- Argumentos String[] args [`argumentos`]

#### Condicionales (`condicionales`)

**Bloque:** A. **Prerrequisitos:** operadores. **Base:** [A01, A02, A09, A12; O01 §14–15]. **Fichas (7):**

- Definición [`definicion`]
- if [`if`]
- else y else if [`else-if`]
- Condiciones anidadas [`anidadas`]
- switch statement y fall-through [`switch`]
- Switch expression y yield [`switch-expression`]
- Ejercicio de clasificación [`ejercicio-clasificacion`]

#### Bucles (`bucles`)

**Bloque:** A. **Prerrequisitos:** condicionales. **Base:** [A01, A02, A09, A12; O01 §14]. **Fichas (9):**

- Definición [`definicion`]
- while [`while`]
- do while [`do-while`]
- for [`for`]
- break y continue [`break-continue`]
- Etiquetas [`etiquetas`]
- Bucles anidados [`anidados`]
- Acumuladores y contadores [`acumuladores`]
- Ejercicio de búsqueda [`ejercicio-busqueda`]

#### Arrays (`arrays`)

**Bloque:** A. **Prerrequisitos:** bucles, tipos-variables. **Base:** [A02, A06, A09, A11; O01 §10]. **Fichas (10):**

- Definición [`definicion`]
- Declaración y creación [`creacion`]
- Índices y length [`indices`]
- Enhanced for [`for-each`]
- Arrays multidimensionales e irregulares [`multidimensionales`]
- Copia y aliasing [`copia`]
- Arrays.sort y binarySearch [`orden-busqueda`]
- Arrays.equals y toString [`utilidades`]
- ArrayIndexOutOfBoundsException [`limites`]
- Ejercicio de matriz [`ejercicio-matriz`]

#### Métodos (`metodos`)

**Bloque:** A. **Prerrequisitos:** arrays, condicionales. **Base:** [A01, A02, A06, A09, A12; O01 §8.4, §15.12]. **Fichas (10):**

- Definición [`definicion`]
- Declaración e invocación [`declaracion`]
- Parámetros y argumentos [`parametros`]
- return y void [`return`]
- Métodos static [`static`]
- Paso por valor [`paso-por-valor`]
- Sobrecarga [`sobrecarga`]
- Varargs [`varargs`]
- Recursividad [`recursividad`]
- Descomposición modular [`modularidad`]

#### Cadenas de texto (`cadenas`)

**Bloque:** A. **Prerrequisitos:** metodos, arrays. **Base:** [A02, A03, A12; O01 §3.10, O03 String]. **Fichas (15):**

- Definición [`definicion`]
- String e inmutabilidad [`string`]
- Concatenación [`concatenacion`]
- length, charAt y codePoints [`longitud-caracteres`]
- equals y equalsIgnoreCase [`equals`]
- compareTo [`compare-to`]
- substring [`substring`]
- indexOf y contains [`busqueda`]
- startsWith y endsWith [`prefijo-sufijo`]
- replace y replaceAll [`reemplazo`]
- strip, trim y isBlank [`espacios`]
- split y join [`split-join`]
- StringBuilder [`string-builder`]
- Text blocks [`text-blocks`]
- Pattern y Matcher [`regex`]

#### Clases y objetos (`clases-objetos`)

**Bloque:** B. **Prerrequisitos:** metodos, cadenas. **Base:** [A02, A03, A06, A10, A11; O01 §8, §15.9]. **Fichas (14):**

- Definición [`definicion`]
- class y new [`class-new`]
- Campos y métodos de instancia [`miembros-instancia`]
- Constructores y sobrecarga [`constructores`]
- this y this() [`this`]
- Encapsulación y validación [`encapsulacion`]
- public, private, protected y package access [`acceso`]
- Miembros static y final [`miembros-static-final`]
- Inicialización de clases e instancias [`inicializacion`]
- Composición y delegación [`composicion`]
- Clases anidadas, internas, locales y anónimas [`clases-anidadas`]
- enum [`enum`]
- record [`record`]
- Inmutabilidad y copia defensiva [`inmutabilidad`]

#### Herencia e interfaces (`herencia-interfaces`)

**Bloque:** B. **Prerrequisitos:** clases-objetos. **Base:** [A03, A06, A08, A10, A11; O01 §8–9]. **Fichas (12):**

- Definición [`definicion`]
- extends y super [`extends-super`]
- Override y despacho dinámico [`override`]
- Clases abstractas [`abstract`]
- Clases y métodos final [`final`]
- interface e implements [`interfaces`]
- default, static y private en interfaces [`metodos-interface`]
- Polimorfismo y sustitución [`polimorfismo`]
- Upcast, downcast e instanceof [`cast-instanceof`]
- Sealed classes e interfaces [`sealed`]
- Record patterns [`record-patterns`]
- Pattern matching para switch [`switch-patterns`]

#### Igualdad, identidad y orden (`igualdad-orden`)

**Bloque:** B. **Prerrequisitos:** clases-objetos, herencia-interfaces. **Base:** [A03 pp. 72–77, A06; O01 §15.21, O03 Object]. **Fichas (8):**

- Definición [`definicion`]
- Object y métodos heredados [`object`]
- Identidad frente a igualdad lógica [`identidad`]
- equals y hashCode [`equals-hashcode`]
- toString [`to-string`]
- Comparable y compareTo [`comparable`]
- Comparator [`comparator`]
- Ordenación con empates [`ordenacion`]

#### Genéricos (`genericos`)

**Bloque:** B. **Prerrequisitos:** herencia-interfaces. **Base:** [A03 pp. 53–64; O01 §4.4–4.8, §8.4.4]. **Fichas (9):**

- Definición [`definicion`]
- Clases e interfaces genéricas [`tipos-genericos`]
- Métodos genéricos [`metodos-genericos`]
- Diamond e inferencia [`diamond`]
- Bounds extends [`bounds`]
- Wildcards ?, extends y super [`wildcards`]
- Invarianza y PECS [`invarianza-pecs`]
- Type erasure y raw types [`type-erasure`]
- Restricciones y arrays genéricos [`restricciones`]

#### Colecciones (`colecciones`)

**Bloque:** B. **Prerrequisitos:** arrays, igualdad-orden, genericos. **Base:** [A03 pp. 42–45 y 82–106; O03 java.util]. **Fichas (18):**

- Definición [`definicion`]
- Collection e Iterable [`collection-iterable`]
- List y ArrayList [`list-arraylist`]
- LinkedList [`linked-list`]
- Set y HashSet [`set-hashset`]
- LinkedHashSet y TreeSet [`sets-ordenados`]
- Map y HashMap [`map-hashmap`]
- LinkedHashMap y TreeMap [`maps-ordenados`]
- Map.Entry y entrySet [`map-entry`]
- getOrDefault, putIfAbsent y merge [`map-operaciones`]
- Queue y Deque [`queue-deque`]
- PriorityQueue [`priority-queue`]
- Iterator y ListIterator [`iterator`]
- Collections y utilidades [`collections`]
- List.of, Set.of y Map.of [`factorias`]
- Colecciones no modificables y vistas [`mutabilidad`]
- SequencedCollection, SequencedSet y SequencedMap [`sequenced-collections`]
- Complejidad y elección de estructura [`eleccion`]

#### Excepciones y recursos (`excepciones`)

**Bloque:** B. **Prerrequisitos:** herencia-interfaces, metodos. **Base:** [A01, A03 pp. 78–81, A11; O01 §11, §14.20]. **Fichas (11):**

- Definición [`definicion`]
- Throwable, Error y Exception [`jerarquia`]
- Checked y unchecked exceptions [`checked-unchecked`]
- try y catch [`try-catch`]
- finally [`finally`]
- throw y throws [`throw-throws`]
- Multi-catch [`multi-catch`]
- Try-with-resources y AutoCloseable [`try-with-resources`]
- Excepciones propias [`personalizadas`]
- Stack trace y causas [`stack-trace`]
- Validación frente a manejo de excepciones [`validacion`]

#### Lambdas e interfaces funcionales (`lambdas`)

**Bloque:** C. **Prerrequisitos:** genericos, herencia-interfaces. **Base:** [A03 pp. 112–117, A08; O01 §15.13, §15.27, O03]. **Fichas (12):**

- Definición [`definicion`]
- @FunctionalInterface y SAM [`functional-interface`]
- Expresiones lambda [`lambda`]
- Captura y effectively final [`captura`]
- Method references :: [`method-reference`]
- Predicate [`predicate`]
- Function y BiFunction [`function`]
- Consumer y BiConsumer [`consumer`]
- Supplier [`supplier`]
- UnaryOperator y BinaryOperator [`operators`]
- Composición de funciones [`composicion`]
- Optional [`optional`]

#### Streams (`streams`)

**Bloque:** C. **Prerrequisitos:** colecciones, lambdas. **Base:** [A03 pp. 107–138, A08; O03 java.util.stream]. **Fichas (20):**

- Definición [`definicion`]
- Creación y pipeline [`pipeline`]
- filter [`filter`]
- map y flatMap [`map-flatmap`]
- distinct [`distinct`]
- sorted [`sorted`]
- limit y skip [`limit-skip`]
- anyMatch, allMatch y noneMatch [`match`]
- findFirst y findAny [`find`]
- count, min y max [`agregacion`]
- reduce [`reduce`]
- collect y Collectors [`collect`]
- groupingBy y partitioningBy [`grouping`]
- toMap [`to-map`]
- toList y mutabilidad [`to-list`]
- Streams primitivos [`streams-primitivos`]
- forEach y forEachOrdered [`for-each`]
- Lazy evaluation y reutilización [`lazy-evaluation`]
- Parallel streams [`parallel-streams`]
- Equivalencia imperativa [`imperativo`]

#### APIs de uso general (`apis`)

**Bloque:** C. **Prerrequisitos:** cadenas, metodos, excepciones. **Base:** [A02 cap. 8, A03 pp. 34–38; O03]. **Fichas (11):**

- Definición [`definicion`]
- Math [`math`]
- BigInteger [`big-integer`]
- BigDecimal y RoundingMode [`big-decimal`]
- Random con semilla [`random`]
- LocalDate y LocalTime [`fecha-hora`]
- Instant, ZoneId y ZonedDateTime [`instantes-zonas`]
- Duration y Period [`duracion-periodo`]
- DateTimeFormatter [`date-time-formatter`]
- Locale y NumberFormat [`locale-formato`]
- Objects.requireNonNull [`objects`]

#### Archivos y flujos de E/S (`archivos`)

**Bloque:** C. **Prerrequisitos:** excepciones, cadenas, streams. **Base:** [A02 cap. 11, A03 pp. 129–130, A12 pp. 95–104; O03 java.io, java.nio]. **Fichas (11):**

- Definición [`definicion`]
- Path y Files [`path-files`]
- Leer texto UTF-8 [`leer-texto`]
- Escribir y añadir texto [`escribir-texto`]
- BufferedReader y BufferedWriter [`buffered`]
- InputStream y OutputStream [`bytes`]
- Reader y Writer [`caracteres`]
- Directorios y archivos temporales [`directorios`]
- Files.lines y cierre [`files-lines`]
- CSV sencillo y validación [`csv`]
- Serialización y límites de confianza [`serializacion`]

#### Paquetes, módulos y distribución (`paquetes-modulos`)

**Bloque:** C. **Prerrequisitos:** clases-objetos, excepciones. **Base:** [A06, A10, A12; O01 §7, O04]. **Fichas (10):**

- Definición [`definicion`]
- package [`package`]
- import e import static [`import`]
- Classpath y nombres cualificados [`classpath`]
- Compilación multifichero [`multifichero`]
- JAR y manifest [`jar`]
- module-info.java y JPMS [`jpms`]
- requires, exports y opens [`directivas`]
- Module path [`module-path`]
- Javadoc y javap [`herramientas`]

#### Pruebas y depuración (`pruebas`)

**Bloque:** C. **Prerrequisitos:** metodos, excepciones, paquetes-modulos. **Base:** [A01, A07 (pruebas), A09; O03–O04; O08]. **Fichas (9):**

- Definición [`definicion`]
- Errores de compilación, ejecución y lógica [`tipos-error`]
- Diagnósticos de javac [`diagnosticos`]
- assert y -ea [`assert`]
- Casos límite y regresión [`casos-limite`]
- JUnit Jupiter [`junit`]
- Pruebas parametrizadas [`parametrizadas`]
- Depuración con breakpoints [`debugging`]
- TDD: rojo, verde, refactor [`tdd`]

#### Concurrencia (`concurrencia`)

**Bloque:** D. **Prerrequisitos:** excepciones, lambdas, colecciones. **Base:** [A05 cap. 9, A08 caps. 5–6; O01 §17, O03]. **Fichas (12):**

- Definición [`definicion`]
- Thread y Runnable [`thread-runnable`]
- join, interrupción y cancelación [`interrupcion`]
- Race conditions [`race-conditions`]
- synchronized y locks [`synchronized-locks`]
- volatile y visibilidad [`volatile`]
- AtomicInteger [`atomics`]
- ExecutorService y Future [`executor-future`]
- CompletableFuture [`completable-future`]
- Colecciones concurrentes [`colecciones-concurrentes`]
- Virtual threads [`virtual-threads`]
- Deadlock y orden de bloqueos [`deadlock`]

#### Anotaciones y reflexión (`anotaciones-reflexion`)

**Bloque:** D. **Prerrequisitos:** clases-objetos, genericos, paquetes-modulos. **Base:** [A06, A08; O01 §9.6, O03]. **Fichas (7):**

- Definición [`definicion`]
- @Override, @Deprecated y @SuppressWarnings [`anotaciones`]
- Anotaciones propias, Target y Retention [`personalizadas`]
- Class y getClass [`class`]
- Inspección de campos y métodos [`inspeccion`]
- Invocación reflectiva [`invocacion`]
- Acceso modular y límites [`limites`]

#### JVM y gestión de memoria (`jvm`)

**Bloque:** D. **Prerrequisitos:** clases-objetos, paquetes-modulos. **Base:** [A02, A10, A11; O02, O04]. **Fichas (8):**

- Definición [`definicion`]
- Carga, enlace e inicialización [`carga-clases`]
- Stack, heap y frames [`memoria`]
- Garbage collection y alcance [`gc`]
- JIT y portabilidad [`jit`]
- Classfile y javap -c [`classfile`]
- StackOverflowError y OutOfMemoryError [`errores-memoria`]
- Recursos y cierre determinista [`recursos`]

#### Maven y proyectos (`maven`)

**Bloque:** D. **Prerrequisitos:** paquetes-modulos, pruebas. **Base:** [A04; O07, O08]. **Fichas (13):**

- Definición [`definicion`]
- Instalación y mvn -version [`instalacion`]
- POM y coordenadas GAV [`pom`]
- Estructura src/main y src/test [`estructura`]
- Lifecycle, phases y goals [`lifecycle`]
- Dependencias y scopes [`dependencias`]
- Dependencias transitivas y dependency:tree [`transitivas`]
- Plugins y compiler release [`plugins`]
- test y package [`test-package`]
- JAR ejecutable y WAR [`empaquetado`]
- POM padre y reactor [`multimodulo`]
- Repositorios y SNAPSHOT [`repositorios`]
- Wrapper y reproducibilidad [`wrapper`]

#### JDBC y acceso a datos (`jdbc`)

**Bloque:** D. **Prerrequisitos:** archivos, excepciones, maven. **Base:** [A05 cap. 10 y 14; O03 java.sql]. **Fichas (8):**

- Definición [`definicion`]
- Driver, URL y Connection [`conexion`]
- PreparedStatement y parámetros [`prepared-statement`]
- ResultSet [`result-set`]
- CRUD [`crud`]
- Transacciones y rollback [`transacciones`]
- DataSource y pool [`data-source`]
- DAO y separación de capas [`dao`]

#### Red y aplicaciones web (`web`)

**Bloque:** D. **Prerrequisitos:** maven, jdbc, concurrencia. **Base:** [A05, A07; O03 java.net.http, O09]. **Fichas (11):**

- Definición [`definicion`]
- HttpClient y HttpRequest [`http-client`]
- HTTP y servicios Java [`http`]
- Java EE y Jakarta EE [`jakarta-ee`]
- Servlet y ciclo de vida [`servlet`]
- Request, response y status [`request-response`]
- Sesiones y cookies [`sesiones`]
- Filtros y listeners [`filtros`]
- JSP / Jakarta Pages y MVC [`jsp-mvc`]
- WAR y contenedor [`war`]
- Frameworks web y requisitos [`frameworks`]

#### Proyecto integrador (`proyecto`)

**Bloque:** D. **Prerrequisitos:** colecciones, streams, archivos, pruebas, maven. **Base:** [A03 casos de diseño, A08 modelado, A09 progresión]. **Fichas (7):**

- Definición [`definicion`]
- Inventario en consola [`inventario`]
- Modelado y validación [`modelo`]
- Consultas y reportes [`reportes`]
- Importación y exportación [`archivos`]
- Pruebas y empaquetado [`pruebas`]
- Extensión JDBC y web [`extension`]

#### Evolución y compatibilidad (`compatibilidad`)

**Bloque:** E. **Prerrequisitos:** introduccion, paquetes-modulos, herencia-interfaces. **Base:** [O05–O06; A06, A08, A12]. **Fichas (8):**

- Definición [`definicion`]
- Código clásico y compatibilidad 8–21 [`compatibilidad-8-21`]
- Compact source files e instance main (25) [`compact-main`]
- Module imports (25) [`module-imports`]
- Flexible constructor bodies (25) [`constructores-flexibles`]
- Unnamed variables y patterns (22+) [`unnamed`]
- Migración de Java EE y APIs antiguas [`migracion`]
- Preview y releases posteriores [`preview`]

**Inventario propuesto:** 30 grupos y 316 fichas (incluye 30 fichas de Definición). Las fichas de ejercicios no cuentan como ejemplos de otras fichas: tienen su propio objetivo integrador. El inventario se fija en el punto 1; una ampliación requiere registrar nuevas claves y dependencias.

### 2.2. Dependencias y reglas de separación

- Las referencias adelantadas serán enlaces, no requisitos circulares: consola explica cómo usar `Scanner` sin exigir POO completa; su cierre de recursos y excepciones se profundiza en B. El ejercicio de arrays explica índices y el enhanced for sin necesitar colecciones.
- El ternario tiene una única ficha canónica en operadores; condicionales enlaza a ella. `instanceof` clásico y patrón de tipo conviven en herencia; `switch` con patrones enlaza a la ficha de switch clásico. `String.equals` es la aplicación específica del contrato general `Object.equals`, no una segunda explicación incompatible. `Arrays` y `Collections` se distinguen.
- Pruebas JUnit puede requerir el POM mínimo anticipado de §4.4; no exigir el grupo Maven completo para aprender pruebas. El grupo Maven enlaza de vuelta a la ficha JUnit como práctica, no como dependencia circular de conceptos.
- El ecosistema puede aparecer en Herramientas, Frameworks o Bases de datos. Si representa el mismo concepto (por ejemplo Maven/POM o JDBC/PreparedStatement), se reutiliza su identidad canónica y se enlaza desde Java; solo se crean fichas distintas para conceptos realmente diferentes.
- Ejercicio final: inventario reproducible (sección 4), con solución imperativa y funcional, tipos de dominio, manejo de errores, archivos y pruebas. JDBC y web son extensiones locales optativas, no requisitos para el núcleo del ejercicio.

## 3. Contrato editorial y navegación

### 3.1. Formato fuente

`specs/java.md` será la fuente versionada de las fichas, no este documento de diseño. `##` delimita grupo, `###` ficha y `####` ejemplo. Debajo del grupo se indica `**Clave:**`, y cada ficha contiene `**Clave:**`, `**Definición:**`, `**Búsqueda:**`, `**Para recordar:**` y `**Nota:**` cuando aporte valor. Cada ejemplo tendrá clave estable, objetivo, requisitos, código o pasos y **Resultado esperado**. Se indicará versión mínima y perfil de ejecución. El formato exacto de metadatos de práctica deberá adaptarse al parser real; no se presupone que soporte campos nuevos automáticamente.

Reglas:

- Español breve y original, nombres de API en su forma exacta; ejemplos con nombres legibles, UTF-8, cuatro espacios, sin omitir imports ni `main` salvo que se etiquete como fragmento local.
- Mantener código completo copiable. Para variantes no compilables, distinguir fragmento explicativo de ejemplo intencionalmente erróneo. No mezclar comandos de terminal con código Java en un archivo.
- Para ejemplos de compilación: identificar nombre del archivo, `mainClass`, versión, argumentos, stdin, dependencias, salida esperada y error esperado si existe. Las familias de ejemplos no autorizan práctica integrada automáticamente.
- Las fichas que enseñan una regla deben cubrir caso habitual, diferencia significativa y error frecuente cuando corresponda. Ejemplos con varias variantes reciben claves independientes, no una ruta por versión.
- Los resultados de referencia se redactan antes de probar; la evidencia observada se registra después con fecha y entorno. Orden de `HashMap`/`HashSet` no garantizado: comparar conjuntos o usar orden explícito; fijar `Locale.ROOT`, UTF-8, hora/fecha, zona y semilla si afectan al resultado. [O03]
- En diagnósticos, conservar mensaje real y ubicación, más código si el compilador lo proporciona. No confundir error de javac con fallo AOT/infraestructura; los mensajes cambian con versiones y motores.

### 3.2. Ficha de muestra (`specs/java.md`)

Este fragmento reproduce la jerarquía necesaria; la ficha Definición completa se redactará en el punto 1. El ejemplo sí se verificó localmente (sección 8.4).

~~~~markdown
## Cadenas de texto

**Clave:** `cadenas`

### Definición

**Clave:** `definicion`

**Definición:** Una cadena es un objeto `String` que representa una secuencia de caracteres. Su contenido es inmutable.

**Búsqueda:** string, cadena, texto, inmutabilidad, java.lang.String

**Para recordar:** Las operaciones que cambian el contenido producen otro valor; no modifican el objeto original.

### equals y equalsIgnoreCase

**Clave:** `equals`

**Definición:** `String.equals(Object)` compara contenido; `equalsIgnoreCase(String)` compara sin distinguir mayúsculas y minúsculas según las reglas del método.

**Búsqueda:** equals, equalsIgnoreCase, comparar cadenas, ==, identidad, igualdad, String

**Para recordar:** Usa `equals` para comparar contenido de cadenas; `==` compara referencias.

**Nota:** `equalsIgnoreCase` no es una comparación lingüística dependiente de Locale. Si la referencia receptora es null, invocar un método de instancia falla.

#### Identidad frente a contenido

**Clave:** `identidad-contenido`

**Objetivo:** Distinguir dos instancias con el mismo contenido.

**Requisitos:** JDK 21 de referencia; sintaxis compatible con Java 8. Archivo `Main.java`. Sin dependencias ni entrada.

```java
public class Main {
    public static void main(String[] args) {
        String a = new String("Java");
        String b = new String("Java");
        System.out.println(a == b);
        System.out.println(a.equals(b));
    }
}
```

```sh
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado:**

```text
false
true
```

**Acción:** Ejecutar en tu entorno.
~~~~

Respaldo: JLS §15.21.3 y API de `String` [O01, O03]. El ejemplo usa `new String` solo para hacer observable la diferencia de identidad; no recomienda crear cadenas así en código normal.

### 3.3. Identidad, rutas y búsqueda

**Decisión propuesta:**

| Elemento | Ejemplo |
| --- | --- |
| Lenguaje | `java` → `/apuntes/lenguajes/java/` |
| Grupo | `cadenas` → `/apuntes/lenguajes/java/cadenas/` (abre su ficha Definición o redirige a ella) |
| Ficha | `equals` → `/apuntes/lenguajes/java/cadenas/equals/` |
| Identidad lógica | `java/cadenas/equals` |
| Ejemplo | `java/cadenas/equals/identidad-contenido` (clave interna, no nueva ruta obligatoria) |

Mapear las claves al esquema existente del catálogo, favoritos, recientes y práctica. No decidir el formato persistido definitivo hasta revisar ese esquema; migraciones de claves incluyen alias/redirección y migración de borradores si procede. Cada grupo comienza contraído excepto los ancestros de la ficha activa; acceso directo, recarga y navegación atrás/adelante expanden lo necesario sin expandir todos los demás grupos. El enlace directo a una ficha debe permanecer estable aunque se reorganice el menú.

Búsqueda: indexar títulos, claves, alias, definición, sintaxis y diagnósticos asociados. Consultas de aceptación: `String.equals`, `==`, `comparar cadenas`, `foreach`, `for-each`, `java.util.Map`, `NullPointerException`, `compiler.err.prob.found.req`, `try-with-resources`, `switch ->`. Preservar signos y operadores en un índice de coincidencia exacta además de normalización textual; evitar que búsqueda de `java` se confunda con JavaScript. Una coincidencia por alias devuelve la ficha canónica, no duplicados de distintas áreas.

**Pendiente:** no se ha comprobado la ruta con el generador/menú real. Punto 1 verifica parsing y resolución, punto 2 verifica navegación, búsqueda, favoritos y recientes.

## 4. Datos, archivos y proyectos

### 4.1. Unidades autocontenidas

La mayoría de fichas tendrá un `Main.java` completo, con `public static void main(String[] args)` y datos en literales. Para errores intencionales, archivo independiente. Por defecto cada ejecución compila y arranca desde estado limpio; no hay REPL persistente implícito ni estado compartido entre fichas. El borrador de código y las entradas editables sí se conservan por identidad de ejemplo.

Comandos de referencia desde la carpeta del ejemplo:

```sh
java -version
javac -version
javac --release 21 -encoding UTF-8 Main.java
java Main
```

`java Main.java` será una alternativa local (Java 11+), no equivalencia a omitir compilación interna. JShell será una ficha con pasos locales separados. Para compatibilidad histórica usar `javac --release 8` y comprobar en el runtime indicado si se reclama ejecución Java 8. [O04]

### 4.2. Semilla compartida: inventario

**Decisión:** no exigir dataset global para Java. En cambio, un dataset opcional e inmutable en origen para fichas de colecciones, streams, archivos y ejercicio integrador. Cada ejecución recibe una copia de sus datos o la literal equivalente, sin acoplamiento con SQL ni una base de datos real.

Tipo `Producto(String id, String categoria, int precioCentavos, int stock)`; representar dinero en centavos para evitar errores de redondeo en este ejercicio. Tipo `Movimiento(String id, String productoId, int delta, LocalDate fecha)`. Relación uno-a-muchos Producto–Movimiento; id único; categoría no vacía; precio y stock no negativos; delta distinto de cero; movimiento no puede llevar stock final por debajo de cero. Los stocks de la semilla representan el estado inicial antes de aplicar los movimientos.

| id | categoria | precioCentavos | stock |
| --- | --- | ---: | ---: |
| P1 | papeleria | 1250 | 4 |
| P2 | papeleria | 500 | 0 |
| P3 | tecnologia | 3000 | 2 |
| P4 | tecnologia | 3000 | 1 |
| P5 | hogar | 0 | 3 |

| id | productoId | delta | fecha |
| --- | --- | ---: | --- |
| M1 | P1 | -1 | 2025-01-01 |
| M2 | P2 | 3 | 2025-01-02 |
| M3 | P3 | -2 | 2025-01-03 |
| M4 | P1 | 2 | 2025-01-04 |

Casos de prueba adicionales **separados de la semilla válida:** colección vacía, duplicado P1, movimiento a P9 inexistente, precio -1, stock negativo, delta 0, fecha inválida y salida insuficiente. No incorporar duplicados o registros inválidos silenciosamente en el dataset base.

| Operación | Resultado de referencia |
| --- | --- |
| Valor inicial `sum(precio * stock)` con acumulador long | `14000` centavos |
| Productos sin stock | `[P2]` |
| Productos disponibles por precio descendente, desempate id | `[P3, P4, P1, P5]` |
| Conteo por categoría | `hogar=1, papeleria=2, tecnologia=2` |
| Tras movimientos en orden de fecha | P1=5, P2=3, P3=0, P4=1, P5=3 |
| Valor posterior | `10750` centavos |
| Movimiento inválido | `IllegalArgumentException` de dominio; sin mutación parcial |

`Datos` encima del editor solo para ejemplos ligados a esta semilla: tabla legible, nombre de archivo y opción restaurar. En primera cobertura, mostrar los datos de referencia; si se habilita edición, los datos editados forman parte de la revisión ejecutada y el panel debe representar exactamente esa copia. El reset repone archivos, argumentos y stdin originales del ejemplo, previa confirmación si descarta edición. Los datos generados durante una ejecución no se conservan al siguiente run; el usuario puede copiarlos explícitamente. Cada cambio de ficha conserva borrador independiente y no transporta mutaciones del runtime.

### 4.3. Proyecto multifichero sin dependencias

Estructura del ejercicio local (versión propuesta):

```text
inventario/
  src/alldoc/inventario/Main.java           # entrada y reportes
  src/alldoc/inventario/Producto.java       # record, validación en constructor
  src/alldoc/inventario/Movimiento.java     # record, validación de datos
  src/alldoc/inventario/Inventario.java     # Map por id y aplicación de movimientos
  src/alldoc/inventario/CsvProductos.java    # lectura/escritura UTF-8, formato delimitado simple
  data/productos.csv                       # semilla de §4.2, con encabezado
  data/movimientos.csv                     # movimientos válidos, con encabezado
  out/                                    # generado por javac
```

Todos los tipos declaran `package alldoc.inventario;`; `Main` incluye `public static void main(String[] args)`. CSV de esta práctica usa campos simples separados por coma, sin comillas ni saltos de línea internos; si se enseña CSV completo, requerirá parser comprobado. El programa no usa rutas absolutas ni modifica el archivo de entrada. Desde `inventario/`:

```sh
javac --release 21 -encoding UTF-8 -d out src/alldoc/inventario/Main.java src/alldoc/inventario/Producto.java src/alldoc/inventario/Movimiento.java src/alldoc/inventario/Inventario.java src/alldoc/inventario/CsvProductos.java
java -cp out alldoc.inventario.Main data/productos.csv data/movimientos.csv
jar --create --file inventario.jar --main-class alldoc.inventario.Main -C out .
java -jar inventario.jar data/productos.csv data/movimientos.csv
```

**Criterio esperado:** ambos lanzamientos producen reportes iguales a §4.2; un input inválido da mensaje de dominio y salida no exitosa; la exportación se escribe dentro de `out/`, no sobre la semilla. El código completo se entregará en su punto, no se afirma que esos archivos existan ya. Para los ejemplos de paquetes, usar primero dos clases mínimas sin archivos de datos, y luego este proyecto.

### 4.4. Proyecto Maven y pruebas

Reutilizar el dominio anterior como proyecto Maven 3.x con versión exacta fijada al implementarlo, JDK 21 y JUnit Jupiter. `pom.xml` fija GAV `org.alldoc:inventario:1.0.0`, `maven.compiler.release=21`, UTF-8, versiones de compiler plugin, Surefire, JUnit y del plugin de empaquetado si aplica. No usar rangos, `LATEST` ni snapshots en la práctica base. El tutorial adjunto [A04] aporta el modelo POM/lifecycle; los comandos y convenciones se actualizan con [O07, O08].

```text
inventario-maven/
  pom.xml
  src/main/java/alldoc/inventario/         # clases de §4.3
  src/main/resources/data/                # semilla empaquetada si la ficha lo necesita
  src/test/java/alldoc/inventario/InventarioTest.java
  src/test/resources/data/                # casos inválidos y válidos
  target/                                 # generado
```

Desde `inventario-maven/`: `mvn -version`, `mvn clean test`, `mvn package`, `mvn dependency:tree`, `java -cp target/inventario-1.0.0.jar alldoc.inventario.Main <ruta-productos> <ruta-movimientos>` (si se conservan argumentos de §4.3; utilizar rutas reales de recursos de prueba). Si se publica `java -jar`, declarar `Main-Class` y resolver dependencias; el ejemplo base solo usa Java SE en producción. `mvn -o test` solo después de descargar todas las dependencias/plugins. JUnit es dependencia de test, nunca API del lenguaje. Para una ficha temprana de JUnit, incluir POM mínimo completo y comando propio. Las versiones concretas y pruebas Maven no se han ejecutado en esta revisión (no hay `mvn` disponible).

### 4.5. Proyectos con servicios y requisitos nativos

| Proyecto/familia | Archivos, preparación y comandos desde raíz | Resultado esperado |
| --- | --- | --- |
| JPMS | `src/alldoc.app/module-info.java` declara módulo; `src/alldoc.app/alldoc/app/Main.java`; `javac --release 21 --module-source-path src -d out -m alldoc.app`; `java --module-path out -m alldoc.app/alldoc.app.Main` | Mensaje de entrada del módulo; variante negativa de paquete no exportado con diagnóstico real. |
| JDBC | `pom.xml` con driver fijado (propuesta: H2 embebido para primera prueba, no servidor externo); `src/main/java/.../JdbcMain.java`, `src/main/resources/schema.sql`, pruebas de integración; `mvn clean test`; para driver en ejecución, generar classpath o JAR con dependencias mediante plugin fijado. | Crear tablas, insertar con parámetros, consultar y revertir una transacción; ningún secreto real en archivos. |
| Jakarta EE | `pom.xml` WAR, API Jakarta EE 11 Web Profile `provided`, `src/main/java/.../InventarioServlet.java` con `@WebServlet`, `src/main/webapp/index.html`; servidor compatible con perfil y JDK 21, por fijar. `mvn clean package`, desplegar WAR según servidor, `curl -i http://localhost:8080/inventario/productos`. | 200 y cuerpo esperado, 400 para input inválido, sesiones separadas. Registrar servidor/versión, contexto y comando de despliegue exacto antes de publicar. |
| HTTP cliente | JDK 21, servicio de prueba local controlado, URL y puerto explícitos, `java Main.java` o `javac`/`java`; evitar endpoints públicos como fixtures. | Código HTTP y cuerpo fijados, timeout reproducible. |
| Swing / JavaFX / JNI | Código y herramientas locales, SO/arquitectura y módulos/dependencias específicos; JavaFX no se presupone parte del JDK moderno. | Ventana o integración nativa verificable; sin botón integrado en esta etapa. |
| Tapestry / otros frameworks | Referencia a futura sección, proyecto y versión a elegir allí. | No se afirma compatibilidad de Tapestry 5.4 con JDK 21 ni se promete un servidor en AllDoc. |

Los proyectos externos son especificaciones de futuros ejemplos. En cada entrega se deben incluir archivos completos, versiones y comandos sin marcadores pendientes antes de publicarlos. Jakarta EE 9 cambió el namespace de sus APIs empresariales de `javax.*` a `jakarta.*`; no aplicar sustitución indiscriminada a APIs Java SE como `javax.sql` o `javax.crypto`. [O03, O09]

## 5. Ejecución y alternativas de navegador

### 5.1. Principio de aceptación

AllDoc debe ejecutar el texto Java editado, no mostrar una salida previamente calculada, ni traducir manualmente un catálogo de ejemplos a JavaScript. Compilar en un servidor (incluso si la ejecución final es WASM) tampoco satisface el contrato. Un compilador que genere WASM dinámicamente en el navegador sí es candidato, siempre que sus límites semánticos se declaren. El entorno de referencia continúa siendo OpenJDK 21 nativo; una diferencia observada en un motor web puede excluir una familia sin impedir publicar su ficha local.

### 5.2. Evaluación de motores

**Candidato prioritario propuesto: `teavm-javac`.** Su repositorio documenta un compilador de Java procedente de OpenJDK y TeaVM ejecutándose dentro del navegador; el primero genera bytecode, el segundo genera WebAssembly a partir de ese bytecode. El API documenta archivos fuente, dependencias `.class`/JAR suministradas explícitamente, biblioteca para compilación, biblioteca de runtime, clase de entrada y diagnósticos de las dos fases. También existe una API de Worker. La release TeaVM 0.13.0 anunció soporte de Java 25 y trabajo de compilación en el navegador. Eso no prueba que un artefacto concreto de `teavm-javac` implemente toda Java SE 21 ni permita imponer `--release 21`. Se debe fijar commit, versión de javac, TeaVM, bibliotecas y loader; comprobar el perfil de sintaxis/API realmente admitido antes de anunciarlo. [R01, R02, R03]

| Aspecto | TeaVM-javac | CheerpJ 5.0 |
| --- | --- | --- |
| Procesamiento | javac en WASM → `.class` → TeaVM AOT → módulo WASM generado por cada revisión → loader/runtime. | JVM en WASM/JS sobre OpenJDK; proveedor anuncia `javac` y `jshell` dentro del navegador desde 5.0. Requiere probar invocación real del compilador y ejecución de las clases generadas. |
| Versión | Commit a fijar; TeaVM 0.13+ declara soporte Java 25, pero comprobar versión de javac incorporado, classfiles, API y objetivo 21. | Proveedor declara Java 8, 11, 17, 21 y 25 en preview; seleccionar `version: 21`, no el valor por defecto. |
| APIs | Classlib propia parcial, no JVM completa; puede fallar al compilar AOT aunque javac acepte el programa. Reflection/carga dinámica, recursos, hilos y E/S requieren validación separada. | Biblioteca OpenJDK según el proveedor; filesystem virtual, hilos gestionados por su runtime; sin binarios nativos arbitrarios. No equivale a SO de escritorio. |
| Archivos y dependencias | API permite varios fuentes, JAR o clases binarios, recursos; no implica Maven ni JPMS operativo. Empezar con un archivo. | VFS y ejecución de clases/JAR; comprobar escritura de fuentes, directorio de `.class`, classpath, stdout/stderr, diagnóstico y aislamiento. |
| Worker y cancelación | API de Worker y terminación documentadas. Compilación y ejecución en workers aislados con ciclo de vida controlado. | Worker documentado en arquitectura/migración; comprobar que tanto `javac` como programa funcionan sin DOM y permiten terminación completa. |
| Licencia | Repositorio Apache-2.0; incluye componentes OpenJDK GPLv2 con Classpath Exception; revisar avisos, fuente correspondiente y obligaciones de distribución de cada artefacto. | Community sujeta a condiciones del proveedor y CDN; autohospedaje permitido para evaluación y en licencias comerciales según modalidad. No asumir que publicación educativa permite distribuir el runtime en Cloudflare. |
| Hosting | Artefactos estáticos propios: compilador, loader, biblioteca SDK y runtime; inventariar tamaños, MIME, CORS y CSP. | Archivos estáticos del proveedor, build apto para autohospedaje sin contacto externo si se autoriza. Revisar licencia, JIT/CSP, archivos grandes y política de red. |
| Costo | Dos fases de compilación y carga de bibliotecas; CPU, memoria y tamaño de salida por ejecución sin medir. | Carga de JVM y clases bajo demanda; arranque, compilación, memoria y totalidad de archivos necesarios sin medir. |
| Decisión | Investigar primero por autohospedaje, licencia abierta y compilación explícita en Worker. | Segunda opción si TeaVM no cubre suficientemente Java SE, condicionada a autorización de licencia y aislamiento. |

Referencias: [R01–R06]. Ninguno de los dos motores se ha ejecutado en AllDoc durante este SDD. No se asignan tamaños, tiempos o porcentajes de compatibilidad inventados. Si el contrato de versión no puede acreditarse, declarar el perfil efectivo (por ejemplo, «subconjunto Java compatible con las pruebas de SE 21») y excluir ejemplos que dependan de una versión no reproducida; no mostrar «OpenJDK 21 completo» en un motor AOT parcial.

**Otras alternativas:** Doppio (JVM en TypeScript con base Java 8, licencia MIT del proyecto; [R07]) es un antecedente que podría investigarse para ejemplos históricos, pero no es la primera opción para 21. TeaVM convencional con Maven/Gradle, GWT o una demo JAR previamente compilada no resuelven por sí solos la edición en el navegador. Un playground que envía código a un servidor puede citarse como alternativa externa, sin botón integrado, sin autocompletar con datos del usuario y sin prometer aislamiento u offline. El playground oficial de TeaVM sirve de referencia técnica externa para el prototipo, no de prueba de AllDoc.

### 5.3. Matriz por ejemplo y entorno

En esta tabla **L** significa «Ejecutar en tu entorno», disponible al publicar la ficha; **C** significa candidato a práctica integrada, inicialmente L; **I** solo se asignará a ejemplos acreditados individualmente. Ningún ejemplo tiene estado I todavía.

| Familia | Requisitos y referencia | Evidencia navegador | Acción inicial / eventual | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| `main`, tipos, operadores, condicionales, bucles | JDK 21, un archivo, sin deps | C: dos compiladores candidatos | L → I | Salida editada, división, overflow, cortocircuito y loop cancelable. |
| Arrays y métodos | Un archivo, Java SE | C | L → I | Arrays irregulares, paso por valor, recursión acotada, varargs, errores de índice. |
| `String`, `StringBuilder`, igualdad | Java SE, UTF-8 | C | L → I | Unicode/surrogate pairs, inmutabilidad y `equals`; ejemplo §3.2. |
| `Scanner`, args, stdin, `System.err` | Fuente de entrada y captura de canales | C parcial | L → I solo en variantes acreditadas | stdin finito, EOF, errores, argumentos, stdout/stderr diferenciados o limitación declarada. |
| Clases, herencia, enum y record | Java SE 21 | C | L → I | Despacho, constructores, overload/override, record, patrones; pruebas por característica. |
| Sealed types y pattern switch | Java 17/21 | C | L → I | Exhaustividad y compatibilidad exacta de sintaxis y generación AOT. |
| Generics, colecciones y excepciones | Java SE; sin orden implícito | C | L → I | Erasure, `Map`, igualdad/hash, excepciones checked/unchecked, `finally`, recursos. |
| Lambdas, `Optional`, streams secuenciales | Java 8+; APIs específicas con mínimo | C | L → I | `invokedynamic`/lowering, collectors, orden, reducción, `toList`, lazy eval y reutilización. |
| `Math`, BigDecimal, fechas, regex | Java SE, locale/zona/semilla fijados | C | L → I | Precisión y redondeo, Unicode, `java.time`, zonas y regex concretas. |
| Archivos de texto/binarios | VFS efímero, datos explícitos | C parcial | L → I | `Path`/`Files`, lectura/escritura, ausencia de archivo, reset y traversal bloqueado. Rutas nativas/URL externas siguen L. |
| Paquetes y varios archivos | Clase principal y rutas de fuentes | C parcial | L → I | Compilación conjunta, import, ausencia de clase antigua, varios `main`; no implica module path. |
| JPMS, JAR, JShell y herramientas JDK | Herramientas locales | L | L | Comandos reales; solo reevaluar si motor soporta herramienta exacta y UI apropiada. |
| JUnit, Maven, dependencias | JDK, artefactos y plugins fijados | L | L | `mvn clean test`, fallo de test real, `mvn -o` tras preparación. No resolver deps remotas dentro del editor. |
| Hilos, parallel streams, locks, virtual threads | JVM 21 y scheduler real | L | L | Invariantes de sincronización, no orden exacto; comprobar semántica separada si se amplía. |
| Reflection/anotaciones | API Java SE, acceso modular | L/C parcial | L | Tipos y miembros observables, sin asumir reflection dinámica completa en AOT. |
| JVM, GC, errores de memoria y JNI | JVM nativa o herramientas de perfilado | L | L | Evitar provocar OOM en dispositivo lector; usar explicación o proceso local limitado. |
| JDBC, HTTP, servlet/JSP y frameworks | Driver, servicio o servidor local | L | L | Integración contra fixtures locales; sin red externa desde código integrado. |
| Java 25 y posteriores | JDK específico | L | L | Prueba de aceptación/rechazo por versión; perfil web independiente si se aprueba. |

### 5.4. Prueba técnica de viabilidad (punto 5)

Crear prototipo desechable bajo un origen de práctica separado, sin modificar todavía el catálogo ni activar botones. Dos etapas: primero TeaVM-javac; si no supera los criterios, evaluar CheerpJ solo bajo licencia de evaluación válida. Prohibido sustituir un resultado fallido por texto fijo.

**Fixture de aceptación mínima** (`Main.java`):

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(2 + 3);
    }
}
```

1. Cargar únicamente recursos estáticos fijados por versión/hash. Compilar el archivo y ejecutar la salida generada: `5`.
2. Editar `3` a `8`: volver a compilar y obtener `10` en otra revisión. Verificar que el texto ejecutado es el que contiene `8`, no una clase anterior.
3. Sustituir el cuerpo por `int n = "3";`: diagnóstico real de compilación con archivo y línea, columna si la API la da; no ejecutar bytecode viejo. Referencia local §8.4.
4. Restaurar el programa y ejecutar tras bloquear todas las conexiones de red, incluidos orígenes del proveedor y el propio origen de recursos. La prueba se hace después de precargar los recursos requeridos, con bloqueo a nivel de navegador/harness y registro de requests; no basta desactivar un botón de red. No se exige recargar toda la página offline.
5. Ejecutar `while (true) {}`: cancelar y, en ejecución separada, comprobar timeout; lanzar de nuevo el caso `10` sin perder borrador. Saturar stdout y comprobar límite; comprobar error en ejecución (`int d = 0; System.out.println(1 / d);`).
6. Verificar que el programa no puede enviar datos, acceder a almacenamiento del sitio, DOM, cookies, otros ejemplos ni archivos del usuario; probar navegación de rutas, imports/JARs no autorizados, solicitudes externas y mensajes falsificados desde orígenes/frames no válidos.
7. Diferenciar fallos de sintaxis/tipos (javac), generación AOT (TeaVM), carga (WASM/loader), ejecución (excepción Java) y límite/infraestructura. Para CheerpJ, comprobar que el compilador corre efectivamente dentro del Worker y no hay llamada de compilación remota.

**Matriz inicial:** Chromium, Firefox y Safari en versiones estables que se registrarán al probar; Chrome Android y Safari iOS en dispositivo real o equivalente documentado. Registrar SO, RAM y arquitectura. Si un navegador no admite las capacidades WASM necesarias, ocultar botón integrado o presentar alternativa local con explicación; nunca dejar una UI rota. No confundir emulación de viewport con evidencia Safari iOS.

**Mediciones obligatorias:** commit y versiones de compilador, loader, runtime y biblioteca; lista de recursos, SHA-256, bytes comprimidos/en disco y transferencia fría/caliente; cantidad de archivos y tamaño máximo; tiempo de descarga y preparación, compilación javac, generación AOT si aplica y ejecución; memoria máxima según métricas disponibles y limitaciones del navegador; mediana y peor resultado de al menos 5 repeticiones frías/calientes por entorno principal. Registrar tasa de error y comportamiento tras cancelación. No presentar estimación de heap JS como memoria total WASM.

**Presupuesto provisional de producto, no resultado medido:** 30 s de preparación tras abrir práctica en conexión de prueba definida; 15 s compilación, 3 s ejecución de ejemplos breves, salida combinada 64 KiB UTF-8 y entrada de 16 KiB. Máximo inicial 64 KiB de fuentes de un ejemplo simple. No prometer límite duro de memoria del navegador: estudiar cotas del motor, terminación por tiempo y salida, y registrar riesgo residual; cerrar el perfil en dispositivos que no mantengan estabilidad. Si el motor no alcanza presupuesto, medir y decidir ajuste explícito o limitarlo, no relajar CSP ni sustituir silenciosamente la ejecución.

**Resultado del punto:** acta `verification/java-point-5.md` con comandos, logs, capturas/trace, pruebas y conclusión viable/no viable por motor/navegador. Si ninguno cumple, Java continúa como documentación y práctica local; se aplaza la integración sin bloquear el resto del temario.

### 5.5. Hosting, licencia y seguridad

- Cloudflare Pages sirve contenido; Workers Static Assets sirve únicamente recursos de práctica versionados. No confundir Web Worker del navegador con Worker de Cloudflare: este último no compila programas del usuario. [R08]
- Inventario/manifest de recursos con versión, hash, tamaño y licencia; cache inmutable para assets con hash, manifest de actualización controlada. No depender de URLs mutable `latest`; no mezclar assets de versiones diferentes. La documentación de Cloudflare fija 25 MiB por archivo estático; medir cada recurso y validar el deploy. Si excede límite, estudiar partición compatible con loader/otra estrategia aprobada, no afirmar que un binario grande es desplegable. [R08]
- Servir MIME correctos, en particular `application/wasm`; CORS solo para orígenes necesarios, sin credenciales; comprobar requests de rangos si el motor los necesita. Fijar CSP de sitio y origen de práctica: scripts y Workers de origen autorizado; habilitar `wasm-unsafe-eval` si es necesario y compatible, sin `unsafe-eval` global. `connect-src` mínimo para preparación; impedir red desde ejecución de código no confiable mediante separación de fases y pruebas de aislamiento. Si CheerpJ requiere JIT con evaluación de JavaScript, no relajar CSP general del sitio: evaluar origen aislado y descartar si no cumple seguridad.
- Recursos estáticos disponibles antes de ejecución offline. Si COOP/COEP o `SharedArrayBuffer` son requisitos del motor elegido, acreditar su necesidad y efecto sobre navegación/embeds antes de adoptarlos; no activar globalmente por defecto.
- No cargar módulos, bibliotecas, URLs o código JS arbitrario indicados por el programa Java; bloquear bridges nativos/JS interop no necesarios. Un Worker por sí solo no impide `fetch` o acceso a almacenamiento de su origen: aplicar controles en origen, CSP, runtime y protocolo; usar origen sin secretos ni cookies. Sin acceso a sistema de archivos nativo, cámara o micrófono. El aislamiento no se da por demostrado hasta probarlo.
- Revisar distribución OpenJDK y TeaVM, avisos y fuente correspondiente antes de publicar; para CheerpJ registrar permiso de autohospedaje y build autorizado sin dependencia externa imprescindible. No introducir una licencia comercial sin decisión del usuario.

## 6. Integración con el editor de AllDoc

### 6.1. Experiencia y estado

Reutilizar el panel contextual y adaptador de práctica existentes tras revisarlos. La acción **Probar este ejemplo** solo aparece si `exampleId + perfil + versión de motor` tiene cobertura validada. Para el resto: **Ejecutar en tu entorno**, instrucciones y código copiable. Sin cambiar otros lenguajes.

Al pulsar el botón, abrir panel en contexto Java, preparar plantilla o recuperar borrador del ejemplo, pero no ejecutar automáticamente. La ficha activa y el panel pueden conservar su contexto según el patrón de AllDoc; al cambiar de lenguaje/herramienta, cancelar la ejecución activa si corresponde, cambiar perfil y conservar borradores recuperables. Si hay borrador y una nueva plantilla, ofrecer recuperación/restauración explícita, no sobrescribir en silencio.

Orden del panel: **Datos** (solo semilla opcional) → **Editor** → **Resultado**. Editor CodeMirror con resaltado Java, número de línea, diagnóstico y estado de carga. En primera etapa `Main.java` completo; botón Ejecutar y atajo existente usan exactamente la misma unidad, ignorando selección de texto. No inventar un atajo incompatible; si el actual es Ctrl/Meta+Enter, reutilizarlo tras verificarlo. Posteriormente añadir pestañas de archivos, `mainClass`, stdin y args solo cuando tengan cobertura probada. El proyecto multifichero se compila como unidad; selección parcial nunca implica compilación implícita.

Resultado presenta:

- Identificación del motor y versión real, nivel de Java y perfil; revisión, tiempo de preparación/compilación/ejecución medido si está disponible.
- Estados: inactivo, preparando, listo, compilando, ejecutando, correcto, diagnóstico de compilación, diagnóstico AOT, error de ejecución, cancelado, límite, no compatible, error de carga. Distinguir stdout, stderr y diagnóstico siempre que la API permita separarlos; si no, etiquetar «salida combinada» y no fingir procedencia.
- Mensajes originales del compilador con archivo/ubicación, enlace a la línea si pertenece a revisión actual, y explicación editorial independiente. Excepción Java con stack trace real disponible; no convertir fallo de infraestructura en diagnóstico Java.
- Resultado esperado de la ficha visible como referencia, nunca mezclado con resultado real. Tras editar, marcar salida anterior como desactualizada hasta ejecutar revisión nueva. Un diagnóstico de fuente anterior no debe señalar coordenadas de fuente nueva.
- Reinicio de ejecución conserva código; restaurar ejemplo repone código y datos/entrada/args con confirmación si hubo cambios. Recargar página recupera borradores según persistencia existente; no restaurar output antiguo como si fuera una ejecución actual.

### 6.2. Adaptador y ciclo de vida (contrato lógico propuesto)

No se presuponen nombres de archivos/componentes internos del repositorio. El siguiente contrato conceptual se mapeará al contrato de práctica real en punto 6:

```ts
type JavaSource = { path: string; text: string };
type JavaRunRequest = {
  profile: string; exampleId: string; runId: string; revision: string;
  sources: JavaSource[]; mainClass: string; args: string[]; stdin: string;
};
type JavaDiagnostic = {
  stage: 'javac' | 'aot' | 'runtime' | 'host';
  severity: 'error' | 'warning' | 'info';
  message: string; code?: string; file?: string;
  line?: number; column?: number;
};
```

Protocolo lógico: preparación → ready → run → diagnostics/output → resultado terminal (uno por run) o cancelación/timeout. Cada mensaje de ejecución contiene `runId` y `revision`; validar discriminante, tamaños, secuencia y tipos. Validar `event.origin` y `event.source` en el puente entre orígenes con `targetOrigin` exacto y sesión asociada; en Worker dedicado validar canal y schema, no asumir que expone un origin web útil. Rechazar IDs obsoletos y mensajes inesperados. Texto de salida no se inserta como HTML.

Capturar snapshot inmutable de código/archivos/args/entrada/dataset al ejecutar; limpiar clases y recursos generados de ejecución previa; en fase de compilación cargar solo dependencias estáticas permitidas. Si TeaVM resulta seleccionado, preparar compilador y classlibs una vez por sesión cuando sea seguro; ejecutar módulo nuevo en Worker separado, sin mantener objetos de la ejecución anterior. Si CheerpJ, crear instancia aislada y controlar VFS; no asumir que una segunda llamada a `main` reinicia estado estático. Eliminar Workers y URLs de objetos al cerrar/cancelar; recrear Worker tras error fatal o timeout. No aceptar runs simultáneos en el mismo contexto.

Un watchdog externo al Worker de cómputo controla el límite; ante bucle infinito o inundación de salida, termina el Worker. Cancelar compilación también, no solo ejecución. Limitar el número de mensajes y bytes de salida en el origen de emisión y host para evitar acumulación; comunicar truncamiento. Si no se logra interrumpir sin bloquear la UI, la familia no se integra. Los límites son del adaptador, no propiedades del lenguaje.

### 6.3. Sugerencias y navegación por errores

Primera entrega: completado sintáctico contextual de Java, palabras clave y snippets de `main`, `if`, `for`, `try`; catálogo de APIs curado y versionado de las fichas publicadas, con imports explícitos y explicación de que no es resolución de tipos. No anunciar un LSP completo; el roadmap de `teavm-javac` identifica análisis AST/atribución y autocompletado semántico como áreas futuras [R01]. Verificar disponibilidad y versión de la extensión Java de CodeMirror en el proyecto; reutilizar el mecanismo de perfiles actual.

Pruebas: escribir `pub` y aceptar `public` sin duplicar prefijo; completar `System.out.pr` por catálogo estático solo en contexto apropiado; insertar snippet conservando cursor/tab stops; no sugerir APIs Java 25 en perfil 21; evitar sugerencias dentro de comentarios/cadenas cuando el parser lo permita. Si se ofrece completado de símbolos locales, demostrar alcance, sombreado y posición de inserción; si no, no presentarlo como semántico. Normalizar diagnósticos 1-based del compilador a posiciones del documento, con fixtures CRLF, Unicode y múltiples archivos; sin inventar rangos cuando el motor no los proporciona.

### 6.4. UX, regresiones y accesibilidad

Editor y dependencias se cargan bajo demanda; abrir una ficha de Java sin práctica no debe descargar runtime. Carga, fallo de carga y reintento conservan foco y borrador. Botones accesibles con teclado, anuncio de estado sin leer cada chunk de stdout, contraste y salida copiable. Probar escritorio 1280 px, tablet 768 px, móvil 360 px y rotación; sin desbordamiento horizontal del panel, permitir scroll de código y salida independientes. Verificar teclado virtual y navegación por tabulación. Pruebas de cambio de perfil Java↔Rust/SQL: preservar identidad y borradores existentes, no reutilizar motor ni datasets incompatibles, mantener favoritos/recientes. La integración debe pasar typecheck, build, tests existentes y prueba de ruta directa en deploy preview.

## 7. Secuencia de entregas y TDD

Cada punto es autónomo y revisable. Ninguno se implementa automáticamente por aprobar este documento; ejecutar solo el punto solicitado. Los números 5 y 6 corresponden a viabilidad e integración del motor. El contenido puede continuar en paralelo como documentación local aun si el motor queda bloqueado.

| Punto | Entregable y alcance | Dependencias | Prueba roja funcional | Cierre / evidencia verde |
| --- | --- | --- | --- | --- |
| 1 | Fijar inventario, árbol, claves, contrato y muestra `specs/java.md` | Revisión de SDD y parser real | Test parsea muestra y exige grupo, Definición primera, ruta de `equals` y campos editoriales; falla al no existir | Parser real genera fichas esperadas; validación de claves, conteo acordado, enlaces y ejemplo; guardar prueba y salida. |
| 2 | Bloque A: introducción, sintaxis, tipos, operadores, consola, condicionales, bucles, arrays, métodos, cadenas; navegación | 1 | Rutas/fichas faltantes; casos de `3/2`, cortocircuito, `equals`, límites y búsqueda por alias no pasan | Compilar todos los ejemplos locales, negativos separados; búsqueda `==`, ruta directa, menú, favoritos y recientes; build. |
| 3 | Bloque B: POO, herencia, igualdad, generics, colecciones, excepciones | 2 | Falta de fichas; pruebas de override, igualdad/hash, `List`, excepción checked y recursos | Ejemplos y variantes reproducibles con JDK 21; pruebas de error y rutas; fuente original revisada. |
| 4 | Bloque C: lambdas, streams, APIs, archivos, paquetes/módulos y pruebas | 3 | Pipeline, fechas, archivo UTF-8, clases en paquete, acceso modular o test negativo no cumplen fixture | Resultados fijados; comando local por ejemplo; test de cierre de recursos, JUnit mínimo verificado o bloqueo documentado; semilla validada. |
| 5 | Spike de compilación y ejecución cliente, elección de motor, licencias y hosting | 1; no bloquea 2–4 | Harness exige `5`, edición `10`, diagnóstico y offline; motor ausente o resultado fijo falla | Acta con pruebas §5.4, métricas, versiones, licencias y decisión por motor; no integrar si falla. |
| 6 | Adaptador, panel contextual, Worker, persistencia, seguridad y primer ejemplo integrado | 2 y 5 viable | Prueba UI de editar/ejecutar recibe salida nueva; stale output, cancelación, borrador y mensajes ajenos fallan en implementación ausente | Ejecución real, evidencia de revisión, error y recuperación; ruta directa, cambio de perfil, foco, tamaños, red, build/typecheck. Solo habilitar ejemplos mínimos probados. |
| 7 | Ampliar cobertura integrada de A y B, uno o varios ejemplos por familia | 3 y 6 | Matriz de familias ejecuta casos positivos/negativos y descubre ejemplos no soportados | Registrar estados individuales; `Scanner`, stdin, args, records, switch y colecciones solo habilitados tras pasar; alternativa local para los demás. |
| 8 | Bloque D1: concurrencia, JVM, anotaciones/reflection | 3 y 4 | Faltan fichas y fixtures de sincronización, reflexión o diagnóstico | JDK 21 nativo, invariantes reproducibles, límites para ejemplos peligrosos; sin habilitar automáticamente hilos web. |
| 9 | Bloque D2: Maven, JDBC y web | 4 y 8 | `mvn test`, consulta con parámetros, rollback o HTTP controlado no pasan | Fijar versiones y entregar proyectos completos; pruebas locales e integración de servidor; comandos exactos, no requerir servicios en AllDoc. |
| 10 | Ejercicio integrador y dataset; variantes imperativa/funcional | 4 y 9 para extensiones; núcleo no necesita 9 | Semilla produce totales incorrectos o muta tras input inválido | Reportes, importación/exportación, validación, pruebas, JAR; extensiones JDBC/web independientes y verificadas. |
| 11 | Ampliar práctica integrada de C y proyecto (si procede) | 4, 6, 7, 10 | Cambiar dataset o fuente no cambia resultado; fuga de archivos entre runs | Datos reflejan revisión real, reset, VFS aislado, varios archivos, streams y APIs por familia. Si no pasan, se mantienen locales. |
| 12 | Bloque E y cierre de publicación | 2–4, 8–10; 6–7 y 11 solo si motor viable | Variantes 25 sin etiqueta, rutas duplicadas o perfiles incompatibles pasan indebidamente | JDK 25 para variantes que lo requieren; auditoría de referencias, licencias, rutas/alias, contenido, accesibilidad y regresiones. Cierre con inventario real de cobertura. |

### 7.1. Reglas de verificación y evidencia

1. Antes de código, escribir prueba con requisito y fixture concreto. Registrar rojo debido al comportamiento faltante, no por falta de red, dependencias o error del runner. Si falla la infraestructura, documentar bloqueo y resolver sin cambiar el requisito.
2. Aplicar cambio mínimo para verde y refactor sin quitar aserciones ni sustituir motor real por stub en pruebas de aceptación. Mocks solo para unit tests de UI/protocolo, complementados por navegador real.
3. Evidencia por punto en `verification/java-point-N.md` (nombre propuesto acorde al ejemplo Rust de la guía): fecha, commit, entorno, JDK/compilador/motor, comandos reales, stdout/stderr, códigos de salida, test rojo/verde, ruta/archivos y limitaciones. Registrar tests omitidos y razón. Una salida esperada no cuenta como ejecución observada.
4. Suites transversales: unicidad de claves y títulos, primera ficha, campos obligatorios, sintaxis MDX/Markdown, resolución de enlaces y rutas; snapshots deterministas de ejemplos, pruebas de compatibilidad por `--release`, negativos que no se ejecutan si no compilan, versión de runtime y API; prueba de UI y aislamiento en navegadores acreditados, regresiones SQL/Rust, typecheck/build del proyecto.
5. Inventario de ejemplos: `exampleId`, `minJava`, versión de referencia, archivos, `mainClass`, datos, deps, perfil (`local` o perfil web acreditado), expectativas por fase, estado de verificación y referencia de evidencia. Coverage se asigna a ejemplo y versión, no solo ficha. No publicar «100 %» sin denominador y pruebas reales.

### 7.2. Casos mínimos de regresión del lenguaje

| Caso | Resultado de referencia (pendiente salvo §8.4) |
| --- | --- |
| `3 / 2`, `3 / 2.0`, `Integer.MAX_VALUE + 1` | 1, 1.5, -2147483648 respectivamente. |
| `false && (1 / d > 0)` con `int d=0` | false sin ArithmeticException (cortocircuito). |
| Variable local usada sin inicializar | Error de compilación; diferenciar de campos con valores por defecto. |
| Paso por valor de referencia | Modificar objeto compartido se observa; reasignar parámetro no reasigna variable del llamador. |
| `new String` de mismo contenido | `==` false, `equals` true (verificado local). |
| Overload y override | Sobrecarga seleccionada según tipos de compilación; override resuelto dinámicamente para método de instancia. |
| `List<Integer>` asignado a `List<Number>` | Error de tipos por invarianza. |
| `List.of(1,2).add(3)` | UnsupportedOperationException. |
| `try` con recurso y excepción | Cierre observable, excepción primaria preservada y suprimida cuando corresponda. |
| `Stream` reutilizado tras terminal | IllegalStateException en el caso concreto comprobado; no enseñar reutilización. |
| BigDecimal de texto `0.1` y `0.2` | Suma 0.3 con representación exacta; distinguir `equals`/`compareTo` de escalas. |
| `switch` exhaustivo sobre tipos sellados | Compila en 21, caso incompleto controlado no compila; comprobar con JDK. |
| Clase en paquete, import y error de acceso | Salida correcta o diagnóstico con archivo/línea; no mezclar classpath/module path. |
| Fecha fija `2024-02-29` y plusDays(1) | 2024-03-01. |
| Concurrencia: contador protegido y join | Conteo esperado; no exigir orden de scheduling. |
| Código `int total = "3";` | Diagnóstico de incompatibilidad String/int (verificado local). |

## 8. Decisiones pendientes y referencias

### 8.1. Decisiones abiertas

| Decisión / riesgo | Evidencia para resolver | Impacto |
| --- | --- | --- |
| Confirmar 21 base y 25 como variante | Aprobación editorial, compiladores disponibles y pruebas de compatibilidad | 1, 2, 12; no obliga a rehacer árbol. |
| Identidad y schema de `specs/java.md`, catálogo y práctica existentes | Inspeccionar repo, parser, SDD SQL/Rust y contrato de práctica | 1, 2, 6; adaptar rutas/metadatos propuestos. |
| ¿TeaVM-javac cubre suficiente Java? | Spike con archivos, diagnóstico, versiones, APIs y offline | 5–7, 11; si no, CheerpJ o local. |
| ¿Es viable autohospedar CheerpJ? | Licencia y build autorizados, CSP y red probadas | 5–6; no comprar ni contratar sin autorización. |
| Tamaño/carga/memoria móvil y compatibilidad de navegadores | Inventario, mediciones y pruebas de §5.4–5.5 | 5–6; limitar plataforma o mantener local. |
| stdin, stderr, VFS, multifichero y módulos | Ensayos específicos del motor y UI | 7, 11; acciones independientes por ejemplo. |
| Selección de versiones de Maven/JUnit/driver/servidor | Proyectos completos, dependencias fijadas y pruebas ejecutadas | 4, 9, 10; no bloquea A/B. |
| Identidad de Maven/JDBC y otros temas ya publicados | Consultar catálogo AllDoc y acordar reutilización | 1, 9, 12; evitar duplicación de fichas/favoritos. |
| Licencias de fuentes y artefactos | Revisión por recurso, avisos y autorización si se requiere | Antes de publicar material de terceros o runtime. |

No hay preguntas que impidan revisar el SDD: las decisiones de versión, alcance y motor son propuestas. Para implementar el punto 1 será necesario disponer del repositorio y confirmar el contrato real del generador. Para el punto 5 será necesario ejecutar un prototipo en navegadores y disponer legalmente de los artefactos. No se tiene esa evidencia en esta entrega.

### 8.2. Fuentes principales adjuntas

| ID | Referencia | Decisión sustentada |
| --- | --- | --- |
| A01 | Julián Camilo Tuta Diaz, *Iniciando en Java: programación para todos*, Colombia Programa, 2025; `java-iniciando-programacion.pdf`, pp. 3–5 PDF. | Secuencia y práctica; corregir terminología contra JLS. |
| A02 | Nacho Cabanes, *Introducción a Java*, v0.40, julio 2015; `introduccion-a-java-nacho-cabanes.pdf`, índice pp. 2–4. | Fundamentos, consola, cadenas, métodos, POO, archivos. |
| A03 | Miguel Toro Bonilla, *Fundamentos de programación: Java*, Universidad de Sevilla, 2022; `fundamentos-de-programacion-java-toro.pdf`, índice pp. 9–12; [DOI](https://doi.org/10.12795/9788447223596). | Tipos, POO, colecciones, igualdad, programación funcional y ejercicios de datos. |
| A04 | Erick Camacho, *Tutorial Introducción a Maven 3*, javaHispano; `tutorial-introduccion-a-maven-3.pdf`, índice p. 1 y pp. 2–5. | Proyecto, POM, ciclo de vida y dependencias. |
| A05 | Abraham Otero, *Tutorial básico de Java EE*, 2010; `tutorial-basico-de-java-ee.pdf`, índice pp. 3–7. | Contenedor, servlets, sesiones, JDBC, JSP y MVC. |
| A06 | Pablo Reyes Almagro, *Preparando OCJP 1.6*, enero 2012; `preparando-javasun-6-ocpjp6.pdf`, índice pp. 2–3. | Casos de reglas y diagnóstico para Java histórico. |
| A07 | @picodotdev, *PlugIn Tapestry*, 2019, ed. 1.4.2, Tapestry 5.4; `plugin-apache-tapestry-desarrollo-de-aplicaciones-y-paginas-web.pdf`, prefacio pp. 3–4 e índice. | Separar framework, pruebas y arquitectura web. |
| A08 | David Pérez Cabrera, *Desarrollando con Java 8: Poker*, v1.0.1, mayo 2016; `desarrollando-con-java-8-poker.pdf`, índice p. 3 y pp. 4–7. | Diseño incremental, lambdas, interfaces y concurrencia. |
| A09 | Francisco Manuel Pérez Montes, *Ejercicios de programación en Java*, 2011; `java-ejercicios-programacion.pdf`, índice y pp. 1–5. | Ejercicios propios con progresión de control, arrays y métodos. |
| A10 | Rafael Llobet Azpitarte et al., *Introducción a la programación orientada a objetos con Java*, UPV, marzo 2009, rev. 1.0.1; `java-introduccion-poo.pdf`, índice general, caps. 1–4. | POO, clases, herencia, polimorfismo y paquetes. |
| A11 | Manuel Jesús Abanto Morales et al., *Java básico para aprendices*, EIDEC, 2021, vol. 1; `java-basico-aprendices.pdf`, índice pp. 12–15; [DOI](https://doi.org/10.34893/hf6e-nj87). | Prerrequisitos, sintaxis, clases, interfaces, excepciones. |
| A12 | Jorge A. López Vargas, *Java: apuntes básicos*, septiembre 2021; `java-apuntes-basicos.pdf`, índice pp. 3–5 y pp. 6–9. | Sintaxis, ejemplos modernos, CLI/JShell, text blocks y archivos. |
| A13 | `fuentes-para-hacer-crawl-y-scrap.txt`, [SlideShare Java fundamentos](https://www.slideshare.net/slideshow/java-fundamentos/23333338). | URL no accesible al consultar; no usada como evidencia. |

Guía interna: `guia-sdd-lenguajes.md`, secciones 1–8; referencias internas no disponibles en el material inspeccionado: `sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`, `verification/rust-point-6.md`. Se conservan sus descripciones en la guía, no se presupone el contenido de esos archivos.

### 8.3. Documentación oficial y de proveedores

Consultas realizadas el 2026-11-29. Los enlaces normativos deben revisarse junto a la versión efectiva de los ejemplos; no utilizar páginas de documentación cambiante para fijar versiones de artefactos sin un commit/release.

| ID | Fuente | Uso |
| --- | --- | --- |
| O01 | [Java Language Specification, SE 21](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) | Sintaxis y semántica. Caps. 3–5 tipos, 7–10 paquetes/clases/interfaces/arrays, 11 excepciones, 14–15 sentencias/expresiones, 17 threads. |
| O02 | [Java Virtual Machine Specification, SE 21](https://docs.oracle.com/javase/specs/jvms/se21/html/index.html) | Bytecode, carga, memoria abstracta y ejecución. |
| O03 | [API Specification, Java SE/JDK 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html) | Contratos de `String`, `Object`, colecciones, streams, fechas, E/S, concurrencia y JDBC. |
| O04 | [`javac` 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html), [`java` 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) | Compilación, `--release`, classpath y lanzamiento fuente. |
| O05 | [Java language changes through SE 21](https://docs.oracle.com/en/java/javase/21/language/java-language-changes-release.html), [changes through SE 25](https://docs.oracle.com/en/java/javase/25/language/java-language-changes-release.html) | Mínimos de versión y distinción preview/final. |
| O06 | [JLS SE 25](https://docs.oracle.com/javase/specs/jls/se25/html/), [JDK 25 migration guide](https://docs.oracle.com/en/java/javase/25/migrate/significant-changes-jdk-25.html) | Variantes 25 y migración. |
| O07 | [Apache Maven getting started](https://maven.apache.org/guides/getting-started/index.html), [Maven in 5 minutes](https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html) | POM, layout, lifecycle, release y plugins. |
| O08 | [JUnit User Guide](https://junit.org/junit5/docs/current/user-guide/) (referencia para consultar y fijar versión al implementar) | JUnit Jupiter, test y pruebas parametrizadas; aún no se ha verificado una versión concreta. |
| O09 | [Jakarta EE Platform specifications](https://jakarta.ee/specifications/platform/), [Web Profile 11](https://jakarta.ee/specifications/webprofile/11/), [Jakarta EE beginner guide](https://jakarta.ee/learn/starter-guides/a-comprehensive-beginners-guide-to-the-get-started/) | Diferenciar SE/EE, namespace moderno, perfil y contenedor. |
| R01 | [teavm-javac README/API](https://github.com/konsoletyper/teavm-javac), [playground](https://teavm.org/playground.html) | Compilación cliente, classlibs, Worker, diagnósticos, licencia y código editable. |
| R02 | [TeaVM 0.13.0 release](https://github.com/konsoletyper/teavm/releases), [TeaVM overview](https://www.teavm.org/docs/intro/overview.html) | Compilación AOT y soporte declarado de versiones. |
| R03 | [TeaVM class library](https://teavm.org/docs/runtime/java-classes.html) | Cobertura parcial de biblioteca estándar y límites. |
| R04 | [CheerpJ 5.0 release](https://labs.leaningtech.com/blog/cheerpj-5.0), [architecture](https://cheerpj.com/docs/explanation/architecture), [compatibility](https://cheerpj.com/compatibility/) | Soporte declarado de JDK 21, javac cliente, runtime y limitaciones. |
| R05 | [CheerpJ licensing](https://cheerpj.com/docs/licensing) | Community, evaluación, autohospedaje y requisitos de distribución. |
| R06 | [CheerpJ run Java app](https://cheerpj.com/docs/getting-started/Java-app), [filesystem](https://cheerpj.com/docs/guides/filesystem), [API reference](https://cheerpj.com/docs/reference) | Clase principal, VFS, API de ejecución y preparación. |
| R07 | [Doppio repository](https://github.com/plasma-umass/doppio) | Antecedente de JVM cliente con Java 8, licencia del proyecto. |
| R08 | [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [Static Assets](https://developers.cloudflare.com/workers/static-assets/) | Límite de archivo y despliegue estático sin servidor Java. |

Se intentó consultar adicionalmente las páginas `openjdk.org/projects/jdk/21/` y `/25/`, pero devolvieron 403. Se contrastó la sintaxis/versiones con JLS y documentación de Oracle accesibles. No se afirma haber revisado exhaustivamente cada capítulo de los doce PDF: se utilizaron sus índices y pasajes relevantes para diseñar el temario, no como prueba de todas las reglas.

### 8.4. Evidencia real obtenida durante la redacción

Entorno local aislado Linux x86_64; OpenJDK y `javac` **21.0.12.1**, build Debian `21.0.12.1+1-1-deb13u1-Debian` (salida de `java -version` y `javac -version`). No es evidencia de navegador ni del repositorio de AllDoc.

| Prueba | Comando real | Resultado observado |
| --- | --- | --- |
| Ficha `cadenas/equals` (§3.2) | `javac --release 21 -encoding UTF-8 Main.java && java Main` | `false`, `true`, compilación y ejecución exitosas. |
| Error intencional: `int total = "3";` en línea 3 de `ErrorTipo.java` | `LC_ALL=C javac --release 21 -XDrawDiagnostics ErrorTipo.java` | Exit 1, diagnóstico reproducido abajo. |
| Semilla inicial de inventario (§4.2) con `record Producto`, `List.of`, streams y `Comparator` | `javac --release 21 Inventario.java && java Inventario` | `14000`, `[P2]`, `[P3, P4, P1, P5]`. |

Diagnóstico observado:

```text
ErrorTipo.java:3:21: compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.lang.String, int)
1 error
```

Corrección: usar `int total = 3;` o conversión explícita de texto mediante `Integer.parseInt("3")` si representa un dato textual. El código de diagnóstico mostrado se obtuvo con `-XDrawDiagnostics`; no exigir idéntico mensaje en otros compiladores o configuraciones de idioma.

Fuente mínima del smoke test de inventario, para reproducir las tres observaciones:

```java
import java.util.*;

public class Inventario {
    record Producto(String id, String categoria, int precioCentavos, int stock) {}

    public static void main(String[] args) {
        var productos = List.of(
            new Producto("P1", "papeleria", 1250, 4),
            new Producto("P2", "papeleria", 500, 0),
            new Producto("P3", "tecnologia", 3000, 2),
            new Producto("P4", "tecnologia", 3000, 1),
            new Producto("P5", "hogar", 0, 3)
        );
        long valor = productos.stream()
            .mapToLong(p -> (long) p.precioCentavos() * p.stock()).sum();
        System.out.println(valor);
        System.out.println(productos.stream().filter(p -> p.stock() == 0)
            .map(Producto::id).toList());
        System.out.println(productos.stream().filter(p -> p.stock() > 0)
            .sorted(Comparator.comparingInt(Producto::precioCentavos).reversed()
                .thenComparing(Producto::id))
            .map(Producto::id).toList());
    }
}
```

Este smoke test no implementa movimientos, CSV ni reglas de dominio completas; los demás resultados de §4.2 siguen siendo referencia, no observaciones. Tampoco se han ejecutado Maven/JUnit, proyecto Jakarta, pruebas del generador, build de AllDoc ni pruebas de navegador. La primera entrega de implementación deberá registrar rojo/verde en el repositorio; las tres comprobaciones locales anteriores son validación editorial puntual, no cierre de ningún punto TDD.

**Criterio final del SDD:** el alcance se considera listo para revisión con este árbol, contrato, propuesta de motor y secuencia de entregas. La aprobación de contenido no activa práctica integrada; esta depende del punto 5 y de la matriz de cobertura acreditada en los puntos 6, 7 y 11.
