// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const rustCurriculum = [
  {
    "key": "hola-mundo",
    "label": "Hola Mundo",
    "children": [
      {
        "id": "lenguajes/rust/hola-mundo/definicion",
        "label": "Definición",
        "description": "Rust es un lenguaje compilado. En un programa ejecutable, `fn main()` define el punto donde empieza el código del programa."
      },
      {
        "id": "lenguajes/rust/hola-mundo/instalacion",
        "label": "Instalar Rust",
        "description": "`rustup` instala y actualiza herramientas de Rust. El canal estable incluye `rustc`, que compila archivos, y `cargo`, que gestiona proyectos."
      },
      {
        "id": "lenguajes/rust/hola-mundo/rustc-y-cargo",
        "label": "rustc y Cargo",
        "description": "`rustc` puede compilar un archivo suelto. Cargo lee `Cargo.toml` y coordina comandos como `cargo check`, `cargo build` y `cargo run`."
      },
      {
        "id": "lenguajes/rust/hola-mundo/primer-programa",
        "label": "Primer programa",
        "description": "Las llaves delimitan el cuerpo de `main`. Dentro puedes invocar `println!` para escribir un texto y terminar la línea."
      },
      {
        "id": "lenguajes/rust/hola-mundo/proyecto-cargo",
        "label": "Crear un proyecto con Cargo",
        "description": "`cargo new inventario` crea un proyecto binario con un manifiesto `Cargo.toml` y un punto de entrada en `src/main.rs`."
      }
    ]
  },
  {
    "key": "salida-y-formato",
    "label": "Salida y formato",
    "children": [
      {
        "id": "lenguajes/rust/salida-y-formato/definicion",
        "label": "Definición",
        "description": "Las macros de formato combinan texto y valores. `println!` escribe en la salida estándar y `eprintln!` escribe en la salida de diagnóstico."
      },
      {
        "id": "lenguajes/rust/salida-y-formato/println",
        "label": "println!",
        "description": "`println!` escribe una cadena formateada en `stdout` y añade un salto de línea. Con `println!()` puedes imprimir una línea en blanco."
      },
      {
        "id": "lenguajes/rust/salida-y-formato/print",
        "label": "print!",
        "description": "`print!` escribe en `stdout` sin añadir un salto de línea. Puedes usarlo para completar una línea en varias llamadas."
      },
      {
        "id": "lenguajes/rust/salida-y-formato/interpolacion",
        "label": "Interpolación y argumentos posicionales",
        "description": "En una cadena de formato, `{nombre}` captura una variable del ámbito. Los marcadores numerados como `{0}` apuntan a argumentos por su posición, desde cero."
      },
      {
        "id": "lenguajes/rust/salida-y-formato/formato",
        "label": "Precisión y formato de depuración",
        "description": "`{valor:.2}` fija dos decimales al mostrar un flotante. `{:?}` usa el formato `Debug`, útil para inspeccionar colecciones y otros valores."
      },
      {
        "id": "lenguajes/rust/salida-y-formato/stderr",
        "label": "Salida de diagnóstico con eprintln!",
        "description": "`eprintln!` escribe un mensaje con salto de línea en `stderr`. El estado de salida del proceso permanece igual."
      }
    ]
  },
  {
    "key": "comentarios",
    "label": "Comentarios",
    "children": [
      {
        "id": "lenguajes/rust/comentarios/definicion",
        "label": "Definición",
        "description": "Los comentarios explican decisiones del código. Rust también admite comentarios de documentación que `rustdoc` presenta junto a los elementos descritos."
      },
      {
        "id": "lenguajes/rust/comentarios/linea-y-bloque",
        "label": "Comentarios de línea y bloque",
        "description": "`//` comenta hasta el fin de la línea. `/* ... */` abarca un bloque y admite comentarios de bloque anidados."
      },
      {
        "id": "lenguajes/rust/comentarios/documentacion",
        "label": "Comentarios de documentación",
        "description": "`///` documenta el elemento que sigue. `//!` documenta el módulo o crate que contiene el comentario."
      }
    ]
  },
  {
    "key": "variables",
    "label": "Variables",
    "children": [
      {
        "id": "lenguajes/rust/variables/definicion",
        "label": "Definición",
        "description": "Un binding vincula un nombre con un valor. `let` crea un binding local y `mut` permite cambiarlo. Su ámbito determina dónde puedes usar el nombre."
      },
      {
        "id": "lenguajes/rust/variables/let",
        "label": "let",
        "description": "`let` declara un binding local e inmutable por defecto. Puedes inicializarlo en la declaración o asignarle el valor una vez antes de leerlo."
      },
      {
        "id": "lenguajes/rust/variables/mut",
        "label": "mut",
        "description": "`let mut` permite reasignar un binding local. Las asignaciones posteriores deben respetar su tipo."
      },
      {
        "id": "lenguajes/rust/variables/const",
        "label": "const",
        "description": "Una constante declarada con `const` requiere un tipo explícito y una expresión que pueda evaluarse al compilar. Puede declararse dentro de una función o en el módulo."
      },
      {
        "id": "lenguajes/rust/variables/shadowing",
        "label": "Shadowing",
        "description": "Una nueva declaración `let` puede reutilizar un nombre y ocultar el binding anterior en ese ámbito. El nuevo binding puede tener otro tipo."
      },
      {
        "id": "lenguajes/rust/variables/ambito-de-bloque",
        "label": "Ámbito de bloque",
        "description": "Un nombre declarado dentro de `{ }` deja de estar disponible al salir del bloque. Rust marca las referencias a ese nombre fuera del ámbito."
      }
    ]
  },
  {
    "key": "tipos",
    "label": "Tipos",
    "children": [
      {
        "id": "lenguajes/rust/tipos/definicion",
        "label": "Definición",
        "description": "El compilador determina el tipo de cada valor. Los escalares incluyen enteros, flotantes, booleanos y caracteres. Las tuplas y los arrays reúnen varios valores."
      },
      {
        "id": "lenguajes/rust/tipos/inferencia",
        "label": "Inferencia y anotaciones",
        "description": "Una anotación `: Tipo` fija el tipo del binding. Sin anotación, Rust usa el valor inicial y sus usos para inferirlo."
      },
      {
        "id": "lenguajes/rust/tipos/enteros",
        "label": "Enteros",
        "description": "Los tipos `i8` a `i128` tienen signo. Los tipos `u8` a `u128` representan enteros no negativos. `isize` y `usize` tienen el tamaño de un puntero en el destino."
      },
      {
        "id": "lenguajes/rust/tipos/limites-de-enteros",
        "label": "Overflow y underflow de enteros",
        "description": "Sumar por encima de `MAX` o restar por debajo de `MIN` desborda el tipo. Los operadores aritméticos pueden provocar un panic en tiempo de ejecución si está activa la comprobación de desbordamiento."
      },
      {
        "id": "lenguajes/rust/tipos/flotantes",
        "label": "Punto flotante",
        "description": "`f32` y `f64` representan números en punto flotante binario. `f64` es el tipo predeterminado cuando el contexto no requiere otro."
      },
      {
        "id": "lenguajes/rust/tipos/booleanos",
        "label": "Booleanos",
        "description": "`bool` admite `true` y `false`. Las comparaciones producen booleanos que se pueden combinar con operadores lógicos."
      },
      {
        "id": "lenguajes/rust/tipos/char",
        "label": "char y Unicode",
        "description": "Un `char` contiene un valor escalar Unicode y se escribe con comillas simples. Un carácter visible puede estar formado por varios valores escalares."
      },
      {
        "id": "lenguajes/rust/tipos/tuplas",
        "label": "Tuplas y unidad",
        "description": "Una tupla agrupa un número fijo de valores que pueden tener tipos distintos. `()` es el tipo unidad y su único valor."
      },
      {
        "id": "lenguajes/rust/tipos/arrays",
        "label": "Arrays",
        "description": "Un array contiene una cantidad fija de valores del mismo tipo. Su tipo `[T; N]` indica el tipo de elemento y la longitud."
      },
      {
        "id": "lenguajes/rust/tipos/conversion-con-as",
        "label": "Conversiones con as",
        "description": "`as` aplica una conversión explícita de tipos permitida por Rust. Al convertir a un entero más estrecho se conservan solo los bits bajos. Un flotante finito en rango pierde su fracción al convertirlo a entero."
      }
    ]
  },
  {
    "key": "expresiones-y-operadores",
    "label": "Expresiones y operadores",
    "children": [
      {
        "id": "lenguajes/rust/expresiones-y-operadores/definicion",
        "label": "Definición",
        "description": "Una expresión se evalúa a un valor. Los operadores combinan operandos para calcular un resultado, comparar valores o comprobar condiciones."
      },
      {
        "id": "lenguajes/rust/expresiones-y-operadores/sentencias-y-expresiones",
        "label": "Sentencias y expresiones",
        "description": "`let` es una sentencia que declara un binding. Su inicializador es una expresión. Una expresión seguida de `;` se usa como sentencia y se descarta su valor."
      },
      {
        "id": "lenguajes/rust/expresiones-y-operadores/bloques",
        "label": "Bloques y expresión final",
        "description": "Un bloque reúne sentencias y puede terminar en una expresión cuyo valor se devuelve al contexto que lo contiene."
      },
      {
        "id": "lenguajes/rust/expresiones-y-operadores/aritmetica",
        "label": "Operaciones y división",
        "description": "`+`, `-`, `*`, `/` y `%` realizan las operaciones aritméticas básicas. La división de enteros trunca el cociente hacia cero y `%` devuelve el resto."
      },
      {
        "id": "lenguajes/rust/expresiones-y-operadores/comparacion-y-logica",
        "label": "Comparación y lógica",
        "description": "`==`, `!=`, `<`, `<=`, `>` y `>=` comparan valores. `&&` y `||` omiten el operando derecho cuando el izquierdo ya determina el resultado. `!` niega un booleano."
      }
    ]
  },
  {
    "key": "control-de-flujo",
    "label": "Control de flujo",
    "children": [
      {
        "id": "lenguajes/rust/control-de-flujo/definicion",
        "label": "Definición",
        "description": "El control de flujo decide qué código corre y cuántas veces. `if` elige una rama y los bucles repiten un bloque."
      },
      {
        "id": "lenguajes/rust/control-de-flujo/if-y-else",
        "label": "if y else",
        "description": "`if` ejecuta una rama según una condición booleana. Si se usa su valor, las ramas deben producir tipos compatibles."
      },
      {
        "id": "lenguajes/rust/control-de-flujo/rangos",
        "label": "Rangos",
        "description": "`inicio..fin` excluye el extremo superior. `inicio..=fin` lo incluye. Ambos pueden recorrerse con `for` cuando sus valores admiten iteración."
      },
      {
        "id": "lenguajes/rust/control-de-flujo/loop",
        "label": "loop",
        "description": "`loop` repite el cuerpo sin comprobar una condición al inicio. `break valor` permite terminar el bucle y devolver un resultado."
      },
      {
        "id": "lenguajes/rust/control-de-flujo/while",
        "label": "while",
        "description": "`while` evalúa la condición antes de cada vuelta. Si al principio vale `false`, el cuerpo se omite."
      },
      {
        "id": "lenguajes/rust/control-de-flujo/for",
        "label": "for",
        "description": "`for elemento in valores` ejecuta el cuerpo una vez por cada elemento que entrega el iterador."
      },
      {
        "id": "lenguajes/rust/control-de-flujo/break-y-continue",
        "label": "break y continue",
        "description": "`break` termina el bucle actual. `continue` pasa a la siguiente vuelta y deja sin ejecutar el resto de la actual."
      }
    ]
  },
  {
    "key": "funciones",
    "label": "Funciones",
    "children": [
      {
        "id": "lenguajes/rust/funciones/definicion",
        "label": "Definición",
        "description": "`fn` define código que puedes llamar por su nombre. La firma indica los tipos de los parámetros y, si devuelve un valor distinto de `()`, el tipo de retorno."
      },
      {
        "id": "lenguajes/rust/funciones/parametros",
        "label": "Parámetros",
        "description": "Los parámetros se escriben `nombre: Tipo` en la firma. Los argumentos son los valores que se pasan al llamar la función."
      },
      {
        "id": "lenguajes/rust/funciones/retorno",
        "label": "Expresión final y return",
        "description": "`-> Tipo` declara qué devuelve una función. La expresión final entrega el resultado y `return valor;` permite terminar antes."
      }
    ]
  },
  {
    "key": "ownership",
    "label": "Ownership",
    "children": [
      {
        "id": "lenguajes/rust/ownership/definicion",
        "label": "Definición",
        "description": "Ownership es el conjunto de reglas que determina quién posee un valor y cuándo se destruye. Un valor puede cambiar de dueño al asignarlo, pasarlo a una función o devolverlo."
      },
      {
        "id": "lenguajes/rust/ownership/move",
        "label": "Move",
        "description": "Al asignar o pasar por valor un `String` se transfiere su propiedad. Una vez movido, el binding anterior queda inutilizable hasta que se inicialice de nuevo."
      },
      {
        "id": "lenguajes/rust/ownership/copy-y-clone",
        "label": "Copy y Clone",
        "description": "Un tipo que implementa `Copy`, como `u32`, se copia al asignarlo por valor. `clone()` solicita una duplicación explícita y su costo depende del tipo."
      },
      {
        "id": "lenguajes/rust/ownership/ambito-y-destruccion",
        "label": "Ámbito y destrucción",
        "description": "Al salir de su ámbito, un binding que todavía posee un valor lo destruye. Si antes lo movió, la destrucción corresponde al nuevo dueño."
      }
    ]
  },
  {
    "key": "referencias-y-prestamos",
    "label": "Referencias y préstamos",
    "children": [
      {
        "id": "lenguajes/rust/referencias-y-prestamos/definicion",
        "label": "Definición",
        "description": "Una referencia permite usar un valor que sigue perteneciendo a otro binding. `&T` presta acceso compartido y `&mut T` presta acceso exclusivo que puede modificarlo."
      },
      {
        "id": "lenguajes/rust/referencias-y-prestamos/referencias-compartidas",
        "label": "Referencias compartidas",
        "description": "Varias referencias `&T` pueden leer el mismo valor al mismo tiempo. Cada referencia debe apuntar a un valor que siga siendo válido durante su uso."
      },
      {
        "id": "lenguajes/rust/referencias-y-prestamos/referencias-mutables",
        "label": "Referencias mutables",
        "description": "Una referencia `&mut T` permite modificar un valor prestado. Mientras el préstamo exclusivo esté activo, otras referencias al mismo valor entran en conflicto."
      },
      {
        "id": "lenguajes/rust/referencias-y-prestamos/conflictos",
        "label": "Conflictos de préstamos",
        "description": "Dos préstamos que se superponen sobre el mismo valor entran en conflicto si uno necesita acceso exclusivo. En estos ejemplos el préstamo dura hasta el último uso de la referencia."
      }
    ]
  },
  {
    "key": "slices-y-texto",
    "label": "Slices y texto",
    "children": [
      {
        "id": "lenguajes/rust/slices-y-texto/definicion",
        "label": "Definición",
        "description": "Un slice presta una secuencia contigua de datos. `&[T]` sirve para una secuencia de elementos y `&str` sirve para texto UTF-8."
      },
      {
        "id": "lenguajes/rust/slices-y-texto/slices",
        "label": "Slices de colecciones",
        "description": "`&datos[inicio..fin]` presta un tramo de un array o vector. `&mut [T]` deja modificar los elementos del tramo."
      },
      {
        "id": "lenguajes/rust/slices-y-texto/string-y-str",
        "label": "String y &str",
        "description": "`String` posee texto UTF-8 y puede cambiar de tamaño. `&str` presta texto de un literal, un `String` u otra porción válida de texto."
      },
      {
        "id": "lenguajes/rust/slices-y-texto/utf-8",
        "label": "UTF-8 y límites de los slices",
        "description": "Los rangos de `str` usan posiciones en bytes. Un rango válido queda dentro del texto y empieza y termina entre valores escalares Unicode."
      }
    ]
  },
  {
    "key": "structs-y-metodos",
    "label": "Structs y métodos",
    "children": [
      {
        "id": "lenguajes/rust/structs-y-metodos/definicion",
        "label": "Definición",
        "description": "Un `struct` reúne datos bajo un tipo propio. Un bloque `impl` añade operaciones a ese tipo."
      },
      {
        "id": "lenguajes/rust/structs-y-metodos/struct",
        "label": "struct y sus campos",
        "description": "Un `struct` de campos nombrados especifica el nombre y tipo de cada dato. Al construirlo, puedes abreviar `campo: campo` como `campo` cuando el binding se llama igual."
      },
      {
        "id": "lenguajes/rust/structs-y-metodos/impl",
        "label": "impl y receptores",
        "description": "Los métodos se definen dentro de `impl` con un receptor. `&self` presta, `&mut self` permite modificar y `self` recibe la instancia por valor."
      },
      {
        "id": "lenguajes/rust/structs-y-metodos/funciones-asociadas",
        "label": "Funciones asociadas",
        "description": "Una función asociada declarada dentro de `impl` puede prescindir del receptor. Se invoca con `Tipo::funcion(...)`."
      }
    ]
  },
  {
    "key": "enums-y-patrones",
    "label": "Enums y patrones",
    "children": [
      {
        "id": "lenguajes/rust/enums-y-patrones/definicion",
        "label": "Definición",
        "description": "Un `enum` representa un valor que está en una de varias variantes. Un patrón permite distinguir la variante y extraer los datos que contiene."
      },
      {
        "id": "lenguajes/rust/enums-y-patrones/enum",
        "label": "enum y sus variantes",
        "description": "Una variante puede prescindir de campos, guardar valores por posición o declarar campos nombrados. Cada valor contiene los datos de la variante con la que se construyó."
      },
      {
        "id": "lenguajes/rust/enums-y-patrones/match",
        "label": "match exhaustivo",
        "description": "`match` evalúa un valor y elige el primer brazo cuyo patrón coincide y cuya guarda, si se declara, se cumple. Los brazos deben cubrir todas las posibilidades."
      },
      {
        "id": "lenguajes/rust/enums-y-patrones/if-let",
        "label": "if let",
        "description": "`if let patrón = valor` ejecuta el bloque cuando coincide el patrón y permite usar los datos que captura. `else` cubre cualquier otro caso."
      },
      {
        "id": "lenguajes/rust/enums-y-patrones/option",
        "label": "Option",
        "description": "`Option<T>` representa un valor que puede estar presente. `Some(valor)` contiene el dato y `None` indica su ausencia."
      }
    ]
  },
  {
    "key": "colecciones",
    "label": "Colecciones",
    "children": [
      {
        "id": "lenguajes/rust/colecciones/definicion",
        "label": "Definición",
        "description": "Una colección reúne varios valores. `Vec<T>` conserva una secuencia con posiciones y puede crecer. `HashMap<K, V>` organiza sus valores por clave."
      },
      {
        "id": "lenguajes/rust/colecciones/vec",
        "label": "Vec",
        "description": "`Vec<T>` guarda una secuencia contigua y de longitud variable con elementos del mismo tipo. `push` añade un elemento y `pop` devuelve el último mediante `Option`."
      },
      {
        "id": "lenguajes/rust/colecciones/hashmap",
        "label": "HashMap",
        "description": "`HashMap<K, V>` busca valores mediante claves. `get` devuelve un valor prestado si la clave existe y `entry` permite actualizar o inicializar una posición por clave."
      }
    ]
  },
  {
    "key": "errores-y-conversiones",
    "label": "Errores y conversiones",
    "children": [
      {
        "id": "lenguajes/rust/errores-y-conversiones/definicion",
        "label": "Definición",
        "description": "`Result<T, E>` permite devolver un valor o informar un error al llamador. Un `panic!` interrumpe el flujo cuando el programa detecta una condición que considera irrecuperable."
      },
      {
        "id": "lenguajes/rust/errores-y-conversiones/panic",
        "label": "panic!",
        "description": "`panic!` interrumpe la ejecución normal y emite un diagnóstico. Un panic sin capturar en el hilo principal hace que el programa termine con un estado de error."
      },
      {
        "id": "lenguajes/rust/errores-y-conversiones/result",
        "label": "Result",
        "description": "`Result<T, E>` expresa una operación que puede producir `Ok(valor)` o `Err(error)`. `T` es el tipo del valor y `E` es el tipo del error."
      },
      {
        "id": "lenguajes/rust/errores-y-conversiones/propagacion",
        "label": "Propagación con ?",
        "description": "Al aplicar `?` a un `Result`, `Ok(valor)` entrega el valor y `Err(error)` retorna el fallo de inmediato. El tipo de retorno de la función debe poder recibirlo."
      },
      {
        "id": "lenguajes/rust/errores-y-conversiones/parse",
        "label": "parse",
        "description": "`str::parse` interpreta texto como el tipo solicitado y devuelve un `Result`. En enteros, un texto inválido o un número fuera de rango producen un error."
      },
      {
        "id": "lenguajes/rust/errores-y-conversiones/try-from",
        "label": "Conversiones con TryFrom",
        "description": "`TryFrom` comprueba una conversión que puede fallar. Al convertir un entero, devuelve `Err` cuando el valor queda fuera del rango del destino."
      }
    ]
  },
  {
    "key": "modulos-crates-y-cargo",
    "label": "Módulos, crates y Cargo",
    "children": [
      {
        "id": "lenguajes/rust/modulos-crates-y-cargo/definicion",
        "label": "Definición",
        "description": "Un módulo organiza elementos dentro de un crate. Un crate es una unidad de compilación y un paquete de Cargo reúne uno o más crates bajo un manifiesto."
      },
      {
        "id": "lenguajes/rust/modulos-crates-y-cargo/mod-y-use",
        "label": "mod y use",
        "description": "`mod` declara un módulo. Si la declaración externa es `mod almacen;` en `src/main.rs`, Rust puede encontrar su contenido en `src/almacen.rs`. `use` introduce un nombre de una ruta en el ámbito actual."
      },
      {
        "id": "lenguajes/rust/modulos-crates-y-cargo/visibilidad",
        "label": "Visibilidad",
        "description": "La visibilidad controla desde dónde se puede acceder a un elemento. `pub(crate)` lo expone dentro del crate y `pub` permite exponerlo a otros crates cuando su ruta también es pública."
      },
      {
        "id": "lenguajes/rust/modulos-crates-y-cargo/paquetes-y-crates",
        "label": "Paquetes y crates",
        "description": "Cargo llama paquete al proyecto descrito por `Cargo.toml`. Un paquete puede tener un crate de biblioteca y varios crates binarios. Cada binario tiene su propio `main`."
      },
      {
        "id": "lenguajes/rust/modulos-crates-y-cargo/binario-y-biblioteca",
        "label": "Binarios y bibliotecas",
        "description": "Cargo usa `src/main.rs` como raíz del binario principal y `src/lib.rs` como raíz de la biblioteca cuando esos archivos existen. El binario del paquete puede importar la API pública de su biblioteca."
      },
      {
        "id": "lenguajes/rust/modulos-crates-y-cargo/dependencias",
        "label": "Dependencias y Cargo.lock",
        "description": "`Cargo.toml` declara los requisitos de dependencias. Cargo resuelve el conjunto y registra la resolución en `Cargo.lock`. `--locked` exige conservar esa resolución durante la ejecución."
      }
    ]
  },
  {
    "key": "genericos",
    "label": "Genéricos",
    "children": [
      {
        "id": "lenguajes/rust/genericos/definicion",
        "label": "Definición",
        "description": "Un parámetro genérico representa un tipo que se determina al usar una función o construir un valor. La implementación puede reutilizarse con distintos tipos."
      },
      {
        "id": "lenguajes/rust/genericos/parametros-de-tipo",
        "label": "Parámetros de tipo",
        "description": "Los parámetros de tipo se escriben entre ángulos tras el nombre de la función. El compilador suele inferirlos. La sintaxis `::<...>` permite indicarlos en la llamada."
      },
      {
        "id": "lenguajes/rust/genericos/tipos-genericos",
        "label": "Tipos y métodos genéricos",
        "description": "Un `struct` genérico puede almacenar distintos tipos. En `impl<T> Medicion<T>`, el primer `T` declara el parámetro y el segundo lo aplica al tipo que recibe los métodos."
      }
    ]
  },
  {
    "key": "traits",
    "label": "Traits",
    "children": [
      {
        "id": "lenguajes/rust/traits/definicion",
        "label": "Definición",
        "description": "Un trait describe un comportamiento compartido. Una función puede aceptar cualquier tipo que implemente ese comportamiento."
      },
      {
        "id": "lenguajes/rust/traits/definir-e-implementar",
        "label": "Definir e implementar traits",
        "description": "`trait` declara los métodos requeridos y puede proporcionar métodos predeterminados. `impl Trait for Tipo` implementa el comportamiento para un tipo."
      },
      {
        "id": "lenguajes/rust/traits/bounds",
        "label": "Trait bounds",
        "description": "Un bound restringe los tipos que acepta un genérico. Puedes combinar requisitos con `+` y escribirlos en una cláusula `where`."
      }
    ]
  },
  {
    "key": "lifetimes",
    "label": "Lifetimes",
    "children": [
      {
        "id": "lenguajes/rust/lifetimes/definicion",
        "label": "Definición",
        "description": "Un lifetime describe el intervalo en el que una referencia debe ser válida. El compilador comprueba que el valor prestado siga disponible durante sus usos."
      },
      {
        "id": "lenguajes/rust/lifetimes/anotaciones",
        "label": "Anotaciones de lifetime",
        "description": "Una anotación como `&'a str` declara una relación de validez. Si ambos parámetros y la salida usan `'a`, la salida prestada solo puede usarse mientras los dos préstamos de entrada lo permitan."
      },
      {
        "id": "lenguajes/rust/lifetimes/elision",
        "label": "Elisión",
        "description": "Algunas firmas pueden omitir lifetimes gracias a reglas de elisión. Si la función tiene un solo lifetime de entrada, se usa para la salida prestada. En un método con receptor por referencia, la salida elidida toma el lifetime del receptor."
      }
    ]
  },
  {
    "key": "closures",
    "label": "Closures",
    "children": [
      {
        "id": "lenguajes/rust/closures/definicion",
        "label": "Definición",
        "description": "Una closure es una función anónima que puede capturar valores de su entorno. Se escribe con parámetros entre barras y puede guardarse en un binding."
      },
      {
        "id": "lenguajes/rust/closures/captura",
        "label": "Captura del entorno",
        "description": "Rust infiere si una closure necesita prestar datos de forma compartida, prestarlos de forma mutable o capturarlos por valor. La decisión depende de lo que hace el cuerpo."
      },
      {
        "id": "lenguajes/rust/closures/move",
        "label": "Captura con move",
        "description": "`move` captura las variables del entorno por valor. Una closure devuelta puede conservar sus propios datos después de que termine la función que la creó."
      }
    ]
  },
  {
    "key": "iteradores",
    "label": "Iteradores",
    "children": [
      {
        "id": "lenguajes/rust/iteradores/definicion",
        "label": "Definición",
        "description": "Un iterador produce un elemento por cada llamada a `next()`. `Some(elemento)` entrega el siguiente valor y `None` indica que en esa llamada no hay otro."
      },
      {
        "id": "lenguajes/rust/iteradores/iter-e-into-iter",
        "label": "iter e into_iter",
        "description": "En un `Vec<T>`, `iter()` produce referencias compartidas y conserva el vector. `into_iter()` sobre el vector por valor lo consume y entrega sus elementos como valores propios."
      },
      {
        "id": "lenguajes/rust/iteradores/adaptadores",
        "label": "Adaptadores",
        "description": "Adaptadores como `filter` y `map` devuelven iteradores que seleccionan o transforman elementos. El procesamiento ocurre a medida que se solicitan elementos."
      },
      {
        "id": "lenguajes/rust/iteradores/consumidores",
        "label": "Consumidores",
        "description": "Un consumidor usa los elementos que produce un iterador. `find` se detiene en la primera coincidencia y `sum` recorre los elementos restantes para producir un total."
      }
    ]
  },
  {
    "key": "pruebas",
    "label": "Pruebas",
    "children": [
      {
        "id": "lenguajes/rust/pruebas/definicion",
        "label": "Definición",
        "description": "Una prueba ejecuta código con una entrada conocida y comprueba el comportamiento. `#[test]` registra una función como prueba. El ejecutable de pruebas informa cuántas pasaron."
      },
      {
        "id": "lenguajes/rust/pruebas/unitarias",
        "label": "Pruebas unitarias",
        "description": "Una prueba unitaria comprueba una tarea concreta. Un módulo hijo marcado con `#[cfg(test)]` se compila para las pruebas y puede acceder a funciones privadas del módulo padre."
      },
      {
        "id": "lenguajes/rust/pruebas/integracion",
        "label": "Pruebas de integración",
        "description": "Cargo compila cada archivo raíz en `tests/` como un crate de prueba separado. La prueba importa la API pública de la biblioteca como lo haría otro usuario del paquete."
      },
      {
        "id": "lenguajes/rust/pruebas/documentacion",
        "label": "Pruebas de documentación",
        "description": "Un bloque Rust dentro de un comentario de documentación puede compilarse y ejecutarse como prueba. Cargo usa `rustdoc` para comprobar estos ejemplos."
      }
    ]
  },
  {
    "key": "ejemplo-integrador",
    "label": "Ejemplo integrador",
    "children": [
      {
        "id": "lenguajes/rust/ejemplo-integrador/definicion",
        "label": "Definición",
        "description": "La utilidad de inventario lee registros, separa entradas válidas e inválidas y muestra los artículos que requieren reposición. La biblioteca concentra el análisis de las filas y la selección de artículos."
      },
      {
        "id": "lenguajes/rust/ejemplo-integrador/inventario",
        "label": "Utilidad de inventario",
        "description": "El proyecto recibe filas sencillas en formato `codigo,unidades`. Cada fila se convierte en un `Articulo` o informa un error. El binario cuenta los rechazos y conserva el orden de entrada al mostrar la reposición."
      }
    ]
  },
  {
    "key": "concurrencia",
    "label": "Concurrencia",
    "children": [
      {
        "id": "lenguajes/rust/concurrencia/definicion",
        "label": "Definición",
        "description": "La concurrencia permite que varias tareas avancen durante el mismo intervalo. Hay paralelismo cuando ejecutan instrucciones al mismo tiempo. Los hilos permiten repartir trabajo y sincronizar sus resultados."
      },
      {
        "id": "lenguajes/rust/concurrencia/hilos-y-join",
        "label": "Hilos y join",
        "description": "`thread::spawn` inicia un hilo del sistema. El `JoinHandle` permite esperar a que termine y recuperar el valor retornado. Si el hilo entra en pánico, `join` devuelve `Err`."
      },
      {
        "id": "lenguajes/rust/concurrencia/hilos-con-alcance",
        "label": "Hilos con alcance",
        "description": "`thread::scope` permite que un hilo tome prestados datos del bloque que lo creó. El alcance espera a sus hilos antes de regresar."
      },
      {
        "id": "lenguajes/rust/concurrencia/canales",
        "label": "Canales mpsc",
        "description": "`mpsc::channel` devuelve un emisor y un receptor. `send` entrega el valor al canal y `recv` espera hasta recibir un valor o detectar que todos los emisores se cerraron y la cola quedó vacía."
      },
      {
        "id": "lenguajes/rust/concurrencia/arc-y-mutex",
        "label": "Arc y Mutex",
        "description": "`Arc<T>` permite que varios dueños mantengan vivo un mismo valor. `Mutex<T>` protege el acceso mientras un hilo posee el guard devuelto por `lock`."
      },
      {
        "id": "lenguajes/rust/concurrencia/send-y-sync",
        "label": "Send y Sync",
        "description": "Un tipo es `Send` si es seguro transferir valores de ese tipo entre hilos. `T` es `Sync` si es seguro transferir `&T` entre hilos. El compilador deriva estas propiedades a partir de los componentes de muchos tipos."
      },
      {
        "id": "lenguajes/rust/concurrencia/atomicos",
        "label": "Operaciones atómicas",
        "description": "Una operación atómica actúa sobre un valor indivisiblemente respecto de otras operaciones atómicas sobre ese mismo valor. `AtomicUsize::fetch_add` hace la suma y devuelve el valor anterior."
      },
      {
        "id": "lenguajes/rust/concurrencia/interbloqueos",
        "label": "Interbloqueos",
        "description": "Un interbloqueo ocurre si dos tareas quedan esperando recursos que se retienen entre sí. Para dos mutex, adquirirlos en el mismo orden elimina esa forma de espera circular."
      }
    ]
  },
  {
    "key": "async",
    "label": "Async",
    "children": [
      {
        "id": "lenguajes/rust/async/definicion",
        "label": "Definición",
        "description": "Un futuro representa una operación que puede ceder el control mientras espera un resultado. Llamar a una función `async` construye su futuro. El cuerpo empieza cuando se consulta ese futuro con `poll`."
      },
      {
        "id": "lenguajes/rust/async/async-y-await",
        "label": "async fn y await",
        "description": "Una `async fn` devuelve un futuro cuyo `Output` es el tipo escrito como retorno de la función. Dentro de código asíncrono, `.await` espera a que un futuro entregue ese valor y puede suspender el avance de la tarea."
      },
      {
        "id": "lenguajes/rust/async/async-move",
        "label": "Captura con async move",
        "description": "Un bloque `async move` guarda por valor lo que captura. Un `String` capturado pasa a ser propiedad del futuro en el momento de crearlo."
      },
      {
        "id": "lenguajes/rust/async/poll-y-waker",
        "label": "Poll y Waker",
        "description": "`Future::poll` devuelve `Poll::Ready(valor)` al terminar o `Poll::Pending` cuando la operación aún no puede entregar su resultado. El `Waker` que recibe en el `Context` permite pedir que la tarea se consulte otra vez."
      },
      {
        "id": "lenguajes/rust/async/pin-y-unpin",
        "label": "Pin y Unpin",
        "description": "`Pin<P>` protege la ubicación del dato al que apunta `P` cuando ese dato necesita permanecer fijo. `Unpin` indica que el tipo puede moverse sin depender de esa protección."
      },
      {
        "id": "lenguajes/rust/async/ejecutores",
        "label": "Ejecutores y tareas",
        "description": "Un ejecutor consulta los futuros de sus tareas. Cuando una tarea devuelve `Pending`, un aviso permite volver a consultarla cuando la operación pueda avanzar."
      },
      {
        "id": "lenguajes/rust/async/concurrencia-cooperativa",
        "label": "Concurrencia cooperativa",
        "description": "Varias tareas asíncronas pueden alternar en un hilo cuando ceden el control. Un `.await` sobre un futuro pendiente permite esa alternancia. Una operación larga y bloqueante puede impedir que avance el resto de las tareas de ese hilo."
      },
      {
        "id": "lenguajes/rust/async/cancelacion",
        "label": "Cancelación de futuros",
        "description": "Si eres dueño de un futuro que sigue pendiente, destruirlo descarta su estado y destruye los valores que conserva. Las acciones que ya ocurrieron siguen teniendo sus efectos."
      }
    ]
  },
  {
    "key": "macros",
    "label": "Macros",
    "children": [
      {
        "id": "lenguajes/rust/macros/definicion",
        "label": "Definición",
        "description": "Una macro transforma tokens de Rust durante la compilación. Su expansión puede convertirse en una expresión, una sentencia, un tipo, un patrón o una declaración."
      },
      {
        "id": "lenguajes/rust/macros/macro-rules",
        "label": "Declarar macro_rules!",
        "description": "`macro_rules!` define una macro mediante uno o más brazos. Cada brazo vincula un patrón de entrada con el código que se expande cuando coincide."
      },
      {
        "id": "lenguajes/rust/macros/fragmentos",
        "label": "Fragmentos y brazos",
        "description": "El especificador de un fragmento indica qué sintaxis puede capturar. `ident` acepta un identificador, `ty` un tipo y `expr` una expresión. `macro_rules!` expande el primer brazo que coincide."
      },
      {
        "id": "lenguajes/rust/macros/repeticion",
        "label": "Repetición y comas",
        "description": "En un patrón, `$( ... )` agrupa un fragmento que puede repetirse. `*` acepta cero o más coincidencias, `+` exige al menos una y `?` permite una coincidencia opcional."
      },
      {
        "id": "lenguajes/rust/macros/higiene",
        "label": "Higiene de macros",
        "description": "`macro_rules!` usa higiene de sitio mixto. Las referencias a variables locales y etiquetas escritas en la definición se resuelven en ese contexto. Los fragmentos que captura conservan el contexto de la invocación."
      },
      {
        "id": "lenguajes/rust/macros/visibilidad-y-crate",
        "label": "Visibilidad y $crate",
        "description": "`#[macro_export]` hace que una macro declarativa esté disponible desde la raíz de su crate. Dentro de una expansión, `$crate` señala el crate que definió la macro."
      },
      {
        "id": "lenguajes/rust/macros/procedimentales",
        "label": "Macros procedimentales",
        "description": "Una macro procedimental ejecuta una función durante la compilación. Recibe tokens de Rust y devuelve tokens. Puede invocarse como `nombre!()`, mediante `#[derive(...)]` o con un atributo aplicado a un elemento."
      },
      {
        "id": "lenguajes/rust/macros/expansion-y-diagnosticos",
        "label": "Expansión y diagnósticos",
        "description": "El código expandido pasa por las comprobaciones de Rust. Si una invocación coincide con el patrón y su expansión tiene un tipo incompatible, el diagnóstico señala el problema de tipos."
      }
    ]
  },
  {
    "key": "unsafe-y-ffi",
    "label": "Unsafe y FFI",
    "children": [
      {
        "id": "lenguajes/rust/unsafe-y-ffi/definicion",
        "label": "Definición",
        "description": "Un bloque `unsafe` permite realizar operaciones cuyo contrato debe comprobar quien escribe el código. Antes de acceder a una dirección de memoria, verifica que el dato exista, esté inicializado y tenga la alineación requerida."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/punteros-crudos",
        "label": "Punteros crudos",
        "description": "`*const T` y `*mut T` son tipos de puntero crudo. Crear un puntero a partir de una referencia es seguro. Para escribir a través de él, necesitas una dirección válida y alineada donde se permita la escritura."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/funciones-unsafe",
        "label": "Funciones unsafe",
        "description": "Una `unsafe fn` comunica precondiciones a quien la llama. En edición 2024, escribe un bloque `unsafe` explícito alrededor de cada operación del cuerpo que lo requiera."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/envolturas-seguras",
        "label": "Envolturas seguras",
        "description": "Una función segura puede encapsular una operación `unsafe` si comprueba su contrato con cualquier entrada admitida por la firma y maneja los casos que quedan fuera."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/abi-y-extern",
        "label": "ABI y extern C",
        "description": "La ABI especifica cómo intercambian valores dos componentes compilados. `extern \"C\"` indica una convención de llamada compatible con C para el destino de compilación. En Rust 2024, las declaraciones de símbolos externos se agrupan en `unsafe extern \"C\" { ... }`."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/repr-c",
        "label": "Disposición de datos con repr(C)",
        "description": "`#[repr(C)]` aplica las reglas de C para el orden, la alineación y el relleno de una estructura en el destino de compilación. Los tipos de sus campos también deben tener una representación que coincida con la declaración de C."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/cstr-y-cstring",
        "label": "CStr y CString",
        "description": "`CString` posee una cadena terminada en cero, sin ceros interiores. `&CStr` permite prestarla. Un puntero obtenido mediante `as_ptr` se mantiene válido mientras el dueño viva y el código respete el plazo de uso."
      },
      {
        "id": "lenguajes/rust/unsafe-y-ffi/proyecto-con-c",
        "label": "Proyecto FFI con C",
        "description": "Para llamar a código C, Rust declara el símbolo con su ABI y enlaza una biblioteca que lo implementa. Una función segura puede limitar las condiciones que cruza la llamada mediante sus tipos y comprobaciones."
      }
    ]
  }
];
