// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/lifetimes/definicion",
    "remember": "Conserva al dueño mientras vayas a usar una referencia a su valor.",
    "examples": [
      {
        "id": "rust/lifetimes/definicion/1",
        "title": "Leer una referencia cuando el dueño ya salió del bloque",
        "language": "rust",
        "code": "fn main() {\n    let referencia;\n    {\n        let codigo = String::from(\"L-12\");\n        referencia = codigo.as_str();\n    }\n    println!(\"{referencia}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let referencia;\n    {\n        let codigo = String::from(\"L-12\");\n        referencia = codigo.as_str();\n    }\n    println!(\"{referencia}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0597. `codigo` se destruye al salir del bloque y la referencia se usa después.",
        "diagnosticCode": "E0597",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/lifetimes/definicion/2",
        "title": "Mantener al dueño en el ámbito exterior",
        "language": "rust",
        "code": "fn main() {\n    let codigo = String::from(\"L-12\");\n    let referencia = {\n        codigo.as_str()\n    };\n    println!(\"Lote: {referencia}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let codigo = String::from(\"L-12\");\n    let referencia = {\n        codigo.as_str()\n    };\n    println!(\"Lote: {referencia}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Lote: L-12\n",
        "expected": "Lote: L-12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/lifetimes/anotaciones",
    "remember": "Anota el alcance común que necesita la referencia devuelta. La anotación expresa una relación que el compilador comprueba.",
    "examples": [
      {
        "id": "rust/lifetimes/anotaciones/1",
        "title": "Devolver uno de dos nombres prestados",
        "language": "rust",
        "code": "fn elegir<'a>(actual: &'a str, anterior: &'a str, confirmado: bool) -> &'a str {\n    if confirmado { actual } else { anterior }\n}\n\nfn main() {\n    let actual = String::from(\"pasillo norte\");\n    let anterior = String::from(\"pasillo central\");\n    println!(\"{}\", elegir(&actual, &anterior, false));\n    println!(\"{}\", elegir(&actual, &anterior, true));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn elegir<'a>(actual: &'a str, anterior: &'a str, confirmado: bool) -> &'a str {\n    if confirmado { actual } else { anterior }\n}\n\nfn main() {\n    let actual = String::from(\"pasillo norte\");\n    let anterior = String::from(\"pasillo central\");\n    println!(\"{}\", elegir(&actual, &anterior, false));\n    println!(\"{}\", elegir(&actual, &anterior, true));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "pasillo central\npasillo norte\n",
        "expected": "pasillo central\npasillo norte\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/lifetimes/elision",
    "remember": "Anota los lifetimes cuando la firma no permita aplicar una regla de elisión para la referencia que devuelve.",
    "examples": [
      {
        "id": "rust/lifetimes/elision/1",
        "title": "Obtener un slice de un argumento y otro de un campo",
        "language": "rust",
        "code": "fn limpiar(texto: &str) -> &str {\n    texto.trim()\n}\n\nstruct Zona(String);\n\nimpl Zona {\n    fn nombre(&self) -> &str {\n        &self.0\n    }\n}\n\nfn main() {\n    let zona = Zona(String::from(\" norte \"));\n    println!(\"Zona: {}\", limpiar(zona.nombre()));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn limpiar(texto: &str) -> &str {\n    texto.trim()\n}\n\nstruct Zona(String);\n\nimpl Zona {\n    fn nombre(&self) -> &str {\n        &self.0\n    }\n}\n\nfn main() {\n    let zona = Zona(String::from(\" norte \"));\n    println!(\"Zona: {}\", limpiar(zona.nombre()));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Zona: norte\n",
        "expected": "Zona: norte\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
