// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/expresiones-y-operadores/definicion",
    "remember": "Usa paréntesis cuando quieras dejar explícito el orden de las operaciones.",
    "examples": [
      {
        "id": "rust/expresiones-y-operadores/definicion/1",
        "title": "Agrupar el cálculo de dos cajas",
        "language": "rust",
        "code": "fn main() {\n    let total = (4 + 3) * 2;\n    println!(\"{total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let total = (4 + 3) * 2;\n    println!(\"{total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "14\n",
        "expected": "14\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/expresiones-y-operadores/sentencias-y-expresiones",
    "remember": "Un bloque sin expresión final produce `()`.",
    "examples": [
      {
        "id": "rust/expresiones-y-operadores/sentencias-y-expresiones/1",
        "title": "Comparar el mismo bloque con y sin punto y coma",
        "language": "rust",
        "code": "fn main() {\n    let valor = { doble(5) };\n    let unidad = { doble(5); };\n    println!(\"{valor}, {unidad:?}\");\n}\n\nfn doble(base: i32) -> i32 {\n    base * 2\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let valor = { doble(5) };\n    let unidad = { doble(5); };\n    println!(\"{valor}, {unidad:?}\");\n}\n\nfn doble(base: i32) -> i32 {\n    base * 2\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "10, ()\n",
        "expected": "10, ()\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/expresiones-y-operadores/bloques",
    "remember": "Deja la expresión final sin `;` cuando el bloque deba producir su valor.",
    "examples": [
      {
        "id": "rust/expresiones-y-operadores/bloques/1",
        "title": "Calcular un subtotal con un dato temporal",
        "language": "rust",
        "code": "fn main() {\n    let subtotal = {\n        let precio = 15;\n        precio * 3\n    };\n    println!(\"{subtotal}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let subtotal = {\n        let precio = 15;\n        precio * 3\n    };\n    println!(\"{subtotal}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "45\n",
        "expected": "45\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/expresiones-y-operadores/aritmetica",
    "remember": "Para conservar una fracción, usa operandos de punto flotante.",
    "examples": [
      {
        "id": "rust/expresiones-y-operadores/aritmetica/1",
        "title": "Calcular cuántas cajas se llenan y cuántas unidades sobran",
        "language": "rust",
        "code": "fn main() {\n    let unidades = 17;\n    let capacidad = 5;\n    println!(\"Cajas: {}, sobran: {}\", unidades / capacidad, unidades % capacidad);\n    println!(\"Promedio: {:.1}\", f64::from(unidades) / f64::from(capacidad));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let unidades = 17;\n    let capacidad = 5;\n    println!(\"Cajas: {}, sobran: {}\", unidades / capacidad, unidades % capacidad);\n    println!(\"Promedio: {:.1}\", f64::from(unidades) / f64::from(capacidad));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Cajas: 3, sobran: 2\nPromedio: 3.4\n",
        "expected": "Cajas: 3, sobran: 2\nPromedio: 3.4\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/expresiones-y-operadores/comparacion-y-logica",
    "remember": "Coloca primero una validación que debe cumplirse antes del segundo cálculo.",
    "examples": [
      {
        "id": "rust/expresiones-y-operadores/comparacion-y-logica/1",
        "title": "Evitar dividir entre cero con corto circuito",
        "language": "rust",
        "code": "fn main() {\n    let cajas = 0;\n    let unidades = 12;\n    let distribuir = cajas != 0 && unidades / cajas >= 2;\n    println!(\"{distribuir}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let cajas = 0;\n    let unidades = 12;\n    let distribuir = cajas != 0 && unidades / cajas >= 2;\n    println!(\"{distribuir}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "false\n",
        "expected": "false\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
