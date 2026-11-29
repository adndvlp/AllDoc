// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/ejemplo-integrador/definicion",
    "remember": "Separa las transformaciones que puedes comprobar con pruebas del código que presenta los resultados.",
    "examples": [
      {
        "id": "rust/ejemplo-integrador/definicion/1",
        "title": "Modelar qué artículos quedan por debajo del mínimo",
        "language": "rust",
        "code": "struct Articulo {\n    codigo: &'static str,\n    unidades: u16,\n}\n\nfn main() {\n    let inventario = [\n        Articulo { codigo: \"L-12\", unidades: 2 },\n        Articulo { codigo: \"Q-8\", unidades: 7 },\n    ];\n\n    let pendientes: Vec<_> = inventario.iter()\n        .filter(|articulo| articulo.unidades < 5)\n        .map(|articulo| articulo.codigo)\n        .collect();\n    println!(\"Pendientes: {}\", pendientes.join(\", \"));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Articulo {\n    codigo: &'static str,\n    unidades: u16,\n}\n\nfn main() {\n    let inventario = [\n        Articulo { codigo: \"L-12\", unidades: 2 },\n        Articulo { codigo: \"Q-8\", unidades: 7 },\n    ];\n\n    let pendientes: Vec<_> = inventario.iter()\n        .filter(|articulo| articulo.unidades < 5)\n        .map(|articulo| articulo.codigo)\n        .collect();\n    println!(\"Pendientes: {}\", pendientes.join(\", \"));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pendientes: L-12\n",
        "expected": "Pendientes: L-12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/ejemplo-integrador/inventario",
    "remember": "Crea los cuatro archivos con las rutas indicadas. Corre las pruebas desde la carpeta del manifiesto y después ejecuta el binario.",
    "note": "La entrada es un arreglo incluido en `src/main.rs`. Cambia sus filas para comprobar otras cantidades, códigos sin nombre o números inválidos.",
    "examples": [
      {
        "id": "rust/ejemplo-integrador/inventario/1",
        "title": "Probar y ejecutar la utilidad de inventario completa",
        "language": "rust",
        "code": "#[derive(Debug, PartialEq, Eq)]\npub struct Articulo {\n    pub codigo: String,\n    pub unidades: u16,\n}\n\n#[derive(Debug, PartialEq, Eq)]\npub enum ErrorArticulo {\n    Formato,\n    CodigoVacio,\n    Unidades,\n}\n\nimpl Articulo {\n    /// Lee una fila con el formato código,unidades.\n    ///\n    /// ```rust\n    /// use inventario_rust::Articulo;\n    /// let fila = Articulo::desde_linea(\"Q-8,7\").expect(\"fila válida\");\n    /// assert_eq!(fila.unidades, 7);\n    /// ```\n    pub fn desde_linea(linea: &str) -> Result<Self, ErrorArticulo> {\n        let (codigo, unidades) = linea.split_once(',').ok_or(ErrorArticulo::Formato)?;\n        let codigo = codigo.trim();\n        if codigo.is_empty() {\n            return Err(ErrorArticulo::CodigoVacio);\n        }\n        let unidades = unidades.trim().parse().map_err(|_| ErrorArticulo::Unidades)?;\n        Ok(Self { codigo: codigo.to_owned(), unidades })\n    }\n}\n\npub fn para_reposicion(articulos: &[Articulo], minimo: u16) -> Vec<&str> {\n    articulos.iter()\n        .filter(|articulo| articulo.unidades < minimo)\n        .map(|articulo| articulo.codigo.as_str())\n        .collect()\n}\n\n#[cfg(test)]\nmod tests {\n    use super::{Articulo, ErrorArticulo};\n\n    #[test]\n    fn recorta_los_campos_de_una_fila_valida() {\n        let articulo = Articulo::desde_linea(\" L-12 , 2 \").unwrap();\n        assert_eq!(articulo.codigo, \"L-12\");\n        assert_eq!(articulo.unidades, 2);\n    }\n\n    #[test]\n    fn identifica_el_campo_que_impide_leer_la_fila() {\n        assert_eq!(Articulo::desde_linea(\"L-12\"), Err(ErrorArticulo::Formato));\n        assert_eq!(Articulo::desde_linea(\",2\"), Err(ErrorArticulo::CodigoVacio));\n        assert_eq!(Articulo::desde_linea(\"L-12,65536\"), Err(ErrorArticulo::Unidades));\n    }\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"inventario-rust\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "src/lib.rs",
            "language": "rust",
            "code": "#[derive(Debug, PartialEq, Eq)]\npub struct Articulo {\n    pub codigo: String,\n    pub unidades: u16,\n}\n\n#[derive(Debug, PartialEq, Eq)]\npub enum ErrorArticulo {\n    Formato,\n    CodigoVacio,\n    Unidades,\n}\n\nimpl Articulo {\n    /// Lee una fila con el formato código,unidades.\n    ///\n    /// ```rust\n    /// use inventario_rust::Articulo;\n    /// let fila = Articulo::desde_linea(\"Q-8,7\").expect(\"fila válida\");\n    /// assert_eq!(fila.unidades, 7);\n    /// ```\n    pub fn desde_linea(linea: &str) -> Result<Self, ErrorArticulo> {\n        let (codigo, unidades) = linea.split_once(',').ok_or(ErrorArticulo::Formato)?;\n        let codigo = codigo.trim();\n        if codigo.is_empty() {\n            return Err(ErrorArticulo::CodigoVacio);\n        }\n        let unidades = unidades.trim().parse().map_err(|_| ErrorArticulo::Unidades)?;\n        Ok(Self { codigo: codigo.to_owned(), unidades })\n    }\n}\n\npub fn para_reposicion(articulos: &[Articulo], minimo: u16) -> Vec<&str> {\n    articulos.iter()\n        .filter(|articulo| articulo.unidades < minimo)\n        .map(|articulo| articulo.codigo.as_str())\n        .collect()\n}\n\n#[cfg(test)]\nmod tests {\n    use super::{Articulo, ErrorArticulo};\n\n    #[test]\n    fn recorta_los_campos_de_una_fila_valida() {\n        let articulo = Articulo::desde_linea(\" L-12 , 2 \").unwrap();\n        assert_eq!(articulo.codigo, \"L-12\");\n        assert_eq!(articulo.unidades, 2);\n    }\n\n    #[test]\n    fn identifica_el_campo_que_impide_leer_la_fila() {\n        assert_eq!(Articulo::desde_linea(\"L-12\"), Err(ErrorArticulo::Formato));\n        assert_eq!(Articulo::desde_linea(\",2\"), Err(ErrorArticulo::CodigoVacio));\n        assert_eq!(Articulo::desde_linea(\"L-12,65536\"), Err(ErrorArticulo::Unidades));\n    }\n}"
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "use inventario_rust::{Articulo, para_reposicion};\n\nfn main() {\n    let filas = [\"L-12,2\", \"Q-8,7\", \"M-4,3\", \"incompleta\", \"P-1,x\"];\n    let mut articulos = Vec::new();\n    let mut rechazadas = 0;\n\n    for fila in filas {\n        match Articulo::desde_linea(fila) {\n            Ok(articulo) => articulos.push(articulo),\n            Err(_) => rechazadas += 1,\n        }\n    }\n\n    let reposicion = para_reposicion(&articulos, 5);\n    println!(\"Artículos válidos: {}\", articulos.len());\n    println!(\"Filas rechazadas: {rechazadas}\");\n    println!(\"Reposición: {}\", reposicion.join(\", \"));\n}"
          },
          {
            "path": "tests/inventario.rs",
            "language": "rust",
            "code": "use inventario_rust::{Articulo, para_reposicion};\n\n#[test]\nfn devuelve_solo_los_codigos_bajo_el_minimo_en_orden() {\n    let articulos = [\"L-12,2\", \"Q-8,5\", \"M-4,3\"]\n        .map(|fila| Articulo::desde_linea(fila).unwrap());\n\n    assert_eq!(para_reposicion(&articulos, 5), [\"L-12\", \"M-4\"]);\n}"
          }
        ],
        "commands": "cargo test --quiet --offline\ncargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Artículos válidos: 3\nFilas rechazadas: 2\nReposición: L-12, M-4\n",
        "expected": "Artículos válidos: 3\nFilas rechazadas: 2\nReposición: L-12, M-4\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "testCount": 4,
        "hint": "Pasan cuatro pruebas. Dos verifican la lectura de filas, una recorre la API de reposición y otra comprueba el ejemplo de documentación. Después, la salida del binario muestra el recuento y los códigos que quedan por debajo de cinco unidades.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  }
];
