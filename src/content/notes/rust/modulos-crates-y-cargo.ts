// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/modulos-crates-y-cargo/definicion",
    "remember": "Usa módulos para organizar código relacionado y `Cargo.toml` para describir cómo Cargo construye el paquete.",
    "examples": [
      {
        "id": "rust/modulos-crates-y-cargo/definicion/1",
        "title": "Mantener el cálculo dentro del módulo de pedidos",
        "language": "rust",
        "code": "mod pedidos {\n    pub fn pendientes(recibidos: u32, despachados: u32) -> u32 {\n        recibidos - despachados\n    }\n}\n\nfn main() {\n    println!(\"Pendientes: {}\", pedidos::pendientes(19, 12));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "mod pedidos {\n    pub fn pendientes(recibidos: u32, despachados: u32) -> u32 {\n        recibidos - despachados\n    }\n}\n\nfn main() {\n    println!(\"Pendientes: {}\", pedidos::pendientes(19, 12));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pendientes: 7\n",
        "expected": "Pendientes: 7\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/modulos-crates-y-cargo/mod-y-use",
    "remember": "Declara el módulo con `mod` y acorta la ruta con `use` donde utilices el nombre.",
    "examples": [
      {
        "id": "rust/modulos-crates-y-cargo/mod-y-use/1",
        "title": "Importar una función desde un módulo en otro archivo",
        "language": "rust",
        "code": "mod almacen;\n\nuse crate::almacen::unidades_disponibles as stock;\n\nfn main() {\n    println!(\"Disponibles: {}\", stock(17, 5));\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"consulta-almacen\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "mod almacen;\n\nuse crate::almacen::unidades_disponibles as stock;\n\nfn main() {\n    println!(\"Disponibles: {}\", stock(17, 5));\n}"
          },
          {
            "path": "src/almacen.rs",
            "language": "rust",
            "code": "pub(crate) fn unidades_disponibles(total: u32, reservadas: u32) -> u32 {\n    total - reservadas\n}"
          }
        ],
        "commands": "cargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Disponibles: 12\n",
        "expected": "Disponibles: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`as stock` da un nombre local a la función. `crate::` inicia la ruta en la raíz del crate.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/modulos-crates-y-cargo/visibilidad",
    "remember": "Expón las operaciones que otros módulos necesitan y mantén internos sus detalles.",
    "examples": [
      {
        "id": "rust/modulos-crates-y-cargo/visibilidad/1",
        "title": "Acceder desde fuera a una constante interna",
        "language": "rust",
        "code": "mod catalogo {\n    const LIMITE: usize = 8;\n}\n\nfn main() {\n    println!(\"{}\", catalogo::LIMITE);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "mod catalogo {\n    const LIMITE: usize = 8;\n}\n\nfn main() {\n    println!(\"{}\", catalogo::LIMITE);\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0603. La constante `LIMITE` es privada para el módulo que intenta leerla.",
        "diagnosticCode": "E0603",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/modulos-crates-y-cargo/visibilidad/2",
        "title": "Exponer una consulta sin abrir el detalle interno",
        "language": "rust",
        "code": "mod catalogo {\n    const LIMITE: usize = 8;\n\n    pub(crate) fn limite() -> usize {\n        LIMITE\n    }\n}\n\nfn main() {\n    println!(\"Límite: {}\", catalogo::limite());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "mod catalogo {\n    const LIMITE: usize = 8;\n\n    pub(crate) fn limite() -> usize {\n        LIMITE\n    }\n}\n\nfn main() {\n    println!(\"Límite: {}\", catalogo::limite());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Límite: 8\n",
        "expected": "Límite: 8\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/modulos-crates-y-cargo/paquetes-y-crates",
    "remember": "Cargo descubre los binarios en `src/bin`. Si hay varios, elige uno con `--bin` o establece `default-run`.",
    "examples": [
      {
        "id": "rust/modulos-crates-y-cargo/paquetes-y-crates/1",
        "title": "Elegir el binario predeterminado de un paquete con dos comandos",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Resumen de bodega\");\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"herramientas-bodega\"\nversion = \"0.1.0\"\nedition = \"2024\"\ndefault-run = \"resumen\""
          },
          {
            "path": "src/bin/resumen.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Resumen de bodega\");\n}"
          },
          {
            "path": "src/bin/estado.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Bodega activa\");\n}"
          }
        ],
        "commands": "cargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Resumen de bodega\n",
        "expected": "Resumen de bodega\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`default-run` indica qué binario recibe la llamada sin `--bin`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/modulos-crates-y-cargo/binario-y-biblioteca",
    "remember": "Pon el cálculo reutilizable en la biblioteca y usa el binario para leer entradas o mostrar resultados.",
    "examples": [
      {
        "id": "rust/modulos-crates-y-cargo/binario-y-biblioteca/1",
        "title": "Llamar desde el binario a un cálculo de la biblioteca",
        "language": "rust",
        "code": "pub fn total_cajas(por_zona: &[u32]) -> u32 {\n    por_zona.iter().sum()\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"despachos\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "src/lib.rs",
            "language": "rust",
            "code": "pub fn total_cajas(por_zona: &[u32]) -> u32 {\n    por_zona.iter().sum()\n}"
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "use despachos::total_cajas;\n\nfn main() {\n    println!(\"Cajas: {}\", total_cajas(&[4, 6, 3]));\n}"
          }
        ],
        "commands": "cargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Cajas: 13\n",
        "expected": "Cajas: 13\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/modulos-crates-y-cargo/dependencias",
    "remember": "Mantén el lockfile de la aplicación bajo control de versiones. Cargo lo genera y lo actualiza al cambiar la resolución.",
    "note": "La dependencia de este ejemplo vive en `medidas/`. El lockfile registra su nombre y versión. Conserva también los archivos de esa carpeta para repetir el cálculo.",
    "examples": [
      {
        "id": "rust/modulos-crates-y-cargo/dependencias/1",
        "title": "Construir con una dependencia local y su lockfile",
        "language": "rust",
        "code": "fn main() {\n    println!(\"Capacidad: {}\", medidas::capacidad(6, 12));\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"cajas-app\"\nversion = \"0.1.0\"\nedition = \"2024\"\n\n[dependencies]\nmedidas = { path = \"medidas\", version = \"0.2\" }"
          },
          {
            "path": "Cargo.lock",
            "language": "toml",
            "code": "# This file is automatically @generated by Cargo.\n# It is not intended for manual editing.\nversion = 4\n\n[[package]]\nname = \"cajas-app\"\nversion = \"0.1.0\"\ndependencies = [\n \"medidas\",\n]\n\n[[package]]\nname = \"medidas\"\nversion = \"0.2.0\""
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"Capacidad: {}\", medidas::capacidad(6, 12));\n}"
          },
          {
            "path": "medidas/Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"medidas\"\nversion = \"0.2.0\"\nedition = \"2024\""
          },
          {
            "path": "medidas/src/lib.rs",
            "language": "rust",
            "code": "pub fn capacidad(cajas: u16, unidades_por_caja: u16) -> u32 {\n    u32::from(cajas) * u32::from(unidades_por_caja)\n}"
          }
        ],
        "commands": "cargo run --quiet --offline --locked",
        "resultKind": "salida",
        "textOutput": "Capacidad: 72\n",
        "expected": "Capacidad: 72\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El ejemplo incluye un lockfile generado por Cargo. El comando usa los archivos locales de `medidas/`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  }
];
