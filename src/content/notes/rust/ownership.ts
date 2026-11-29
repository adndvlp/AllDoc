// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/ownership/definicion",
    "remember": "Una función puede recibir un valor por propiedad y devolverlo si el llamador lo necesita después.",
    "examples": [
      {
        "id": "rust/ownership/definicion/1",
        "title": "Transferir la propiedad de una etiqueta a una función y recuperarla",
        "language": "rust",
        "code": "fn marcar(mut etiqueta: String) -> String {\n    etiqueta.push_str(\"-revisada\");\n    etiqueta\n}\n\nfn main() {\n    let etiqueta = String::from(\"caja-4\");\n    let revisada = marcar(etiqueta);\n    println!(\"{revisada}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn marcar(mut etiqueta: String) -> String {\n    etiqueta.push_str(\"-revisada\");\n    etiqueta\n}\n\nfn main() {\n    let etiqueta = String::from(\"caja-4\");\n    let revisada = marcar(etiqueta);\n    println!(\"{revisada}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "caja-4-revisada\n",
        "expected": "caja-4-revisada\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/ownership/move",
    "remember": "Usa el nuevo dueño tras un move. Si solo necesitas leer el valor en otra función, pasa una referencia.",
    "examples": [
      {
        "id": "rust/ownership/move/1",
        "title": "Leer la etiqueta que ya pasó a otro binding",
        "language": "rust",
        "code": "fn main() {\n    let etiqueta = String::from(\"lote-82\");\n    let guardada = etiqueta;\n    println!(\"{guardada}\");\n    println!(\"{etiqueta}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let etiqueta = String::from(\"lote-82\");\n    let guardada = etiqueta;\n    println!(\"{guardada}\");\n    println!(\"{etiqueta}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0382. El compilador señala el uso de `etiqueta` después del move a `guardada`.",
        "diagnosticCode": "E0382",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/ownership/move/2",
        "title": "Usar la etiqueta desde su nuevo dueño",
        "language": "rust",
        "code": "fn main() {\n    let etiqueta = String::from(\"lote-82\");\n    let guardada = etiqueta;\n    println!(\"Archivada: {guardada}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let etiqueta = String::from(\"lote-82\");\n    let guardada = etiqueta;\n    println!(\"Archivada: {guardada}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Archivada: lote-82\n",
        "expected": "Archivada: lote-82\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/ownership/copy-y-clone",
    "remember": "Clonar un `String` crea otro texto con su propia memoria. Consulta el comportamiento de `clone()` para otros tipos.",
    "examples": [
      {
        "id": "rust/ownership/copy-y-clone/1",
        "title": "Copiar una cantidad y clonar un nombre editable",
        "language": "rust",
        "code": "fn main() {\n    let original = 12_u32;\n    let mut cantidad = original;\n    cantidad += 3;\n\n    let nombre = String::from(\"caja\");\n    let mut copia = nombre.clone();\n    copia.push_str(\"-reserva\");\n\n    println!(\"{original} | {cantidad}\");\n    println!(\"{nombre} | {copia}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let original = 12_u32;\n    let mut cantidad = original;\n    cantidad += 3;\n\n    let nombre = String::from(\"caja\");\n    let mut copia = nombre.clone();\n    copia.push_str(\"-reserva\");\n\n    println!(\"{original} | {cantidad}\");\n    println!(\"{nombre} | {copia}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "12 | 15\ncaja | caja-reserva\n",
        "expected": "12 | 15\ncaja | caja-reserva\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/ownership/ambito-y-destruccion",
    "remember": "`drop(valor)` consume un valor y permite adelantar su destrucción.",
    "examples": [
      {
        "id": "rust/ownership/ambito-y-destruccion/1",
        "title": "Observar cuándo se cierra un registro temporal",
        "language": "rust",
        "code": "struct Registro(&'static str);\n\nimpl Drop for Registro {\n    fn drop(&mut self) {\n        println!(\"Cierre: {}\", self.0);\n    }\n}\n\nfn main() {\n    {\n        let _registro = Registro(\"conteo\");\n        println!(\"Conteo en curso\");\n    }\n    println!(\"Conteo terminado\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Registro(&'static str);\n\nimpl Drop for Registro {\n    fn drop(&mut self) {\n        println!(\"Cierre: {}\", self.0);\n    }\n}\n\nfn main() {\n    {\n        let _registro = Registro(\"conteo\");\n        println!(\"Conteo en curso\");\n    }\n    println!(\"Conteo terminado\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Conteo en curso\nCierre: conteo\nConteo terminado\n",
        "expected": "Conteo en curso\nCierre: conteo\nConteo terminado\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`Drop` permite observar la destrucción. `_registro` sigue siendo un binding y conserva el valor hasta que termina su ámbito.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
