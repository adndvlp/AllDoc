// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/errores-y-conversiones/definicion",
    "remember": "Devuelve un error cuando el llamador pueda elegir cómo responder.",
    "examples": [
      {
        "id": "rust/errores-y-conversiones/definicion/1",
        "title": "Intentar descontar más unidades de las disponibles",
        "language": "rust",
        "code": "fn descontar(stock: u16, pedido: u16) -> Result<u16, &'static str> {\n    stock.checked_sub(pedido).ok_or(\"stock insuficiente\")\n}\n\nfn main() {\n    match descontar(4, 7) {\n        Ok(resto) => println!(\"Quedan {resto}\"),\n        Err(motivo) => println!(\"Pedido rechazado: {motivo}\"),\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn descontar(stock: u16, pedido: u16) -> Result<u16, &'static str> {\n    stock.checked_sub(pedido).ok_or(\"stock insuficiente\")\n}\n\nfn main() {\n    match descontar(4, 7) {\n        Ok(resto) => println!(\"Quedan {resto}\"),\n        Err(motivo) => println!(\"Pedido rechazado: {motivo}\"),\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Pedido rechazado: stock insuficiente\n",
        "expected": "Pedido rechazado: stock insuficiente\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`checked_sub` devuelve `None` si la resta quedaría por debajo de cero. `ok_or` lo convierte en un `Err` con un motivo.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/errores-y-conversiones/panic",
    "remember": "Indica en el mensaje qué condición falló. Si una entrada se puede corregir, devuelve un `Result`.",
    "examples": [
      {
        "id": "rust/errores-y-conversiones/panic/1",
        "title": "Detener el cálculo con una capacidad inválida",
        "language": "rust",
        "code": "fn dividir_en_cajas(piezas: u32, capacidad: u32) -> u32 {\n    if capacidad == 0 {\n        panic!(\"la capacidad de una caja debe ser positiva\");\n    }\n    piezas / capacidad\n}\n\nfn main() {\n    println!(\"{}\", dividir_en_cajas(12, 0));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn dividir_en_cajas(piezas: u32, capacidad: u32) -> u32 {\n    if capacidad == 0 {\n        panic!(\"la capacidad de una caja debe ser positiva\");\n    }\n    piezas / capacidad\n}\n\nfn main() {\n    println!(\"{}\", dividir_en_cajas(12, 0));\n}"
          }
        ],
        "resultKind": "error-ejecucion",
        "textOutput": "la capacidad de una caja debe ser positiva",
        "expected": "la capacidad de una caja debe ser positiva",
        "channel": "stderr",
        "verbatimOutput": true,
        "hint": "El ejemplo provoca el panic de forma intencional para mostrar su mensaje. El diagnóstico también incluye la ubicación.",
        "resultLabel": "Ver error de ejecución esperado",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/errores-y-conversiones/result",
    "remember": "Modela con `Err` el motivo que el llamador necesita para decidir qué hacer.",
    "examples": [
      {
        "id": "rust/errores-y-conversiones/result/1",
        "title": "Calcular cajas completas con una capacidad válida y otra inválida",
        "language": "rust",
        "code": "fn cajas_completas(piezas: u32, capacidad: u32) -> Result<u32, &'static str> {\n    if capacidad == 0 {\n        return Err(\"capacidad cero\");\n    }\n    Ok(piezas / capacidad)\n}\n\nfn main() {\n    println!(\"{:?}\", cajas_completas(12, 5));\n    println!(\"{:?}\", cajas_completas(12, 0));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn cajas_completas(piezas: u32, capacidad: u32) -> Result<u32, &'static str> {\n    if capacidad == 0 {\n        return Err(\"capacidad cero\");\n    }\n    Ok(piezas / capacidad)\n}\n\nfn main() {\n    println!(\"{:?}\", cajas_completas(12, 5));\n    println!(\"{:?}\", cajas_completas(12, 0));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Ok(2)\nErr(\"capacidad cero\")\n",
        "expected": "Ok(2)\nErr(\"capacidad cero\")\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Un `match` sobre el resultado permite actuar de forma distinta ante `Ok` y `Err`, como en la definición de este grupo.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/errores-y-conversiones/propagacion",
    "remember": "Usa `?` para llevar el fallo al llamador cuando será ese código el que decida cómo manejarlo.",
    "examples": [
      {
        "id": "rust/errores-y-conversiones/propagacion/1",
        "title": "Pasar un error de lectura a quien calcula el total",
        "language": "rust",
        "code": "use std::num::ParseIntError;\n\nfn total(unidades: &str, precio: &str) -> Result<u32, ParseIntError> {\n    let unidades: u16 = unidades.parse()?;\n    let precio: u16 = precio.parse()?;\n    Ok(u32::from(unidades) * u32::from(precio))\n}\n\nfn main() {\n    for unidades in [\"8\", \"ocho\"] {\n        match total(unidades, \"3\") {\n            Ok(importe) => println!(\"Importe: {importe}\"),\n            Err(_) => println!(\"Revisa la cantidad: {unidades}\"),\n        }\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::num::ParseIntError;\n\nfn total(unidades: &str, precio: &str) -> Result<u32, ParseIntError> {\n    let unidades: u16 = unidades.parse()?;\n    let precio: u16 = precio.parse()?;\n    Ok(u32::from(unidades) * u32::from(precio))\n}\n\nfn main() {\n    for unidades in [\"8\", \"ocho\"] {\n        match total(unidades, \"3\") {\n            Ok(importe) => println!(\"Importe: {importe}\"),\n            Err(_) => println!(\"Revisa la cantidad: {unidades}\"),\n        }\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Importe: 24\nRevisa la cantidad: ocho\n",
        "expected": "Importe: 24\nRevisa la cantidad: ocho\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Si falla la lectura de `unidades`, la función retorna antes de intentar leer `precio`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/errores-y-conversiones/parse",
    "remember": "Indica el destino con una anotación o con `parse::<Tipo>()`. Usa `trim()` si quieres permitir espacios al principio o al final.",
    "examples": [
      {
        "id": "rust/errores-y-conversiones/parse/1",
        "title": "Leer una cantidad válida y rechazar dos valores inválidos",
        "language": "rust",
        "code": "fn main() {\n    for entrada in [\" 24 \", \"24x\", \"70000\"] {\n        let texto = entrada.trim();\n        match texto.parse::<u16>() {\n            Ok(cantidad) => println!(\"Cantidad: {cantidad}\"),\n            Err(_) => println!(\"No se puede leer como u16: {texto}\"),\n        }\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    for entrada in [\" 24 \", \"24x\", \"70000\"] {\n        let texto = entrada.trim();\n        match texto.parse::<u16>() {\n            Ok(cantidad) => println!(\"Cantidad: {cantidad}\"),\n            Err(_) => println!(\"No se puede leer como u16: {texto}\"),\n        }\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Cantidad: 24\nNo se puede leer como u16: 24x\nNo se puede leer como u16: 70000\n",
        "expected": "Cantidad: 24\nNo se puede leer como u16: 24x\nNo se puede leer como u16: 70000\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`24x` contiene una letra y `70000` supera el máximo de `u16`, que es `65535`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/errores-y-conversiones/try-from",
    "remember": "Elige `try_from` si necesitas detectar que un valor no cabe antes de guardarlo en un tipo más pequeño.",
    "examples": [
      {
        "id": "rust/errores-y-conversiones/try-from/1",
        "title": "Aceptar solo cantidades representables como u8",
        "language": "rust",
        "code": "fn main() {\n    for unidades in [120_i32, -1, 512] {\n        match u8::try_from(unidades) {\n            Ok(cantidad) => println!(\"Guardado: {cantidad}\"),\n            Err(_) => println!(\"{unidades}: fuera del rango de u8\"),\n        }\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    for unidades in [120_i32, -1, 512] {\n        match u8::try_from(unidades) {\n            Ok(cantidad) => println!(\"Guardado: {cantidad}\"),\n            Err(_) => println!(\"{unidades}: fuera del rango de u8\"),\n        }\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Guardado: 120\n-1: fuera del rango de u8\n512: fuera del rango de u8\n",
        "expected": "Guardado: 120\n-1: fuera del rango de u8\n512: fuera del rango de u8\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`u8` representa enteros de cero a 255. Una cantidad fuera de esos límites conserva su valor original para informar el error.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
