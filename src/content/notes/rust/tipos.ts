// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/tipos/definicion",
    "remember": "El tipo define qué valores y operaciones están disponibles.",
    "examples": [
      {
        "id": "rust/tipos/definicion/1",
        "title": "Combinar valores de varios tipos",
        "language": "rust",
        "code": "fn main() {\n    let articulo: (char, u8, bool) = ('A', 5, true);\n    println!(\"{}: {} unidades, activo={}\", articulo.0, articulo.1, articulo.2);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let articulo: (char, u8, bool) = ('A', 5, true);\n    println!(\"{}: {} unidades, activo={}\", articulo.0, articulo.1, articulo.2);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "A: 5 unidades, activo=true\n",
        "expected": "A: 5 unidades, activo=true\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/inferencia",
    "remember": "Usa la anotación o un sufijo en el literal cuando quieras fijar el tamaño o el signo.",
    "examples": [
      {
        "id": "rust/tipos/inferencia/1",
        "title": "Inferir un entero a partir de otra variable",
        "language": "rust",
        "code": "fn main() {\n    let stock: u16 = 150;\n    let reserva = 25;\n    let disponible: u16 = stock - reserva;\n    println!(\"{disponible}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let stock: u16 = 150;\n    let reserva = 25;\n    let disponible: u16 = stock - reserva;\n    println!(\"{disponible}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "125\n",
        "expected": "125\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/enteros",
    "remember": "Usa `usize` para tamaños e índices de arrays y consulta `MIN` y `MAX` para ver los límites.",
    "examples": [
      {
        "id": "rust/tipos/enteros/1",
        "title": "Consultar los límites de tipos de ocho bits",
        "language": "rust",
        "code": "fn main() {\n    println!(\"i8: {} a {}\", i8::MIN, i8::MAX);\n    println!(\"u8: {} a {}\", u8::MIN, u8::MAX);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"i8: {} a {}\", i8::MIN, i8::MAX);\n    println!(\"u8: {} a {}\", u8::MIN, u8::MAX);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "i8: -128 a 127\nu8: 0 a 255\n",
        "expected": "i8: -128 a 127\nu8: 0 a 255\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/limites-de-enteros",
    "remember": "Usa `checked_*` para detectar límites, `wrapping_*` para dar la vuelta y `saturating_*` para conservar el extremo.",
    "note": "Las comprobaciones de los operadores comunes están activas por defecto en el perfil `dev` de Cargo. Si el comportamiento importa, decláralo en la operación o fija `-C overflow-checks=yes` al compilar.",
    "examples": [
      {
        "id": "rust/tipos/limites-de-enteros/1",
        "title": "Elegir el comportamiento al superar un límite",
        "language": "rust",
        "code": "fn main() {\n    println!(\"{:?}\", u8::MAX.checked_add(1));\n    println!(\"{:?}\", u8::MIN.checked_sub(1));\n    println!(\"{}\", u8::MIN.wrapping_sub(1));\n    println!(\"{}\", u8::MIN.saturating_sub(1));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"{:?}\", u8::MAX.checked_add(1));\n    println!(\"{:?}\", u8::MIN.checked_sub(1));\n    println!(\"{}\", u8::MIN.wrapping_sub(1));\n    println!(\"{}\", u8::MIN.saturating_sub(1));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "None\nNone\n255\n0\n",
        "expected": "None\nNone\n255\n0\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`None` indica que no hay un resultado representable. `wrapping_sub` pasa de cero a 255 y `saturating_sub` conserva cero.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/tipos/limites-de-enteros/2",
        "title": "Observar la resta con comprobación activa",
        "language": "rust",
        "code": "fn main() {\n    let stock = std::hint::black_box(0_u8);\n    println!(\"{}\", stock - 1);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let stock = std::hint::black_box(0_u8);\n    println!(\"{}\", stock - 1);\n}"
          }
        ],
        "commands": "rustc --edition=2024 -C overflow-checks=yes main.rs -o ejemplo\n./ejemplo",
        "resultKind": "error-ejecucion",
        "textOutput": "attempt to subtract with overflow",
        "expected": "attempt to subtract with overflow",
        "channel": "stderr",
        "verbatimOutput": true,
        "hint": "`black_box` conserva el cálculo como operación de ejecución para este ejemplo. El mensaje de `stderr` incluye el motivo del panic, además de la ubicación que reporte el compilador.",
        "resultLabel": "Ver error de ejecución esperado",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/flotantes",
    "remember": "Para importes que deben conservar centavos exactos, una opción es trabajar con centavos enteros.",
    "examples": [
      {
        "id": "rust/tipos/flotantes/1",
        "title": "Calcular una media con fracción",
        "language": "rust",
        "code": "fn main() {\n    let total: f64 = 11.0;\n    let media = total / 4.0;\n    println!(\"{media:.2}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let total: f64 = 11.0;\n    let media = total / 4.0;\n    println!(\"{media:.2}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "2.75\n",
        "expected": "2.75\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/booleanos",
    "remember": "La condición de un `if` requiere un booleano explícito.",
    "examples": [
      {
        "id": "rust/tipos/booleanos/1",
        "title": "Comprobar disponibilidad",
        "language": "rust",
        "code": "fn main() {\n    let unidades = 0;\n    let disponible: bool = unidades > 0;\n    println!(\"{disponible}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let unidades = 0;\n    let disponible: bool = unidades > 0;\n    println!(\"{disponible}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "false\n",
        "expected": "false\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/char",
    "remember": "Usa comillas dobles para una cadena y simples para un `char`.",
    "examples": [
      {
        "id": "rust/tipos/char/1",
        "title": "Comparar un carácter con su longitud en UTF-8",
        "language": "rust",
        "code": "fn main() {\n    let letra: char = 'ñ';\n    println!(\"{letra}: {} bytes en UTF-8\", letra.len_utf8());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let letra: char = 'ñ';\n    println!(\"{letra}: {} bytes en UTF-8\", letra.len_utf8());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "ñ: 2 bytes en UTF-8\n",
        "expected": "ñ: 2 bytes en UTF-8\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/tuplas",
    "remember": "Accede con `.0`, `.1` o desestructura la tupla con `let (a, b) = par`.",
    "examples": [
      {
        "id": "rust/tipos/tuplas/1",
        "title": "Leer una etiqueta y su cantidad",
        "language": "rust",
        "code": "fn main() {\n    let articulo: (&str, u32) = (\"taza\", 9);\n    let (nombre, cantidad) = articulo;\n    let unidad: () = ();\n    println!(\"{nombre}: {cantidad}, unidad={unidad:?}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let articulo: (&str, u32) = (\"taza\", 9);\n    let (nombre, cantidad) = articulo;\n    let unidad: () = ();\n    println!(\"{nombre}: {cantidad}, unidad={unidad:?}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "taza: 9, unidad=()\n",
        "expected": "taza: 9, unidad=()\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/arrays",
    "remember": "Los índices empiezan en cero. `[valor; N]` repite un valor al construir el array.",
    "examples": [
      {
        "id": "rust/tipos/arrays/1",
        "title": "Reservar tres lugares y asignar el primero",
        "language": "rust",
        "code": "fn main() {\n    let mut espacios: [u8; 3] = [0; 3];\n    espacios[0] = 12;\n    println!(\"{espacios:?}, longitud {}\", espacios.len());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut espacios: [u8; 3] = [0; 3];\n    espacios[0] = 12;\n    println!(\"{espacios:?}, longitud {}\", espacios.len());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "[12, 0, 0], longitud 3\n",
        "expected": "[12, 0, 0], longitud 3\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/tipos/conversion-con-as",
    "remember": "Si necesitas rechazar valores que no caben, usa una conversión comprobada como `TryFrom` cuando el tipo la ofrezca.",
    "examples": [
      {
        "id": "rust/tipos/conversion-con-as/1",
        "title": "Comparar una ampliación con dos conversiones que pierden información",
        "language": "rust",
        "code": "fn main() {\n    println!(\"{}\", u16::from(240_u8));\n    println!(\"{}\", 260_u16 as u8);\n    println!(\"{}\", -3.75_f64 as i32);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    println!(\"{}\", u16::from(240_u8));\n    println!(\"{}\", 260_u16 as u8);\n    println!(\"{}\", -3.75_f64 as i32);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "240\n4\n-3\n",
        "expected": "240\n4\n-3\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
