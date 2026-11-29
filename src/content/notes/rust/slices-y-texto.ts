// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/slices-y-texto/definicion",
    "remember": "Pasa un slice cuando la función solo necesite recorrer los datos o una parte de ellos.",
    "examples": [
      {
        "id": "rust/slices-y-texto/definicion/1",
        "title": "Leer dos mediciones de una secuencia",
        "language": "rust",
        "code": "fn total(valores: &[u32]) -> u32 {\n    let mut suma = 0;\n    for &valor in valores {\n        suma += valor;\n    }\n    suma\n}\n\nfn main() {\n    let mediciones = [4, 8, 11, 6];\n    println!(\"{}\", total(&mediciones[1..3]));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn total(valores: &[u32]) -> u32 {\n    let mut suma = 0;\n    for &valor in valores {\n        suma += valor;\n    }\n    suma\n}\n\nfn main() {\n    let mediciones = [4, 8, 11, 6];\n    println!(\"{}\", total(&mediciones[1..3]));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "19\n",
        "expected": "19\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/slices-y-texto/slices",
    "remember": "El rango `inicio..fin` excluye `fin`. Usa `get` para consultar un tramo que podría quedar fuera de límites.",
    "examples": [
      {
        "id": "rust/slices-y-texto/slices/1",
        "title": "Ajustar solo las dos cantidades centrales",
        "language": "rust",
        "code": "fn descontar(valores: &mut [u32]) {\n    for valor in valores {\n        *valor -= 1;\n    }\n}\n\nfn main() {\n    let mut cajas = [8, 5, 7, 9];\n    descontar(&mut cajas[1..3]);\n    println!(\"{cajas:?}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn descontar(valores: &mut [u32]) {\n    for valor in valores {\n        *valor -= 1;\n    }\n}\n\nfn main() {\n    let mut cajas = [8, 5, 7, 9];\n    descontar(&mut cajas[1..3]);\n    println!(\"{cajas:?}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "[8, 4, 6, 9]\n",
        "expected": "[8, 4, 6, 9]\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El slice mutable toma prestados los índices uno y dos. El array sigue perteneciendo a `cajas`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/slices-y-texto/string-y-str",
    "remember": "Usa `&str` en parámetros de lectura para aceptar tanto literales como texto de un `String`.",
    "examples": [
      {
        "id": "rust/slices-y-texto/string-y-str/1",
        "title": "Formatear un literal y una etiqueta construida",
        "language": "rust",
        "code": "fn mostrar(etiqueta: &str) {\n    println!(\"Etiqueta: {etiqueta}\");\n}\n\nfn main() {\n    let mut temporal = String::from(\"serie\");\n    temporal.push_str(\"-18\");\n    mostrar(\"manual\");\n    mostrar(&temporal);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn mostrar(etiqueta: &str) {\n    println!(\"Etiqueta: {etiqueta}\");\n}\n\nfn main() {\n    let mut temporal = String::from(\"serie\");\n    temporal.push_str(\"-18\");\n    mostrar(\"manual\");\n    mostrar(&temporal);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Etiqueta: manual\nEtiqueta: serie-18\n",
        "expected": "Etiqueta: manual\nEtiqueta: serie-18\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/slices-y-texto/utf-8",
    "remember": "Usa `get` cuando el rango pueda ser inválido. Para recorrer valores escalares usa `chars` y para saber sus posiciones en bytes usa `char_indices`.",
    "note": "Un carácter visible puede estar compuesto por varios valores escalares. `chars().count()` cuenta valores escalares.",
    "examples": [
      {
        "id": "rust/slices-y-texto/utf-8/1",
        "title": "Comprobar un borde válido y otro que parte una ñ",
        "language": "rust",
        "code": "fn main() {\n    let texto = \"ñandú\";\n    println!(\"{} bytes, {} valores escalares\", texto.len(), texto.chars().count());\n    println!(\"Primer byte: {:?}\", texto.get(..1));\n    println!(\"Primeros dos bytes: {:?}\", texto.get(..2));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let texto = \"ñandú\";\n    println!(\"{} bytes, {} valores escalares\", texto.len(), texto.chars().count());\n    println!(\"Primer byte: {:?}\", texto.get(..1));\n    println!(\"Primeros dos bytes: {:?}\", texto.get(..2));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "7 bytes, 5 valores escalares\nPrimer byte: None\nPrimeros dos bytes: Some(\"ñ\")\n",
        "expected": "7 bytes, 5 valores escalares\nPrimer byte: None\nPrimeros dos bytes: Some(\"ñ\")\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/slices-y-texto/utf-8/2",
        "title": "Cortar directamente en medio del primer carácter",
        "language": "rust",
        "code": "fn main() {\n    let texto = String::from(\"ñandú\");\n    println!(\"{}\", &texto[..1]);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let texto = String::from(\"ñandú\");\n    println!(\"{}\", &texto[..1]);\n}"
          }
        ],
        "resultKind": "error-ejecucion",
        "textOutput": "byte index 1 is not a char boundary",
        "expected": "byte index 1 is not a char boundary",
        "channel": "stderr",
        "verbatimOutput": true,
        "hint": "El programa compila y falla al evaluar el rango. Usa `texto.get(..1)` para obtener `None` y decidir cómo continuar.",
        "resultLabel": "Ver error de ejecución esperado",
        "external": false
      }
    ]
  }
];
