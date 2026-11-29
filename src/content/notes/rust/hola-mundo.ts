// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/hola-mundo/definicion",
    "remember": "Escribe el código en `main.rs` y compílalo para obtener un ejecutable.",
    "examples": [
      {
        "id": "rust/hola-mundo/definicion/1",
        "title": "Mostrar el estado de un programa",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Inventario listo\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Inventario listo\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Inventario listo\n",
        "expected": "Inventario listo\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/hola-mundo/instalacion",
    "remember": "Sigue la instalación de `rustup.rs` en tu sistema y comprueba `rustc` y `cargo` en una terminal nueva.",
    "note": "En Windows, la instalación puede pedir las herramientas de compilación de C++ de Visual Studio. En macOS puede pedir las herramientas de línea de comandos de Xcode.",
    "examples": [
      {
        "id": "rust/hola-mundo/instalacion/1",
        "title": "Comprobar la instalación",
        "language": "bash",
        "code": "rustup toolchain install stable\nrustup default stable\nrustc --version\ncargo --version",
        "files": [],
        "commands": "rustup toolchain install stable\nrustup default stable\nrustc --version\ncargo --version",
        "resultKind": "procedimiento",
        "textOutput": "Aparecen las versiones instaladas de rustc y Cargo.",
        "hint": "",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/hola-mundo/rustc-y-cargo",
    "remember": "Para un archivo aislado indica la edición a `rustc`. En Cargo declárala en el manifiesto.",
    "note": "`cargo check` comprueba el proyecto sin generar el ejecutable final.",
    "examples": [
      {
        "id": "rust/hola-mundo/rustc-y-cargo/1",
        "title": "Compilar un archivo sin crear un proyecto",
        "language": "rust",
        "code": "fn main() {\n    let unidades = 8;\n    println!(\"Unidades: {unidades}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let unidades = 8;\n    println!(\"Unidades: {unidades}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Unidades: 8\n",
        "expected": "Unidades: 8\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/hola-mundo/primer-programa",
    "remember": "Guarda el archivo en UTF-8 para conservar tildes y otros caracteres.",
    "examples": [
      {
        "id": "rust/hola-mundo/primer-programa/1",
        "title": "Mostrar el nombre y la cantidad",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Artículo: lámpara\");\n    println!(\"En almacén: 4\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Artículo: lámpara\");\n    println!(\"En almacén: 4\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Artículo: lámpara\nEn almacén: 4\n",
        "expected": "Artículo: lámpara\nEn almacén: 4\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/hola-mundo/proyecto-cargo",
    "remember": "Ejecuta `cargo run` desde la carpeta que contiene `Cargo.toml`.",
    "note": "En un proyecto existente, puedes reemplazar el contenido de los dos archivos con los de este ejemplo.",
    "examples": [
      {
        "id": "rust/hola-mundo/proyecto-cargo/1",
        "title": "Ejecutar un proyecto sin dependencias",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Proyecto de inventario\");\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"inventario\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Proyecto de inventario\");\n}"
          }
        ],
        "commands": "cargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Proyecto de inventario\n",
        "expected": "Proyecto de inventario\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  }
];
