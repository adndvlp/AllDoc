// Generado desde specs/rust.md por scripts/prepare-rust-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/rust/async/definicion",
    "remember": "Crear un futuro y hacerlo avanzar son dos acciones distintas.",
    "note": "Los ejemplos de consulta manual muestran el protocolo en un solo hilo. El ejemplo que despierta un ejecutor desde otro hilo requiere Rust nativo.",
    "examples": [
      {
        "id": "rust/async/definicion/1",
        "title": "Observar cuándo empieza el trabajo",
        "language": "rust",
        "code": "use std::task::{Context, Poll, Waker};\n\nasync fn revisar_lote() -> u32 {\n    println!(\"Revisando el lote\");\n    6\n}\n\nfn main() {\n    let revision = revisar_lote();\n    println!(\"Futuro creado\");\n\n    let mut revision = std::pin::pin!(revision);\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(cajas) = revision.as_mut().poll(&mut contexto) {\n        println!(\"Cajas revisadas: {cajas}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::task::{Context, Poll, Waker};\n\nasync fn revisar_lote() -> u32 {\n    println!(\"Revisando el lote\");\n    6\n}\n\nfn main() {\n    let revision = revisar_lote();\n    println!(\"Futuro creado\");\n\n    let mut revision = std::pin::pin!(revision);\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(cajas) = revision.as_mut().poll(&mut contexto) {\n        println!(\"Cajas revisadas: {cajas}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Futuro creado\nRevisando el lote\nCajas revisadas: 6\n",
        "expected": "Futuro creado\nRevisando el lote\nCajas revisadas: 6\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El cuerpo imprime su mensaje después de crear el futuro. Este cálculo puede devolver `Ready` en la primera consulta porque no espera otro recurso.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/async-y-await",
    "remember": "Usa `.await` en una función o bloque `async` para obtener el valor del futuro.",
    "note": "Si el futuro devuelve `Ready` de inmediato, la tarea puede continuar en la misma consulta.",
    "examples": [
      {
        "id": "rust/async/async-y-await/1",
        "title": "Encadenar dos cálculos con await",
        "language": "rust",
        "code": "use std::{future::ready, task::{Context, Poll, Waker}};\n\nasync fn total_lote() -> u32 {\n    let unidades = ready(5).await;\n    let cajas = ready(3).await;\n    unidades * cajas\n}\n\nfn main() {\n    let mut futuro = std::pin::pin!(total_lote());\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(unidades) = futuro.as_mut().poll(&mut contexto) {\n        println!(\"Unidades: {unidades}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{future::ready, task::{Context, Poll, Waker}};\n\nasync fn total_lote() -> u32 {\n    let unidades = ready(5).await;\n    let cajas = ready(3).await;\n    unidades * cajas\n}\n\nfn main() {\n    let mut futuro = std::pin::pin!(total_lote());\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(unidades) = futuro.as_mut().poll(&mut contexto) {\n        println!(\"Unidades: {unidades}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Unidades: 15\n",
        "expected": "Unidades: 15\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "`ready` construye futuros que entregan su dato sin esperar. Se usa para observar el flujo de `.await` con una salida predecible.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      },
      {
        "id": "rust/async/async-y-await/2",
        "title": "Usar await fuera de un bloque async",
        "language": "rust",
        "code": "use std::future::ready;\n\nfn main() {\n    let cajas = ready(4).await;\n    println!(\"Cajas: {cajas}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::future::ready;\n\nfn main() {\n    let cajas = ready(4).await;\n    println!(\"Cajas: {cajas}\");\n}"
          }
        ],
        "resultKind": "error-compilacion",
        "textOutput": "El compilador emite `E0728` al encontrar `.await` en la función síncrona.",
        "diagnosticCode": "E0728",
        "hint": "`main` es una función síncrona. Coloca la espera dentro de una `async fn` o un bloque `async`, y entrega el futuro a un ejecutor o consúltalo como en el ejemplo anterior.",
        "resultLabel": "Ver diagnóstico de compilación esperado",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/async-move",
    "remember": "Usa `async move` cuando el futuro necesite conservar sus propios datos después de que termine el bloque que lo creó.",
    "note": "Si el valor capturado es una referencia, se mueve la referencia y su préstamo conserva el mismo lifetime.",
    "examples": [
      {
        "id": "rust/async/async-move/1",
        "title": "Conservar la etiqueta después de cerrar el bloque",
        "language": "rust",
        "code": "use std::task::{Context, Poll, Waker};\n\nfn main() {\n    let preparar = {\n        let etiqueta = String::from(\"LOTE-42\");\n        async move { etiqueta.to_lowercase() }\n    };\n\n    let mut preparar = std::pin::pin!(preparar);\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(etiqueta) = preparar.as_mut().poll(&mut contexto) {\n        println!(\"Etiqueta: {etiqueta}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::task::{Context, Poll, Waker};\n\nfn main() {\n    let preparar = {\n        let etiqueta = String::from(\"LOTE-42\");\n        async move { etiqueta.to_lowercase() }\n    };\n\n    let mut preparar = std::pin::pin!(preparar);\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(etiqueta) = preparar.as_mut().poll(&mut contexto) {\n        println!(\"Etiqueta: {etiqueta}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Etiqueta: lote-42\n",
        "expected": "Etiqueta: lote-42\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El futuro puede usar el `String` aunque el bloque donde se declaró ya terminó.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/poll-y-waker",
    "remember": "Cuando el futuro pueda avanzar tras devolver `Pending`, avisa al ejecutor con el `Waker` de la consulta más reciente.",
    "examples": [
      {
        "id": "rust/async/poll-y-waker/1",
        "title": "Registrar un aviso entre dos consultas",
        "language": "rust",
        "code": "use std::{\n    future::poll_fn,\n    pin::pin,\n    sync::{Arc, atomic::{AtomicUsize, Ordering}},\n    task::{Context, Poll, Wake, Waker},\n};\n\n#[derive(Default)]\nstruct Avisos(AtomicUsize);\n\nimpl Wake for Avisos {\n    fn wake(self: Arc<Self>) {\n        self.0.fetch_add(1, Ordering::Relaxed);\n    }\n}\n\nfn main() {\n    let avisos = Arc::new(Avisos::default());\n    let waker = Waker::from(Arc::clone(&avisos));\n    let mut contexto = Context::from_waker(&waker);\n    let mut primera = true;\n    let mut futuro = pin!(poll_fn(|cx| {\n        if std::mem::take(&mut primera) {\n            cx.waker().wake_by_ref();\n            Poll::Pending\n        } else {\n            Poll::Ready(9)\n        }\n    }));\n\n    assert!(futuro.as_mut().poll(&mut contexto).is_pending());\n    println!(\"Avisos: {}\", avisos.0.load(Ordering::Relaxed));\n    if let Poll::Ready(total) = futuro.as_mut().poll(&mut contexto) {\n        println!(\"Total: {total}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{\n    future::poll_fn,\n    pin::pin,\n    sync::{Arc, atomic::{AtomicUsize, Ordering}},\n    task::{Context, Poll, Wake, Waker},\n};\n\n#[derive(Default)]\nstruct Avisos(AtomicUsize);\n\nimpl Wake for Avisos {\n    fn wake(self: Arc<Self>) {\n        self.0.fetch_add(1, Ordering::Relaxed);\n    }\n}\n\nfn main() {\n    let avisos = Arc::new(Avisos::default());\n    let waker = Waker::from(Arc::clone(&avisos));\n    let mut contexto = Context::from_waker(&waker);\n    let mut primera = true;\n    let mut futuro = pin!(poll_fn(|cx| {\n        if std::mem::take(&mut primera) {\n            cx.waker().wake_by_ref();\n            Poll::Pending\n        } else {\n            Poll::Ready(9)\n        }\n    }));\n\n    assert!(futuro.as_mut().poll(&mut contexto).is_pending());\n    println!(\"Avisos: {}\", avisos.0.load(Ordering::Relaxed));\n    if let Poll::Ready(total) = futuro.as_mut().poll(&mut contexto) {\n        println!(\"Total: {total}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Avisos: 1\nTotal: 9\n",
        "expected": "Avisos: 1\nTotal: 9\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La primera consulta solicita otra y devuelve `Pending`. El ejemplo cuenta el aviso y consulta manualmente una vez más. Un ejecutor agenda esa segunda consulta y deja de consultar después de `Ready`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/pin-y-unpin",
    "remember": "Fija el futuro antes de llamar a `poll`. Mover su `Pin<Box<_>>` transfiere el dueño y conserva la ubicación del dato.",
    "note": "El estado de un futuro generado por `async` puede conservar referencias entre sus propias variables al suspenderse. Normalmente `.await` se encarga de fijarlo.",
    "examples": [
      {
        "id": "rust/async/pin-y-unpin/1",
        "title": "Transferir el dueño de un futuro fijado",
        "language": "rust",
        "code": "use std::task::{Context, Poll, Waker};\n\nfn main() {\n    let futuro = Box::pin(async { 12 });\n    let direccion = std::ptr::from_ref(futuro.as_ref().get_ref());\n\n    let mut nuevo_dueno = futuro;\n    assert_eq!(direccion, std::ptr::from_ref(nuevo_dueno.as_ref().get_ref()));\n\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(total) = nuevo_dueno.as_mut().poll(&mut contexto) {\n        println!(\"Total fijado: {total}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::task::{Context, Poll, Waker};\n\nfn main() {\n    let futuro = Box::pin(async { 12 });\n    let direccion = std::ptr::from_ref(futuro.as_ref().get_ref());\n\n    let mut nuevo_dueno = futuro;\n    assert_eq!(direccion, std::ptr::from_ref(nuevo_dueno.as_ref().get_ref()));\n\n    let mut contexto = Context::from_waker(Waker::noop());\n    if let Poll::Ready(total) = nuevo_dueno.as_mut().poll(&mut contexto) {\n        println!(\"Total fijado: {total}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Total fijado: 12\n",
        "expected": "Total fijado: 12\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La dirección del futuro queda igual al cambiar de dueño. La comprobación compara direcciones sin acceder a memoria mediante los punteros.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/ejecutores",
    "remember": "La sintaxis `async` construye futuros. El ejecutor decide cuándo consultarlos.",
    "note": "Este ejecutor didáctico espera a un solo futuro con una variable de condición. El ejemplo usa un hilo del sistema. Un runtime como Tokio también administra varias tareas, temporizadores y operaciones de E/S.",
    "examples": [
      {
        "id": "rust/async/ejecutores/1",
        "title": "Despertar el ejecutor cuando otro hilo entrega el total",
        "language": "rust",
        "code": "use std::{\n    future::{Future, poll_fn},\n    pin::pin,\n    sync::{Arc, Condvar, Mutex, mpsc},\n    task::{Context, Poll, Wake, Waker},\n    thread,\n};\n\n#[derive(Default)]\nstruct Aviso {\n    pendiente: Mutex<bool>,\n    cambio: Condvar,\n}\n\nimpl Wake for Aviso {\n    fn wake(self: Arc<Self>) {\n        *self.pendiente.lock().unwrap() = true;\n        self.cambio.notify_one();\n    }\n}\n\nfn ejecutar<F: Future>(futuro: F) -> F::Output {\n    let aviso = Arc::new(Aviso::default());\n    let waker = Waker::from(Arc::clone(&aviso));\n    let mut contexto = Context::from_waker(&waker);\n    let mut futuro = pin!(futuro);\n\n    loop {\n        match futuro.as_mut().poll(&mut contexto) {\n            Poll::Ready(valor) => return valor,\n            Poll::Pending => {\n                let pendiente = aviso.pendiente.lock().unwrap();\n                *aviso.cambio.wait_while(pendiente, |valor| !*valor).unwrap() = false;\n            }\n        }\n    }\n}\n\nfn main() {\n    let (envio, recepcion) = mpsc::channel();\n    let mut inicio = Some(envio);\n    let total = ejecutar(poll_fn(|cx| {\n        if let Some(envio) = inicio.take() {\n            let waker = cx.waker().clone();\n            thread::spawn(move || {\n                envio.send(4 + 9 + 6).unwrap();\n                waker.wake();\n            });\n        }\n        match recepcion.try_recv() {\n            Ok(total) => Poll::Ready(total),\n            Err(mpsc::TryRecvError::Empty) => Poll::Pending,\n            Err(mpsc::TryRecvError::Disconnected) => panic!(\"El productor se desconectó\"),\n        }\n    }));\n\n    println!(\"Total recibido: {total}\");\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{\n    future::{Future, poll_fn},\n    pin::pin,\n    sync::{Arc, Condvar, Mutex, mpsc},\n    task::{Context, Poll, Wake, Waker},\n    thread,\n};\n\n#[derive(Default)]\nstruct Aviso {\n    pendiente: Mutex<bool>,\n    cambio: Condvar,\n}\n\nimpl Wake for Aviso {\n    fn wake(self: Arc<Self>) {\n        *self.pendiente.lock().unwrap() = true;\n        self.cambio.notify_one();\n    }\n}\n\nfn ejecutar<F: Future>(futuro: F) -> F::Output {\n    let aviso = Arc::new(Aviso::default());\n    let waker = Waker::from(Arc::clone(&aviso));\n    let mut contexto = Context::from_waker(&waker);\n    let mut futuro = pin!(futuro);\n\n    loop {\n        match futuro.as_mut().poll(&mut contexto) {\n            Poll::Ready(valor) => return valor,\n            Poll::Pending => {\n                let pendiente = aviso.pendiente.lock().unwrap();\n                *aviso.cambio.wait_while(pendiente, |valor| !*valor).unwrap() = false;\n            }\n        }\n    }\n}\n\nfn main() {\n    let (envio, recepcion) = mpsc::channel();\n    let mut inicio = Some(envio);\n    let total = ejecutar(poll_fn(|cx| {\n        if let Some(envio) = inicio.take() {\n            let waker = cx.waker().clone();\n            thread::spawn(move || {\n                envio.send(4 + 9 + 6).unwrap();\n                waker.wake();\n            });\n        }\n        match recepcion.try_recv() {\n            Ok(total) => Poll::Ready(total),\n            Err(mpsc::TryRecvError::Empty) => Poll::Pending,\n            Err(mpsc::TryRecvError::Disconnected) => panic!(\"El productor se desconectó\"),\n        }\n    }));\n\n    println!(\"Total recibido: {total}\");\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Total recibido: 19\n",
        "expected": "Total recibido: 19\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El productor envía el dato antes de solicitar la siguiente consulta. El indicador compartido conserva el aviso si llega antes de que el ejecutor empiece a esperar. Cada consulta usa `try_recv` para ceder el control cuando aún no hay datos.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/concurrencia-cooperativa",
    "remember": "Esperar un futuro que sigue pendiente deja avanzar otras tareas. Una espera bloqueante ocupa el hilo.",
    "examples": [
      {
        "id": "rust/async/concurrencia-cooperativa/1",
        "title": "Avanzar el cálculo listo mientras el primero cede",
        "language": "rust",
        "code": "use std::{future::poll_fn, pin::pin, task::{Context, Poll, Waker}};\n\nfn main() {\n    let mut primera = true;\n    let mut lote_a = pin!(poll_fn(|cx| {\n        if std::mem::take(&mut primera) {\n            println!(\"A cede\");\n            cx.waker().wake_by_ref();\n            Poll::Pending\n        } else {\n            Poll::Ready(7)\n        }\n    }));\n    let mut lote_b = pin!(async { 4 });\n    let mut contexto = Context::from_waker(Waker::noop());\n\n    assert!(lote_a.as_mut().poll(&mut contexto).is_pending());\n    if let Poll::Ready(total) = lote_b.as_mut().poll(&mut contexto) {\n        println!(\"B listo: {total}\");\n    }\n    if let Poll::Ready(total) = lote_a.as_mut().poll(&mut contexto) {\n        println!(\"A listo: {total}\");\n    }\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{future::poll_fn, pin::pin, task::{Context, Poll, Waker}};\n\nfn main() {\n    let mut primera = true;\n    let mut lote_a = pin!(poll_fn(|cx| {\n        if std::mem::take(&mut primera) {\n            println!(\"A cede\");\n            cx.waker().wake_by_ref();\n            Poll::Pending\n        } else {\n            Poll::Ready(7)\n        }\n    }));\n    let mut lote_b = pin!(async { 4 });\n    let mut contexto = Context::from_waker(Waker::noop());\n\n    assert!(lote_a.as_mut().poll(&mut contexto).is_pending());\n    if let Poll::Ready(total) = lote_b.as_mut().poll(&mut contexto) {\n        println!(\"B listo: {total}\");\n    }\n    if let Poll::Ready(total) = lote_a.as_mut().poll(&mut contexto) {\n        println!(\"A listo: {total}\");\n    }\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "A cede\nB listo: 4\nA listo: 7\n",
        "expected": "A cede\nB listo: 4\nA listo: 7\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "El programa fija a mano el orden de las tres consultas para mostrar la alternancia en un hilo. El futuro A avisa que puede avanzar y B completa su cálculo entre ambas consultas de A.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/rust/async/cancelacion",
    "remember": "Conserva los recursos en valores que sepan liberarse con `Drop` y revisa qué sucede si el futuro se cancela en un `.await`.",
    "note": "La cancelación de una tarea que el ejecutor posee depende de la API de ese ejecutor.",
    "examples": [
      {
        "id": "rust/async/cancelacion/1",
        "title": "Devolver el turno al descartar un futuro pendiente",
        "language": "rust",
        "code": "use std::{future::pending, task::{Context, Waker}};\n\nstruct Turno;\n\nimpl Drop for Turno {\n    fn drop(&mut self) {\n        println!(\"Turno devuelto\");\n    }\n}\n\nfn main() {\n    let mut solicitud = Box::pin(async {\n        let _turno = Turno;\n        println!(\"Turno reservado\");\n        pending::<()>().await;\n    });\n\n    let mut contexto = Context::from_waker(Waker::noop());\n    assert!(solicitud.as_mut().poll(&mut contexto).is_pending());\n    println!(\"Cancelando la solicitud\");\n    drop(solicitud);\n}",
        "files": [
          {
            "path": "main.rs",
            "language": "rust",
            "code": "use std::{future::pending, task::{Context, Waker}};\n\nstruct Turno;\n\nimpl Drop for Turno {\n    fn drop(&mut self) {\n        println!(\"Turno devuelto\");\n    }\n}\n\nfn main() {\n    let mut solicitud = Box::pin(async {\n        let _turno = Turno;\n        println!(\"Turno reservado\");\n        pending::<()>().await;\n    });\n\n    let mut contexto = Context::from_waker(Waker::noop());\n    assert!(solicitud.as_mut().poll(&mut contexto).is_pending());\n    println!(\"Cancelando la solicitud\");\n    drop(solicitud);\n}"
          }
        ],
        "resultKind": "salida",
        "textOutput": "Turno reservado\nCancelando la solicitud\nTurno devuelto\n",
        "expected": "Turno reservado\nCancelando la solicitud\nTurno devuelto\n",
        "channel": "stdout",
        "verbatimOutput": true,
        "hint": "La primera consulta reserva el turno y el futuro queda suspendido con ese valor en su estado. Al destruir la caja del futuro se ejecuta el destructor de `Turno`.",
        "resultLabel": "Ver salida esperada (stdout)",
        "external": false
      }
    ]
  }
];
