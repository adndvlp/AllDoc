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
  }
];
