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
  }
];
