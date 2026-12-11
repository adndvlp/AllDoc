# AllDoc — SDD de C#

**Estado:** propuesta para revisión, no implementación.  
**Fecha de referencia:** 29 de noviembre de 2026.  
**Identificador:** `csharp` · **Fuente de contenido:** `specs/csharp.md` · **Perfil de práctica propuesto:** `csharp`.

## 1. Punto de partida y alcance

C# (C Sharp) es un lenguaje de tipado estático de la plataforma .NET, con programación imperativa, orientada a objetos, genérica y funcional. AllDoc debe permitir consultar rápidamente su sintaxis, entender sus reglas de tipos y resolver problemas con ejemplos editables o reproducibles localmente. No se requiere otro lenguaje previo; sí saber utilizar un editor y, para las prácticas locales, una terminal. Los proyectos web requieren fundamentos de HTTP, HTML y SQL cuando corresponda.

### Base técnica

| Componente | Decisión propuesta y alcance |
| --- | --- |
| Lenguaje | C# 14, con `<LangVersion>14.0</LangVersion>`; ejemplos modernos y equivalentes clásicos cuando aporten comprensión. |
| SDK y destino | .NET 10 LTS, `net10.0`, último parche estable aprobado al implementar; fijar versión exacta del SDK en `global.json`. |
| Compilador | Roslyn; el SDK lo usa localmente. En navegador se propone integrar las APIs de compilación de Roslyn y no portar el CLI completo. |
| Runtime | .NET nativo para CLI, servidor y proyectos; runtime .NET para `browser-wasm` (Mono) como candidato de práctica. Compilar C# produce IL y metadatos; la ejecución y disponibilidad de APIs dependen del runtime. |
| Bibliotecas | BCL de .NET 10. ASP.NET Core, EF Core, xUnit y paquetes NuGet se identifican como bibliotecas/frameworks separados, no sintaxis. |
| Configuración común | `Nullable=enable`, `ImplicitUsings=disable` para que los imports sean visibles, `AllowUnsafeBlocks=false` salvo ejemplos locales específicos; cultura y reloj controlados cuando importen. |

**Hecho documentado:** `net10.0` se corresponde con C# 14; `net11.0` con C# 15. .NET 10 LTS tiene soporte hasta noviembre de 2028; .NET 11 STS ya se publicó en noviembre de 2026. La elección de LTS no pretende representar la última versión del lenguaje. [F05] [F06] [F07]

**Compatibilidad:** señalar la versión mínima relevante de cada variante (por ejemplo, `async/await` C# 5, nullable reference types C# 8, records y top-level statements C# 9, global using y file-scoped namespace C# 10, `required` y raw strings C# 11, collection expressions y primary constructors C# 12, `params` collections C# 13, extension blocks y `field` C# 14). No combinar un `LangVersion` nuevo con un TFM antiguo sin verificar soporte. C# 15 se reserva a fichas versionadas en el último bloque; las características preview quedan fuera del contrato estable. [F05] [F07]

### Inventario de las fuentes y destino editorial

| Material revisado | Versión y aportación | Destino en AllDoc |
| --- | --- | --- |
| `fuentes-para-hacer-crawl-y-scrap.txt` | Cuatro enlaces adjuntos, todos consultados. | F01–F04. |
| Microsoft Learn: guía y referencia de C# | Documentación evolutiva; base normativa mediante especificación y especificaciones de características. | Todos los grupos del lenguaje, en especial tipos, sintaxis, genéricos, patrones, LINQ, asincronía y características avanzadas. [F01] [F05] |
| C# Ya, índices 1–104 (seis páginas) | Sin edición de C# explícita en el índice. Progresión desde cero y ejercicios. | Conservar progresión, convertir ejercicios en fichas cortas; modernizar SDK y sintaxis con referencia oficial. [F02] |
| *El pequeño libro de ASP.NET Core*, Nate Barbettini | PDF adjunto, versión 1.1.1 (2018-06-11), ASP.NET Core 2.0; CC BY 4.0, pp. 4 y 136. | Proyecto de tareas, CLI, clases, interfaces, LINQ, asincronía, NuGet, MVC, DI, EF Core, Identity, pruebas y despliegue. [F08] |
| Arquitectura N-Capas DDD .NET 4.0 | Artículo de César de la Torre, 2010, nota de actualización de 2017. No se ha recuperado el libro completo; tecnologías históricas EF 4, Unity, WCF y PEX. | Conservar separación de responsabilidades y conceptos de dominio; no reproducir stack histórico. [F03] |
| Arquitectura de microservicios .NET | Edición v7.0, ASP.NET Core 7.0; aplicación eShopOnContainers como referencia descrita en la introducción. | Arquitectura, límites de servicio, contenedores, mensajería; ejemplos nuevos y locales, no clon de la aplicación. [F04] |

Correspondencia específica de C# Ya:

- Lecciones 1–11: introducción, consola, errores, condiciones y ciclos → fundamentos, tipos, operadores y control.
- 12–30: cadenas, clases, métodos, arrays y matrices → cadenas, métodos, arrays, clases, herencia. Sustituir vectores paralelos como modelo por colecciones de objetos después de enseñar el concepto; conservar el ejercicio comparativo.
- 31–40: controles y eventos de Windows Forms → plataforma Windows, no práctica web.
- 41–55: estructuras enlazadas, pilas, colas, recursión y árboles → colecciones y algoritmos; diferenciar implementación didáctica de tipos BCL.
- 56–74: tipos, `var`, `this`, `foreach`, `switch`, parámetros, sobrecarga, estáticos, enum, operadores e indexadores → anticipar prerrequisitos en grupos correspondientes.
- 75–84: SQL Server, SSMS, conexiones y CRUD parametrizado → acceso a datos ADO.NET, referenciar el catálogo SQL sin duplicar sintaxis SQL.
- 85–104: propiedades, inicializadores, genéricos, colecciones, delegados, lambdas, extensiones, strings y excepciones → redistribuir en grupos del mismo concepto.

Correspondencia del PDF (páginas impresas): pp. 11–21 → CLI y proyectos; 22–48 → MVC y modelos/servicios; 49–51 → NuGet; 52–65 y 66–79 → EF Core y CRUD; 80–104 → seguridad; 105–119 → pruebas; 120–132 → despliegue. El flujo de tareas del libro inspira el ejercicio integrador, no su código literal. Se deben corregir las diferencias de época: `netcoreapp2.0`, `Startup` y plantillas antiguas frente al hosting moderno, nullable reference types (la afirmación de p. 28 no basta con C# 14), `await` en `Main` (p. 100), sintaxis de comandos, imágenes Docker antiguas, credenciales de prueba incrustadas y uso de EF InMemory como sustituto de un motor relacional. Para el proyecto moderno se verificará cada API contra documentación de .NET 10. [F08] [F09] [F14]

### Límites y prioridades

- Bloque A: fundamentos, sintaxis, datos, control, métodos y arrays; primera publicación útil con ejemplos de consola locales.
- B: tipos definidos por el usuario, POO y genéricos, colecciones y algoritmos.
- C: programación funcional, LINQ, errores, BCL y asincronía, incluidas diferencias de plataforma.
- D: proyectos, pruebas y conceptos avanzados del lenguaje y runtime.
- E: aplicaciones .NET, web, datos, escritorio, despliegue y arquitectura, con enlaces a áreas de herramientas/frameworks; fuera de práctica integrada inicial.
- F: novedades posteriores a la base LTS. C# 15 con .NET 11 como complemento local independiente; no activar preview.

No se incluyen cursos completos de Unity, MAUI, WPF, microservicios distribuidos de producción, administración de SQL Server ni un IDE completo en navegador. Se documentan sus fronteras cuando aparezcan en las fuentes. Si AllDoc dispone de una sección propia para ASP.NET Core, EF Core, Docker o arquitectura, las fichas de E serán entradas/enlaces a un contenido canónico, evitando duplicaciones.

## 2. Temario y dependencias

Árbol propuesto en orden pedagógico. Cada entrada tiene el formato `Título — clave`. Los códigos A–F corresponden a bloques, no a títulos visibles. Cada grupo contiene primero `Definición — definicion`. Las claves de ficha son relativas al grupo; identidad global `csharp/<grupo>/<ficha>`. Las fuentes indican el fundamento temático, no que todas las fichas estén ya redactadas. Cada variante se coloca junto a la regla que modifica.

### Fundamentos — `fundamentos`

**Bloque:** A. **Prerrequisitos:** Ninguno. **Fuentes:** F01, F02, F08.

- Definición — `definicion`
- C# y .NET — `csharp-y-dotnet`
- SDK y primer programa — `sdk-y-primer-programa`
- Main y top-level statements — `punto-de-entrada`
- Comentarios — `comentarios`
- Identificadores y palabras clave — `identificadores`
- Console.WriteLine y Write — `salida-consola`
- Console.ReadLine y argumentos — `entrada-consola`
- Errores de compilación y lógica — `errores`

### Tipos y variables — `tipos-y-variables`

**Bloque:** A. **Prerrequisitos:** fundamentos. **Fuentes:** F01, F02, F05.

- Definición — `definicion`
- Declaración y asignación — `variables`
- Tipos de valor y referencia — `valor-y-referencia`
- Enteros — `enteros`
- float y double — `punto-flotante`
- decimal — `decimal`
- bool — `bool`
- char y Unicode — `char`
- string — `string`
- object — `object`
- var — `var`
- const y readonly — `const-y-readonly`
- default — `default`
- Conversiones implícitas y explícitas — `conversiones`
- Parse y TryParse — `parse-y-tryparse`
- Boxing y unboxing — `boxing`
- Nullable de valor — `nullable-valor`
- Referencias anulables — `nullable-referencia`
- dynamic — `dynamic`

### Operadores — `operadores`

**Bloque:** A. **Prerrequisitos:** tipos-y-variables. **Fuentes:** F01, F02, F05.

- Definición — `definicion`
- Aritméticos — `aritmeticos`
- División entera y resto — `division-y-resto`
- Asignación y asignación compuesta — `asignacion`
- Incremento y decremento — `incremento`
- Comparación e igualdad — `comparacion`
- Lógicos y cortocircuito — `logicos`
- Bits y desplazamientos — `bits`
- Operador condicional — `condicional`
- Coalescencia y acceso condicional a null — `operadores-null`
- Precedencia y asociatividad — `precedencia`
- checked y unchecked — `overflow`
- is y as — `operadores-tipo`

### Cadenas — `cadenas`

**Bloque:** A. **Prerrequisitos:** tipos-y-variables. **Fuentes:** F01, F02.

- Definición — `definicion`
- Literales y escape — `literales`
- Verbatim y raw strings — `literales-multilinea`
- Interpolación — `interpolacion`
- Longitud e índices — `longitud-e-indices`
- Substring y rangos — `substring`
- Contains, StartsWith y EndsWith — `buscar`
- IndexOf — `index-of`
- Replace — `replace`
- Split y Join — `split-y-join`
- Trim y espacios — `trim`
- Comparación ordinal y cultural — `comparacion`
- Formato de valores — `formato`
- StringBuilder — `string-builder`

### Control de flujo — `control-de-flujo`

**Bloque:** A. **Prerrequisitos:** operadores. **Fuentes:** F01, F02.

- Definición — `definicion`
- if y else — `if-else`
- switch — `switch`
- while — `while`
- do while — `do-while`
- for — `for`
- foreach — `foreach`
- break y continue — `break-continue`
- return y goto — `transferencia`

### Métodos — `metodos`

**Bloque:** A. **Prerrequisitos:** control-de-flujo. **Fuentes:** F01, F02.

- Definición — `definicion`
- Firma y retorno — `firma`
- Parámetros por valor — `parametros-valor`
- ref, out e in — `parametros-referencia`
- params — `params`
- Parámetros opcionales y nombrados — `parametros-opcionales`
- Sobrecarga — `sobrecarga`
- Métodos estáticos — `static`
- Funciones locales — `funciones-locales`
- Miembros con cuerpo de expresión — `expression-body`
- Recursividad — `recursividad`

### Arrays y tuplas — `arrays-y-tuplas`

**Bloque:** A. **Prerrequisitos:** metodos. **Fuentes:** F01, F02.

- Definición — `definicion`
- Array unidimensional — `array`
- Length y recorrido — `recorrido`
- Array multidimensional — `matrices`
- Array dentado — `jagged-array`
- Índices y rangos — `index-range`
- Array.Sort y Array.Reverse — `ordenar`
- Copia y redimensionamiento — `copia`
- Collection expressions — `collection-expressions`
- ValueTuple y deconstrucción — `tuplas`

### Clases y objetos — `clases-y-objetos`

**Bloque:** B. **Prerrequisitos:** metodos, arrays-y-tuplas. **Fuentes:** F01, F02, F08.

- Definición — `definicion`
- class y new — `class`
- Campos — `campos`
- Propiedades y accesores — `propiedades`
- Constructores — `constructores`
- this — `this`
- Inicializadores de objetos — `inicializadores`
- Encapsulación y accesibilidad — `accesibilidad`
- Miembros y clases static — `static`
- init y required — `init-required`
- Indexadores — `indexadores`
- Sobrecarga de operadores — `sobrecarga-operadores`
- partial — `partial`
- Primary constructors — `primary-constructors`
- Igualdad e identidad — `igualdad`
- field y propiedades — `field`

### Herencia e interfaces — `herencia-e-interfaces`

**Bloque:** B. **Prerrequisitos:** clases-y-objetos. **Fuentes:** F01, F02, F08.

- Definición — `definicion`
- Herencia y base — `herencia`
- Orden de constructores — `constructores-base`
- virtual y override — `virtual-override`
- abstract — `abstract`
- sealed — `sealed`
- new y ocultación — `ocultacion`
- Polimorfismo — `polimorfismo`
- interface — `interface`
- Implementación explícita — `implementacion-explicita`
- Miembros predeterminados — `default-interface`
- Composición e inyección por constructor — `composicion`

### Struct, enum y records — `tipos-definidos`

**Bloque:** B. **Prerrequisitos:** clases-y-objetos, herencia-e-interfaces. **Fuentes:** F01, F02, F05.

- Definición — `definicion`
- struct — `struct`
- readonly struct — `readonly-struct`
- enum y Flags — `enum`
- record class — `record-class`
- record struct — `record-struct`
- with y copia no profunda — `with`
- Igualdad estructural — `igualdad`

### Genéricos — `genericos`

**Bloque:** B. **Prerrequisitos:** herencia-e-interfaces, tipos-definidos. **Fuentes:** F01, F02.

- Definición — `definicion`
- Tipos genéricos — `tipos-genericos`
- Métodos genéricos — `metodos-genericos`
- Restricciones where — `restricciones`
- Covarianza y contravarianza — `varianza`
- static abstract y matemática genérica — `matematica-generica`

### Colecciones — `colecciones`

**Bloque:** B. **Prerrequisitos:** genericos, arrays-y-tuplas. **Fuentes:** F01, F02.

- Definición — `definicion`
- IEnumerable e IEnumerator — `ienumerable`
- List<T> — `list`
- Dictionary<TKey,TValue> — `dictionary`
- HashSet<T> — `hashset`
- Queue<T> — `queue`
- Stack<T> — `stack`
- LinkedList<T> — `linked-list`
- SortedDictionary y SortedSet — `ordenadas`
- IReadOnlyCollection y solo lectura — `solo-lectura`
- Igualdad y comparadores — `comparadores`
- Colecciones inmutables — `inmutables`

### Estructuras y algoritmos — `algoritmos`

**Bloque:** B. **Prerrequisitos:** colecciones, metodos. **Fuentes:** F02.

- Definición — `definicion`
- Búsqueda lineal y binaria — `busqueda`
- Ordenamiento — `ordenamiento`
- Vectores paralelos y objetos — `vectores-paralelos`
- Lista enlazada manual — `lista-enlazada`
- Pila y cola manual — `pila-cola`
- Árbol binario — `arbol-binario`
- Recorrido de árboles — `recorrido-arbol`
- Complejidad temporal y espacial — `complejidad`

### Patrones — `patrones`

**Bloque:** C. **Prerrequisitos:** tipos-definidos, control-de-flujo. **Fuentes:** F01, F05.

- Definición — `definicion`
- Patrones de tipo y constantes — `tipo-constante`
- Patrones relacionales y lógicos — `relacionales-logicos`
- Patrones de propiedad — `propiedad`
- Patrones posicionales — `posicionales`
- Patrones de lista — `lista`
- switch expression y exhaustividad — `switch-expression`
- Guards when — `when`

### Delegados y eventos — `delegados-y-eventos`

**Bloque:** C. **Prerrequisitos:** genericos, metodos. **Fuentes:** F01, F02.

- Definición — `definicion`
- delegate — `delegate`
- Action y Func — `action-func`
- Predicate — `predicate`
- Expresiones lambda — `lambda`
- Capturas y closures — `closures`
- Eventos y suscripción — `event`
- EventHandler — `event-handler`
- Métodos de extensión — `extension-methods`
- Bloques de extensión — `extension-blocks`

### LINQ — `linq`

**Bloque:** C. **Prerrequisitos:** colecciones, delegados-y-eventos. **Fuentes:** F01, F08.

- Definición — `definicion`
- Sintaxis de consulta y de métodos — `sintaxis`
- Where — `where`
- Select y SelectMany — `select`
- OrderBy y ThenBy — `order-by`
- GroupBy — `group-by`
- Join y GroupJoin — `join`
- Distinct y operaciones de conjuntos — `conjuntos`
- Any y All — `any-all`
- Count y agregaciones — `agregaciones`
- First y FirstOrDefault — `first`
- Single y SingleOrDefault — `single`
- Skip y Take — `paginacion`
- ToList, ToArray y ToDictionary — `materializacion`
- Ejecución diferida — `ejecucion-diferida`
- IEnumerable e IQueryable — `queryable`

### Excepciones y recursos — `excepciones-y-recursos`

**Bloque:** C. **Prerrequisitos:** herencia-e-interfaces, control-de-flujo. **Fuentes:** F01, F02, F08.

- Definición — `definicion`
- try y catch — `try-catch`
- Catch múltiple y filtros — `catch-filtros`
- finally — `finally`
- throw y relanzamiento — `throw`
- Excepciones propias — `excepciones-propias`
- IDisposable y using — `using-dispose`
- IAsyncDisposable y await using — `await-using`
- Errores esperables y validación — `validacion`

### Biblioteca estándar — `biblioteca-estandar`

**Bloque:** C. **Prerrequisitos:** colecciones, excepciones-y-recursos. **Fuentes:** F01, F08.

- Definición — `definicion`
- Math y redondeo — `math`
- DateTime y DateTimeOffset — `fecha-hora`
- DateOnly, TimeOnly y TimeSpan — `tiempo`
- Guid — `guid`
- Random y semilla — `random`
- CultureInfo — `cultura`
- JSON con System.Text.Json — `json`
- Expresiones regulares — `regex`
- Path, File y Directory — `archivos`
- Stream y MemoryStream — `streams`
- HttpClient — `http-client`

### Asincronía y concurrencia — `asincronia-y-concurrencia`

**Bloque:** C. **Prerrequisitos:** delegados-y-eventos, excepciones-y-recursos. **Fuentes:** F01, F08.

- Definición — `definicion`
- Task y Task<T> — `task`
- async y await — `async-await`
- Task.WhenAll y WhenAny — `when-all-any`
- CancellationToken — `cancelacion`
- Excepciones asíncronas — `errores-async`
- IAsyncEnumerable y await foreach — `async-streams`
- ValueTask — `value-task`
- Task.Run y CPU — `task-run`
- Thread y sincronización — `thread`
- lock e Interlocked — `sincronizacion`
- Colecciones concurrentes — `concurrentes`

### Proyectos y paquetes — `proyectos-y-paquetes`

**Bloque:** D. **Prerrequisitos:** fundamentos, clases-y-objetos. **Fuentes:** F01, F08.

- Definición — `definicion`
- Namespaces y using — `namespaces`
- global using y aliases — `global-using`
- csproj y TFM — `csproj`
- SDK y global.json — `sdk`
- Soluciones y referencias — `soluciones`
- dotnet restore, build y run — `cli`
- NuGet y PackageReference — `nuget`
- Versionado y lockfile — `versionado`
- File-based apps — `file-based-apps`
- dotnet publish — `publish`
- Depuración — `depuracion`

### Metaprogramación — `metaprogramacion`

**Bloque:** D. **Prerrequisitos:** genericos, delegados-y-eventos, proyectos-y-paquetes. **Fuentes:** F01, F05.

- Definición — `definicion`
- Atributos — `atributos`
- Reflexión — `reflexion`
- Árboles de expresión — `expression-trees`
- Directivas de preprocesador — `preprocesador`
- Comentarios XML — `xml-doc`
- Roslyn y análisis estático — `roslyn`
- Source generators y analizadores — `generadores`

### Memoria e interoperabilidad — `memoria-e-interoperabilidad`

**Bloque:** D. **Prerrequisitos:** tipos-y-variables, tipos-definidos, proyectos-y-paquetes. **Fuentes:** F01, F05.

- Definición — `definicion`
- GC y vida útil — `gc`
- Span<T> y ReadOnlySpan<T> — `span`
- Memory<T> — `memory`
- ref struct y scoped — `ref-struct`
- stackalloc — `stackalloc`
- unsafe y punteros — `unsafe`
- P/Invoke — `p-invoke`
- Trimming y AOT — `trimming-aot`

### Pruebas — `pruebas`

**Bloque:** D. **Prerrequisitos:** proyectos-y-paquetes, excepciones-y-recursos, asincronia-y-concurrencia. **Fuentes:** F08, F14.

- Definición — `definicion`
- Pruebas unitarias y AAA — `unitarias`
- xUnit Fact y Theory — `xunit`
- Dobles y dependencias — `dobles`
- Pruebas de integración — `integracion`
- dotnet test — `dotnet-test`
- TDD y regresiones — `tdd`

### ASP.NET Core — `aspnet-core`

**Bloque:** E. **Prerrequisitos:** proyectos-y-paquetes, asincronia-y-concurrencia, pruebas. **Fuentes:** F08, F14.

- Definición — `definicion`
- Hosting y Program.cs — `hosting`
- Middleware — `middleware`
- Routing — `routing`
- Minimal APIs — `minimal-apis`
- MVC — `mvc`
- Controladores y acciones — `controladores`
- Razor, vistas y modelos — `razor`
- Model binding y validación — `model-binding`
- DI y ciclos de vida — `di`
- Configuración y logging — `configuracion`
- Autenticación e Identity — `identity`
- Autorización y propiedad de recursos — `autorizacion`
- Antiforgery y seguridad — `seguridad`
- Pruebas HTTP — `pruebas-http`

### Acceso a datos — `acceso-a-datos`

**Bloque:** E. **Prerrequisitos:** linq, asincronia-y-concurrencia, proyectos-y-paquetes. **Fuentes:** F02, F08.

- Definición — `definicion`
- ADO.NET y conexiones — `ado-net`
- Comandos parametrizados — `parametros-sql`
- Lectura y CRUD — `crud`
- Transacciones — `transacciones`
- EF Core y DbContext — `ef-core`
- DbSet y relaciones — `db-set`
- Migraciones — `migraciones`
- Consultas traducidas y tracking — `consultas`
- SaveChangesAsync — `guardar`
- SQLite y SQL Server — `proveedores`
- Pruebas con SQLite — `pruebas-datos`

### Windows Forms — `windows-forms`

**Bloque:** E. **Prerrequisitos:** clases-y-objetos, delegados-y-eventos, proyectos-y-paquetes. **Fuentes:** F02.

- Definición — `definicion`
- Proyecto Windows — `proyecto`
- Form y eventos — `form-eventos`
- Label y Button — `label-button`
- TextBox — `textbox`
- CheckBox y RadioButton — `checkbox-radio`
- ComboBox — `combobox`
- Diseñador y propiedades — `disenador`

### Arquitectura y despliegue — `arquitectura-y-despliegue`

**Bloque:** E. **Prerrequisitos:** aspnet-core, acceso-a-datos, pruebas. **Fuentes:** F03, F04, F08.

- Definición — `definicion`
- Capas y dependencias — `capas`
- DTO, dominio y servicios — `dominio`
- Repositorios y límites — `repositorios`
- DDD y bounded contexts — `ddd`
- Monolito modular y microservicios — `microservicios`
- Comunicación HTTP y mensajes — `comunicacion`
- Docker y publicación — `docker`
- Compose y configuración — `compose`
- Kestrel y proxy inverso — `proxy`
- Azure y otros destinos — `hosting`

### Versiones del lenguaje — `versiones`

**Bloque:** F. **Prerrequisitos:** metodos, tipos-definidos, patrones, colecciones, proyectos-y-paquetes. **Fuentes:** F05, F07.

- Definición — `definicion`
- Compatibilidad y migración — `compatibilidad`
- C# 15 — collection expression arguments — `collection-arguments`
- C# 15 — union types — `union-types`
- C# 15 — closed hierarchies — `closed-hierarchies`
- C# 15 — extension indexers — `extension-indexers`
- C# 15 — labeled break y continue — `labeled-control`
- C# 15 — static interface members — `static-interface-members`

**Inventario propuesto:** 28 grupos, 305 fichas (incluidas las definiciones).

### Ejercicio integrador: gestor de tareas

Inspirado en el PDF adjunto, pero con código original y un progreso compatible con AllDoc:

1. A: calcular el número de tareas completadas y pendientes con arrays, condiciones, funciones y datos fijos.
2. B: modelar `TodoItem`, `User`, `Priority`, `ITodoService` y una implementación en memoria; probar composición, genéricos y colecciones.
3. C: filtrar por propietario, agrupar por prioridad, ordenar por vencimiento, serializar JSON, validar entradas y simular operaciones asíncronas sin red.
4. D: separar dominio, consola y pruebas; comprobar con xUnit las reglas de negocio y la cancelación.
5. E: reutilizar el dominio desde una API y una variante MVC con almacenamiento SQLite mediante EF Core; comprobar autenticación, autorización por propietario y persistencia. Variante SQL Server y despliegue Docker por separado.

La versión autocontenida no requiere paquetes ni archivos externos. La versión local completa necesita SDK .NET 10, paquetes fijados, almacenamiento de prueba y, para la etapa web, servidor local. El mismo concepto conserva su ficha; la extensión de proyecto enlaza la definición del lenguaje en vez de duplicarla. No es requisito implementar todas las variantes para publicar A.

## 3. Contrato editorial y navegación

### Fuente versionada y generación

`specs/csharp.md` contiene un H1 de lenguaje; `##` delimita grupos; `###` delimita fichas; `####` delimita ejemplos. El árbol del apartado 2 es inventario de planificación, no el Markdown de entrada definitivo. Cada grupo comienza con `### Definición`. Campos mínimos por ficha: **Clave**, **Definición**, **Búsqueda**, **Para recordar**; **Nota** cuando aclare una confusión, restricción o cambio de versión. Las fichas de definición ubican el concepto y enlazan los subtemas. Cada ejemplo debe declarar objetivo, requisitos (versión mínima/TFM, APIs, archivos y servicios), código/pasos y resultado esperado. La ficha incorpora referencia oficial a la regla y, si aplica, a su diagnóstico. Preferir ejemplos breves con `using` explícitos y nombres técnicos originales.

Metadatos propuestos (adaptar al parser existente en punto 1, no introducir un segundo formato por defecto):

| Campo lógico | Regla |
| --- | --- |
| `groupKey`, `topicKey`, `exampleKey` | Slugs estables en minúsculas; unicidad en su ámbito; la identidad de ejemplo añade `exampleKey` al concepto. |
| `languageVersion`, `targetFramework` | Base 14.0/net10.0; mínimo de la variante y destino real de comprobación cuando difieran. |
| `executionMode` | `local` o `browser`; inicialmente `local`. Una demo fija puede usar `demo` pero no habilita el botón de ejecución. |
| `profile`, `files`, `entry`, `stdin`, `args` | Perfil compartido `csharp`, lista de archivos relativos; `Program.cs` para autocontenidos; entradas declaradas solo si las necesita. |
| `expected` | Tipo `stdout`, `diagnostic`, `exception`, `value`, `assertion` o `procedure`; incluye condiciones y referencias. |
| `verification` | `pending`, `local-verified`, `browser-verified`; entorno, versión, fecha y evidencia por ejemplo/revisión. |

El código mostrado coincide con el código ejecutable; si necesita envoltorio, configuración o archivos auxiliares se muestran explícitamente. No esconder `using`, `Main`, opciones ni correcciones bajo un transformador. Las salidas son esperadas hasta registrar una ejecución; no presentar texto estático como salida de usuario. Para errores intencionales, mantener el código inválido como ejemplo separado, incluir código de diagnóstico, severidad y solución. No comparar mensajes traducidos literalmente. Para ejemplos de concurrencia, comparar propiedades (conjunto de resultados/orden explícito), no orden de planificación arbitrario. Formato numérico con `CultureInfo.InvariantCulture`, fechas UTC fijas y aleatoriedad con semilla; cuando se use GUID aleatorio comprobar formato/unicidad de muestra y no valor exacto.

### Ficha de muestra (contenido original)

El siguiente fragmento ilustra la forma prevista del archivo `specs/csharp.md`, sin afirmar que el parser actual lo acepte. [F09]

````markdown
## Tipos y variables

### Definición

**Clave:** `definicion`

**Definición:** Los tipos determinan los valores y las operaciones permitidas de una variable.

**Búsqueda:** tipos, variables, type system, tipo estático

**Para recordar:** `var` infiere un tipo estático; no equivale a `dynamic`.

### Referencias anulables

**Clave:** `nullable-referencia`

**Definición:** `string?` indica que una referencia puede ser `null`. Con el análisis nullable habilitado, el compilador emite advertencias sobre accesos potencialmente nulos.

**Búsqueda:** nullable, string?, null, CS8602, NullReferenceException

**Para recordar:** `?.` evita desreferenciar una referencia nula; `??` aporta un valor alternativo.

**Nota:** La anotación no impide `null` en tiempo de ejecución. No es lo mismo que `Nullable<T>` para tipos de valor.

#### Proporcionar un valor alternativo

**Clave:** `valor-alternativo`

**Objetivo:** Obtener una longitud incluso cuando no hay texto.

**Requisitos:** C# 8 o superior, .NET 10 para este perfil, `Nullable=enable`; Program.cs; sin paquetes. Ejecutar en tu entorno.

```csharp
using System;

string? nombre = null;
Console.WriteLine(nombre?.Length ?? 0);
```

**Resultado esperado:**

```text
0
```

Cambiar `null` por `"Ana"` debe mostrar `3`.

#### Diagnóstico de una desreferencia

**Clave:** `advertencia-cs8602`

**Objetivo:** Identificar la advertencia del análisis estático.

**Requisitos:** Igual que el ejemplo anterior. Advertencias no tratadas como errores.

```csharp
using System;

string? nombre = null;
Console.WriteLine(nombre.Length);
```

**Resultado esperado:** advertencia CS8602 en `nombre.Length`; si se ejecuta, `NullReferenceException`. Corregir usando `nombre?.Length ?? 0` o validando `nombre is not null` antes del acceso.

**Referencia:** Microsoft Learn — Nullable reference type warnings: https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/nullable-warnings
````

### Navegación y búsqueda

Raíz `/apuntes/lenguajes/csharp/`; grupos `/apuntes/lenguajes/csharp/tipos-y-variables/`; fichas `/apuntes/lenguajes/csharp/tipos-y-variables/nullable-referencia/`. Si el generador vigente utiliza anchors u otra convención, conservar la identidad lógica y resolver la forma definitiva en punto 1. No introducir URLs con `#` sin codificar para representar C#. Título visible `C#` y aliases `C Sharp`, `CSharp`, `c sharp`, `.NET` (este último debe distinguir resultados de plataforma). Las fichas se indexan por título, clave, búsqueda, keywords, código y diagnóstico. Probar `??`, `?.`, `string?`, `CS8602`, `ref`, `List<T>` y `Where`; no perder operadores por tokenización, ni confundir `C#` con C o C++.

Todos los grupos comienzan contraídos; al abrir una ruta directa se expande la rama Lenguajes → C# → grupo y se selecciona la ficha correcta, conservando las demás ramas según el contrato existente. Atrás/adelante, enlaces internos, búsqueda, favoritos y recientes utilizan la misma identidad de ficha. Si un concepto cambia de área, mantener un registro canónico y redirección/alias en lugar de otra clave de práctica. Pruebas: parsear una ficha con fences C#, XML y JSON sin generar HTML inválido; detectar claves duplicadas y ausencia de Definición; compilar MDX con genéricos y `<` escapados donde proceda; abrir ruta directa, buscar aliases y guardar/reabrir favorito y reciente sin duplicados.

## 4. Datos, archivos y proyectos

### Política de datos

Las fichas elementales son autocontenidas, sin un dataset global mutable. La práctica avanzada utiliza una semilla reproducible de tareas, inspirada en F08; los datos son nuevos y ficticios. Cada ejemplo LINQ incluye en su código la semilla mínima necesaria o carga explícitamente una plantilla autocontenida. No depende de haber ejecutado otra ficha. No se comparte memoria viva de los objetos entre ejecuciones.

- `User`: `int Id`, `string Name` (usuarios 1 Ana, 2 Luis, 3 Eva, sin tareas).
- `TodoItem`: `int Id`, `int UserId`, `string Title`, `Priority` (`Low`, `Medium`, `High`), `bool IsDone`, `DateTimeOffset? DueAt`, `decimal EstimatedHours`. `UserId` referencia `User.Id`; ID único. Reloj de referencia `2026-01-15T12:00:00Z` (UTC). No confundir este reloj sintético con la fecha actual. `Guid` se enseña como variante de ID independiente.

| Id | UserId | Title | Priority | IsDone | DueAt (UTC, 12:00) | EstimatedHours |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | Leer | High | false | 2026-01-14 | 2.0 |
| 2 | 1 | Probar | Medium | true | 2026-01-15 | 1.5 |
| 3 | 1 | Revisar | High | false | 2026-01-16 | 3.0 |
| 4 | 2 | Leer | Low | false | null | 0.5 |
| 5 | 2 | Publicar | Medium | true | 2026-01-17 | 2.0 |
| 6 | 2 | Diseñar | High | false | 2026-01-16 | 4.0 |

Oráculos para pruebas: 6 filas; 4 pendientes (`1,3,4,6`); Ana tiene 2 pendientes; 1 pendiente vencida al reloj fijo; suma horas pendientes 9.5; prioridad High tiene 3 pendientes; un título duplicado, empate de fecha, fecha nula y usuario sin tareas. Ordenar por ID o desempatar explícitamente; una búsqueda de ID inexistente devuelve ausencia, no una tarea ajena. Casos negativos: título en blanco, propietario inexistente, ID duplicado, colección vacía, cancelación y modificación por usuario distinto. Para un `Left Join`, Eva debe permanecer sin tareas; para `Join` interno, no aparece. En EF se añade una prueba del proveedor real, no se supone que todo LINQ en memoria se traduce.

Para las fichas que usan esta semilla, **Datos** aparece encima del editor como referencia del contenido inicial incluido en el código; si se edita, el código es autoridad y la vista de datos se etiqueta como «semilla original» (no simular introspección). Si el ejemplo no usa semilla, no mostrar Datos. Los borradores editados se conservan por ejemplo; cambio de ficha no comparte instancias, assemblies, archivos de trabajo ni estado de consola. Reiniciar ejecución limpia estado y reconstruye semilla desde el código actual; **Restaurar ejemplo** recupera código, entrada y archivos originales, con confirmación si hay cambios.

### Práctica local autocontenida

Crear un directorio de trabajo independiente. Desde su padre, ejecutar:

```bash
dotnet --info
dotnet new console -n CSharpPractice -f net10.0
cd CSharpPractice
```

`CSharpPractice.csproj` debe contener (mantener nombre generado):

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <LangVersion>14.0</LangVersion>
    <Nullable>enable</Nullable>
    <ImplicitUsings>disable</ImplicitUsings>
    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>
  </PropertyGroup>
</Project>
```

Reemplazar `Program.cs` con el ejemplo completo. Desde `CSharpPractice/`:

```bash
dotnet restore
dotnet build --no-restore
dotnet run --no-build
```

La muestra nullable debe imprimir `0` (o `3` tras la edición). Para errores intencionales, `dotnet build` debe emitir el diagnóstico de referencia; no ejecutar binarios anteriores después de fallo de compilación. Para argumentos, `dotnet run --no-build -- argumento`; para entrada, indicar texto a escribir o redirigir desde un archivo. Variante file-based (`dotnet run --file Program.cs`, si el SDK aprobado lo confirma): solo ficha de proyectos, no reemplazo de la unidad de práctica. [F05] [F08] [F15]

### Plantillas de proyectos (entregables posteriores, no archivos ya generados)

Raíz de ejemplos sugerida `examples/csharp/`; no imponerla sin revisar el repositorio. Cada carpeta trae README de requisitos, versiones, pasos y resultados, no secretos ni bases de producción.

| Proyecto | Archivos relativos y propósito | Requisitos y resultado |
| --- | --- | --- |
| `todo-console/` | `Todo.Core/Todo.Core.csproj`, `Models/TodoItem.cs`, `Models/User.cs`, `Models/Priority.cs`, `Services/ITodoService.cs`, `Services/InMemoryTodoService.cs`, `SeedData.cs` (todos bajo Todo.Core); `Todo.Console/Todo.Console.csproj`, `Program.cs`; `Todo.Tests/Todo.Tests.csproj`, `TodoServiceTests.cs`. | .NET 10; xUnit en pruebas. Listado reproducible y reglas de negocio verificadas. |
| `todo-web/` | `Todo.Web/Program.cs`, `Todo.Web.csproj`, `Controllers/TodoController.cs`, `Views/Todo/Index.cshtml`, `Views/Todo/_AddItem.cshtml`, `Models/CreateTodoDto.cs`, `Data/TodoDbContext.cs`, `Data/Migrations/`, `Services/TodoService.cs`, `appsettings.json`; `Todo.Web.Tests/Todo.Web.Tests.csproj`, `TodoRoutesTests.cs`; referencia a dominio canónico. | ASP.NET Core 10, EF Core 10 + SQLite, herramienta dotnet-ef fijada, MVC e Identity según variante. Persistencia, protección y pruebas HTTP. |
| `ado-sqlserver/` | `AdoSqlServer.csproj`, `Program.cs`, `schema.sql`, `seed.sql`, README. | SQL Server de prueba, paquete Microsoft.Data.SqlClient fijado y cadena de conexión por entorno; CRUD con parámetros; nunca usar credenciales reales. |
| `windows-forms/` | `WinForms.csproj`, `Program.cs`, `MainForm.cs`, `MainForm.Designer.cs` (si se usa diseñador). | Windows, `net10.0-windows`, Windows Desktop SDK. Al pulsar botón se actualiza una etiqueta. |
| `native-interop/` | `NativeInterop.csproj`, `Program.cs`, `native/sum.c`, README por SO. | Compilador C y .NET; biblioteca local de prueba; sumar 2+3 devuelve 5. No habilitar P/Invoke en práctica integrada. |
| `todo-deploy/` | `Dockerfile`, `compose.yaml`, `.dockerignore`, `nginx/nginx.conf` opcional, README; referencia a `todo-web`. | Docker y Compose; publicar solo local por defecto, HTTP de salud 200, reinicio preserva datos del volumen; Azure es receta separada. |

Comandos de referencia para el primer proyecto, desde una carpeta vacía `todo-console/` (generar después los archivos descritos; quitar el test de plantilla y crear pruebas propias):

```bash
dotnet new classlib -n Todo.Core -f net10.0
dotnet new console -n Todo.Console -f net10.0
dotnet new xunit -n Todo.Tests -f net10.0
dotnet add Todo.Console/Todo.Console.csproj reference Todo.Core/Todo.Core.csproj
dotnet add Todo.Tests/Todo.Tests.csproj reference Todo.Core/Todo.Core.csproj
dotnet run --project Todo.Console/Todo.Console.csproj
dotnet test Todo.Tests/Todo.Tests.csproj
```

El proyecto web se prepara desde `todo-web/` con `dotnet new mvc -n Todo.Web -f net10.0` (variante con autenticación individual después de comprobar plantilla), `dotnet new xunit -n Todo.Web.Tests -f net10.0` y referencias explícitas. En `Todo.Web/`, usar paquetes EF Core SQLite y Design de versión exacta 10.0.x aprobada; manifiesto de herramienta local `dotnet-ef` de versión compatible. Desde ese directorio, tras implementar DbContext y registro: `dotnet tool restore`, `dotnet ef migrations add InitialCreate` (solo para crear una migración nueva), `dotnet ef database update`, `dotnet run --no-launch-profile --urls http://localhost:5050`. Desde el padre `dotnet test Todo.Web.Tests/Todo.Web.Tests.csproj`. Resultado previsto: `GET /todo` muestra tareas de usuario autenticado, sin sesión rechaza o redirige según contrato de la variante; creación y completado quedan en SQLite después de reiniciar. No confiar en una URL generada por plantilla; indicar el puerto configurado. En API, especificar HTTP 200/201/400/401/403 o 404 según contrato, no afirmar que MVC y API rechazan igual. Para todas las recetas fijar versiones, `global.json`, lockfiles y comandos finales al implementar. [F08] [F14]

## 5. Ejecución y alternativas de navegador

### Decisión y evidencia

**Propuesta principal:** host estático mínimo .NET WebAssembly + Roslyn en un Worker, sin Blazor UI ni editor adicional. Mantener Docusaurus/React/TypeScript/CodeMirror. El host se construye en CI con SDK .NET, se publica como archivos estáticos y solo en el navegador compila cada texto editado. Roslyn genera un assembly IL, que ejecuta el runtime WASM interpretado (sin asumir compilación AOT del código editado). Elegir el motor final tras la prueba P5. No se han ejecutado pruebas del motor en AllDoc.

| Alternativa | Base, dependencias, licencia | Ventaja y límite |
| --- | --- | --- |
| Host propio Roslyn + .NET WASM | .NET 10 `browser-wasm`, `Microsoft.CodeAnalysis.CSharp` 5.0.0 como candidato inicial, referencias de .NET 10 compatibles con browser, Roslyn MIT y redistribución .NET según sus avisos. JS interop para puente. [F10] [F11] [F12] | Control de integración, compilador real y consola; requiere verificar carga dinámica, BCL, ejecución en Worker y consumo. No SDK/MSBuild ni NuGet arbitrario en navegador. |
| C# minor | MicrosoftLearning; Blazor WASM .NET 9, Roslyn 4.14.0, Basic.Reference.Assemblies.Net90, Monaco, MIT. Su README describe compilación y ejecución en navegador; deshabilita trimming para preservar APIs. No es un producto soportado. [F13] | Prueba documental de enfoque; no copiar UI ni desplegar .NET 9 como base mantenida. Verificar port a .NET 10, versiones y aislamiento. |
| .NET Lab | Proyecto MIT con host WASM, compilador Roslyn/Razor y separación Worker, versiones intercambiables según README. [F16] | Referencia para arquitectura y diagnóstico; fijar commit/TFM si se reutiliza algo; no asumir que su cobertura de ejecución o carga de paquetes coincide con AllDoc. |
| Host de Worker .NET 11 | Microsoft documenta plantilla `blazorwebworker` y adaptación a React. [F17] | Alternativa si host .NET 10 falla; exige revisar política de versiones, mantener compatibilidad C# 14 o declarar perfil C# 15/net11.0, y repetir pruebas. |
| Blazor WASM precompilado/AOT sin Roslyn | SDK .NET, host estático; el programa se compila antes de publicación. [F10] | Demo fija o interfaz de host, insuficiente para ejecutar texto editado. AOT y trimming se evalúan separadamente por carga dinámica. |
| Playground externo | Enlace a .NET Fiddle / .NET Lab, versiones/condiciones de servicio propias; confirmar dónde compila y ejecuta cada modo antes de recomendarlo como local. [F16] | Alternativa externa, nunca `Probar este ejemplo` de AllDoc ni envío automático de borradores. Un compilador de servidor no satisface el requisito offline. |

### Pipeline del candidato

1. En CI: construir host y puente JS, fijar SDK, paquete Roslyn y referencias de compilación; publicar runtime y assemblies de ejecución. Referencias de compilación y assemblies de implementación son distintos: ambos deben coincidir con el destino y la superficie aprobada. Inventariar dependencias transitivas y licencias. Deshabilitar inicialmente trimming/AOT del host si impiden carga dinámica o preservación de métodos; medir el coste; reducir sólo con pruebas.
2. En el origen aislado, inicializar Worker bajo demanda e importar `dotnet.js` y manifiesto versionado. El puente `[JSExport]` recibe texto de `Program.cs`, entradas y opciones fijas; no expone acceso al sitio padre. Roslyn analiza con `CSharpParseOptions(LanguageVersion.CSharp14)`, construye `CSharpCompilation` de consola con `NullableContextOptions.Enable`, referencias permitidas, `allowUnsafe=false` y `Emit` a memoria. Capturar diagnósticos reales del parser/compilador, incluidos los de `Emit`.
3. Si hay errores, devolver diagnóstico y no ejecutar. Si compila, cargar assembly único por ejecución y resolver su `EntryPoint` (admitir parámetros `string[]` y retornos `void`, `int`, `Task`, `Task<int>` conforme al punto de entrada emitido). Verificar la espera de async real; no imponer `Main` por regex. Capturar stdout/stderr, código de retorno y excepción interna del usuario. No sustituir por evaluación JavaScript ni simulador de consola.
4. Separar compilación y ejecución si el host o el consumo de memoria lo requieren. Si no se acredita descarga de assemblies, reciclar Worker por ejecución o tras umbral medido; priorizar aislamiento de una corrida a otra. El borrador está en el padre, no en el Worker. Un `AssemblyLoadContext` no se considera frontera de seguridad.
5. Mantener copia de los recursos en memoria/caché apropiada después de preparación; repetir ejecución con red bloqueada. No restaurar paquetes, cargar fuentes externas ni usar compiladores remotos en esa ruta.

### Matriz por familia (estado actual)

Todas las filas son pendientes de prueba de AllDoc. `Local → Probar` significa cambiar la acción solo después de acreditar el ejemplo concreto. La opción actual es **Ejecutar en tu entorno** en todas.

| Familia | Requisitos | Evidencia/acción prevista | Comprobación pendiente |
| --- | --- | --- | --- |
| Fundamentos: escritura, tipos, operadores, condiciones, métodos | Program.cs + BCL base | Candidato P5; local → Probar | Salidas editadas, CS0029, overflow, top-level/Main. |
| Console.ReadLine y argumentos | Entrada prefijada y puente de stdin/args | Local → Probar si se verifica | EOF y líneas vacías; no simular interacción terminal bloqueante. |
| Clases, genéricos, records, interfaces, arrays y patrones | BCL + compilador con versión fijada | Local → Probar P7 | Copia/referencia, dispatch, features C# 14 y errores intencionales. |
| Colecciones, LINQ to Objects, delegados, algoritmos | System.Collections, System.Linq; semilla en fuente | Local → Probar P7 | Resultados de semilla, materialización, comparadores, closures. |
| Excepciones, JSON, regex, fechas, MemoryStream | APIs concretas BCL | Local → Probar P9 | Mensajes/ubicaciones disponibles, cultura, serialización/reflexión, límites regex. |
| async/await, Task.Delay, WhenAll, cancelación cooperativa | Runtime WASM, soporte de tareas | Local → Probar P9 | Espera real y resultado determinista; no implicar multihilo. |
| Archivos locales, HTTP, hilos nativos, lock entre hilos, Process | SO o red; APIs de plataforma | Local; MemoryStream es otra variante candidata | Archivos virtuales si se añade perfil separado; HTTP requiere CORS/red, no integrado inicial. |
| Span, stackalloc seguro y reflexión | APIs/soporte específico | Local → Probar P12 solo tras ensayo | No unsafe; probar límites, metadata y trimming; no generalizar. |
| unsafe, P/Invoke, AOT nativo, source generators, MSBuild y paquetes | SDK/compilador C/paquetes o build | Local | Build y resultado por SO; generadores no ejecutables arbitrarios en Worker. |
| Proyectos xUnit y múltiples csproj | SDK, runner, NuGet | Local | `dotnet test`; una aserción manual de consola no es xUnit. |
| ADO.NET, SQL Server, EF Core SQLite, IQueryable de proveedor | Proveedor, base de datos y tooling | Local | Migraciones, consultas y persistencia en motor real; no confundir con perfil SQLite de SQL. |
| MVC, Minimal APIs, Identity, Razor servidor | ASP.NET Core y servidor | Local | HTTP, autenticación, antiforgery y autorización. |
| Windows Forms, contenedores, arquitectura distribuida | Windows o servicios/infraestructura | Local | Pruebas de UI/servicios locales, sin servidor de práctica AllDoc. |
| C# 15 | SDK .NET 11 y `net11.0` | Local, P17 | Compatibilidad independiente; no habilitar por cambiar selector de versión. |

### Prueba técnica acotada P5 (go/no-go)

Preparar prototipo aislado y estático; registrar SHA del commit, SDK/TFM/runtime/paquetes, flags de trimming, lista de referencias y artefactos. Usar Chrome y Firefox de escritorio, Safari en macOS/iOS y Chrome Android representativos, anotando versiones exactas, SO, RAM disponible si se conoce y modo normal. Las limitaciones de una plataforma se registran por separado; no declarar soporte móvil sin ejecución.

Secuencia mínima con el compilador real:

| Caso | Fuente o acción | Resultado esperado |
| --- | --- | --- |
| P5.1 | `using System; Console.WriteLine(2 + 3);` | stdout `5`, sin errores, exit 0. |
| P5.2 | Editar a `2 + 8`, ejecutar manualmente | stdout `10`; revisión nueva; sin código previo. |
| P5.3 | `using System; int x = "hola"; Console.WriteLine(x);` | CS0029, línea 1 y columna/rango correspondiente; ningún stdout de ejecución. |
| P5.4 | Desactivar red después de preparar; editar a `7 * 6` | stdout `42`; cero peticiones exitosas a servidor de compilación/ejecución. Registrar tráfico. |
| P5.5 | `using System; throw new InvalidOperationException("prueba");` | Excepción identificada y no presentada como error de compilación. |
| P5.6 | `using System; using System.Threading.Tasks; await Task.Delay(10); Console.WriteLine("fin");` | `fin` tras completar Task; no cerrar resultado antes. |
| P5.7 | `while (true) { }`, cancelar desde UI/timeout; correr P5.1 | UI responde; se termina Worker; borrador intacto; vuelve a mostrar `5`. |
| P5.8 | Repetir 20 ejecuciones, alternar salida y código inválido | Sin contaminación de estado; medir memoria y reciclado; ningún fallo silencioso. |

Medir descarga fría y caliente (bytes transferidos y sin comprimir por archivo), inicialización, primera y sucesivas compilaciones, ejecución y pico de memoria donde sea observable. Guardar waterfall/red, capturas de salida, logs de diagnóstico y JSON de métricas. Presupuesto provisional para decidir producto: objetivo ≤ 25 MiB comprimidos en frío y ≤ 10 s hasta listo en dispositivo de referencia con red de 30 Mbps; ≤ 3 s de compilación del ejemplo mínimo tras preparación; ≤ 256 MiB de memoria observable del runtime/Worker como objetivo, no cifra garantizada. Si se excede, ajustar/cargar recursos por perfil o mantener local; no degradar silenciosamente seguridad ni falsear medidas. Registrar `no medible` si navegador no expone memoria, con método alternativo y límites observados. Los límites se aprueban con evidencia, no son requisitos preexistentes. La caída de red durante carga inicial debe mostrar error recuperable y reintento; no equivale a la prueba offline tras preparación.

### Hosting y aislamiento

Artefactos versionados, por ejemplo `/<version>/csharp/` en Cloudflare Workers Static Assets, con manifiesto de integridad y MIME correctos para `.wasm`, `.js`, `.mjs`, recursos `.dll` o `.webcil` publicados (no renombrar arbitrariamente). Usar `Content-Type: application/wasm`, HTTPS, cache inmutable para artefactos con hash y manifiesto actualizado de forma atómica. Verificar la configuración concreta de Cloudflare en P6; no se presupone el dominio ni las cabeceras existentes. CORS solo para orígenes autorizados y recursos que lo requieran, sin credenciales.

Crear Worker desde un documento aislado del origen de práctica; no intentar cargar directamente un Worker cross-origin desde el sitio principal. Reutilizar el mecanismo de iframe/puente del perfil existente si lo hay. Si se necesita un iframe sandbox con `allow-scripts allow-same-origin` para conservar el origen de recursos, ese documento debe estar en un origen distinto, sin sesiones/cookies/secretos ni contenido de usuario persistente; comprobar que el padre sigue inaccesible. Denegar navegación, popups, formularios y permisos innecesarios. Política propuesta: `default-src 'none'`, `script-src 'self' 'wasm-unsafe-eval'`, `worker-src 'self'`, `connect-src 'self'` solo durante preparación o para recursos imprescindibles, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors` restringido al sitio AllDoc; ajustar CSP del padre `frame-src` a ese origen. La CSP real debe probarse en documento y Worker (cabeceras de ambos); no añadir `unsafe-eval` global ni habilitar COOP/COEP sin necesidad medida. Sin hilos compartidos en el primer alcance. Bloquear peticiones externas del código y no permitir que las peticiones del mismo origen de práctica transmitan código o datos del usuario: usar lista de recursos estáticos, host sin endpoints mutables, sin credenciales, prueba de egress y, si hace falta, un Worker ejecutor con política de red más estricta. La capacidad de fetch del navegador, reflexión o llamadas JS no se elimina con una lista de palabras prohibidas. Si el aislamiento real no impide acceso al padre y filtración de datos, **no publicar ejecución integrada**.

## 6. Integración con el editor de AllDoc

Diseño condicionado al éxito de P5 y P6; no crear un editor ni un entorno web paralelo. Reutilizar panel contextual, registro de perfiles, ciclo de carga diferida y sistema de borradores. Los nombres de componentes, rutas de código y comandos de test reales se obtendrán del repo en P1, no se inventan aquí.

### Flujo y estado

- Una ficha sin cobertura acreditada muestra **Ejecutar en tu entorno**, código copiable y pasos; nunca descarga runtime por solo leer. Una variante verificada muestra **Probar este ejemplo**, que prepara editor y recupera borrador de su clave; el usuario pulsa Ejecutar o atajo existente. No ejecutar automáticamente al abrir ni al editar.
- `Editor → Resultado`, con **Datos** encima cuando aplique y entrada/args explícitos solo en variantes que lo usen. Unidad de ejecución: archivo `Program.cs` completo, incluso si hay selección. Botón y atajo invocan la misma acción. Un futuro multifichero requiere pestañas/manifest y otro criterio de aceptación, sin inferir selección como script.
- Estados: inactivo, preparando (progreso real si medible), listo, compilando, ejecutando, finalizado, error de preparación, error de compilación, excepción de usuario, cancelado, tiempo excedido. Solo una corrida activa por sesión; navegar a otro perfil cancela/termina el Worker activo o lo aísla sin mensajes tardíos. Error de compilación conserva la salida anterior como histórica y la marca obsoleta, no como resultado del código nuevo.
- Borradores: clave estable de concepto/ejemplo + versión de esquema. Guardar texto, args y stdin si aplican; nunca guardar objetos del runtime ni secretos; usar persistencia vigente. Cambiar ficha mantiene borrador recuperable, reiniciar motor no lo pierde, restaurar original pide confirmación, cambio de versión ofrece migración/copia y no sobrescribe. No guardar cada resultado indefinidamente; conservar último resultado por sesión conforme al perfil existente.

### Contrato del puente (lógico, no implementación)

```ts
type Diagnostic = {
  id: string; severity: 'info' | 'warning' | 'error'; message: string;
  file?: string; from?: { line: number; column: number };
  to?: { line: number; column: number };
};
type RunRequest = {
  version: 1; sessionId: string; runId: string; revision: number;
  kind: 'run'; profile: 'csharp'; source: string;
  stdin?: string; args?: string[];
};
type RunResult = {
  version: 1; sessionId: string; runId: string; revision: number;
  kind: 'result'; status: 'ok' | 'compile-error' | 'runtime-error' |
    'cancelled' | 'timeout' | 'engine-error';
  stdout: string; stderr: string; diagnostics: Diagnostic[];
  exitCode?: number; exceptionType?: string; exceptionMessage?: string;
  truncated: boolean; engineVersion: string;
};
```

Coordinar mensajes `prepare`, `ready`, `run`, `cancel`, `result`, `error` y opcional `progress` con el protocolo compartido real. Validar esquema, tipo, tamaño, `event.origin`, `event.source`, `sessionId`, `runId`, versión y revisión; usar `targetOrigin` explícito, o MessagePort entregado tras handshake validado. No aceptar mensajes fuera de sesión; el padre muestra texto escapado, nunca HTML del código. Mostrar identificador real del compilador, runtime/TFM y versión C#, stdout/stderr separados, diagnósticos con enlace a línea/rango, excepción y código de salida cuando exista. Ubicaciones Roslyn pueden ser base cero internamente: convertir una única vez al contrato de CodeMirror y probar CRLF, tabs, Unicode y fuente con `#line` (no confiar en rutas arbitrarias del usuario). Si se edita mientras compila, indicar revisión de origen y `resultado desactualizado`. Al cambiar herramienta, recuperar contexto sin arrastrar salida de C# a SQL/Rust.

### Sugerencias

Primera etapa: resaltado C# y completado léxico de keywords, snippets y APIs seleccionadas con contexto sintáctico, etiquetados como sugerencias no semánticas. Verificar soporte del paquete CodeMirror existente o elegir uno compatible y licenciado. No prometer IntelliSense. Segunda etapa opcional P10: usar `SyntaxTree`, `SemanticModel.LookupSymbols`, tipo inferido y miembros del receptor; `CompletionService` de Workspaces solo si su compatibilidad y costo están acreditados. Cancelar solicitudes antiguas; sugerencias llevan revisión, rango de reemplazo UTF-16 y texto de inserción. Probar `Console.Wri` → `Console.WriteLine`, `var x = new List<int>(); x.Ad` → `Add`, variables locales en alcance y exclusión fuera de alcance, genéricos y comentarios/cadenas. Si el motor semántico no pasa, mantener solo sugerencias acreditadas; no ofrecer miembros ficticios o paquetes no cargados.

### Límites y recuperación (propuesta inicial)

Límites editables por política del perfil tras P5: fuente 64 KiB UTF-8, stdin 8 KiB, hasta 32 argumentos de 256 caracteres, salida combinada 64 KiB (señalar truncado), compilación 10 s, ejecución 3 s, preparación 45 s; separar tiempos y reiniciar Worker si excede. También acotar cantidad de diagnósticos, longitud de mensajes y buffers antes de cruzar puente; el límite de stdout debe aplicarse al capturar, no después de acumular una cadena sin límite. El código del usuario puede no cooperar: `CancellationToken` no reemplaza `Worker.terminate()`, watchdog desde padre fuera del Worker, descartar mensajes tardíos. No afirmar límite estricto de memoria si navegador no lo ofrece; detectar OOM/Worker cerrado, recuperar borrador y mostrar reinicio. Los recursos pueden permanecer en caché, no la ejecución del usuario. Sin acceso al DOM de AllDoc, almacenamiento del padre, red arbitraria, APIs de JS no autorizadas, paquetes externos ni FS del dispositivo. Ensayar intentos de acceso y bloqueo, no confiar en restricción de sintaxis como sandbox.

UI: carga lazy de CodeMirror y WASM cuando corresponde; keyboard/foco al abrir/cerrar, atajo sin interferir con accesibilidad, estados anunciados, contraste, salida larga con scroll y copia, errores sin pérdida de texto. Probar escritorio y móviles en 360 px y 768 px, rotación, teclado virtual, navegación directa y cambio de perfil. Confirmar que páginas de SQL y Rust no cargan assets C# ni cambian sus resultados.

## 7. Secuencia de entregas y TDD

Cada punto se ejecuta únicamente cuando el usuario lo solicite. No se declara implementado ninguno. La secuencia editorial no depende de que el motor se apruebe: P6–P7, P9 y P12 son ampliaciones condicionadas; los demás puntos mantienen el modo local si hay un no-go. Las pruebas deben fallar por el comportamiento ausente antes del cambio, no por instalación faltante, timeout de CI o servicio inaccesible. Preservar la misma aserción hasta verde y registrar bloqueos de infraestructura por separado.

| Punto | Entregable y alcance | Dependencias | Prueba roja | Cierre verde y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario de fuentes, árbol, contrato y ficha mínima de nullable; acordar identidad canónica. | SDD revisado, acceso al repo. | El catálogo no reconoce la ficha de muestra, sus ejemplos o su ruta directa. | Parser y catálogo reconocen grupo y ficha; render MDX; menú y búsqueda `CS8602`; claves únicas. Guardar prueba y salida. |
| 2 | A1: fundamentos, tipos, operadores. | 1 | Faltan fichas y ejemplos; la compilación de caso inválido no cumple el diagnóstico de referencia. | Validar inventario A1, `dotnet build/run` en .NET 10; `CS0029`, `CS8602`, conversión y división; ruta y búsqueda. |
| 3 | A2: cadenas, flujo, métodos y arrays; ejercicio A. | 2 | El catálogo carece de fichas; ejercicio de conteo no produce el resultado esperado. | Cubrir todo A; probar entrada, bordes, ref/out, arrays y recursión con oráculos fijos. Primera publicación local. |
| 4 | B: POO, herencia, records, genéricos, colecciones y algoritmos. | 3 | No se puede consultar/ejecutar modelo de tareas y sus colecciones; falla prueba de invariante. | Cubrir B; pruebas de copia, igualdad, dispatch y restricciones; resultados del árbol y semilla; ejemplos locales. |
| 5 | Spike Roslyn + WASM, sin integración pública. | 2; puede avanzar en paralelo con 3–4. | Harness no puede compilar/ejecutar fuente editada ni devolver CS0029 offline. | Ejecutar P5.1–P5.8, registrar versiones, tiempos, tamaño, consumo, licencias y decisión go/no-go. |
| 6 | Perfil contextual mínimo, hosting y aislamiento; solo ejemplos A acreditados. | 3 y 5 go | UI no ejecuta borrador; mensaje de otra sesión aceptado o timeout pierde código (tests controlados). | Ejecutar casos reales y pruebas de puente, CSP/egress, red bloqueada, persistencia, cancelación, teclado y regresiones SQL/Rust; desplegar candidato estático verificado. |
| 7 | Ampliar práctica a B. | 4, 6 | Casos de records, genéricos y colecciones no habilitados o no reflejan edición. | Cada ejemplo promovido tiene salida/diagnóstico y evidencia real; no habilitar grupo completo por defecto. |
| 8 | C: patrones, delegados, LINQ, excepciones, BCL y asincronía; ejercicio C. | 4 | Falta ficha `Where`; consulta de pendientes, cancelación y validación no cumplen oráculos. | Catálogo C, pruebas de semilla, ejecución diferida, excepciones, tareas y recursos en SDK local. |
| 9 | Ampliar práctica a C compatible. | 6, 8 | Resultado de edición LINQ o async incorrecto, advertencia sin ubicación, JSON falla. | Probar families C compatibles con WASM; `Datos` semilla, revisión, espera real y cancelación; dejar I/O/hilos/red locales. |
| 10 | Sugerencias verificadas, mejoras de editor. | 6; 9 para APIs de C | Inserción en posición equivocada o símbolo fuera de alcance. | Pruebas de rango, revisión, teclado, Unicode y APIs disponibles; semántica solo si validada con mediciones. |
| 11 | D1: proyectos y paquetes, pruebas, solución todo-console. | 8 | Las referencias o pruebas de dominio faltan; el filtro por propietario permite tareas ajenas. | `dotnet restore/build/test`, casos negativos y proyecto reproducible con lockfiles; pruebas de reglas y cancelación. |
| 12 | D2: metaprogramación, memoria e interop; ampliación WASM opcional. | 11; 6 solo para promoción a navegador | Ejemplos `Span`, reflexión y P/Invoke no producen su resultado o carecen de pasos. | SDK local, prueba por SO y versión; si se acredita subconjunto seguro, registro de práctica real por ejemplo; no ejecutar unsafe. |
| 13 | E1: ASP.NET Core, API/MVC, DI, configuración. | 11 | Ruta local ausente; petición inválida no obtiene respuesta prevista. | `dotnet run` y pruebas HTTP, contrato de DTO, DI y routing; ejemplos locales. |
| 14 | E2: acceso a datos ADO.NET y EF Core, migraciones y CRUD. | 13, 8 | Persistencia no sobrevive reinicio o consulta no traduce/filtra correctamente. | Base temporal SQLite real, migración y CRUD; variante SQL Server verificada con motor de prueba; SQL parametrizado; `dotnet test`. |
| 15 | Seguridad e integración web del ejercicio. | 13, 14 | Usuario anónimo o ajeno accede/modifica tarea de otro; petición inválida muta datos. | Pruebas de aislamiento por usuario, roles, DTO, antiforgery cuando aplique, estado HTTP y persistencia; sin contraseñas en repo. |
| 16 | E3: Windows Forms, arquitectura, despliegue y enlaces canónicos. | 11, 15 | Falta comportamiento de evento de botón o despliegue local no responde/ignora persistencia. | Evidencia de Windows y Docker/Compose (HTTP, volumen, reinicio); fichas DDD y microservicios enlazadas sin duplicar otros catálogos. Servicios cloud opcionales documentados como no verificados si no hay cuenta. |
| 17 | F: versión C# 15/.NET 11; comparación con base. | 12 | Ejemplo de característica 15 no está etiquetado o no rechaza en la base 14. | SDK 11 fijado, prueba positiva en destino correcto y diagnóstico en 14 si aplica; mantener base LTS y registro por versión. |
| 18 | Auditoría final de alcance, navegación, accesibilidad, aislamiento y despliegue. | 1–17 aplicables | Ficha huérfana, botón sin evidencia o carga C# no solicitada, regresión de perfil. | Cobertura de inventario, matriz por ejemplo, pruebas de tipos/build y UI, presupuesto real, revisión de licencias; cerrar pendientes o conservar exclusiones explícitas. |

### Pruebas transversales y registro

- Contenido: generador comprueba H2/H3/H4, primera ficha Definición, claves, enlaces, versión, requisitos y `Resultado esperado`. Rechazar ejecución integrada si no hay evidencia de versión y artefacto. Validar que el temario coincide con catálogo y que los errores intencionales son identificables.
- Ejemplos locales: construir en carpeta temporal aislada, SDK fijado. `dotnet restore --locked-mode` cuando exista lockfile; `dotnet build --no-restore`, `dotnet run --no-build`, `dotnet test` según familia; comprobar código de salida, stdout normalizado, advertencias por ID y excepciones por tipo. Para ejemplo erróneo, el fallo de build es el resultado esperado, no fallo del harness. EF/SQL Server requieren pruebas de proveedor real; xUnit puro no certifica traducción SQL. No usar bases personales.
- Navegador: prueba E2E con el motor real (sin stub para las aserciones de compilación/ejecución); tests unitarios del transporte con dobles sí sirven para timeout, protocolo y errores de UI. Verificar mensajes falsificados y atrasados, timeout en lazo infinito, salida excesiva, OOM/terminación cuando sea reproducible, no acceso al origen padre, red bloqueada, no filtración de código, no fuga de estado entre corridas/perfiles y reanudación con borrador.
- UI: modo claro/oscuro, escritorio y móvil, carga bajo demanda, rutas directas, búsquedas y favoritos, teclado, foco, cancelación, scroll y rotación. Pruebas del sitio: scripts de lint, test, typecheck y build reales del repositorio (descubrir `package.json` en P1, no inventar comandos); no afectar MDX, SQL WASM o Rust.
- Seguridad y versiones: ejecutar revisión de dependencias y avisos, comprobar manifests de assets, cabeceras reales de Cloudflare, aislamiento, no uso de secretos, actualización/rollback de versión y caché. Repetir pruebas del perfil al cambiar compilador/runtime/referencias, CSP o paquetes.

Evidencias propuestas en `verification/csharp-point-<n>.md` (o convención vigente). Cada registro contiene: fecha, commit, caso de prueba, comando, versiones exactas, entorno/OS/navegador, resultado rojo y motivo, cambio mínimo, resultado verde, logs/salida, archivos de evidencia, limitaciones, ejemplos acreditados y los que siguen locales. Para rendimiento: incluir método de medida, red, dispositivo y condiciones de caché. Para fallos: diferenciar comportamiento reproducido de infraestructura inaccesible y indicar qué falta repetir. Si no se puede ejecutar, la prueba queda pendiente y no se emite un resultado verde ficticio.

## 8. Decisiones pendientes y referencias

### Decisiones abiertas

| Decisión | Recomendación provisional | Evidencia que la resuelve | Impacto |
| --- | --- | --- | --- |
| Base LTS vs versión más reciente | C# 14/.NET 10 para estabilidad; C# 15 complementario | Aprobación del alcance y política de actualización | 1, 2, 5, 17 |
| Identidad y parser | `csharp`, slugs relativos; reutilizar esquema existente | Inspección del repo, `specs/`, SDD de SQL/Rust y contrato de práctica | 1, 6 |
| Motor y versiones exactas | Roslyn 5.0.0 como candidato y .NET 10 WASM; actualizar parche/paquete tras compatibilidad | Spike real P5 y revisión de seguridad/licencias | 5–7, 9–10, 12 |
| Aislamiento y egress | Worker en origen separado; sin red del código | Prueba de CSP, recursos, mensajes, ataques de fuga; si no pasa mantener local | 5–6, 18 |
| Presupuesto móvil/carga y persistencia de runtime | Umbrales provisionales §5/§6, reciclar Worker cuando proceda | Medición real escritorio/móvil; decisión de producto | 5–6, 9, 18 |
| Semántica de sugerencias | Léxica primero, semántica si soportada | Pruebas de LookupSymbols y/o CompletionService en WASM, coste | 10 |
| Ubicación de frameworks | Enlaces a áreas canónicas si existen; grupo E como extensión local | Inventario del catálogo real y revisión editorial | 1, 13–16 |
| SDK, paquetes, SQL Server y SO de verificación | Fijar versiones en cada proyecto; SQLite local por defecto | SDK y herramientas instaladas, CI, entorno Windows y DB desechable | 2–4, 8, 11–17 |

Ninguna decisión pendiente impide revisar el temario. P1 debe resolver esquema e identidad antes de generar contenido definitivo; P5/P6 son los bloqueos para habilitar ejecución integrada. La ampliación E puede recortarse o trasladarse a otras áreas sin duplicar conceptos.

### Referencias y trazabilidad

Consultas web: 29 de noviembre de 2026. Las fuentes adjuntas son principales para la progresión. Las fuentes adicionales verifican versiones, comportamiento y opciones técnicas que no cubren los textos históricos. Los enlaces son referencias directas; cada identificador usado antes corresponde a una fuente de esta sección.

| ID | Fuente y edición consultada | Decisión respaldada |
| --- | --- | --- |
| F01 | [Microsoft Learn — Guía de C#][F01], [referencia](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/), [especificación](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/). Documentación evolutiva; no equivale por sí sola a una edición fija. | Alcance de lenguaje, tipos, operadores, patrones, genéricos, LINQ, asincronía, reflexión, interop y Roslyn. |
| F02 | [C# Ya][F02], [21–40](https://www.tutorialesprogramacionya.com/csharpya/index.php?inicio=20), [41–60](https://www.tutorialesprogramacionya.com/csharpya/index.php?inicio=40), [61–80](https://www.tutorialesprogramacionya.com/csharpya/index.php?inicio=60), [81–100](https://www.tutorialesprogramacionya.com/csharpya/index.php?inicio=80), [101–104](https://www.tutorialesprogramacionya.com/csharpya/index.php?inicio=100). Se consultaron los índices, no cada una de las 104 lecciones. | Progresión, ejercicios y cobertura histórica de Windows Forms y ADO.NET. |
| F03 | [César de la Torre — Arquitectura N-Capas DDD .NET 4.0][F03], 11/03/2010, actualización abril 2017. Artículo de presentación, no libro completo. | Contexto histórico de DDD y capas; evitar dependencias obsoletas. |
| F04 | [Microsoft Learn — Arquitectura de microservicios en contenedores][F04], edición 7.0. | Extensión de arquitectura y contenedores, no referencia normativa C#. |
| F05 | [Microsoft Learn — Versiones del lenguaje][F05], [historia de C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history), [C# 14](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14). | Correspondencia C#/TFM y etiquetado de variantes; comprobar detalle de versión por ficha. |
| F06 | [Microsoft Learn — Releases, patches and support][F06]. | Base .NET 10 LTS y existencia de .NET 11 STS. |
| F07 | [Microsoft Learn — What's new in C# 15][F07]. | Contenido F y exclusión de preview; separar target. |
| F08 | Nate Barbettini, *El pequeño libro de ASP.NET Core*, `aspnet-core-pequeno-libro.pdf`, 137 páginas, 1.1.1 (2018-06-11), ASP.NET Core 2.0, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Se consultaron el índice, capítulos y registro de cambios; página 23 describe el proyecto de tareas. | Inspiración de ejercicio, CLI, servicios, DI, datos, seguridad, pruebas y despliegue; actualizar APIs y herramientas. |
| F09 | [Microsoft Learn — Nullable reference type warnings][F09], [nullable reference types](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-reference-types), [CS0029](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/cs0029). | Contrato de advertencias y errores; caso de muestra. |
| F10 | [Microsoft Learn — JS interop, WASM Browser App][F10], versión ASP.NET Core 10.0. | Host WASM, JavaScript interop; no prueba de Roslyn en AllDoc. |
| F11 | [Roslyn][F11], [licencia MIT](https://github.com/dotnet/roslyn/blob/main/License.txt), [licencias .NET](https://github.com/dotnet/core/blob/main/license-information.md). | API de compilación, licencia y distribución, comprobar avisos de todos los artefactos. |
| F12 | [NuGet — Microsoft.CodeAnalysis.CSharp 5.0.0][F12]. | Paquete candidato fijable; verificar versión real y compatibilidad browser durante P5. |
| F13 | [MicrosoftLearning/c-sharp-minor][F13], README consultado en rama main. | Precedente de compilación y ejecución, referencias y trimming. No certifica el host AllDoc. |
| F14 | [Microsoft Learn — ASP.NET Core 10: pruebas de integración][F14], [pruebas de Minimal API](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/test-min-api?view=aspnetcore-10.0). | WebApplicationFactory, TestServer y SQLite para pruebas relacionales; comprobar recetas concretas al implementar. |
| F15 | [Microsoft Learn — C# 14][F15]. | Características nuevas y apps basadas en archivo; verificar sintaxis CLI específica con SDK fijado. |
| F16 | [DotNetLab][F16], README rama main. | Alternativa de compilación WASM y separación Worker; enlaces externos, no prueba de AllDoc. |
| F17 | [Microsoft Learn — .NET on Web Workers][F17], ASP.NET Core 11.0. | Referencia de integración Worker con React, alternativa de SDK 11. |

[F01]: https://learn.microsoft.com/es-es/dotnet/csharp/
[F02]: https://www.tutorialesprogramacionya.com/csharpya/
[F03]: https://devblogs.microsoft.com/cesardelatorre/nuestro-nuevo-libro-guia-de-arquitectura-n-capas-ddd-net-4-0-y-aplicacion-ejemplo-en-disponibles-para-download-en-msdn-y-codeplex/
[F04]: https://learn.microsoft.com/es-es/dotnet/architecture/microservices/
[F05]: https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning
[F06]: https://learn.microsoft.com/en-us/dotnet/core/releases-and-support
[F07]: https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15
[F08]: https://github.com/nbarbettini/little-aspnetcore-book/releases
[F09]: https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/nullable-warnings
[F10]: https://learn.microsoft.com/en-us/aspnet/core/client-side/dotnet-interop/wasm-browser-app?view=aspnetcore-10.0
[F11]: https://github.com/dotnet/roslyn
[F12]: https://www.nuget.org/packages/Microsoft.CodeAnalysis.CSharp/5.0.0
[F13]: https://github.com/MicrosoftLearning/c-sharp-minor
[F14]: https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0
[F15]: https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14
[F16]: https://github.com/jjonescz/DotNetLab
[F17]: https://learn.microsoft.com/en-us/aspnet/core/client-side/dotnet-on-webworkers?view=aspnetcore-11.0

### Estado de verificación del SDD

- Se leyó `guia-sdd-lenguajes.md`, el TXT con las cuatro fuentes y el PDF adjunto; se consultaron las cuatro páginas principales, los seis índices del tutorial, las referencias de versiones y documentación técnica adicional indicada arriba. No se rastreó recursivamente cada sitio ni se descargó el libro completo de DDD.
- No se tuvo acceso a los documentos independientes `sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md` ni al repositorio AllDoc. Se conserva el contexto declarado en la guía adjunta; compatibilidad exacta del parser, rutas físicas y protocolo queda pendiente en P1/P6.
- No se encontró el ejecutable `dotnet` en el entorno de elaboración; no se ejecutaron los programas ni se desplegó el motor. Todas las salidas, diagnósticos, comandos de proyecto y presupuestos de este SDD son referencias o criterios de aceptación, no resultados observados.
- Este documento es el diseño, no `specs/csharp.md`, un proyecto compilado ni un compromiso de que los ejemplos se ejecutan en el navegador. El punto 1 es la primera implementación solicitada por separado.
