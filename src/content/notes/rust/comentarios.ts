// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/comentarios/definicion",
    "remember": "Explica el motivo de una decisión que el código por sí solo no cuenta.",
    "examples": [
      {
        "id": "rust/comentarios/definicion/1",
        "title": "Documentar de dónde sale una cantidad",
        "language": "rust",
        "code": "fn main() {\n    // El conteo incluye las reservas del día anterior.\n    let reservas = 3;\n    println!(\"Reservas: {reservas}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    // El conteo incluye las reservas del día anterior.\n    let reservas = 3;\n    println!(\"Reservas: {reservas}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Reservas: 3\n",
        "expected": "Reservas: 3\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/comentarios/linea-y-bloque",
    "remember": "Cierra cada bloque `/*` con su propio `*/`.",
    "examples": [
      {
        "id": "rust/comentarios/linea-y-bloque/1",
        "title": "Anotar una regla con un bloque anidado",
        "language": "rust",
        "code": "fn main() {\n    /*\n       Se descuentan los pedidos cancelados.\n       /* La regla también aplica a pedidos de prueba. */\n    */\n    println!(\"{}\", 14 - 2); // Pedidos activos\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    /*\n       Se descuentan los pedidos cancelados.\n       /* La regla también aplica a pedidos de prueba. */\n    */\n    println!(\"{}\", 14 - 2); // Pedidos activos\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "12\n",
        "expected": "12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/comentarios/documentacion",
    "remember": "Usa `cargo doc --open` para consultar la documentación de un proyecto Cargo.",
    "examples": [
      {
        "id": "rust/comentarios/documentacion/1",
        "title": "Explicar qué calcula una función",
        "language": "rust",
        "code": "//! Operaciones con cantidades de inventario.\n\n/// Suma las unidades de dos cajas.\nfn sumar_cajas(a: u32, b: u32) -> u32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", sumar_cajas(4, 7));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "//! Operaciones con cantidades de inventario.\n\n/// Suma las unidades de dos cajas.\nfn sumar_cajas(a: u32, b: u32) -> u32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", sumar_cajas(4, 7));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "11\n",
        "expected": "11\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
