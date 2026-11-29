// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/pruebas/definicion",
    "remember": "Cada prueba debe decir qué comportamiento comprueba. Prepara una entrada pequeña y verifica el resultado esperado.",
    "examples": [
      {
        "id": "rust/pruebas/definicion/1",
        "title": "Comprobar una cantidad calculada",
        "language": "rust",
        "code": "fn piezas(cajas: u16, por_caja: u16) -> u32 {\n    u32::from(cajas) * u32::from(por_caja)\n}\n\n#[test]\nfn tres_cajas_de_doce_tienen_36_piezas() {\n    assert_eq!(piezas(3, 12), 36);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn piezas(cajas: u16, por_caja: u16) -> u32 {\n    u32::from(cajas) * u32::from(por_caja)\n}\n\n#[test]\nfn tres_cajas_de_doce_tienen_36_piezas() {\n    assert_eq!(piezas(3, 12), 36);\n}"
          }
        ],
        "resultKind": "prueba",
        "textOutput": "Pasa 1 prueba. Tres cajas de 12 producen 36 piezas.",
        "testCount": 1,
        "hint": "",
        "resultLabel": "Ver pruebas esperadas",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/pruebas/unitarias",
    "remember": "Comprueba el caso común y el valor que marca el límite de la regla.",
    "examples": [
      {
        "id": "rust/pruebas/unitarias/1",
        "title": "Probar la regla de reposición por debajo y justo en el mínimo",
        "language": "rust",
        "code": "fn requiere_reposicion(stock: u16, minimo: u16) -> bool {\n    stock < minimo\n}\n\n#[cfg(test)]\nmod tests {\n    use super::requiere_reposicion;\n\n    #[test]\n    fn repone_si_faltan_unidades() {\n        assert!(requiere_reposicion(3, 5));\n    }\n\n    #[test]\n    fn conserva_el_stock_que_ya_llega_al_minimo() {\n        assert!(!requiere_reposicion(5, 5));\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn requiere_reposicion(stock: u16, minimo: u16) -> bool {\n    stock < minimo\n}\n\n#[cfg(test)]\nmod tests {\n    use super::requiere_reposicion;\n\n    #[test]\n    fn repone_si_faltan_unidades() {\n        assert!(requiere_reposicion(3, 5));\n    }\n\n    #[test]\n    fn conserva_el_stock_que_ya_llega_al_minimo() {\n        assert!(!requiere_reposicion(5, 5));\n    }\n}"
          }
        ],
        "resultKind": "prueba",
        "textOutput": "Pasan 2 pruebas. Un stock de 3 requiere reposición y uno de 5 ya alcanza el mínimo.",
        "testCount": 2,
        "hint": "",
        "resultLabel": "Ver pruebas esperadas",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/pruebas/integracion",
    "remember": "Coloca en `tests/` los recorridos de API que deban seguir funcionando desde fuera de la biblioteca.",
    "examples": [
      {
        "id": "rust/pruebas/integracion/1",
        "title": "Verificar la API pública con un pedido válido y otro mayor al stock",
        "language": "rust",
        "code": "pub fn restante(stock: u16, pedido: u16) -> Option<u16> {\n    stock.checked_sub(pedido)\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"registro-stock\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "src/lib.rs",
            "language": "rust",
            "code": "pub fn restante(stock: u16, pedido: u16) -> Option<u16> {\n    stock.checked_sub(pedido)\n}"
          },
          {
            "path": "tests/pedidos.rs",
            "language": "rust",
            "code": "use registro_stock::restante;\n\n#[test]\nfn confirma_un_pedido_con_stock() {\n    assert_eq!(restante(9, 4), Some(5));\n}\n\n#[test]\nfn rechaza_un_pedido_que_supera_el_stock() {\n    assert_eq!(restante(4, 9), None);\n}"
          }
        ],
        "commands": "cargo test --quiet --offline",
        "resultKind": "prueba",
        "textOutput": "Pasan 2 pruebas de integración. La API devuelve Some(5) para el pedido válido y None para el pedido que supera el stock.",
        "testCount": 2,
        "hint": "",
        "resultLabel": "Ver pruebas esperadas",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/pruebas/documentacion",
    "remember": "Usa una llamada breve que enseñe la API y una aserción que compruebe lo que prometes al lector.",
    "examples": [
      {
        "id": "rust/pruebas/documentacion/1",
        "title": "Verificar el ejemplo incluido en la documentación de la función",
        "language": "rust",
        "code": "/// Devuelve el código con la marca del almacén.\n///\n/// ```rust\n/// use lotes_doc::marcar;\n/// assert_eq!(marcar(\"12\"), \"L-12\");\n/// ```\npub fn marcar(codigo: &str) -> String {\n    format!(\"L-{codigo}\")\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"lotes-doc\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "src/lib.rs",
            "language": "rust",
            "code": "/// Devuelve el código con la marca del almacén.\n///\n/// ```rust\n/// use lotes_doc::marcar;\n/// assert_eq!(marcar(\"12\"), \"L-12\");\n/// ```\npub fn marcar(codigo: &str) -> String {\n    format!(\"L-{codigo}\")\n}"
          }
        ],
        "commands": "cargo test --quiet --offline --doc",
        "resultKind": "prueba",
        "textOutput": "Pasa 1 prueba de documentación. El fragmento de la API devuelve L-12.",
        "testCount": 1,
        "hint": "",
        "resultLabel": "Ver pruebas esperadas",
        "external": true
      }
    ]
  }
];
