// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/salida-y-formato/definicion",
    "remember": "Deja el resultado normal en `stdout` y los avisos en `stderr`.",
    "examples": [
      {
        "id": "rust/salida-y-formato/definicion/1",
        "title": "Presentar un total",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Total: {} euros\", 18 + 7);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Total: {} euros\", 18 + 7);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Total: 25 euros\n",
        "expected": "Total: 25 euros\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/salida-y-formato/println",
    "remember": "Cada llamada a `println!` termina la línea.",
    "examples": [
      {
        "id": "rust/salida-y-formato/println/1",
        "title": "Separar el encabezado del total",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Ventas del día\");\n    println!();\n    println!(\"Pedidos: 6\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Ventas del día\");\n    println!();\n    println!(\"Pedidos: 6\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Ventas del día\n\nPedidos: 6\n",
        "expected": "Ventas del día\n\nPedidos: 6\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/salida-y-formato/print",
    "remember": "Si pides datos antes de terminar la línea, vacía el búfer con `std::io::Write::flush` para mostrar el mensaje antes de esperar la entrada.",
    "examples": [
      {
        "id": "rust/salida-y-formato/print/1",
        "title": "Escribir una etiqueta y su valor en la misma línea",
        "language": "rust",
        "code": "fn main() {\n    print!(\"Pedido \");\n    println!(\"#{}\", 73);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    print!(\"Pedido \");\n    println!(\"#{}\", 73);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pedido #73\n",
        "expected": "Pedido #73\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/salida-y-formato/interpolacion",
    "remember": "Usa `{{` y `}}` para imprimir llaves literales.",
    "examples": [
      {
        "id": "rust/salida-y-formato/interpolacion/1",
        "title": "Reordenar un par de valores",
        "language": "rust",
        "code": "fn main() {\n    let ciudad = \"Puebla\";\n    println!(\"{ciudad}: {1} de {0} pedidos\", 12, 9);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let ciudad = \"Puebla\";\n    println!(\"{ciudad}: {1} de {0} pedidos\", 12, 9);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Puebla: 9 de 12 pedidos\n",
        "expected": "Puebla: 9 de 12 pedidos\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/salida-y-formato/formato",
    "remember": "La precisión cambia la presentación. El valor de la variable se conserva.",
    "examples": [
      {
        "id": "rust/salida-y-formato/formato/1",
        "title": "Mostrar el promedio y revisar las muestras",
        "language": "rust",
        "code": "fn main() {\n    let promedio = 7.125;\n    let muestras = [6, 8, 7];\n    println!(\"{promedio:.2}\");\n    println!(\"{muestras:?}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let promedio = 7.125;\n    let muestras = [6, 8, 7];\n    println!(\"{promedio:.2}\");\n    println!(\"{muestras:?}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "7.12\n[6, 8, 7]\n",
        "expected": "7.12\n[6, 8, 7]\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/salida-y-formato/stderr",
    "remember": "El canal y el código de salida son independientes.",
    "examples": [
      {
        "id": "rust/salida-y-formato/stderr/1",
        "title": "Avisar que faltan datos opcionales",
        "language": "rust",
        "code": "fn main() {\n    eprintln!(\"Aviso: el pedido no tiene teléfono\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    eprintln!(\"Aviso: el pedido no tiene teléfono\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Aviso: el pedido no tiene teléfono\n",
        "expected": "Aviso: el pedido no tiene teléfono\n",
        "channel": "stderr",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stderr)",
        "external": false
      }
    ]
  }
];
