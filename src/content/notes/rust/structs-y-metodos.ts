// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/structs-y-metodos/definicion",
    "remember": "Usa campos con nombres que expliquen qué representa cada dato.",
    "examples": [
      {
        "id": "rust/structs-y-metodos/definicion/1",
        "title": "Representar una ubicación de almacén",
        "language": "rust",
        "code": "struct Ubicacion {\n    pasillo: u8,\n    espacio: u8,\n}\n\nfn main() {\n    let destino = Ubicacion { pasillo: 2, espacio: 6 };\n    println!(\"Pasillo {}, espacio {}\", destino.pasillo, destino.espacio);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Ubicacion {\n    pasillo: u8,\n    espacio: u8,\n}\n\nfn main() {\n    let destino = Ubicacion { pasillo: 2, espacio: 6 };\n    println!(\"Pasillo {}, espacio {}\", destino.pasillo, destino.espacio);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pasillo 2, espacio 6\n",
        "expected": "Pasillo 2, espacio 6\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/structs-y-metodos/struct",
    "remember": "Accede a un campo con `instancia.campo`. Para asignarle otro valor, declara mutable el binding que posee la instancia.",
    "examples": [
      {
        "id": "rust/structs-y-metodos/struct/1",
        "title": "Inicializar un registro y actualizar una cantidad",
        "language": "rust",
        "code": "struct Etiqueta {\n    codigo: String,\n    piezas: u16,\n}\n\nfn main() {\n    let codigo = String::from(\"A-19\");\n    let mut etiqueta = Etiqueta { codigo, piezas: 4 };\n    etiqueta.piezas += 2;\n    println!(\"{}: {}\", etiqueta.codigo, etiqueta.piezas);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Etiqueta {\n    codigo: String,\n    piezas: u16,\n}\n\nfn main() {\n    let codigo = String::from(\"A-19\");\n    let mut etiqueta = Etiqueta { codigo, piezas: 4 };\n    etiqueta.piezas += 2;\n    println!(\"{}: {}\", etiqueta.codigo, etiqueta.piezas);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "A-19: 6\n",
        "expected": "A-19: 6\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/structs-y-metodos/impl",
    "remember": "Elige el receptor según lo que haga la operación. Usa `self` por valor cuando deba consumir la instancia.",
    "examples": [
      {
        "id": "rust/structs-y-metodos/impl/1",
        "title": "Consultar, actualizar y consumir un conteo",
        "language": "rust",
        "code": "struct Conteo {\n    etiqueta: String,\n    piezas: u16,\n}\n\nimpl Conteo {\n    fn piezas(&self) -> u16 {\n        self.piezas\n    }\n\n    fn agregar(&mut self, nuevas: u16) {\n        self.piezas += nuevas;\n    }\n\n    fn cerrar(self) -> String {\n        self.etiqueta\n    }\n}\n\nfn main() {\n    let mut conteo = Conteo { etiqueta: String::from(\"pendientes\"), piezas: 4 };\n    println!(\"Antes: {}\", conteo.piezas());\n    conteo.agregar(3);\n    println!(\"Después: {}\", conteo.piezas());\n    println!(\"Cierre: {}\", conteo.cerrar());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Conteo {\n    etiqueta: String,\n    piezas: u16,\n}\n\nimpl Conteo {\n    fn piezas(&self) -> u16 {\n        self.piezas\n    }\n\n    fn agregar(&mut self, nuevas: u16) {\n        self.piezas += nuevas;\n    }\n\n    fn cerrar(self) -> String {\n        self.etiqueta\n    }\n}\n\nfn main() {\n    let mut conteo = Conteo { etiqueta: String::from(\"pendientes\"), piezas: 4 };\n    println!(\"Antes: {}\", conteo.piezas());\n    conteo.agregar(3);\n    println!(\"Después: {}\", conteo.piezas());\n    println!(\"Cierre: {}\", conteo.cerrar());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Antes: 4\nDespués: 7\nCierre: pendientes\n",
        "expected": "Antes: 4\nDespués: 7\nCierre: pendientes\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/structs-y-metodos/funciones-asociadas",
    "remember": "`Self` se refiere al tipo del `impl`. `new` es un nombre habitual para una función que construye ese tipo.",
    "examples": [
      {
        "id": "rust/structs-y-metodos/funciones-asociadas/1",
        "title": "Abrir un conteo con cero piezas",
        "language": "rust",
        "code": "struct Conteo {\n    zona: String,\n    piezas: u16,\n}\n\nimpl Conteo {\n    fn new(zona: &str) -> Self {\n        Self { zona: String::from(zona), piezas: 0 }\n    }\n}\n\nfn main() {\n    let conteo = Conteo::new(\"norte\");\n    println!(\"Zona {}: {}\", conteo.zona, conteo.piezas);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Conteo {\n    zona: String,\n    piezas: u16,\n}\n\nimpl Conteo {\n    fn new(zona: &str) -> Self {\n        Self { zona: String::from(zona), piezas: 0 }\n    }\n}\n\nfn main() {\n    let conteo = Conteo::new(\"norte\");\n    println!(\"Zona {}: {}\", conteo.zona, conteo.piezas);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Zona norte: 0\n",
        "expected": "Zona norte: 0\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
