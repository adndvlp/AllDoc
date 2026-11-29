// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/control-de-flujo/definicion",
    "remember": "Usa `if` para elegir, `for` para recorrer valores, `while` para repetir bajo una condición y `loop` para salir con `break`.",
    "examples": [
      {
        "id": "rust/control-de-flujo/definicion/1",
        "title": "Contar los pedidos que necesitan reposición",
        "language": "rust",
        "code": "fn main() {\n    let mut faltantes = 0;\n    for stock in [2, 0, 4, 1] {\n        if stock < 2 {\n            faltantes += 1;\n        }\n    }\n    println!(\"Reponer: {faltantes}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut faltantes = 0;\n    for stock in [2, 0, 4, 1] {\n        if stock < 2 {\n            faltantes += 1;\n        }\n    }\n    println!(\"Reponer: {faltantes}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Reponer: 2\n",
        "expected": "Reponer: 2\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/control-de-flujo/if-y-else",
    "remember": "Asigna el resultado de toda la expresión `if … else` cuando quieras compartir un solo binding.",
    "examples": [
      {
        "id": "rust/control-de-flujo/if-y-else/1",
        "title": "Elegir una etiqueta con tres ramas",
        "language": "rust",
        "code": "fn main() {\n    let stock = 1;\n    let estado = if stock == 0 {\n        \"agotado\"\n    } else if stock < 3 {\n        \"últimas unidades\"\n    } else {\n        \"disponible\"\n    };\n    println!(\"{estado}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let stock = 1;\n    let estado = if stock == 0 {\n        \"agotado\"\n    } else if stock < 3 {\n        \"últimas unidades\"\n    } else {\n        \"disponible\"\n    };\n    println!(\"{estado}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "últimas unidades\n",
        "expected": "últimas unidades\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/control-de-flujo/rangos",
    "remember": "`0..n` tiene `n` posiciones si `n` es un entero no negativo.",
    "examples": [
      {
        "id": "rust/control-de-flujo/rangos/1",
        "title": "Cambiar el límite de un recorrido",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Exclusivo: {}\", (1..4).count());\n    println!(\"Inclusivo: {}\", (1..=4).count());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Exclusivo: {}\", (1..4).count());\n    println!(\"Inclusivo: {}\", (1..=4).count());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Exclusivo: 3\nInclusivo: 4\n",
        "expected": "Exclusivo: 3\nInclusivo: 4\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/control-de-flujo/loop",
    "remember": "Asegúrate de que la condición de salida pueda alcanzarse.",
    "examples": [
      {
        "id": "rust/control-de-flujo/loop/1",
        "title": "Buscar el primer múltiplo de cuatro después de diez",
        "language": "rust",
        "code": "fn main() {\n    let mut candidato = 10;\n    let multiplo = loop {\n        candidato += 1;\n        if candidato % 4 == 0 {\n            break candidato;\n        }\n    };\n    println!(\"{multiplo}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut candidato = 10;\n    let multiplo = loop {\n        candidato += 1;\n        if candidato % 4 == 0 {\n            break candidato;\n        }\n    };\n    println!(\"{multiplo}\");\n}"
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
    "id": "lenguajes/rust/control-de-flujo/while",
    "remember": "Actualiza dentro del bucle el estado que permite que la condición deje de cumplirse.",
    "examples": [
      {
        "id": "rust/control-de-flujo/while/1",
        "title": "Agotar un saldo en pasos de tres",
        "language": "rust",
        "code": "fn main() {\n    let mut saldo = 8;\n    while saldo >= 3 {\n        saldo -= 3;\n    }\n    println!(\"Saldo: {saldo}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut saldo = 8;\n    while saldo >= 3 {\n        saldo -= 3;\n    }\n    println!(\"Saldo: {saldo}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Saldo: 2\n",
        "expected": "Saldo: 2\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/control-de-flujo/for",
    "remember": "Recorre los valores directamente cuando el índice no interviene en el cálculo.",
    "examples": [
      {
        "id": "rust/control-de-flujo/for/1",
        "title": "Sumar cantidades de tres pedidos",
        "language": "rust",
        "code": "fn main() {\n    let mut total = 0;\n    for cantidad in [3, 1, 6] {\n        total += cantidad;\n    }\n    println!(\"{total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut total = 0;\n    for cantidad in [3, 1, 6] {\n        total += cantidad;\n    }\n    println!(\"{total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "10\n",
        "expected": "10\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/control-de-flujo/break-y-continue",
    "remember": "Al anidar bucles, una etiqueta permite elegir a cuál se dirige la instrucción.",
    "examples": [
      {
        "id": "rust/control-de-flujo/break-y-continue/1",
        "title": "Saltar ceros y detenerse en la primera marca negativa",
        "language": "rust",
        "code": "fn main() {\n    let mut total = 0;\n    for cantidad in [4, 0, 3, -1, 10] {\n        if cantidad == 0 {\n            continue;\n        }\n        if cantidad < 0 {\n            break;\n        }\n        total += cantidad;\n    }\n    println!(\"{total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut total = 0;\n    for cantidad in [4, 0, 3, -1, 10] {\n        if cantidad == 0 {\n            continue;\n        }\n        if cantidad < 0 {\n            break;\n        }\n        total += cantidad;\n    }\n    println!(\"{total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "7\n",
        "expected": "7\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
