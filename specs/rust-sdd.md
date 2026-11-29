# AllDoc — SDD de Rust

Rust se incorpora a **Lenguajes** como un temario progresivo de fichas breves, con ejemplos propios y resultados verificables. La jerarquía y las convenciones editoriales servirán de referencia para los siguientes lenguajes. El alcance de cada temario seguirá las dependencias de su lenguaje.

**Decisión de ejecución.** AllDoc integra todos los ejemplos de Rust cuya compilación y ejecución en el navegador se comprueben con WebAssembly y con los archivos estáticos del despliegue actual. La cobertura se amplía por ejemplo y navegador conforme pasan las pruebas. Para los demás casos, «Ejecutar en tu entorno» ofrece código copiable e instrucciones de `rustc` o Cargo. El temario puede publicarse por bloques con independencia de la prueba del compilador.

## 1. Punto de partida

La base de `tmp/Rust` contiene 18 archivos de contenido en cinco carpetas. El primer bloque editorial registra el destino de cada archivo y las decisiones de conservar, dividir, completar o corregir. El Markdown versionado debe contener todo lo necesario para generar y comprobar las fichas a partir de entonces. `tmp/` se usa como material de referencia local.

| Grupo local | Contenido y revisión |
| --- | --- |
| Hola Mundo | Separar la instalación, la estructura del proyecto Cargo y el primer programa. Mantener comandos de terminal y código Rust identificados por separado. |
| Print | Explicar `println!`, interpolación y argumentos posicionales. Completar con `print!`, formato y salida de diagnóstico según su propósito. |
| Comentarios | Conservar comentarios de línea y bloque. Introducir los comentarios de documentación y retomar sus ejemplos ejecutables en Pruebas. |
| Variables | Completar `let`, `mut`, `const`, *shadowing* y ámbito. Mostrar el ejemplo que usa `secreto` fuera del bloque como error intencional y adjuntar su corrección. |
| Tipos de datos | Revisar inferencia, enteros, flotantes, booleanos, `char`, tuplas, arrays y `as`. Completar el archivo vacío de *underflow* junto a los límites de enteros y precisar cuándo interviene la configuración de desbordamiento. Introducir las conversiones comprobadas cuando se haya explicado `Result`. |

De SQL se toma el método. Una lección de origen puede dar lugar a varios grupos o fichas si se consultan de forma independiente. Lo que solo tiene sentido como variante se conserva junto a su concepto. Se mantienen el orden pedagógico, las claves estables y la verificación de ejemplos con un entorno real. [SDD de SQL](sql-sdd.md) · [Guía editorial de AllDoc](guia-apuntes-herramientas.md) · [Lección inicial de Aprende SQL](https://www.aprendesql.dev/consultas-select-basicas) · [Tipos de datos en Rust](https://doc.rust-lang.org/book/ch03-02-data-types.html)

## 2. Temario y dependencias

La referencia inicial es **Rust estable, edición 2024**. La verificación de cada entrega registra la versión efectiva de `rustc` y Cargo. Las fichas distinguen la edición del lenguaje, el perfil de compilación y los requisitos de plataforma cuando afectan al ejemplo. La edición 2024 y la progresión de los conceptos se contrastan con fuentes oficiales. [Rust Edition Guide](https://doc.rust-lang.org/edition-guide/rust-2024/index.html) · [The Rust Programming Language](https://doc.rust-lang.org/book/ch00-00-introduction.html)

| Orden | Grupos | Cobertura mínima |
| --- | --- | --- |
| 1 | Hola Mundo · Salida y formato · Comentarios · Variables · Tipos | `fn main()` y Cargo básico, `println!`, binding, ámbito, shadowing, tipos escalares y compuestos, división y límites de enteros. |
| 2 | Expresiones y operadores · Control de flujo · Funciones | Bloques, expresión final y punto y coma, `if` y `else`, rangos, `loop`, `while`, `for`, `break`, `continue`, parámetros y retorno. |
| 3 | Ownership · Referencias y préstamos · Slices y texto | Move, `Copy`, `Clone`, ámbito y destrucción, `&T`, `&mut T`, conflictos de préstamos, `&[T]`, `String`, `&str` y UTF-8. |
| 4 | Structs y métodos · Enums y patrones · Colecciones · Errores y conversiones | `struct`, `impl`, receptores, patrones, `match`, `if let`, `Option`, `Vec`, `HashMap`, `panic!`, `Result`, `?`, `parse` y `TryFrom`. |
| 5 | Módulos, crates y Cargo · Genéricos · Traits · Lifetimes | Visibilidad, `mod` y `use`, paquete y crate, binario y biblioteca, dependencias y lockfile, parámetros de tipo, bounds, anotaciones de lifetime y elisión. |
| 6 | Closures · Iteradores · Pruebas · Ejemplo integrador | Captura y `move`, `iter` y `into_iter`, adaptadores y consumidores, pruebas unitarias, de integración y de documentación. Una utilidad de inventario combina tipos propios, colecciones, errores e iteradores. |
| Ampliación | Concurrencia · Async · Macros · Unsafe y FFI | Fichas después del núcleo, con dependencias y entorno explícitos. La cobertura editorial de estos temas sigue la misma regla de ejecución. |

`cargo new` aparece al principio para poder empezar. La organización de crates y dependencias se profundiza cuando el lector ya necesita varios archivos. `println!` se presenta como una macro disponible desde el primer programa. La sintaxis para definir macros pertenece a su propio grupo avanzado.

La ampliación de Concurrencia añade ocho fichas. Los ejemplos que crean hilos se ejecutan con Rust nativo. El panel ofrece los ejemplos comprobados con WASIp1. [Evidencia de Concurrencia](verification/rust-concurrencia.md)

La ampliación de Async añade ocho fichas sobre futuros, `await`, ejecutores y cancelación. El ejecutor que espera un aviso de otro hilo se prueba en Rust nativo. [Evidencia de Async](verification/rust-async.md)

La ampliación de Macros añade ocho fichas con expansiones declarativas, higiene, diagnósticos y un proyecto Cargo para las tres formas procedimentales. [Evidencia de Macros](verification/rust-macros.md)

Unsafe y FFI completa los 27 grupos del temario con ocho fichas sobre contratos de seguridad, punteros, ABI y un proyecto que enlaza Rust y C. [Evidencia de Unsafe y FFI](verification/rust-unsafe-y-ffi.md)

## 3. Contrato editorial y navegación

- La fuente editorial será `specs/rust.md`. Sigue el formato de la [guía de apuntes](guia-apuntes-herramientas.md) con grupos, fichas y ejemplos. Cada grupo empieza con **Definición**. Los títulos visibles quedan sin numeración y las claves de ruta se mantienen estables.
- Cada ficha incluye una definición breve, palabras de búsqueda, «Para recordar» y una nota cuando aclara un requisito o error frecuente. Usa nombres originales en inglés para la sintaxis y los tipos y redacción propia en español.
- Cada ejemplo tiene un punto de partida reproducible, un objetivo concreto y un resultado identificable. La documentación distingue programas que producen salida, ejemplos que fallan al compilar, errores de ejecución y pruebas. Los ejemplos con `Cargo.toml` u otros archivos identifican su ruta y los pasos para correrlos localmente.
- En los ejemplos ejecutables del núcleo se prefiere un `main.rs` autocontenido con biblioteca estándar. Se pueden reutilizar pequeños datos de inventario o pedidos declarados en el programa, y archivos de muestra cuando la lección trata la lectura de archivos. Las fichas de Rust se entienden con sus propios datos de entrada.
- Se usa un árbol **Lenguajes → Rust → Grupo → Ficha** con grupos colapsables, empezando contraídos. Las rutas bajo `/apuntes/lenguajes/rust/` tienen identidad única para catálogo, sidebar, búsqueda, recientes y favoritos. Un enlace directo abre los ancestros de la ficha.
- Se reutiliza el generador de fichas donde encaje. El parser compartido hoy asume Análisis de datos y un bloque de preparación. La integración de Rust debe aceptar el área y permitir fichas con datos autocontenidos, conservando los valores predeterminados y resultados de los demás temarios. [Generador actual](../scripts/lib/course-notes.mjs)

## 4. Práctica según el entorno comprobado

| Disponibilidad | Qué ve el lector |
| --- | --- |
| Ejemplo verificado en el navegador del lector | «Probar este ejemplo» abre el mismo panel contextual de AllDoc y prepara el código. El usuario decide cuándo ejecutar. Se muestran la salida real y los diagnósticos de esa versión compilada. |
| Ejemplo con error de compilación intencional | El apunte muestra el diagnóstico esperado y la corrección. «Probar este ejemplo» permite observarlo en el panel cuando el error está reproducido con el compilador del navegador. |
| Ejemplo pendiente de verificación, incompatible con ese navegador o dependiente de servidor | «Ejecutar en tu entorno» muestra el código, el resultado de referencia y los pasos con `rustc` o Cargo. Para proyectos, indica los archivos, dependencias y comandos necesarios. |

El panel, si se habilita, usa CodeMirror y el flujo contextual existente. Empieza con un solo `main.rs` editable y el autocompletado de Rust que pueda verificarse en el navegador. Se identifican como sugerencias básicas las palabras clave y plantillas de código. El completado semántico se ofrece si el motor local acredita que resuelve símbolos y tipos.

El borrador es de Rust y se conserva en IndexedDB al cambiar de ficha o recargar. Cargar otro ejemplo es una acción explícita con recuperación del borrador anterior. El panel muestra **Editor → Resultado**. La salida contiene `stdout`, `stderr` o el diagnóstico del compilador, con línea y columna cuando el motor las aporta. La referencia al archivo y a la revisión evita atribuir una salida anterior al código actual. En móvil se adapta al teclado y al espacio disponible. El botón y `Cmd/Ctrl+Enter` ejecutan el mismo programa, incluido `main`. Para Rust, compilar el archivo completo conserva sus imports, tipos y funciones auxiliares.

La primera prueba usa un solo archivo y el subconjunto de biblioteca estándar soportado por el destino. Una vez validado ese entorno, se prueban los demás ejemplos del temario por grupo. Los proyectos Cargo, crates de terceros y funciones de sistema pasan al panel cuando sus requisitos se puedan satisfacer y verificar en el navegador. Así pueden convivir ambos modos dentro de una misma ficha. Un backend de ejecución tendría alcance y criterios propios en una futura entrega.

## 5. Comprobación del compilador en navegador

La prueba técnica se acota a una integración mínima con los archivos estáticos y el mecanismo de aislamiento de AllDoc. Se evalúa primero una distribución de `rustc` que pueda alojarse localmente y fijarse a una versión. Existen demostraciones públicas de compilación en navegador con `rustc` adaptado. Su compatibilidad con AllDoc debe medirse. Rubrc declara desarrollo preliminar y requiere COOP/COEP. La viabilidad depende también de que esos requisitos encajen con el origen de práctica. [weblings](https://github.com/AngelOnFira/weblings) · [Rubrc](https://github.com/oligamiq/rubrc#features) · [Despliegue del runtime actual](practice-runtime-deployment.md)

El criterio es compilar **el texto editado por el usuario** dentro del navegador. Ejecutar un WASM precompilado es suficiente para una demostración fija. Para el editor se necesita además un compilador local y un destino que exponga la salida estándar. `wasm32-wasip1` es una opción a comprobar junto con su implementación de WASI. En `wasm32-unknown-unknown`, el `println!` de la biblioteca estándar no produce salida. El playground oficial de Rust compila en su backend. El playground experimental de rustd se queda fuera del mínimo para el núcleo porque su demo usa `core` y omite el análisis de préstamos. [WebAssembly mínimo](https://doc.rust-lang.org/rustc/platform-support/wasm32-unknown-unknown.html) · [WASIp1](https://doc.rust-lang.org/rustc/platform-support/wasm32-wasip1.html) · [Rust Playground oficial](https://github.com/rust-lang/rust-playground#architecture) · [Alcance del playground de rustd](https://github.com/DioxusLabs/rustd/blob/main/docs/playground.md)

Para habilitar ejecución local, la prueba debe aportar evidencia de estas condiciones.

1. **Compilación real.** Funciona un `println!`, se modifica su salida desde el editor y la siguiente compilación refleja ese cambio. También compilan ejemplos con `String`, `Vec`, funciones y control de flujo de la edición elegida.
2. **Diagnósticos reales.** Un uso de valor movido o un préstamo inválido falla al compilar con un diagnóstico identificable. Un programa que produce `panic!` reporta el error de ejecución después de una compilación exitosa.
3. **Entrega estática.** Se fijan versión, licencia, tamaños y hashes de los archivos. Compilador, biblioteca y demás dependencias se cargan desde orígenes estáticos permitidos y el código se procesa en el Worker. Con los archivos ya cargados, editar y volver a ejecutar funciona con la red bloqueada.
4. **Aislamiento y recuperación.** Se conserva la separación del origen de práctica, con mensajes validados y sin acceso del programa a la red o al estado de la app. Se comprueban límites de tiempo y salida, cancelación, recuperación tras un bucle y rechazo de resultados de revisiones anteriores.
5. **Compatibilidad y costo.** Se mide la descarga inicial, tiempo de preparación, recompilación y comportamiento en celular, tableta y escritorio. Se verifican Chromium, Firefox y WebKit para identificar en cuáles puede habilitarse. La portada y la lectura de una ficha cargan únicamente sus recursos editoriales.

La evidencia registra el destino, la versión del compilador, los navegadores y los ejemplos que pasan. Cuando se acredita el entorno, cada ejemplo compatible se integra en el runtime diferido. Los fallos de compatibilidad solo afectan a los ejemplos o navegadores en los que se reproducen. Si ningún candidato cumple las condiciones del despliegue estático, las fichas se publican con «Ejecutar en tu entorno».

## 6. Secuencia de entregas y TDD

| Punto | Entrega | Evidencia mínima |
| --- | --- | --- |
| 1 | Inventario y contrato editorial. Mapear los 18 archivos, fijar el árbol, las claves iniciales y la distinción entre clases de ejemplo. | Completado. Las 18 fuentes tienen destino, el árbol fija 27 grupos y 107 fichas previstas, y 11 pruebas validan el contrato. [Evidencia y formato](verification/rust-point-1.md) |
| 2 | Publicar la base de `tmp/Rust` revisada, más expresiones, control de flujo y funciones. | Completado. 45 fichas integradas y 49 casos de Chromium aprobados en siete tamaños. Se verificaron las salidas y los diagnósticos con Rust nativo. [Evidencia y comandos](verification/rust-point-2.md) |
| 3 | Completar ownership, préstamos, texto, tipos propios, colecciones y errores. | Completado. 30 fichas y 36 casos nuevos verificados con Rust nativo. Pasaron los 56 casos de Chromium en siete tamaños. [Evidencia y comandos](verification/rust-point-3.md) |
| 4 | Completar módulos y Cargo, genéricos, traits, lifetimes, closures, iteradores y pruebas. | Completado. 28 fichas y 31 ejemplos nuevos verificados. Pasaron las cuatro pruebas del inventario y los 63 casos de Chromium en siete tamaños. [Evidencia y comandos](verification/rust-point-4.md) |
| 5 | Comprobar la compilación en navegador, en paralelo con lo editorial. | Prueba técnica completada. Compilación y reejecución sin red con Weblings en Chromium, Firefox y WebKit. El informe registra diagnóstico, recuperación, límites de salida, tamaños y tiempos. [Evidencia y reproducción](verification/rust-point-5.md) |
| 6 | Integrar el alcance acreditado y ampliar la cobertura conforme se validen más ejemplos. | Editor contextual habilitado para Rust y 102 ejemplos cotejados con WASI. Pasaron los casos de Chromium, Firefox y WebKit y la regresión de SQL y pandas. [Evidencia de la integración](verification/rust-point-6.md) |

Las pruebas de ejemplos usan `rustc`, `cargo test` o `rustdoc` en el entorno de desarrollo o CI. Son código editorial conocido del repositorio. El diagnóstico se compara por clase y, cuando sea útil, código de error en la versión fijada. Para salidas deterministas se compara el valor o el texto pertinente. Cada bloque se cierra con sus pruebas de contenido, tipos, build y los recorridos de UI afectados. [cargo test](https://doc.rust-lang.org/cargo/commands/cargo-test.html) · [Pruebas de documentación](https://doc.rust-lang.org/rustdoc/write-documentation/documentation-tests.html)

## 7. Referencias pedagógicas

Aprende SQL y el resultado publicado de AllDoc fijan el precedente de granularidad y ejemplos. Para Rust se usan los archivos aportados por el usuario y el índice de conceptos del libro oficial. El dominio de Aprende Rust no fue accesible durante el análisis. Su autor publica el alcance general, la edición y el propósito de los ejercicios en su perfil de GitHub Stars y en el repositorio público del curso. Las fichas tendrán explicaciones, escenarios y ejemplos propios. [Aprende SQL](https://www.aprendesql.dev/) · [Aprende Rust](https://aprenderust.dev/) · [Temario descrito por su autor](https://stars.github.com/profiles/midudev) · [Repositorio público de Aprende Rust](https://github.com/midudev/aprenderust-issues) · [Libro oficial de Rust](https://doc.rust-lang.org/book/)
