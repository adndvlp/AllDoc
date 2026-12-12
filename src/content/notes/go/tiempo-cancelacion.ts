// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/tiempo-cancelacion/definicion",
    "remember": "Haz que una espera larga pueda terminar al recibir la señal de cancelación.",
    "note": "El contexto comunica que el trabajo debe detenerse. La función que lo recibe organiza cómo salir y liberar sus recursos.",
    "related": [
      "lenguajes/go/tiempo-cancelacion/context",
      "lenguajes/go/tiempo-cancelacion/with-cancel"
    ],
    "reference": "https://go.dev/pkg/context/",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/definicion/observar-plazo-agotado",
        "title": "Observar un plazo que ya terminó",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancelar := context.WithTimeout(context.Background(), 0)\n\tdefer cancelar()\n\t<-ctx.Done()\n\tfmt.Println(ctx.Err())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un contexto con un plazo de cero y espera su señal de fin.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "context deadline exceeded\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "context deadline exceeded\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/time",
    "remember": "Combina las unidades del paquete `time` para expresar plazos como `90 * time.Second`.",
    "note": "Cuando la zona horaria importa para la salida, elige explícitamente la ubicación en que se va a mostrar.",
    "related": [
      "lenguajes/go/tiempo-cancelacion/deadline"
    ],
    "reference": "https://go.dev/pkg/time/",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/time/calcular-instante-final",
        "title": "Sumar una duración a un instante fijo",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tinicio := time.Date(2026, time.December, 12, 11, 58, 30, 0, time.UTC)\n\tfin := inicio.Add(90 * time.Second)\n\tfmt.Println(fin.Format(time.RFC3339), fin.Sub(inicio))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Añade noventa segundos a una hora en UTC y calcula la distancia entre ambos instantes.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2026-12-12T12:00:00Z 1m30s\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2026-12-12T12:00:00Z 1m30s\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/timers",
    "remember": "Detén un ticker cuando ya no necesites sus señales. `Stop` detiene el envío y el canal permanece abierto.",
    "note": "Un ticker puede omitir señales si el receptor tarda. Para probar la lógica, cuenta señales en vez de afirmar intervalos exactos.",
    "related": [
      "lenguajes/go/tiempo-cancelacion/time",
      "lenguajes/go/tiempo-cancelacion/timeout"
    ],
    "reference": "https://go.dev/pkg/time/#Ticker",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/timers/recibir-timer-y-ticks",
        "title": "Recibir una alarma y dos ticks",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\ttimer := time.NewTimer(0)\n\tdefer timer.Stop()\n\t<-timer.C\n\tfmt.Println(\"timer listo\")\n\n\tticker := time.NewTicker(time.Millisecond)\n\tdefer ticker.Stop()\n\tticks := 0\n\tfor range 2 {\n\t\t<-ticker.C\n\t\tticks++\n\t}\n\tfmt.Println(\"ticks:\", ticks)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Espera al temporizador y consume dos señales del ticker sin medir sus tiempos de llegada.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "timer listo\nticks: 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "timer listo\nticks: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/timeout",
    "remember": "Usa un caso para la respuesta y otro para el temporizador. Si ambos están listos, `select` puede elegir cualquiera.",
    "related": [
      "lenguajes/go/canales/select",
      "lenguajes/go/tiempo-cancelacion/timers"
    ],
    "reference": "https://go.dev/pkg/time/#After",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/timeout/limitar-espera",
        "title": "Terminar una espera cuando vence su plazo",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\trespuesta := make(chan int)\n\tselect {\n\tcase dato := <-respuesta:\n\t\tfmt.Println(dato)\n\tcase <-time.After(0):\n\t\tfmt.Println(\"Plazo agotado\")\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Demuestra la rama del temporizador con un plazo de cero y un canal que nunca recibe una respuesta.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Plazo agotado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Plazo agotado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/context",
    "remember": "Recibe el contexto como primer parámetro cuando una función deba participar en la cancelación de quien la llama.",
    "note": "`context.Background()` permite iniciar el contexto raíz de un programa.",
    "related": [
      "lenguajes/go/tiempo-cancelacion/with-cancel",
      "lenguajes/go/tiempo-cancelacion/propagacion"
    ],
    "reference": "https://go.dev/pkg/context/#Context",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/context/consultar-contexto",
        "title": "Consultar si hay plazo y señal de cancelación",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancelar := context.WithCancel(context.Background())\n\tdefer cancelar()\n\t_, tienePlazo := ctx.Deadline()\n\tfmt.Println(tienePlazo, ctx.Done() != nil)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un contexto cancelable sin plazo propio y consulta qué propiedades están disponibles.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/with-cancel",
    "remember": "Llama a la función de cancelación para liberar los recursos del contexto. Espera una confirmación si necesitas saber cuándo terminó el trabajo.",
    "note": "El contexto puede terminar por su propia cancelación o por la de su padre.",
    "related": [
      "lenguajes/go/tiempo-cancelacion/context",
      "lenguajes/go/tiempo-cancelacion/propagacion"
    ],
    "reference": "https://go.dev/pkg/context/#WithCancel",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/with-cancel/confirmar-cancelacion",
        "title": "Cancelar una tarea y esperar su confirmación",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancelar := context.WithCancel(context.Background())\n\tdefer cancelar()\n\tiniciado := make(chan struct{})\n\tterminado := make(chan error)\n\tgo func() {\n\t\tclose(iniciado)\n\t\t<-ctx.Done()\n\t\tterminado <- ctx.Err()\n\t}()\n\t<-iniciado\n\tcancelar()\n\tfmt.Println(<-terminado)\n\tfmt.Println(\"terminado\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Coordina el inicio mediante un canal, cancela el contexto y espera que la goroutine confirme el motivo antes de imprimir terminado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "context canceled\nterminado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "context canceled\nterminado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/deadline",
    "remember": "Llama a la función de cancelación aunque la tarea termine antes del plazo.",
    "note": "Si el padre vence antes, su plazo también limita al contexto derivado.",
    "related": [
      "lenguajes/go/tiempo-cancelacion/time",
      "lenguajes/go/tiempo-cancelacion/context"
    ],
    "reference": "https://go.dev/pkg/context/#WithDeadline",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/deadline/comprobar-deadline",
        "title": "Comprobar un plazo relativo y uno absoluto",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\trelativo, cancelarRelativo := context.WithTimeout(context.Background(), 0)\n\tdefer cancelarRelativo()\n\tinstante, _ := relativo.Deadline()\n\tabsoluto, cancelarAbsoluto := context.WithDeadline(context.Background(), instante)\n\tdefer cancelarAbsoluto()\n\t<-absoluto.Done()\n\tfmt.Println(absoluto.Err(), errors.Is(relativo.Err(), context.DeadlineExceeded))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Obtén un instante límite desde WithTimeout y crea un segundo contexto que use ese mismo plazo con WithDeadline.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "context deadline exceeded true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "context deadline exceeded true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tiempo-cancelacion/propagacion",
    "remember": "Pasa el contexto derivado al trabajo y usa un `WaitGroup` o un canal para esperar su terminación.",
    "note": "En un pipeline, ofrece una salida por cancelación tanto en el productor como en los envíos de resultados.",
    "related": [
      "lenguajes/go/canales/worker-pool",
      "lenguajes/go/concurrencia/waitgroup",
      "lenguajes/go/tiempo-cancelacion/with-cancel"
    ],
    "reference": "https://go.dev/pkg/context/",
    "examples": [
      {
        "id": "go/tiempo-cancelacion/propagacion/cancelar-desde-el-padre",
        "title": "Propagar la cancelación y esperar dos tareas",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tpadre, cancelarPadre := context.WithCancel(context.Background())\n\tdefer cancelarPadre()\n\thijo, cancelarHijo := context.WithCancel(padre)\n\tdefer cancelarHijo()\n\n\tvar grupo sync.WaitGroup\n\tsalidas := make(chan struct{}, 2)\n\tfor range 2 {\n\t\tgrupo.Go(func() {\n\t\t\t<-hijo.Done()\n\t\t\tsalidas <- struct{}{}\n\t\t})\n\t}\n\tcancelarPadre()\n\tgrupo.Wait()\n\tfmt.Println(hijo.Err())\n\tfmt.Println(len(salidas), \"goroutines cerradas\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Cancela el padre, deja que ambas goroutines observen la señal del hijo y espera que terminen.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "context canceled\n2 goroutines cerradas\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "context canceled\n2 goroutines cerradas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
