// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/colecciones/definicion",
    "remember": "Elige un vector cuando importen el orden y la posición. Elige un mapa cuando la búsqueda use una clave.",
    "examples": [
      {
        "id": "rust/colecciones/definicion/1",
        "title": "Registrar el orden de las solicitudes recibidas",
        "language": "rust",
        "code": "fn main() {\n    let solicitudes = vec![\"norte\", \"centro\", \"sur\"];\n    for zona in &solicitudes {\n        println!(\"{zona}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let solicitudes = vec![\"norte\", \"centro\", \"sur\"];\n    for zona in &solicitudes {\n        println!(\"{zona}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "norte\ncentro\nsur\n",
        "expected": "norte\ncentro\nsur\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/colecciones/vec",
    "remember": "Usa `get(indice)` para tratar un índice inexistente como `None`.",
    "examples": [
      {
        "id": "rust/colecciones/vec/1",
        "title": "Agregar un pedido y retirar el último",
        "language": "rust",
        "code": "fn main() {\n    let mut pedidos = vec![101, 103];\n    pedidos.push(108);\n    println!(\"Retirado: {:?}\", pedidos.pop());\n    println!(\"Pendientes: {pedidos:?}\");\n    println!(\"Índice 4: {:?}\", pedidos.get(4));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut pedidos = vec![101, 103];\n    pedidos.push(108);\n    println!(\"Retirado: {:?}\", pedidos.pop());\n    println!(\"Pendientes: {pedidos:?}\");\n    println!(\"Índice 4: {:?}\", pedidos.get(4));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Retirado: Some(108)\nPendientes: [101, 103]\nÍndice 4: None\n",
        "expected": "Retirado: Some(108)\nPendientes: [101, 103]\nÍndice 4: None\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/colecciones/hashmap",
    "remember": "Si necesitas una salida ordenada, ordena primero las claves o elige una colección con orden.",
    "examples": [
      {
        "id": "rust/colecciones/hashmap/1",
        "title": "Acumular solicitudes por zona y consultar una clave ausente",
        "language": "rust",
        "code": "use std::collections::HashMap;\n\nfn main() {\n    let mut por_zona = HashMap::new();\n    for zona in [\"norte\", \"sur\", \"norte\"] {\n        *por_zona.entry(zona).or_insert(0) += 1;\n    }\n\n    println!(\"Norte: {:?}\", por_zona.get(\"norte\"));\n    println!(\"Centro: {:?}\", por_zona.get(\"centro\"));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::collections::HashMap;\n\nfn main() {\n    let mut por_zona = HashMap::new();\n    for zona in [\"norte\", \"sur\", \"norte\"] {\n        *por_zona.entry(zona).or_insert(0) += 1;\n    }\n\n    println!(\"Norte: {:?}\", por_zona.get(\"norte\"));\n    println!(\"Centro: {:?}\", por_zona.get(\"centro\"));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Norte: Some(2)\nCentro: None\n",
        "expected": "Norte: Some(2)\nCentro: None\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
