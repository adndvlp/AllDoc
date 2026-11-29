// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/closures/definicion",
    "remember": "El compilador suele inferir los tipos de los parámetros a partir de cómo llamas a la closure.",
    "examples": [
      {
        "id": "rust/closures/definicion/1",
        "title": "Calcular cuántas unidades contienen varias cajas",
        "language": "rust",
        "code": "fn main() {\n    let por_caja = 12;\n    let unidades = |cajas| cajas * por_caja;\n    println!(\"{}\", unidades(3));\n    println!(\"{}\", unidades(5));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let por_caja = 12;\n    let unidades = |cajas| cajas * por_caja;\n    println!(\"{}\", unidades(3));\n    println!(\"{}\", unidades(5));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "36\n60\n",
        "expected": "36\n60\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/closures/captura",
    "remember": "Si una closure modifica un valor capturado, puede necesitar un binding mutable para llamarla.",
    "examples": [
      {
        "id": "rust/closures/captura/1",
        "title": "Acumular cantidades desde una closure que modifica su entorno",
        "language": "rust",
        "code": "fn main() {\n    let mut total = 0;\n    let mut registrar = |cantidad| {\n        total += cantidad;\n        total\n    };\n    println!(\"Primera: {}\", registrar(5));\n    println!(\"Segunda: {}\", registrar(3));\n    println!(\"Total: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut total = 0;\n    let mut registrar = |cantidad| {\n        total += cantidad;\n        total\n    };\n    println!(\"Primera: {}\", registrar(5));\n    println!(\"Segunda: {}\", registrar(3));\n    println!(\"Total: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Primera: 5\nSegunda: 8\nTotal: 8\n",
        "expected": "Primera: 5\nSegunda: 8\nTotal: 8\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El préstamo mutable de `total` deja de usarse tras la última llamada a `registrar`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/closures/move",
    "remember": "Una closure con `move` puede llamarse varias veces si su cuerpo conserva los valores capturados.",
    "examples": [
      {
        "id": "rust/closures/move/1",
        "title": "Devolver una closure que intenta prestar un dato local",
        "language": "rust",
        "code": "fn formateador(prefijo: String) -> impl Fn(u16) -> String {\n    |numero| format!(\"{prefijo}-{numero}\")\n}\n\nfn main() {\n    let etiqueta = formateador(String::from(\"P\"));\n    println!(\"{}\", etiqueta(7));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn formateador(prefijo: String) -> impl Fn(u16) -> String {\n    |numero| format!(\"{prefijo}-{numero}\")\n}\n\nfn main() {\n    let etiqueta = formateador(String::from(\"P\"));\n    println!(\"{}\", etiqueta(7));\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0373. La closure intenta conservar un préstamo de `prefijo` después de que termine la función.",
        "diagnosticCode": "E0373",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/closures/move/2",
        "title": "Entregar el prefijo a la closure devuelta",
        "language": "rust",
        "code": "fn formateador(prefijo: String) -> impl Fn(u16) -> String {\n    move |numero| format!(\"{prefijo}-{numero}\")\n}\n\nfn main() {\n    let etiqueta = formateador(String::from(\"P\"));\n    println!(\"{}\", etiqueta(7));\n    println!(\"{}\", etiqueta(11));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn formateador(prefijo: String) -> impl Fn(u16) -> String {\n    move |numero| format!(\"{prefijo}-{numero}\")\n}\n\nfn main() {\n    let etiqueta = formateador(String::from(\"P\"));\n    println!(\"{}\", etiqueta(7));\n    println!(\"{}\", etiqueta(11));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "P-7\nP-11\n",
        "expected": "P-7\nP-11\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
