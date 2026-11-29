// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/genericos/definicion",
    "remember": "Usa un genérico cuando la operación siga siendo la misma aunque cambie el tipo de los datos.",
    "examples": [
      {
        "id": "rust/genericos/definicion/1",
        "title": "Consultar el primer dato de dos colecciones de distinto tipo",
        "language": "rust",
        "code": "fn primero<T>(datos: &[T]) -> Option<&T> {\n    datos.first()\n}\n\nfn main() {\n    println!(\"{:?}\", primero(&[9_u16, 12]));\n    println!(\"{:?}\", primero(&[\"norte\", \"sur\"]));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn primero<T>(datos: &[T]) -> Option<&T> {\n    datos.first()\n}\n\nfn main() {\n    println!(\"{:?}\", primero(&[9_u16, 12]));\n    println!(\"{:?}\", primero(&[\"norte\", \"sur\"]));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Some(9)\nSome(\"norte\")\n",
        "expected": "Some(9)\nSome(\"norte\")\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/genericos/parametros-de-tipo",
    "remember": "Usa el mismo parámetro para las posiciones que deben compartir tipo. Usa parámetros distintos si pueden variar por separado.",
    "examples": [
      {
        "id": "rust/genericos/parametros-de-tipo/1",
        "title": "Combinar una clave y un dato con tipos independientes",
        "language": "rust",
        "code": "fn ficha<K, V>(clave: K, valor: V) -> (K, V) {\n    (clave, valor)\n}\n\nfn main() {\n    let cantidad = ficha(\"piezas\", 12_u16);\n    let activo = ficha::<u16, bool>(8, true);\n    println!(\"{cantidad:?}\");\n    println!(\"{activo:?}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn ficha<K, V>(clave: K, valor: V) -> (K, V) {\n    (clave, valor)\n}\n\nfn main() {\n    let cantidad = ficha(\"piezas\", 12_u16);\n    let activo = ficha::<u16, bool>(8, true);\n    println!(\"{cantidad:?}\");\n    println!(\"{activo:?}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "(\"piezas\", 12)\n(8, true)\n",
        "expected": "(\"piezas\", 12)\n(8, true)\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/genericos/tipos-genericos",
    "remember": "Define en el bloque genérico los métodos comunes. Puedes añadir otros en un `impl` de un tipo concreto.",
    "examples": [
      {
        "id": "rust/genericos/tipos-genericos/1",
        "title": "Leer cualquier medición y calcular la mitad cuando es decimal",
        "language": "rust",
        "code": "struct Medicion<T> {\n    valor: T,\n}\n\nimpl<T> Medicion<T> {\n    fn valor(&self) -> &T {\n        &self.valor\n    }\n}\n\nimpl Medicion<f64> {\n    fn mitad(&self) -> f64 {\n        self.valor / 2.0\n    }\n}\n\nfn main() {\n    let zona = Medicion { valor: \"norte\" };\n    let peso = Medicion { valor: 7.0_f64 };\n    println!(\"Zona: {}\", zona.valor());\n    println!(\"Mitad: {}\", peso.mitad());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Medicion<T> {\n    valor: T,\n}\n\nimpl<T> Medicion<T> {\n    fn valor(&self) -> &T {\n        &self.valor\n    }\n}\n\nimpl Medicion<f64> {\n    fn mitad(&self) -> f64 {\n        self.valor / 2.0\n    }\n}\n\nfn main() {\n    let zona = Medicion { valor: \"norte\" };\n    let peso = Medicion { valor: 7.0_f64 };\n    println!(\"Zona: {}\", zona.valor());\n    println!(\"Mitad: {}\", peso.mitad());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Zona: norte\nMitad: 3.5\n",
        "expected": "Zona: norte\nMitad: 3.5\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
