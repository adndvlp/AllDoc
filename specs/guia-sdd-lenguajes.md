# Guía para redactar el SDD de un lenguaje en AllDoc

Usa el lenguaje que te indique y las fuentes confiables que ya tienes adjuntas. Entrega un único archivo Markdown llamado `<lenguaje>-sdd.md`, con el título `AllDoc — SDD de <Lenguaje>`. Debe servir para revisar el alcance y después implementar el lenguaje punto por punto. Incluye el temario, las decisiones técnicas y las pruebas necesarias para cada entrega.

## Cómo usar las fuentes

- Empieza por la documentación oficial, la referencia del lenguaje y las notas de versión para verificar sintaxis y comportamiento. Usa cursos, índices y apuntes adjuntos para entender la progresión y localizar huecos. Redacta explicaciones y ejemplos propios en español, conservando los nombres originales de la sintaxis, APIs y tipos.
- Registra qué material utilizaste, qué versión o edición describe y qué decisión respalda. Si las fuentes abarcan entornos distintos, identifica cuál corresponde a cada afirmación. Si hay un temario o apuntes de partida, indica qué conviene conservar, dividir, completar o corregir y en qué grupo quedará.
- Distingue los hechos respaldados por fuentes, las decisiones propuestas y las comprobaciones pendientes. Usa citas cerca de las afirmaciones sobre semántica, compatibilidad y requisitos. Si falta evidencia, registra la comprobación necesaria. Deja las preguntas para las decisiones que bloqueen el diseño.

## Contexto que debe conservar el diseño

AllDoc es un sitio de consulta rápida y práctica. Usa Docusaurus, React, TypeScript, MDX y CodeMirror. El sitio se publica en Cloudflare Pages y los archivos estáticos de práctica se sirven desde un origen separado en Cloudflare Workers Static Assets. La ejecución integrada ocurre dentro del navegador, bajo demanda, a través del entorno aislado de práctica. Los ejemplos que necesiten un servidor de compilación o ejecución, un servicio externo indispensable o un entorno nativo se documentan con código y pasos para el entorno del lector.

La estructura es **Lenguajes → Lenguaje → Grupo → Ficha**. Los grupos empiezan contraídos y su primera ficha se llama **Definición**. Las fichas se generan a partir de un Markdown versionado. Las rutas y claves identifican los conceptos en el catálogo, el menú, la búsqueda, los favoritos y los recientes. Si un lenguaje aparece en varias áreas, conserva una identidad de contenido y de práctica compartida cuando represente el mismo concepto.

SQL y Rust ilustran dos decisiones que puedes combinar según el lenguaje.

- **SQL** documenta variantes por dialecto y ejecuta los ejemplos compatibles con SQLite WASM. Un dataset relacional compartido permite practicar combinaciones y consultas libres. Cambiar de ficha conserva la sesión y el esquema real alimenta las sugerencias de tablas y columnas. [SDD de SQL](sql-sdd.md)
- **Rust** compila el `main.rs` editado en el navegador con `rustc` en WebAssembly y destino WASIp1. Puede mostrar salida real y diagnósticos. Los ejemplos autocontenidos llevan sus propios datos. Los proyectos Cargo, las operaciones que requieren hilos nativos y el proyecto con C conservan sus archivos y comandos para ejecutarlos localmente. [SDD de Rust](rust-sdd.md) · [Evidencia de integración](verification/rust-point-6.md)

## Secciones que debe incluir el SDD

### 1. Punto de partida y alcance

Indica el nombre del lenguaje, el objetivo en AllDoc y la versión o edición de referencia. Identifica los requisitos del lector y el alcance del material adjunto. Cuando haga falta, diferencia la especificación del lenguaje, su compilador o intérprete, el runtime y las herramientas de proyecto. Registra las variantes, versiones o plataformas que cambien la sintaxis o el comportamiento de los ejemplos.

Incluye un inventario breve del material inicial con sus destinos en el temario. Si el lenguaje parte de fuentes de referencia, identifica de qué fuente sale cada bloque y qué contenido se añadirá para completar sus prerrequisitos. Señala qué temas entran en la primera entrega y cuáles se incorporarán en bloques posteriores.

### 2. Temario y dependencias

Entrega un árbol concreto de grupos y fichas en orden pedagógico. Para cada grupo, indica su título, clave, subtemas, prerrequisitos y bloque de publicación. Cada grupo empieza con **Definición**. Usa claves en minúsculas y con guiones. Los títulos visibles conservan el nombre técnico y prescinden de numeración.

Agrupa las variantes junto al concepto que explican. Separa funciones o reglas que el lector buscaría de forma independiente. Propón un ejercicio integrador que combine los conceptos ya introducidos y declara lo que necesita para ejecutarse. El número de fichas y entregas depende del alcance del lenguaje y de sus fuentes.

### 3. Contrato editorial y navegación

Define la fuente `specs/<lenguaje>.md`, con `##` para grupos, `###` para fichas y `####` para ejemplos. Cada ficha debe incluir **Clave**, **Definición**, **Búsqueda**, **Para recordar** y, cuando ayude a resolver una diferencia o un error habitual, **Nota**. Cada ejemplo tiene un objetivo, código o pasos, sus requisitos y un **Resultado esperado** observable. Incluye una ficha breve de muestra para comprobar que el contrato encaja con el lenguaje. [Formato editorial de AllDoc](guia-apuntes-herramientas.md)

- Declara qué se espera observar en cada ejemplo. Puede ser una salida, un valor, una tabla, un efecto verificable, un diagnóstico de compilación, un error de ejecución, una prueba o un procedimiento. En un error intencional, incluye el diagnóstico de referencia y una corrección o explicación.
- Si el resultado depende de la versión, el orden, la aleatoriedad, la hora o la plataforma, fija esas condiciones o indica qué propiedad se puede verificar. Distingue el resultado de referencia de lo observado en una ejecución real.
- Describe las rutas previstas bajo `/apuntes/lenguajes/<lenguaje>/`. Comprueba que una ruta directa abra sus grupos en el menú y que el concepto se pueda encontrar por sintaxis, términos equivalentes o código de diagnóstico cuando aplique.

### 4. Datos, archivos y proyectos

Decide qué preparación necesita la práctica. Para ejemplos sencillos, incluye sus datos de entrada en el programa. Si el temario trabaja con datos, propone una semilla reproducible y suficientemente variada para practicar más de una ficha. Declara tipos, entidades, relaciones, casos de borde y consultas u operaciones representativas según el lenguaje. Define qué estado permanece al cambiar de ejemplo y qué datos recupera el reinicio del entorno.

Para ejemplos con varios archivos, indica la ruta relativa de cada archivo, su contenido o finalidad, las dependencias y los comandos desde el directorio correcto. Si hace falta una herramienta local, plataforma o servicio, deja la preparación junto al ejemplo. Mantén disponibles sus pasos aunque la cobertura del navegador se publique más tarde.

### 5. Ejecución y alternativas de navegador

Evalúa la práctica **por ejemplo y por entorno**. Para el navegador, identifica qué motor, intérprete, transpilador o compilador procesa el texto editado por el usuario. Una demo precompilada puede ilustrar un resultado fijo. Para habilitar **Probar este ejemplo**, la prueba debe ejecutar el código editado en el navegador y mostrar el cambio en su resultado.

Si hay varias alternativas, incluye las pertinentes que puedas respaldar con las fuentes. Describe versión, destino, biblioteca estándar, dependencias, APIs, archivos y paquetes que admite cada una. Indica el costo de carga y memoria cuando sea relevante, la licencia y los requisitos de hosting, CSP y orígenes. Distingue lo documentado por el proveedor de lo comprobado en AllDoc. Un playground público cuya compilación ocurre en servidor se documenta como una opción externa.

Usa esta tabla o un equivalente para las familias de ejemplos que cambien de entorno. Señala las excepciones cuando una misma ficha incluya variantes con requisitos distintos.

| Ejemplo o familia | Requisitos | Evidencia en navegador | Acción prevista | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| Ejemplo verificado en el navegador del lector | Motor, versión y archivos requeridos | Ejecución del código editado en el motor indicado | **Probar este ejemplo** | Pruebas adicionales si cambia la versión o una dependencia |
| Candidato viable | Condiciones para cargar y ejecutar | Validación pendiente | **Ejecutar en tu entorno** hasta acreditar la práctica integrada | Prueba técnica que decide el alcance |
| Ejemplo dependiente de herramientas nativas o de servidor | Runtime, servicio, proyecto y requisitos | Entorno propio | **Ejecutar en tu entorno** | Comando local y resultado reproducible |

Si todavía hay dudas sobre un candidato, propone una prueba técnica acotada. Debe comprobar que se ejecuta un primer ejemplo, que una edición altera la salida, que se obtiene un diagnóstico real y que el código se puede volver a ejecutar con la red bloqueada después de cargar los recursos estáticos. Registra navegadores y versiones, tiempo de preparación, tamaño real de los artefactos y límites observados. Reserva la práctica integrada para los casos que superen la comprobación.

### 6. Integración con el editor de AllDoc

Para el alcance verificable en navegador, explica cómo reutilizar el panel contextual. El panel se abre desde una ficha y cambia de contexto al navegar a otra herramienta. **Probar este ejemplo** prepara el código y conserva el borrador recuperable. El usuario elige cuándo ejecutar. Describe qué constituye la unidad de ejecución, por ejemplo el archivo completo o una selección cuando el lenguaje lo admita. El botón y el atajo deben aplicar la misma regla.

- Define lo que el usuario verá en **Editor → Resultado**. Añade **Datos** encima del editor cuando la práctica tenga un dataset. Identifica el motor y muestra salida real, diagnósticos con ubicación cuando estén disponibles y a qué revisión del código pertenece el resultado.
- Describe las sugerencias que pueden verificarse. Indica si provienen de sintaxis, símbolos, tipos, APIs o del esquema de datos. Usa el alcance acreditado por el motor y comprueba que las sugerencias se insertan en la posición correcta.
- Mantén la carga diferida del editor y sus dependencias, la separación de orígenes, el control de mensajes y el aislamiento del Worker. Define cancelación, tiempo límite, salida acotada y recuperación sin perder el borrador. Comprueba los estados de preparación y error, foco, teclado, rotación y uso en pantallas estrechas según el alcance del cambio.

### 7. Secuencia de entregas y TDD

Numera entregas pequeñas y revisables. El primer punto debe fijar el inventario, el árbol y el contrato editorial con una comprobación concreta. Ordena después los bloques de contenido y la prueba técnica del motor según sus dependencias. El temario debe poder avanzar con pasos locales mientras se acredita la práctica integrada. Integra el motor después de la comprobación y amplía la cobertura a medida que se verifique cada familia de ejemplos. Cada punto se implementa cuando el usuario lo pida.

| Punto | Entregable y alcance | Dependencias | Prueba roja | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol y un ejemplo mínimo del contrato | Fuentes y alcance acordado | La prueba identifica la ficha, ruta o representación editorial que falta | El contrato se valida y se puede usar para generar el primer bloque |
| … | Bloque editorial, prueba técnica o integración concreta | Puntos previos necesarios | Comportamiento observable que debe fallar antes del cambio | Prueba verde, comandos, versión y resultados que se deben registrar |

Aplica TDD a cada comportamiento que cambie. Empieza con una prueba que demuestre el fallo funcional y conserva su condición al pasar a verde. Un fallo de infraestructura se documenta como un bloqueo de la verificación. Incluye, según el alcance, pruebas de contenido y rutas, salidas y errores del motor real, persistencia, aislamiento, regresiones de otros perfiles, tipos, build y UI en los tamaños y navegadores relevantes. Para el entorno propio, comprueba los comandos y resultados con su compilador o intérprete cuando esté disponible. Registra las ejecuciones reales cuando se hagan, con su alcance y evidencia. Los resultados aún por comprobar quedan como criterios de aceptación.

### 8. Decisiones pendientes y referencias

Termina con las decisiones abiertas, la evidencia que las resolvería y el impacto sobre los puntos del plan. Incluye las fuentes usadas y señala qué decisiones sustentan. Si ya cuentas con evidencia de ejecución, indica la versión, el entorno y el resultado que se observó.

Puedes usar estos archivos de AllDoc como referencia adicional cuando estén disponibles. [SDD de SQL](sql-sdd.md) · [SDD de Rust](rust-sdd.md) · [Guía de apuntes](guia-apuntes-herramientas.md) · [Contrato de práctica](practice-sdd.md) · [Despliegue estático](practice-runtime-deployment.md)
