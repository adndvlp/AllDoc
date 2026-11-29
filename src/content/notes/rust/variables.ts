// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/variables/definicion",
    "remember": "Empieza con `let` y usa `mut` cuando necesites cambiar el valor del mismo binding.",
    "examples": [
      {
        "id": "rust/variables/definicion/1",
        "title": "Nombrar un valor antes de usarlo",
        "language": "rust",
        "code": "fn main() {\n    let pedidos = 6;\n    println!(\"Pendientes: {pedidos}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let pedidos = 6;\n    println!(\"Pendientes: {pedidos}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pendientes: 6\n",
        "expected": "Pendientes: 6\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/variables/let",
    "remember": "El compilador comprueba que el binding esté inicializado en todos los caminos que llegan a una lectura.",
    "examples": [
      {
        "id": "rust/variables/let/1",
        "title": "Declarar con inferencia y con anotación",
        "language": "rust",
        "code": "fn main() {\n    let unidades = 12;\n    let precio: i32 = 5;\n    let total;\n    total = unidades * precio;\n    println!(\"{total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let unidades = 12;\n    let precio: i32 = 5;\n    let total;\n    total = unidades * precio;\n    println!(\"{total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "60\n",
        "expected": "60\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/variables/mut",
    "remember": "Usa `+=` para sumar una cantidad al valor actual.",
    "examples": [
      {
        "id": "rust/variables/mut/1",
        "title": "Reponer unidades en almacén",
        "language": "rust",
        "code": "fn main() {\n    let mut stock = 5;\n    stock += 3;\n    println!(\"{stock}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut stock = 5;\n    stock += 3;\n    println!(\"{stock}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "8\n",
        "expected": "8\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/variables/const",
    "remember": "Usa mayúsculas con guiones bajos por convención, como `UNIDADES_POR_CAJA`.",
    "examples": [
      {
        "id": "rust/variables/const/1",
        "title": "Calcular la capacidad de dos cajas",
        "language": "rust",
        "code": "const UNIDADES_POR_CAJA: u32 = 2 * 6;\n\nfn main() {\n    let cajas = 2;\n    println!(\"{}\", cajas * UNIDADES_POR_CAJA);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "const UNIDADES_POR_CAJA: u32 = 2 * 6;\n\nfn main() {\n    let cajas = 2;\n    println!(\"{}\", cajas * UNIDADES_POR_CAJA);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "24\n",
        "expected": "24\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/variables/shadowing",
    "remember": "Repite `let` para crear otro binding con el mismo nombre.",
    "examples": [
      {
        "id": "rust/variables/shadowing/1",
        "title": "Conservar el nombre al cambiar de representación",
        "language": "rust",
        "code": "fn main() {\n    let codigo = 72;\n    let codigo = format!(\"P-{codigo}\");\n    println!(\"{codigo}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let codigo = 72;\n    let codigo = format!(\"P-{codigo}\");\n    println!(\"{codigo}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "P-72\n",
        "expected": "P-72\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/variables/ambito-de-bloque",
    "remember": "Declara el binding en el ámbito que lo necesita o devuelve un valor desde el bloque.",
    "examples": [
      {
        "id": "rust/variables/ambito-de-bloque/1",
        "title": "Referir un nombre después de que terminó su ámbito",
        "language": "rust",
        "code": "fn main() {\n    {\n        let secreto = 37;\n        println!(\"{secreto}\");\n    }\n    println!(\"{secreto}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    {\n        let secreto = 37;\n        println!(\"{secreto}\");\n    }\n    println!(\"{secreto}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0425. El compilador señala el segundo uso de `secreto` porque el binding solo existe dentro del bloque.",
        "diagnosticCode": "E0425",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/variables/ambito-de-bloque/2",
        "title": "Devolver el valor del bloque",
        "language": "rust",
        "code": "fn main() {\n    let codigo = {\n        let secreto = 37;\n        secreto + 1\n    };\n    println!(\"{codigo}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let codigo = {\n        let secreto = 37;\n        secreto + 1\n    };\n    println!(\"{codigo}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "38\n",
        "expected": "38\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
