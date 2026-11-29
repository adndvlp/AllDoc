// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/enums-y-patrones/definicion",
    "remember": "Usa un enum para estados que se excluyen entre sí y `match` para decidir qué hacer en cada estado.",
    "examples": [
      {
        "id": "rust/enums-y-patrones/definicion/1",
        "title": "Seleccionar una acción según el destino",
        "language": "rust",
        "code": "enum Destino {\n    Retiro,\n    Reparto,\n}\n\nfn accion(destino: Destino) -> &'static str {\n    match destino {\n        Destino::Retiro => \"Colocar en mostrador\",\n        Destino::Reparto => \"Asignar ruta\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", accion(Destino::Retiro));\n    println!(\"{}\", accion(Destino::Reparto));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "enum Destino {\n    Retiro,\n    Reparto,\n}\n\nfn accion(destino: Destino) -> &'static str {\n    match destino {\n        Destino::Retiro => \"Colocar en mostrador\",\n        Destino::Reparto => \"Asignar ruta\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", accion(Destino::Retiro));\n    println!(\"{}\", accion(Destino::Reparto));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Colocar en mostrador\nAsignar ruta\n",
        "expected": "Colocar en mostrador\nAsignar ruta\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/enums-y-patrones/enum",
    "remember": "Usa campos nombrados cuando su papel no se entienda por la posición.",
    "examples": [
      {
        "id": "rust/enums-y-patrones/enum/1",
        "title": "Representar movimientos con datos propios",
        "language": "rust",
        "code": "enum Movimiento {\n    Pendiente,\n    Entrada(u16),\n    Salida { cantidad: u16, destino: String },\n}\n\nfn mostrar(movimiento: Movimiento) {\n    match movimiento {\n        Movimiento::Pendiente => println!(\"Pendiente\"),\n        Movimiento::Entrada(cantidad) => println!(\"Entrada: {cantidad}\"),\n        Movimiento::Salida { cantidad, destino } => println!(\"Salida: {cantidad} hacia {destino}\"),\n    }\n}\n\nfn main() {\n    mostrar(Movimiento::Pendiente);\n    mostrar(Movimiento::Entrada(8));\n    mostrar(Movimiento::Salida { cantidad: 3, destino: String::from(\"sur\") });\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "enum Movimiento {\n    Pendiente,\n    Entrada(u16),\n    Salida { cantidad: u16, destino: String },\n}\n\nfn mostrar(movimiento: Movimiento) {\n    match movimiento {\n        Movimiento::Pendiente => println!(\"Pendiente\"),\n        Movimiento::Entrada(cantidad) => println!(\"Entrada: {cantidad}\"),\n        Movimiento::Salida { cantidad, destino } => println!(\"Salida: {cantidad} hacia {destino}\"),\n    }\n}\n\nfn main() {\n    mostrar(Movimiento::Pendiente);\n    mostrar(Movimiento::Entrada(8));\n    mostrar(Movimiento::Salida { cantidad: 3, destino: String::from(\"sur\") });\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pendiente\nEntrada: 8\nSalida: 3 hacia sur\n",
        "expected": "Pendiente\nEntrada: 8\nSalida: 3 hacia sur\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/enums-y-patrones/match",
    "remember": "Nombra cada variante si necesita un tratamiento propio. Usa `_` para un caso común que cubra lo restante.",
    "examples": [
      {
        "id": "rust/enums-y-patrones/match/1",
        "title": "Omitir el estado de espera",
        "language": "rust",
        "code": "enum Estado {\n    Listo,\n    EnEspera,\n}\n\nfn main() {\n    let estado = Estado::EnEspera;\n    let mensaje = match estado {\n        Estado::Listo => \"Despachar\",\n    };\n    println!(\"{mensaje}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "enum Estado {\n    Listo,\n    EnEspera,\n}\n\nfn main() {\n    let estado = Estado::EnEspera;\n    let mensaje = match estado {\n        Estado::Listo => \"Despachar\",\n    };\n    println!(\"{mensaje}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0004. Falta un patrón que cubra `Estado::EnEspera`.",
        "diagnosticCode": "E0004",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/enums-y-patrones/match/2",
        "title": "Dar una salida a ambos estados",
        "language": "rust",
        "code": "enum Estado {\n    Listo,\n    EnEspera,\n}\n\nfn accion(estado: Estado) -> &'static str {\n    match estado {\n        Estado::Listo => \"Despachar\",\n        Estado::EnEspera => \"Revisar después\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", accion(Estado::Listo));\n    println!(\"{}\", accion(Estado::EnEspera));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "enum Estado {\n    Listo,\n    EnEspera,\n}\n\nfn accion(estado: Estado) -> &'static str {\n    match estado {\n        Estado::Listo => \"Despachar\",\n        Estado::EnEspera => \"Revisar después\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", accion(Estado::Listo));\n    println!(\"{}\", accion(Estado::EnEspera));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Despachar\nRevisar después\n",
        "expected": "Despachar\nRevisar después\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/enums-y-patrones/if-let",
    "remember": "Usa `if let` cuando te interesa un patrón. Usa `match` si tienes varios casos con comportamientos distintos.",
    "examples": [
      {
        "id": "rust/enums-y-patrones/if-let/1",
        "title": "Anunciar el muelle solo cuando fue asignado",
        "language": "rust",
        "code": "fn main() {\n    for reserva in [Some(\"muelle 2\"), None] {\n        if let Some(muelle) = reserva {\n            println!(\"Destino: {muelle}\");\n        } else {\n            println!(\"Destino por asignar\");\n        }\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    for reserva in [Some(\"muelle 2\"), None] {\n        if let Some(muelle) = reserva {\n            println!(\"Destino: {muelle}\");\n        } else {\n            println!(\"Destino por asignar\");\n        }\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Destino: muelle 2\nDestino por asignar\n",
        "expected": "Destino: muelle 2\nDestino por asignar\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/enums-y-patrones/option",
    "remember": "Da un valor predeterminado solo si tiene sentido para el problema. Usa `match` cuando la ausencia requiera otra acción.",
    "examples": [
      {
        "id": "rust/enums-y-patrones/option/1",
        "title": "Consultar una posición presente y otra ausente",
        "language": "rust",
        "code": "fn main() {\n    let bultos = [3_u16, 9];\n    let primero = bultos.get(0).copied();\n    let faltante = bultos.get(4).copied();\n    println!(\"{primero:?}\");\n    println!(\"{faltante:?}\");\n    println!(\"Para el informe: {}\", faltante.unwrap_or(0));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let bultos = [3_u16, 9];\n    let primero = bultos.get(0).copied();\n    let faltante = bultos.get(4).copied();\n    println!(\"{primero:?}\");\n    println!(\"{faltante:?}\");\n    println!(\"Para el informe: {}\", faltante.unwrap_or(0));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Some(3)\nNone\nPara el informe: 0\n",
        "expected": "Some(3)\nNone\nPara el informe: 0\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`get` devuelve un préstamo dentro de `Some` cuando hay un elemento. `copied` extrae la cantidad por valor y conserva `None` cuando falta.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
