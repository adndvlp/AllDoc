// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/macros/definicion",
    "remember": "Lee la invocación de la macro y después identifica el código que genera.",
    "examples": [
      {
        "id": "rust/macros/definicion/1",
        "title": "Mostrar como texto el nombre de un dato",
        "language": "rust",
        "code": "fn main() {\n    let lote = 12;\n    println!(\"Nombre: {}; valor: {lote}\", stringify!(lote));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let lote = 12;\n    println!(\"Nombre: {}; valor: {lote}\", stringify!(lote));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Nombre: lote; valor: 12\n",
        "expected": "Nombre: lote; valor: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`stringify!` devuelve como texto los tokens que recibe. Aquí produce el nombre `lote`. La interpolación de `println!` lee el valor de la variable por separado.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/macro-rules",
    "remember": "Captura un fragmento como `$nombre:expr` en el patrón y reutilízalo como `$nombre` en la expansión.",
    "examples": [
      {
        "id": "rust/macros/macro-rules/1",
        "title": "Construir un rótulo a partir de dos expresiones",
        "language": "rust",
        "code": "macro_rules! rotulo {\n    ($codigo:expr, $cantidad:expr) => {\n        format!(\"{} · {} cajas\", $codigo, $cantidad)\n    };\n}\n\nfn main() {\n    let cajas = 4;\n    let linea = rotulo!(\"Norte\", cajas + 2);\n    println!(\"{linea}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "macro_rules! rotulo {\n    ($codigo:expr, $cantidad:expr) => {\n        format!(\"{} · {} cajas\", $codigo, $cantidad)\n    };\n}\n\nfn main() {\n    let cajas = 4;\n    let linea = rotulo!(\"Norte\", cajas + 2);\n    println!(\"{linea}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Norte · 6 cajas\n",
        "expected": "Norte · 6 cajas\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La macro captura una expresión por lado de la coma. La expansión devuelve el `String` creado por `format!`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/fragmentos",
    "remember": "Coloca los brazos específicos antes que un brazo que acepta una entrada más general.",
    "note": "En macros definidas en edición 2024, `expr` también admite expresiones `const { ... }` y `_` al nivel superior del fragmento. `expr_2021` conserva la coincidencia de la edición anterior.",
    "examples": [
      {
        "id": "rust/macros/fragmentos/1",
        "title": "Distinguir un literal de una expresión compuesta",
        "language": "rust",
        "code": "macro_rules! clase {\n    ($dato:literal) => {\n        \"literal\"\n    };\n    ($dato:expr) => {\n        \"expresión\"\n    };\n}\n\nfn main() {\n    println!(\"Primera entrada: {}\", clase!(7));\n    println!(\"Segunda entrada: {}\", clase!(4 + 3));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "macro_rules! clase {\n    ($dato:literal) => {\n        \"literal\"\n    };\n    ($dato:expr) => {\n        \"expresión\"\n    };\n}\n\nfn main() {\n    println!(\"Primera entrada: {}\", clase!(7));\n    println!(\"Segunda entrada: {}\", clase!(4 + 3));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Primera entrada: literal\nSegunda entrada: expresión\n",
        "expected": "Primera entrada: literal\nSegunda entrada: expresión\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El literal `7` coincide con el primer brazo. La secuencia completa `4 + 3` coincide con el brazo de expresiones. La clasificación depende de la sintaxis de entrada.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/repeticion",
    "remember": "Vuelve a expandir la captura dentro de una repetición. Si quieres aceptar una coma final, descríbela como un fragmento opcional.",
    "examples": [
      {
        "id": "rust/macros/repeticion/1",
        "title": "Aceptar varias cantidades y una coma final",
        "language": "rust",
        "code": "macro_rules! cantidades {\n    ($($cantidad:expr),+ $(,)?) => {\n        [$($cantidad),+]\n    };\n}\n\nfn main() {\n    let cajas = cantidades!(4, 3, 2,);\n    let total: u32 = cajas.into_iter().sum();\n    println!(\"Total de cajas: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "macro_rules! cantidades {\n    ($($cantidad:expr),+ $(,)?) => {\n        [$($cantidad),+]\n    };\n}\n\nfn main() {\n    let cajas = cantidades!(4, 3, 2,);\n    let total: u32 = cajas.into_iter().sum();\n    println!(\"Total de cajas: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Total de cajas: 9\n",
        "expected": "Total de cajas: 9\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El patrón captura una o más expresiones separadas por comas. El último grupo permite una coma al final. La expansión reúne las expresiones en un arreglo.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/higiene",
    "remember": "Devuelve valores de la expansión o captura un identificador del llamador cuando quieras que la macro pueda usarlo.",
    "examples": [
      {
        "id": "rust/macros/higiene/1",
        "title": "Separar una variable temporal de la variable del llamador",
        "language": "rust",
        "code": "macro_rules! calcular {\n    ($cantidad:expr, $precio:expr) => {{\n        let subtotal = $cantidad * $precio;\n        subtotal\n    }};\n}\n\nfn main() {\n    let subtotal = 4;\n    let calculado = calcular!(subtotal, 3);\n    println!(\"Exterior: {subtotal}; cálculo: {calculado}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "macro_rules! calcular {\n    ($cantidad:expr, $precio:expr) => {{\n        let subtotal = $cantidad * $precio;\n        subtotal\n    }};\n}\n\nfn main() {\n    let subtotal = 4;\n    let calculado = calcular!(subtotal, 3);\n    println!(\"Exterior: {subtotal}; cálculo: {calculado}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Exterior: 4; cálculo: 12\n",
        "expected": "Exterior: 4; cálculo: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La expresión capturada `subtotal` lee la variable exterior. El bloque de la expansión devuelve su propia variable temporal.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/macros/higiene/2",
        "title": "Intentar leer una variable introducida por la macro",
        "language": "rust",
        "code": "macro_rules! reservar {\n    () => {\n        let cajas = 5;\n    };\n}\n\nfn main() {\n    reservar!();\n    println!(\"{cajas}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "macro_rules! reservar {\n    () => {\n        let cajas = 5;\n    };\n}\n\nfn main() {\n    reservar!();\n    println!(\"{cajas}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "El compilador emite `E0425` al buscar `cajas` en el contexto de la invocación.",
        "diagnosticCode": "E0425",
        "hint": "El identificador introducido tiene el contexto de la macro. Para obtener esas cinco cajas en `main`, haz que la expansión devuelva el valor y asígnalo a una variable en la invocación.",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/visibilidad-y-crate",
    "remember": "Usa `$crate::ruta::funcion` para referirte a un auxiliar del crate que define la macro.",
    "note": "Los auxiliares conservan sus reglas de visibilidad. Si otros crates invocan la macro, sus rutas también deben ser accesibles desde esos crates.",
    "examples": [
      {
        "id": "rust/macros/visibilidad-y-crate/1",
        "title": "Llamar al auxiliar del crate desde otro módulo",
        "language": "rust",
        "code": "mod registro {\n    pub fn preparar(codigo: &str) -> String {\n        format!(\"Lote {codigo}\")\n    }\n\n    #[macro_export]\n    macro_rules! rotulo {\n        ($codigo:expr) => {\n            $crate::registro::preparar($codigo)\n        };\n    }\n}\n\nmod despacho {\n    pub fn linea() -> String {\n        crate::rotulo!(\"B-7\")\n    }\n}\n\nfn main() {\n    println!(\"{}\", despacho::linea());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "mod registro {\n    pub fn preparar(codigo: &str) -> String {\n        format!(\"Lote {codigo}\")\n    }\n\n    #[macro_export]\n    macro_rules! rotulo {\n        ($codigo:expr) => {\n            $crate::registro::preparar($codigo)\n        };\n    }\n}\n\nmod despacho {\n    pub fn linea() -> String {\n        crate::rotulo!(\"B-7\")\n    }\n}\n\nfn main() {\n    println!(\"{}\", despacho::linea());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Lote B-7\n",
        "expected": "Lote B-7\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`despacho` usa la macro exportada desde la raíz. La expansión resuelve `preparar` en el módulo `registro` del crate que la definió.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/procedimentales",
    "remember": "Define las macros procedimentales en un crate de tipo `proc-macro` e impórtalas en el crate que las usa.",
    "note": "Este proyecto usa dos crates locales. El ejemplo de `derive` acepta estructuras unitarias como `struct Lote;`. El proyecto se compila con Cargo en el entorno propio.",
    "examples": [
      {
        "id": "rust/macros/procedimentales/1",
        "title": "Generar un código, un método y una constante",
        "language": "rust",
        "code": "use proc_macro::{TokenStream, TokenTree};\n\nfn error(mensaje: &str) -> TokenStream {\n    format!(\"compile_error! {{ {mensaje:?} }}\").parse().unwrap()\n}\n\n#[proc_macro]\npub fn codigo(entrada: TokenStream) -> TokenStream {\n    if !entrada.is_empty() {\n        return error(\"codigo! espera una entrada vacía\");\n    }\n    \"23_u8\".parse().unwrap()\n}\n\n#[proc_macro_derive(Registro)]\npub fn registro(entrada: TokenStream) -> TokenStream {\n    let partes: Vec<_> = entrada.into_iter().collect();\n    let [TokenTree::Ident(palabra), TokenTree::Ident(nombre), TokenTree::Punct(fin)] = partes.as_slice() else {\n        return error(\"Registro se usa con una estructura unitaria\");\n    };\n    if palabra.to_string() != \"struct\" || fin.as_char() != ';' {\n        return error(\"Registro se usa con una estructura unitaria\");\n    }\n\n    format!(\n        \"impl {nombre} {{ fn nombre() -> &'static str {{ stringify!({nombre}) }} }}\"\n    ).parse().unwrap()\n}\n\n#[proc_macro_attribute]\npub fn etiquetar(argumentos: TokenStream, mut elemento: TokenStream) -> TokenStream {\n    if !argumentos.is_empty() {\n        return error(\"etiquetar se usa sin argumentos\");\n    }\n\n    let constante: TokenStream = \"const ETIQUETA_ACTIVA: bool = true;\".parse().unwrap();\n    elemento.extend(constante);\n    elemento\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"demostracion-macros\"\nversion = \"0.1.0\"\nedition = \"2024\"\n\n[dependencies]\netiquetas-macro = { path = \"etiquetas\" }"
          },
          {
            "path": "etiquetas/Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"etiquetas-macro\"\nversion = \"0.1.0\"\nedition = \"2024\"\n\n[lib]\nproc-macro = true"
          },
          {
            "path": "etiquetas/src/lib.rs",
            "language": "rust",
            "code": "use proc_macro::{TokenStream, TokenTree};\n\nfn error(mensaje: &str) -> TokenStream {\n    format!(\"compile_error! {{ {mensaje:?} }}\").parse().unwrap()\n}\n\n#[proc_macro]\npub fn codigo(entrada: TokenStream) -> TokenStream {\n    if !entrada.is_empty() {\n        return error(\"codigo! espera una entrada vacía\");\n    }\n    \"23_u8\".parse().unwrap()\n}\n\n#[proc_macro_derive(Registro)]\npub fn registro(entrada: TokenStream) -> TokenStream {\n    let partes: Vec<_> = entrada.into_iter().collect();\n    let [TokenTree::Ident(palabra), TokenTree::Ident(nombre), TokenTree::Punct(fin)] = partes.as_slice() else {\n        return error(\"Registro se usa con una estructura unitaria\");\n    };\n    if palabra.to_string() != \"struct\" || fin.as_char() != ';' {\n        return error(\"Registro se usa con una estructura unitaria\");\n    }\n\n    format!(\n        \"impl {nombre} {{ fn nombre() -> &'static str {{ stringify!({nombre}) }} }}\"\n    ).parse().unwrap()\n}\n\n#[proc_macro_attribute]\npub fn etiquetar(argumentos: TokenStream, mut elemento: TokenStream) -> TokenStream {\n    if !argumentos.is_empty() {\n        return error(\"etiquetar se usa sin argumentos\");\n    }\n\n    let constante: TokenStream = \"const ETIQUETA_ACTIVA: bool = true;\".parse().unwrap();\n    elemento.extend(constante);\n    elemento\n}"
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "use etiquetas_macro::{Registro, codigo, etiquetar};\n\n#[derive(Registro)]\nstruct Lote;\n\n#[etiquetar]\nfn etiquetado() -> bool {\n    ETIQUETA_ACTIVA\n}\n\nfn main() {\n    println!(\n        \"{} | Código: {} | Etiquetado: {}\",\n        Lote::nombre(),\n        codigo!(),\n        etiquetado(),\n    );\n}"
          }
        ],
        "commands": "cargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Lote | Código: 23 | Etiquetado: true\n",
        "expected": "Lote | Código: 23 | Etiquetado: true\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`codigo!()` genera un literal. `#[derive(Registro)]` añade un método a `Lote`. `#[etiquetar]` conserva la función y añade la constante que esta devuelve.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/macros/expansion-y-diagnosticos",
    "remember": "Revisa qué código produce el brazo que coincidió y qué tipo espera el sitio donde se invoca la macro.",
    "examples": [
      {
        "id": "rust/macros/expansion-y-diagnosticos/1",
        "title": "Detectar el tipo que deja la expansión",
        "language": "rust",
        "code": "macro_rules! codigo_lote {\n    () => {\n        \"A-42\"\n    };\n}\n\nfn main() {\n    let codigo: u32 = codigo_lote!();\n    println!(\"{codigo}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "macro_rules! codigo_lote {\n    () => {\n        \"A-42\"\n    };\n}\n\nfn main() {\n    let codigo: u32 = codigo_lote!();\n    println!(\"{codigo}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "El compilador emite `E0308` porque el lugar de la invocación espera `u32` y la expansión produce `&str`.",
        "diagnosticCode": "E0308",
        "hint": "La expansión produce un `&str`. Para conservar el identificador de lote completo, cambia la anotación a `&str`. Para obtener un número, la macro tendría que producir un valor numérico.",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      }
    ]
  }
];
