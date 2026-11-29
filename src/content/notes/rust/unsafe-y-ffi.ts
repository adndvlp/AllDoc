// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/unsafe-y-ffi/definicion",
    "remember": "Escribe junto al bloque qué garantiza que esa operación concreta es válida.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/definicion/1",
        "title": "Leer un dato que sigue vivo y alineado",
        "language": "rust",
        "code": "fn main() {\n    let unidades = 12_u32;\n    let direccion = std::ptr::from_ref(&unidades);\n\n    // SAFETY: el puntero proviene de la referencia al u32 inicializado,\n    // que sigue vivo y alineado en el momento de leerlo.\n    let total = unsafe { *direccion };\n    println!(\"Unidades leídas: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let unidades = 12_u32;\n    let direccion = std::ptr::from_ref(&unidades);\n\n    // SAFETY: el puntero proviene de la referencia al u32 inicializado,\n    // que sigue vivo y alineado en el momento de leerlo.\n    let total = unsafe { *direccion };\n    println!(\"Unidades leídas: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Unidades leídas: 12\n",
        "expected": "Unidades leídas: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La lectura copia el `u32`. El compilador sigue comprobando los préstamos y los tipos dentro del bloque.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/punteros-crudos",
    "remember": "Conserva vivo el valor y controla los demás accesos durante la operación con el puntero.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/punteros-crudos/1",
        "title": "Actualizar un valor a través de un puntero mutable",
        "language": "rust",
        "code": "fn main() {\n    let mut unidades = 8_u32;\n    let direccion = std::ptr::from_mut(&mut unidades);\n\n    // SAFETY: el puntero se obtuvo del acceso exclusivo a unidades.\n    // El valor sigue vivo y se accede a él solo por este puntero durante la escritura.\n    unsafe { *direccion = 11 };\n    println!(\"Unidades ajustadas: {unidades}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut unidades = 8_u32;\n    let direccion = std::ptr::from_mut(&mut unidades);\n\n    // SAFETY: el puntero se obtuvo del acceso exclusivo a unidades.\n    // El valor sigue vivo y se accede a él solo por este puntero durante la escritura.\n    unsafe { *direccion = 11 };\n    println!(\"Unidades ajustadas: {unidades}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Unidades ajustadas: 11\n",
        "expected": "Unidades ajustadas: 11\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Después de la escritura, el programa deja de usar el puntero y vuelve a leer la variable directamente.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/funciones-unsafe",
    "remember": "Usa `# Safety` para documentar el contrato de la función y `// SAFETY:` para explicar por qué una llamada concreta lo cumple.",
    "note": "En Rust 2024, el lint `unsafe_op_in_unsafe_fn` avisa de una operación insegura sin un bloque explícito en el cuerpo.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/funciones-unsafe/1",
        "title": "Documentar y cumplir el contrato del puntero",
        "language": "rust",
        "code": "/// # Safety\n/// El puntero debe permitir leer un u32 inicializado y correctamente alineado.\nunsafe fn leer_unidades(puntero: *const u32) -> u32 {\n    // SAFETY: el llamador se compromete a cumplir el contrato de lectura.\n    unsafe { *puntero }\n}\n\nfn main() {\n    let unidades = 18_u32;\n    let puntero = std::ptr::from_ref(&unidades);\n    // SAFETY: unidades sigue vivo, inicializado y accesible mediante el puntero.\n    let total = unsafe { leer_unidades(puntero) };\n    println!(\"Unidades: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "/// # Safety\n/// El puntero debe permitir leer un u32 inicializado y correctamente alineado.\nunsafe fn leer_unidades(puntero: *const u32) -> u32 {\n    // SAFETY: el llamador se compromete a cumplir el contrato de lectura.\n    unsafe { *puntero }\n}\n\nfn main() {\n    let unidades = 18_u32;\n    let puntero = std::ptr::from_ref(&unidades);\n    // SAFETY: unidades sigue vivo, inicializado y accesible mediante el puntero.\n    let total = unsafe { leer_unidades(puntero) };\n    println!(\"Unidades: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Unidades: 18\n",
        "expected": "Unidades: 18\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El contrato se documenta en la función y se justifica en el punto donde se invoca.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/unsafe-y-ffi/funciones-unsafe/2",
        "title": "Llamar a una función unsafe desde código seguro",
        "language": "rust",
        "code": "/// # Safety\n/// El puntero debe ser válido para leer un u32 inicializado y alineado.\nunsafe fn leer_unidades(puntero: *const u32) -> u32 {\n    // SAFETY: la función exige el contrato de lectura al llamador.\n    unsafe { *puntero }\n}\n\nfn main() {\n    let unidades = 18_u32;\n    let puntero = std::ptr::from_ref(&unidades);\n    println!(\"{}\", leer_unidades(puntero));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "/// # Safety\n/// El puntero debe ser válido para leer un u32 inicializado y alineado.\nunsafe fn leer_unidades(puntero: *const u32) -> u32 {\n    // SAFETY: la función exige el contrato de lectura al llamador.\n    unsafe { *puntero }\n}\n\nfn main() {\n    let unidades = 18_u32;\n    let puntero = std::ptr::from_ref(&unidades);\n    println!(\"{}\", leer_unidades(puntero));\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "El compilador emite `E0133` por llamar a una función `unsafe` fuera de un contexto `unsafe`.",
        "diagnosticCode": "E0133",
        "hint": "La llamada requiere un bloque `unsafe`, aunque este puntero provenga de un valor local válido. La variante anterior muestra dónde justificar y reconocer el contrato.",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/envolturas-seguras",
    "remember": "Comprueba las precondiciones antes del bloque y devuelve un resultado que represente tanto el éxito como los datos inválidos.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/envolturas-seguras/1",
        "title": "Comprobar un índice antes de usar get_unchecked",
        "language": "rust",
        "code": "fn cantidad_por_posicion(cantidades: &[u32], posicion: usize) -> Option<u32> {\n    if posicion >= cantidades.len() {\n        return None;\n    }\n\n    // SAFETY: la rama anterior deja únicamente posiciones menores que len.\n    Some(unsafe { *cantidades.get_unchecked(posicion) })\n}\n\nfn main() {\n    let cantidades = [6, 12, 18];\n    println!(\"Primera: {:?}\", cantidad_por_posicion(&cantidades, 0));\n    println!(\"Fuera del lote: {:?}\", cantidad_por_posicion(&cantidades, 3));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn cantidad_por_posicion(cantidades: &[u32], posicion: usize) -> Option<u32> {\n    if posicion >= cantidades.len() {\n        return None;\n    }\n\n    // SAFETY: la rama anterior deja únicamente posiciones menores que len.\n    Some(unsafe { *cantidades.get_unchecked(posicion) })\n}\n\nfn main() {\n    let cantidades = [6, 12, 18];\n    println!(\"Primera: {:?}\", cantidad_por_posicion(&cantidades, 0));\n    println!(\"Fuera del lote: {:?}\", cantidad_por_posicion(&cantidades, 3));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Primera: Some(6)\nFuera del lote: None\n",
        "expected": "Primera: Some(6)\nFuera del lote: None\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La posición que coincide con la longitud sale por `None` antes de que se intente acceder al dato.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/abi-y-extern",
    "remember": "Haz coincidir la convención de llamada, los tipos de los argumentos y el tipo de retorno de ambos lados.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/abi-y-extern/1",
        "title": "Usar un puntero de función con ABI C",
        "language": "rust",
        "code": "extern \"C\" fn contar(cajas: u32, unidades_por_caja: u32) -> u64 {\n    u64::from(cajas) * u64::from(unidades_por_caja)\n}\n\nfn main() {\n    let contar_lote: extern \"C\" fn(u32, u32) -> u64 = contar;\n    let total = contar_lote(3, 7);\n    println!(\"Total del lote: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "extern \"C\" fn contar(cajas: u32, unidades_por_caja: u32) -> u64 {\n    u64::from(cajas) * u64::from(unidades_por_caja)\n}\n\nfn main() {\n    let contar_lote: extern \"C\" fn(u32, u32) -> u64 = contar;\n    let total = contar_lote(3, 7);\n    println!(\"Total del lote: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Total del lote: 21\n",
        "expected": "Total del lote: 21\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El puntero de función expresa la ABI como parte de su tipo. En este caso el cuerpo de la función está escrito en Rust. El proyecto de FFI del grupo declara y enlaza una función implementada en C.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/repr-c",
    "remember": "Describe la misma estructura en ambos lenguajes. Consulta los desplazamientos si la alineación afecta a cómo interpretas los datos.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/repr-c/1",
        "title": "Comprobar el orden de dos campos con offset_of",
        "language": "rust",
        "code": "#[repr(C)]\nstruct Lectura {\n    codigo: u8,\n    unidades: u32,\n}\n\nfn main() {\n    let codigo = std::mem::offset_of!(Lectura, codigo);\n    let unidades = std::mem::offset_of!(Lectura, unidades);\n    println!(\"Código al inicio: {}\", codigo == 0);\n    println!(\"Unidades después del código: {}\", unidades > codigo);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "#[repr(C)]\nstruct Lectura {\n    codigo: u8,\n    unidades: u32,\n}\n\nfn main() {\n    let codigo = std::mem::offset_of!(Lectura, codigo);\n    let unidades = std::mem::offset_of!(Lectura, unidades);\n    println!(\"Código al inicio: {}\", codigo == 0);\n    println!(\"Unidades después del código: {}\", unidades > codigo);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Código al inicio: true\nUnidades después del código: true\n",
        "expected": "Código al inicio: true\nUnidades después del código: true\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`repr(C)` conserva el orden declarado. La alineación del destino determina cuánto espacio puede haber entre los dos campos.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/cstr-y-cstring",
    "remember": "Conserva el dueño de la cadena durante la llamada y comprueba si el código C guarda el puntero para usarlo después.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/cstr-y-cstring/1",
        "title": "Preparar una etiqueta terminada en cero",
        "language": "rust",
        "code": "use std::ffi::CString;\n\nfn main() {\n    let codigo = CString::new(\"CAJA-04\").unwrap();\n    let prestado = codigo.as_c_str();\n    println!(\"Bytes del código: {}\", prestado.to_bytes().len());\n    println!(\"Con terminador: {}\", prestado.to_bytes_with_nul().len());\n\n    let error = CString::new(b\"A\\0B\".to_vec()).unwrap_err();\n    println!(\"Cero interior en: {}\", error.nul_position());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::ffi::CString;\n\nfn main() {\n    let codigo = CString::new(\"CAJA-04\").unwrap();\n    let prestado = codigo.as_c_str();\n    println!(\"Bytes del código: {}\", prestado.to_bytes().len());\n    println!(\"Con terminador: {}\", prestado.to_bytes_with_nul().len());\n\n    let error = CString::new(b\"A\\0B\".to_vec()).unwrap_err();\n    println!(\"Cero interior en: {}\", error.nul_position());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Bytes del código: 7\nCon terminador: 8\nCero interior en: 1\n",
        "expected": "Bytes del código: 7\nCon terminador: 8\nCero interior en: 1\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La etiqueta admite un byte cero al final. Si la entrada trae un cero interior, el constructor devuelve su posición en el error.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/unsafe-y-ffi/proyecto-con-c",
    "remember": "Verifica los tipos, el layout y el tiempo de vida de los datos que compartes con la biblioteca externa.",
    "note": "Este proyecto requiere Cargo y los comandos `cc` y `ar`, disponibles en entornos como macOS y Linux con sus herramientas de compilación. Cargo ejecuta `build.rs` para compilar y archivar el archivo C en el directorio de salida.",
    "examples": [
      {
        "id": "rust/unsafe-y-ffi/proyecto-con-c/1",
        "title": "Contar las unidades de un lote desde C",
        "language": "rust",
        "code": "use std::{env, path::PathBuf, process::Command};\n\nfn main() {\n    let salida = PathBuf::from(env::var_os(\"OUT_DIR\").expect(\"Falta OUT_DIR\"));\n    let objeto = salida.join(\"inventario.o\");\n    let biblioteca = salida.join(\"libinventario.a\");\n\n    let compilado = Command::new(\"cc\")\n        .args([\"-std=c11\", \"-c\", \"c/inventario.c\", \"-o\"])\n        .arg(&objeto)\n        .status()\n        .expect(\"Se requiere cc\");\n    assert!(compilado.success(), \"Falló la compilación de C\");\n\n    let archivado = Command::new(\"ar\")\n        .arg(\"crs\")\n        .arg(&biblioteca)\n        .arg(&objeto)\n        .status()\n        .expect(\"Se requiere ar\");\n    assert!(archivado.success(), \"Falló el archivo de la biblioteca\");\n\n    println!(\"cargo::rerun-if-changed=c/inventario.c\");\n    println!(\"cargo::rustc-link-search=native={}\", salida.display());\n    println!(\"cargo::rustc-link-lib=static=inventario\");\n}",
        "files": [
          {
            "path": "Cargo.toml",
            "language": "toml",
            "code": "[package]\nname = \"inventario-ffi\"\nversion = \"0.1.0\"\nedition = \"2024\""
          },
          {
            "path": "build.rs",
            "language": "rust",
            "code": "use std::{env, path::PathBuf, process::Command};\n\nfn main() {\n    let salida = PathBuf::from(env::var_os(\"OUT_DIR\").expect(\"Falta OUT_DIR\"));\n    let objeto = salida.join(\"inventario.o\");\n    let biblioteca = salida.join(\"libinventario.a\");\n\n    let compilado = Command::new(\"cc\")\n        .args([\"-std=c11\", \"-c\", \"c/inventario.c\", \"-o\"])\n        .arg(&objeto)\n        .status()\n        .expect(\"Se requiere cc\");\n    assert!(compilado.success(), \"Falló la compilación de C\");\n\n    let archivado = Command::new(\"ar\")\n        .arg(\"crs\")\n        .arg(&biblioteca)\n        .arg(&objeto)\n        .status()\n        .expect(\"Se requiere ar\");\n    assert!(archivado.success(), \"Falló el archivo de la biblioteca\");\n\n    println!(\"cargo::rerun-if-changed=c/inventario.c\");\n    println!(\"cargo::rustc-link-search=native={}\", salida.display());\n    println!(\"cargo::rustc-link-lib=static=inventario\");\n}"
          },
          {
            "path": "c/inventario.c",
            "language": "c",
            "code": "#include <stdint.h>\n\ntypedef struct {\n    uint32_t cajas;\n    uint32_t unidades_por_caja;\n} Lote;\n\nuint64_t contar_lote(const char *codigo, Lote lote) {\n    if (codigo[0] == '\\0') {\n        return 0;\n    }\n    return (uint64_t) lote.cajas * lote.unidades_por_caja;\n}"
          },
          {
            "path": "src/main.rs",
            "language": "rust",
            "code": "use std::ffi::{CStr, CString, c_char};\n\n#[repr(C)]\nstruct Lote {\n    cajas: u32,\n    unidades_por_caja: u32,\n}\n\nunsafe extern \"C\" {\n    fn contar_lote(codigo: *const c_char, lote: Lote) -> u64;\n}\n\nfn contar_unidades(codigo: &CStr, cajas: u32, unidades_por_caja: u32) -> u64 {\n    let lote = Lote { cajas, unidades_por_caja };\n    // SAFETY: Lote y los tipos enteros coinciden con la firma C.\n    // codigo vive toda la llamada y C solo lee su primer byte sin guardar el puntero.\n    unsafe { contar_lote(codigo.as_ptr(), lote) }\n}\n\nfn main() {\n    let codigo = CString::new(\"CAJA-04\").unwrap();\n    let unidades = contar_unidades(codigo.as_c_str(), 4, 6);\n    println!(\"Unidades de {}: {unidades}\", codigo.to_str().unwrap());\n}"
          }
        ],
        "commands": "cargo run --quiet --offline",
        "resultKind": "salida",
        "textOutput": "Unidades de CAJA-04: 24\n",
        "expected": "Unidades de CAJA-04: 24\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La función C recibe el código del lote y su estructura. La envoltura garantiza que el código siga disponible para la lectura y devuelve el total de unidades.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  }
];
