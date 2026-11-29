// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/iteradores/definicion",
    "remember": "Llama a `next` para ver cada paso. Usa `for` para recorrer la secuencia hasta que el iterador devuelva `None`.",
    "examples": [
      {
        "id": "rust/iteradores/definicion/1",
        "title": "Avanzar de un pasillo al siguiente",
        "language": "rust",
        "code": "fn main() {\n    let pasillos = [\"norte\", \"sur\"];\n    let mut pasos = pasillos.iter();\n    println!(\"{:?}\", pasos.next());\n    println!(\"{:?}\", pasos.next());\n    println!(\"{:?}\", pasos.next());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let pasillos = [\"norte\", \"sur\"];\n    let mut pasos = pasillos.iter();\n    println!(\"{:?}\", pasos.next());\n    println!(\"{:?}\", pasos.next());\n    println!(\"{:?}\", pasos.next());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Some(\"norte\")\nSome(\"sur\")\nNone\n",
        "expected": "Some(\"norte\")\nSome(\"sur\")\nNone\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/iteradores/iter-e-into-iter",
    "remember": "Usa `iter()` para leer y `iter_mut()` para modificar los elementos prestados. Consume el vector cuando necesites mover sus elementos.",
    "examples": [
      {
        "id": "rust/iteradores/iter-e-into-iter/1",
        "title": "Consultar un vector y luego mover sus etiquetas a otro",
        "language": "rust",
        "code": "fn main() {\n    let etiquetas = vec![String::from(\"L-12\"), String::from(\"M-4\")];\n    for etiqueta in etiquetas.iter() {\n        println!(\"Vista: {etiqueta}\");\n    }\n\n    let archivo: Vec<String> = etiquetas.into_iter().collect();\n    println!(\"Archivadas: {}\", archivo.join(\", \"));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let etiquetas = vec![String::from(\"L-12\"), String::from(\"M-4\")];\n    for etiqueta in etiquetas.iter() {\n        println!(\"Vista: {etiqueta}\");\n    }\n\n    let archivo: Vec<String> = etiquetas.into_iter().collect();\n    println!(\"Archivadas: {}\", archivo.join(\", \"));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Vista: L-12\nVista: M-4\nArchivadas: L-12, M-4\n",
        "expected": "Vista: L-12\nVista: M-4\nArchivadas: L-12, M-4\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La primera vuelta usa `&String`. Después `collect()` recibe los `String` movidos desde el vector original.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/iteradores/adaptadores",
    "remember": "Encadena los pasos de transformación y elige un consumidor para obtener el resultado.",
    "examples": [
      {
        "id": "rust/iteradores/adaptadores/1",
        "title": "Conservar las cantidades suficientes y convertirlas en piezas",
        "language": "rust",
        "code": "fn main() {\n    let cajas = [6, 2, 5, 1];\n    let piezas: Vec<_> = cajas.iter()\n        .copied()\n        .filter(|&cantidad| cantidad >= 5)\n        .map(|cantidad| cantidad * 12)\n        .collect();\n    println!(\"{piezas:?}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let cajas = [6, 2, 5, 1];\n    let piezas: Vec<_> = cajas.iter()\n        .copied()\n        .filter(|&cantidad| cantidad >= 5)\n        .map(|cantidad| cantidad * 12)\n        .collect();\n    println!(\"{piezas:?}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "[72, 60]\n",
        "expected": "[72, 60]\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Primero se copian las cantidades prestadas. `filter` conserva 6 y 5. `map` multiplica ambas por 12 al recorrer la cadena.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/iteradores/consumidores",
    "remember": "`find` puede dejar elementos pendientes. `collect` y `sum` toman el iterador por valor.",
    "examples": [
      {
        "id": "rust/iteradores/consumidores/1",
        "title": "Encontrar el primer mínimo y sumar lo que queda",
        "language": "rust",
        "code": "fn main() {\n    let mut cantidades = [8_u16, 2, 3, 9].into_iter();\n    let primero = cantidades.find(|&cantidad| cantidad < 4);\n    let resto: u16 = cantidades.sum();\n    println!(\"Primera cantidad baja: {primero:?}\");\n    println!(\"Total restante: {resto}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "fn main() {\n    let mut cantidades = [8_u16, 2, 3, 9].into_iter();\n    let primero = cantidades.find(|&cantidad| cantidad < 4);\n    let resto: u16 = cantidades.sum();\n    println!(\"Primera cantidad baja: {primero:?}\");\n    println!(\"Total restante: {resto}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Primera cantidad baja: Some(2)\nTotal restante: 12\n",
        "expected": "Primera cantidad baja: Some(2)\nTotal restante: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
