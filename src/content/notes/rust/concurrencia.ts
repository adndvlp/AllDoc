// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/concurrencia/definicion",
    "remember": "Reparte el trabajo independiente y reúne los resultados en un punto explícito.",
    "note": "Los ejemplos que crean hilos requieren Rust nativo. El destino `wasm32-wasip1` del editor admite los ejemplos de este grupo que solo usan un hilo o muestran un diagnóstico del compilador.",
    "examples": [
      {
        "id": "rust/concurrencia/definicion/1",
        "title": "Reunir los subtotales de dos lotes",
        "language": "rust",
        "code": "use std::thread;\n\nfn main() {\n    let salidas = [5, 8, 13, 16];\n    let (manana, tarde) = salidas.split_at(2);\n\n    let total = thread::scope(|s| {\n        let primera = s.spawn(|| manana.iter().sum::<i32>());\n        let segunda = s.spawn(|| tarde.iter().sum::<i32>());\n        primera.join().unwrap() + segunda.join().unwrap()\n    });\n    println!(\"Unidades despachadas: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::thread;\n\nfn main() {\n    let salidas = [5, 8, 13, 16];\n    let (manana, tarde) = salidas.split_at(2);\n\n    let total = thread::scope(|s| {\n        let primera = s.spawn(|| manana.iter().sum::<i32>());\n        let segunda = s.spawn(|| tarde.iter().sum::<i32>());\n        primera.join().unwrap() + segunda.join().unwrap()\n    });\n    println!(\"Unidades despachadas: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Unidades despachadas: 42\n",
        "expected": "Unidades despachadas: 42\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/hilos-y-join",
    "remember": "Usa `move` cuando el hilo deba quedarse con un valor. Llama a `join` donde necesites su resultado.",
    "examples": [
      {
        "id": "rust/concurrencia/hilos-y-join/1",
        "title": "Transferir una etiqueta y devolver su tamaño",
        "language": "rust",
        "code": "use std::thread;\n\nfn main() {\n    let etiqueta = String::from(\"LOTE-17\");\n    let lector = thread::spawn(move || etiqueta.len());\n    let bytes = lector.join().expect(\"El lector terminó con un error\");\n    println!(\"Bytes de la etiqueta: {bytes}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::thread;\n\nfn main() {\n    let etiqueta = String::from(\"LOTE-17\");\n    let lector = thread::spawn(move || etiqueta.len());\n    let bytes = lector.join().expect(\"El lector terminó con un error\");\n    println!(\"Bytes de la etiqueta: {bytes}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Bytes de la etiqueta: 7\n",
        "expected": "Bytes de la etiqueta: 7\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`etiqueta` pasa al hilo. El hilo principal recibe un `usize` y puede imprimirlo en un orden definido.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      },
      {
        "id": "rust/concurrencia/hilos-y-join/2",
        "title": "Intentar prestar un String local a spawn",
        "language": "rust",
        "code": "use std::thread;\n\nfn main() {\n    let etiqueta = String::from(\"LOTE-17\");\n    let lector = thread::spawn(|| etiqueta.len());\n    println!(\"{}\", lector.join().unwrap());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::thread;\n\nfn main() {\n    let etiqueta = String::from(\"LOTE-17\");\n    let lector = thread::spawn(|| etiqueta.len());\n    println!(\"{}\", lector.join().unwrap());\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "El compilador emite `E0373` para la captura por referencia.",
        "diagnosticCode": "E0373",
        "hint": "La clausura intenta guardar una referencia local. `spawn` exige que el tipo de la clausura cumpla `'static`, incluso si el código llama a `join` en la línea siguiente. La variante anterior transfiere el `String` con `move`.",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/hilos-con-alcance",
    "remember": "Divide los datos en porciones disjuntas si dos hilos necesitan modificarlos al mismo tiempo.",
    "examples": [
      {
        "id": "rust/concurrencia/hilos-con-alcance/1",
        "title": "Ajustar dos zonas sin duplicar los datos",
        "language": "rust",
        "code": "use std::thread;\n\nfn main() {\n    let mut cantidades = [2_i32, 3, 5, 7];\n    let (norte, sur) = cantidades.split_at_mut(2);\n\n    thread::scope(|s| {\n        s.spawn(|| {\n            for cantidad in norte {\n                *cantidad += 1;\n            }\n        });\n        s.spawn(|| {\n            for cantidad in sur {\n                *cantidad *= 2;\n            }\n        });\n    });\n\n    println!(\"{cantidades:?}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::thread;\n\nfn main() {\n    let mut cantidades = [2_i32, 3, 5, 7];\n    let (norte, sur) = cantidades.split_at_mut(2);\n\n    thread::scope(|s| {\n        s.spawn(|| {\n            for cantidad in norte {\n                *cantidad += 1;\n            }\n        });\n        s.spawn(|| {\n            for cantidad in sur {\n                *cantidad *= 2;\n            }\n        });\n    });\n\n    println!(\"{cantidades:?}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "[3, 4, 10, 14]\n",
        "expected": "[3, 4, 10, 14]\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Cada hilo modifica un tramo distinto. Al regresar de `scope`, se puede leer el arreglo completo.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/canales",
    "remember": "Usa un canal para entregar resultados. Para leer el receptor hasta el final, cierra todos los emisores.",
    "examples": [
      {
        "id": "rust/concurrencia/canales/1",
        "title": "Entregar un código por el canal",
        "language": "rust",
        "code": "use std::sync::mpsc;\n\nfn main() {\n    let (envio, recepcion) = mpsc::channel();\n    let codigo = String::from(\"CAJA-04\");\n    envio.send(codigo).unwrap();\n    let recibido = recepcion.recv().unwrap();\n    println!(\"Código recibido: {recibido}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::sync::mpsc;\n\nfn main() {\n    let (envio, recepcion) = mpsc::channel();\n    let codigo = String::from(\"CAJA-04\");\n    envio.send(codigo).unwrap();\n    let recibido = recepcion.recv().unwrap();\n    println!(\"Código recibido: {recibido}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Código recibido: CAJA-04\n",
        "expected": "Código recibido: CAJA-04\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El envío mueve el `String` al canal. Aquí el mensaje se encola y se recibe desde el mismo hilo, así que la práctica en navegador puede mostrar ese traspaso.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/concurrencia/canales/2",
        "title": "Recibir las cajas de un productor",
        "language": "rust",
        "code": "use std::{sync::mpsc, thread};\n\nfn main() {\n    let (envio, recepcion) = mpsc::channel();\n    let productor = thread::spawn(move || {\n        for cajas in [4, 3, 5] {\n            envio.send(cajas).unwrap();\n        }\n    });\n    let total: i32 = recepcion.iter().sum();\n    productor.join().unwrap();\n    println!(\"Cajas recibidas: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{sync::mpsc, thread};\n\nfn main() {\n    let (envio, recepcion) = mpsc::channel();\n    let productor = thread::spawn(move || {\n        for cajas in [4, 3, 5] {\n            envio.send(cajas).unwrap();\n        }\n    });\n    let total: i32 = recepcion.iter().sum();\n    productor.join().unwrap();\n    println!(\"Cajas recibidas: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Cajas recibidas: 12\n",
        "expected": "Cajas recibidas: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El productor cierra el único emisor al terminar. El iterador sale después de consumir los mensajes restantes. Este ejemplo requiere un hilo nativo.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/arc-y-mutex",
    "remember": "Clona el `Arc` para compartir el valor y limita el tiempo que cada hilo mantiene el guard.",
    "note": "El ejemplo usa `unwrap` para señalar un fallo del hilo o un mutex envenenado. Si el programa puede recuperarse, decide cómo manejar cada error.",
    "examples": [
      {
        "id": "rust/concurrencia/arc-y-mutex/1",
        "title": "Consolidar ajustes en un total compartido",
        "language": "rust",
        "code": "use std::{sync::{Arc, Mutex}, thread};\n\nfn main() {\n    let unidades = Arc::new(Mutex::new(10_i32));\n    let hilos = [4, -2, 3].map(|ajuste| {\n        let unidades = Arc::clone(&unidades);\n        thread::spawn(move || {\n            *unidades.lock().unwrap() += ajuste;\n        })\n    });\n\n    for hilo in hilos {\n        hilo.join().unwrap();\n    }\n    println!(\"Total final: {}\", *unidades.lock().unwrap());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{sync::{Arc, Mutex}, thread};\n\nfn main() {\n    let unidades = Arc::new(Mutex::new(10_i32));\n    let hilos = [4, -2, 3].map(|ajuste| {\n        let unidades = Arc::clone(&unidades);\n        thread::spawn(move || {\n            *unidades.lock().unwrap() += ajuste;\n        })\n    });\n\n    for hilo in hilos {\n        hilo.join().unwrap();\n    }\n    println!(\"Total final: {}\", *unidades.lock().unwrap());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Total final: 15\n",
        "expected": "Total final: 15\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Los ajustes pueden llegar en cualquier orden. El mutex protege cada suma y los `join` garantizan que todas terminaron antes de leer el total.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/send-y-sync",
    "remember": "Usa un bound `Send` para transferir el dueño de un valor y un bound `Sync` para compartir una referencia.",
    "examples": [
      {
        "id": "rust/concurrencia/send-y-sync/1",
        "title": "Detectar un Rc que intenta cruzar a otro hilo",
        "language": "rust",
        "code": "use std::{rc::Rc, thread};\n\nfn main() {\n    let etiquetas = Rc::new(vec![\"AZ-1\", \"BT-2\"]);\n    let lector = thread::spawn(move || etiquetas.len());\n    println!(\"{}\", lector.join().unwrap());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{rc::Rc, thread};\n\nfn main() {\n    let etiquetas = Rc::new(vec![\"AZ-1\", \"BT-2\"]);\n    let lector = thread::spawn(move || etiquetas.len());\n    println!(\"{}\", lector.join().unwrap());\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "El compilador emite `E0277` porque `Rc` no implementa `Send`.",
        "diagnosticCode": "E0277",
        "hint": "`Rc` actualiza un contador de referencias sin sincronización. La clausura lo captura completo y falla el bound `Send` de `spawn`. El compilador detecta el problema antes de crear un hilo.",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      },
      {
        "id": "rust/concurrencia/send-y-sync/2",
        "title": "Comprobar los bounds de datos que pueden compartirse",
        "language": "rust",
        "code": "use std::sync::{Arc, Mutex};\n\nfn requiere_send<T: Send>() {}\nfn requiere_sync<T: Sync>() {}\n\nfn main() {\n    requiere_send::<Arc<Vec<String>>>();\n    requiere_sync::<Arc<Vec<String>>>();\n    requiere_sync::<Mutex<Vec<String>>>();\n    println!(\"Los bounds se cumplen\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::sync::{Arc, Mutex};\n\nfn requiere_send<T: Send>() {}\nfn requiere_sync<T: Sync>() {}\n\nfn main() {\n    requiere_send::<Arc<Vec<String>>>();\n    requiere_sync::<Arc<Vec<String>>>();\n    requiere_sync::<Mutex<Vec<String>>>();\n    println!(\"Los bounds se cumplen\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Los bounds se cumplen\n",
        "expected": "Los bounds se cumplen\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Las funciones comprueban los bounds al compilar. `Arc<T>` requiere que `T` sea `Send + Sync` para transferir o compartir el `Arc`. Un `Mutex<T>` puede ser `Sync` con un `T: Send` porque el acceso se concede a un guard por vez.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/atomicos",
    "remember": "`Relaxed` sirve para un contador independiente. Para coordinar el acceso a otros datos, define qué necesita sincronizarse.",
    "examples": [
      {
        "id": "rust/concurrencia/atomicos/1",
        "title": "Leer el valor que había antes del incremento",
        "language": "rust",
        "code": "use std::sync::atomic::{AtomicUsize, Ordering};\n\nfn main() {\n    let revisadas = AtomicUsize::new(4);\n    let antes = revisadas.fetch_add(3, Ordering::Relaxed);\n    let ahora = revisadas.load(Ordering::Relaxed);\n    println!(\"Antes: {antes}; ahora: {ahora}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::sync::atomic::{AtomicUsize, Ordering};\n\nfn main() {\n    let revisadas = AtomicUsize::new(4);\n    let antes = revisadas.fetch_add(3, Ordering::Relaxed);\n    let ahora = revisadas.load(Ordering::Relaxed);\n    println!(\"Antes: {antes}; ahora: {ahora}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Antes: 4; ahora: 7\n",
        "expected": "Antes: 4; ahora: 7\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Se puede probar la semántica de `fetch_add` desde un solo hilo.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/concurrencia/atomicos/2",
        "title": "Contar revisiones terminadas por dos hilos",
        "language": "rust",
        "code": "use std::{sync::atomic::{AtomicUsize, Ordering}, thread};\n\nfn main() {\n    let revisadas = AtomicUsize::new(0);\n\n    thread::scope(|s| {\n        s.spawn(|| {\n            revisadas.fetch_add(4, Ordering::Relaxed);\n        });\n        s.spawn(|| {\n            revisadas.fetch_add(6, Ordering::Relaxed);\n        });\n    });\n\n    println!(\"Revisiones: {}\", revisadas.load(Ordering::Relaxed));\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{sync::atomic::{AtomicUsize, Ordering}, thread};\n\nfn main() {\n    let revisadas = AtomicUsize::new(0);\n\n    thread::scope(|s| {\n        s.spawn(|| {\n            revisadas.fetch_add(4, Ordering::Relaxed);\n        });\n        s.spawn(|| {\n            revisadas.fetch_add(6, Ordering::Relaxed);\n        });\n    });\n\n    println!(\"Revisiones: {}\", revisadas.load(Ordering::Relaxed));\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Revisiones: 10\n",
        "expected": "Revisiones: 10\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El contador es independiente del resto de los datos. `scope` espera a que terminen los dos incrementos antes de que el hilo principal lea el total.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/concurrencia/interbloqueos",
    "remember": "Si una operación requiere varios locks, usa el mismo orden en cada ruta de acceso.",
    "examples": [
      {
        "id": "rust/concurrencia/interbloqueos/1",
        "title": "Actualizar el saldo y el registro en un orden fijo",
        "language": "rust",
        "code": "use std::{sync::Mutex, thread};\n\nfn registrar(saldo: &Mutex<i32>, movimientos: &Mutex<i32>, ajuste: i32) {\n    let mut saldo = saldo.lock().unwrap();\n    let mut movimientos = movimientos.lock().unwrap();\n    *saldo += ajuste;\n    *movimientos += 1;\n}\n\nfn main() {\n    let saldo = Mutex::new(10);\n    let movimientos = Mutex::new(0);\n    thread::scope(|s| {\n        s.spawn(|| registrar(&saldo, &movimientos, 3));\n        s.spawn(|| registrar(&saldo, &movimientos, -1));\n    });\n    println!(\"Saldo: {}; movimientos: {}\", *saldo.lock().unwrap(), *movimientos.lock().unwrap());\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{sync::Mutex, thread};\n\nfn registrar(saldo: &Mutex<i32>, movimientos: &Mutex<i32>, ajuste: i32) {\n    let mut saldo = saldo.lock().unwrap();\n    let mut movimientos = movimientos.lock().unwrap();\n    *saldo += ajuste;\n    *movimientos += 1;\n}\n\nfn main() {\n    let saldo = Mutex::new(10);\n    let movimientos = Mutex::new(0);\n    thread::scope(|s| {\n        s.spawn(|| registrar(&saldo, &movimientos, 3));\n        s.spawn(|| registrar(&saldo, &movimientos, -1));\n    });\n    println!(\"Saldo: {}; movimientos: {}\", *saldo.lock().unwrap(), *movimientos.lock().unwrap());\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Saldo: 12; movimientos: 2\n",
        "expected": "Saldo: 12; movimientos: 2\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "Ambos hilos toman primero el saldo y después el registro. Si el segundo hilo espera el saldo, sigue sin retener el registro que necesita el primero.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  }
];
