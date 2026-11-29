// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/referencias-y-prestamos/definicion",
    "remember": "Decide si la función necesita leer, modificar o tomar la propiedad y elige el parámetro correspondiente.",
    "examples": [
      {
        "id": "rust/referencias-y-prestamos/definicion/1",
        "title": "Consultar una cantidad sin consumir el registro",
        "language": "rust",
        "code": "struct Pedido {\n    cajas: u32,\n}\n\nfn cajas(pedido: &Pedido) -> u32 {\n    pedido.cajas\n}\n\nfn main() {\n    let pedido = Pedido { cajas: 3 };\n    println!(\"Consulta: {}\", cajas(&pedido));\n    println!(\"Registro: {}\", pedido.cajas);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "struct Pedido {\n    cajas: u32,\n}\n\nfn cajas(pedido: &Pedido) -> u32 {\n    pedido.cajas\n}\n\nfn main() {\n    let pedido = Pedido { cajas: 3 };\n    println!(\"Consulta: {}\", cajas(&pedido));\n    println!(\"Registro: {}\", pedido.cajas);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Consulta: 3\nRegistro: 3\n",
        "expected": "Consulta: 3\nRegistro: 3\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/referencias-y-prestamos/referencias-compartidas",
    "remember": "Usa un préstamo compartido cuando el llamador deba conservar la propiedad y la función solo lea el dato.",
    "examples": [
      {
        "id": "rust/referencias-y-prestamos/referencias-compartidas/1",
        "title": "Consultar dos veces el mismo código",
        "language": "rust",
        "code": "fn empieza_por_lote(codigo: &str) -> bool {\n    codigo.starts_with(\"L-\")\n}\n\nfn main() {\n    let codigo = String::from(\"L-52\");\n    let almacen = &codigo;\n    let inventario = &codigo;\n    println!(\"Lote válido: {}\", empieza_por_lote(almacen));\n    println!(\"Código: {inventario}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn empieza_por_lote(codigo: &str) -> bool {\n    codigo.starts_with(\"L-\")\n}\n\nfn main() {\n    let codigo = String::from(\"L-52\");\n    let almacen = &codigo;\n    let inventario = &codigo;\n    println!(\"Lote válido: {}\", empieza_por_lote(almacen));\n    println!(\"Código: {inventario}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Lote válido: true\nCódigo: L-52\n",
        "expected": "Lote válido: true\nCódigo: L-52\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/referencias-y-prestamos/referencias-mutables",
    "remember": "Crea la referencia con `&mut valor` y usa `*referencia` cuando necesites asignar directamente al valor referido.",
    "examples": [
      {
        "id": "rust/referencias-y-prestamos/referencias-mutables/1",
        "title": "Reponer unidades mediante un préstamo mutable",
        "language": "rust",
        "code": "fn reponer(stock: &mut u32, unidades: u32) {\n    *stock += unidades;\n}\n\nfn main() {\n    let mut stock = 4;\n    reponer(&mut stock, 6);\n    println!(\"Stock: {stock}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn reponer(stock: &mut u32, unidades: u32) {\n    *stock += unidades;\n}\n\nfn main() {\n    let mut stock = 4;\n    reponer(&mut stock, 6);\n    println!(\"Stock: {stock}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Stock: 10\n",
        "expected": "Stock: 10\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/referencias-y-prestamos/conflictos",
    "remember": "Separa los usos para que el primer préstamo termine antes de crear el siguiente.",
    "examples": [
      {
        "id": "rust/referencias-y-prestamos/conflictos/1",
        "title": "Pedir dos préstamos mutables a la vez",
        "language": "rust",
        "code": "fn main() {\n    let mut stock = 4;\n    let primero = &mut stock;\n    let segundo = &mut stock;\n    *primero += 2;\n    *segundo += 3;\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut stock = 4;\n    let primero = &mut stock;\n    let segundo = &mut stock;\n    *primero += 2;\n    *segundo += 3;\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0499. El segundo préstamo se crea antes del último uso de `primero`.",
        "diagnosticCode": "E0499",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/referencias-y-prestamos/conflictos/2",
        "title": "Terminar cada préstamo antes del siguiente",
        "language": "rust",
        "code": "fn main() {\n    let mut stock = 4;\n    let primero = &mut stock;\n    *primero += 2;\n\n    let segundo = &mut stock;\n    *segundo += 3;\n    println!(\"{stock}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut stock = 4;\n    let primero = &mut stock;\n    *primero += 2;\n\n    let segundo = &mut stock;\n    *segundo += 3;\n    println!(\"{stock}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "9\n",
        "expected": "9\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El último uso de `primero` ocurre antes de crear `segundo`, aunque los dos bindings estén en el mismo bloque.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/referencias-y-prestamos/conflictos/3",
        "title": "Intentar escribir mientras sigue pendiente una lectura",
        "language": "rust",
        "code": "fn main() {\n    let mut stock = 4;\n    let lectura = &stock;\n    let ajuste = &mut stock;\n    *ajuste += 2;\n    println!(\"{lectura}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut stock = 4;\n    let lectura = &stock;\n    let ajuste = &mut stock;\n    *ajuste += 2;\n    println!(\"{lectura}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "E0502. El acceso mutable se solicita antes del último uso de `lectura`.",
        "diagnosticCode": "E0502",
        "hint": "",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/referencias-y-prestamos/conflictos/4",
        "title": "Completar la lectura antes de ajustar el valor",
        "language": "rust",
        "code": "fn main() {\n    let mut stock = 4;\n    let lectura = &stock;\n    println!(\"Antes: {lectura}\");\n\n    let ajuste = &mut stock;\n    *ajuste += 2;\n    println!(\"Después: {stock}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut stock = 4;\n    let lectura = &stock;\n    println!(\"Antes: {lectura}\");\n\n    let ajuste = &mut stock;\n    *ajuste += 2;\n    println!(\"Después: {stock}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Antes: 4\nDespués: 6\n",
        "expected": "Antes: 4\nDespués: 6\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
