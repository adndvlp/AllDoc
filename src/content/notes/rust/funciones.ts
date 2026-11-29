// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/funciones/definicion",
    "remember": "En un mismo módulo puedes llamar una función declarada después de su primer uso.",
    "examples": [
      {
        "id": "rust/funciones/definicion/1",
        "title": "Llamar una función desde main",
        "language": "rust",
        "code": "fn main() {\n    imprimir_estado();\n}\n\nfn imprimir_estado() {\n    println!(\"Pedidos revisados\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    imprimir_estado();\n}\n\nfn imprimir_estado() {\n    println!(\"Pedidos revisados\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pedidos revisados\n",
        "expected": "Pedidos revisados\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/funciones/parametros",
    "remember": "Respeta el orden y los tipos que indica la firma al invocar la función.",
    "examples": [
      {
        "id": "rust/funciones/parametros/1",
        "title": "Calcular el importe con dos parámetros",
        "language": "rust",
        "code": "fn importe(unidades: u32, precio: u32) -> u32 {\n    unidades * precio\n}\n\nfn main() {\n    println!(\"{}\", importe(4, 12));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn importe(unidades: u32, precio: u32) -> u32 {\n    unidades * precio\n}\n\nfn main() {\n    println!(\"{}\", importe(4, 12));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "48\n",
        "expected": "48\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/funciones/retorno",
    "remember": "Usa `return` para una salida temprana. La expresión que cierra el cuerpo va sin `;` si de ella sale el valor.",
    "examples": [
      {
        "id": "rust/funciones/retorno/1",
        "title": "Dar un costo especial a pedidos grandes",
        "language": "rust",
        "code": "fn envio(unidades: u32) -> u32 {\n    if unidades >= 5 {\n        return 0;\n    }\n    20\n}\n\nfn main() {\n    println!(\"Cuatro: {}, cinco: {}\", envio(4), envio(5));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn envio(unidades: u32) -> u32 {\n    if unidades >= 5 {\n        return 0;\n    }\n    20\n}\n\nfn main() {\n    println!(\"Cuatro: {}, cinco: {}\", envio(4), envio(5));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Cuatro: 20, cinco: 0\n",
        "expected": "Cuatro: 20, cinco: 0\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
