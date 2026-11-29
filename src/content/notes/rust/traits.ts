// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/traits/definicion",
    "remember": "Pide el comportamiento concreto que necesita la función. `Display` permite formatear con `{}`.",
    "examples": [
      {
        "id": "rust/traits/definicion/1",
        "title": "Formatear un nombre y un número con la misma función",
        "language": "rust",
        "code": "use std::fmt::Display;\n\nfn rotulo(dato: impl Display) -> String {\n    format!(\"[{dato}]\")\n}\n\nfn main() {\n    println!(\"{}\", rotulo(\"entrada\"));\n    println!(\"{}\", rotulo(12));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::fmt::Display;\n\nfn rotulo(dato: impl Display) -> String {\n    format!(\"[{dato}]\")\n}\n\nfn main() {\n    println!(\"{}\", rotulo(\"entrada\"));\n    println!(\"{}\", rotulo(12));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "[entrada]\n[12]\n",
        "expected": "[entrada]\n[12]\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/traits/definir-e-implementar",
    "remember": "Un método predeterminado puede llamar a otro método que implemente cada tipo.",
    "examples": [
      {
        "id": "rust/traits/definir-e-implementar/1",
        "title": "Compartir el formato de resumen entre pedidos y lotes",
        "language": "rust",
        "code": "trait Resumen {\n    fn codigo(&self) -> &str;\n\n    fn linea(&self) -> String {\n        format!(\"Registro {}\", self.codigo())\n    }\n}\n\nstruct Pedido(String);\nstruct Lote(String);\n\nimpl Resumen for Pedido {\n    fn codigo(&self) -> &str {\n        &self.0\n    }\n}\n\nimpl Resumen for Lote {\n    fn codigo(&self) -> &str {\n        &self.0\n    }\n}\n\nfn main() {\n    println!(\"{}\", Pedido(String::from(\"P-6\")).linea());\n    println!(\"{}\", Lote(String::from(\"L-12\")).linea());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "trait Resumen {\n    fn codigo(&self) -> &str;\n\n    fn linea(&self) -> String {\n        format!(\"Registro {}\", self.codigo())\n    }\n}\n\nstruct Pedido(String);\nstruct Lote(String);\n\nimpl Resumen for Pedido {\n    fn codigo(&self) -> &str {\n        &self.0\n    }\n}\n\nimpl Resumen for Lote {\n    fn codigo(&self) -> &str {\n        &self.0\n    }\n}\n\nfn main() {\n    println!(\"{}\", Pedido(String::from(\"P-6\")).linea());\n    println!(\"{}\", Lote(String::from(\"L-12\")).linea());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Registro P-6\nRegistro L-12\n",
        "expected": "Registro P-6\nRegistro L-12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/traits/bounds",
    "remember": "Usa bounds que correspondan a las operaciones del cuerpo. `Ord` permite comparar con un orden total.",
    "examples": [
      {
        "id": "rust/traits/bounds/1",
        "title": "Comparar dos valores y mostrar el menor",
        "language": "rust",
        "code": "use std::fmt::Display;\n\nfn mostrar_menor<T>(a: T, b: T)\nwhere\n    T: Ord + Display,\n{\n    println!(\"Menor: {}\", a.min(b));\n}\n\nfn main() {\n    mostrar_menor(14, 6);\n    mostrar_menor(\"sur\", \"norte\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::fmt::Display;\n\nfn mostrar_menor<T>(a: T, b: T)\nwhere\n    T: Ord + Display,\n{\n    println!(\"Menor: {}\", a.min(b));\n}\n\nfn main() {\n    mostrar_menor(14, 6);\n    mostrar_menor(\"sur\", \"norte\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Menor: 6\nMenor: norte\n",
        "expected": "Menor: 6\nMenor: norte\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
