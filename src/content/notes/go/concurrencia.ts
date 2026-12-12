// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/concurrencia/definicion",
    "remember": "Decide cómo se entrega el resultado y cómo sabe quien llama que la tarea terminó.",
    "note": "La ejecución de `main` mantiene vivo el programa mientras espera los resultados.",
    "related": [
      "lenguajes/go/concurrencia/goroutines",
      "lenguajes/go/concurrencia/waitgroup"
    ],
    "reference": "https://go.dev/tour/concurrency/1",
    "examples": [
      {
        "id": "go/concurrencia/definicion/reunir-resultados",
        "title": "Reunir dos resultados en main",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tresultados := make(chan int)\n\tgo func() { resultados <- 4 }()\n\tgo func() { resultados <- 7 }()\n\tfmt.Println(<-resultados + <-resultados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Inicia dos goroutines y suma los dos resultados. La suma es la misma cualquiera que sea el orden de llegada.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/goroutines",
    "remember": "Espera una señal o usa un `WaitGroup` si necesitas que el trabajo termine antes de salir de `main`.",
    "note": "Go evalúa la función y sus argumentos en la goroutine que ejecuta la sentencia `go`.",
    "related": [
      "lenguajes/go/concurrencia/waitgroup",
      "lenguajes/go/concurrencia/captura-bucle"
    ],
    "reference": "https://go.dev/ref/spec#Go_statements",
    "examples": [
      {
        "id": "go/concurrencia/goroutines/recibir-confirmacion",
        "title": "Recibir una confirmación de una goroutine",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc preparar(confirmacion chan<- string) {\n\tconfirmacion <- \"Inventario preparado\"\n}\nfunc main() {\n\tconfirmacion := make(chan string)\n\tgo preparar(confirmacion)\n\tfmt.Println(<-confirmacion)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Espera a que una tarea envíe su mensaje antes de imprimirlo.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario preparado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Inventario preparado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/paralelismo",
    "remember": "`GOMAXPROCS` limita cuántas CPU pueden ejecutar código Go de forma simultánea.",
    "note": "Las goroutines pueden coordinarse y avanzar aun cuando `GOMAXPROCS` sea 1.",
    "related": [
      "lenguajes/go/concurrencia/definicion",
      "lenguajes/go/canales/envio-recepcion"
    ],
    "reference": "https://go.dev/blog/waza-talk",
    "examples": [
      {
        "id": "go/concurrencia/paralelismo/coordinar-en-una-cpu",
        "title": "Coordinar dos tareas con GOMAXPROCS en 1",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n)\n\nfunc main() {\n\tanterior := runtime.GOMAXPROCS(1)\n\tdefer runtime.GOMAXPROCS(anterior)\n\n\tresultados := make(chan int)\n\tgo func() { resultados <- 4 }()\n\tgo func() { resultados <- 7 }()\n\tfmt.Println(runtime.GOMAXPROCS(0), <-resultados+<-resultados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Configura el proceso con una sola CPU para ejecutar código Go y combina los resultados de dos goroutines.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 11\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/captura-bucle",
    "remember": "Distingue una variable declarada con `:=` en el bucle de una variable exterior a la que el bucle asigna valores con `=`.",
    "note": "Los módulos que usan una versión de lenguaje anterior pueden reproducir las reglas antiguas de captura.",
    "related": [
      "lenguajes/go/funciones/closures",
      "lenguajes/go/concurrencia/goroutines"
    ],
    "reference": "https://go.dev/ref/spec#For_statements",
    "examples": [
      {
        "id": "go/concurrencia/captura-bucle/leer-cada-iteracion",
        "title": "Capturar una cantidad por iteración",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tinicio := make(chan struct{})\n\tresultados := make(chan int)\n\tfor _, cantidad := range []int{4, 7, 9} {\n\t\tgo func() {\n\t\t\t<-inicio\n\t\t\tresultados <- cantidad\n\t\t}()\n\t}\n\tclose(inicio)\n\ttotales := make([]int, 0, 3)\n\tfor range 3 {\n\t\ttotales = append(totales, <-resultados)\n\t}\n\tslices.Sort(totales)\n\tfmt.Println(totales)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Libera las goroutines al terminar el bucle, recoge sus cantidades y ordénalas para mostrarlas.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Usa semántica de bucle de Go 1.22 o posterior.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4 7 9]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4 7 9]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/waitgroup",
    "remember": "Registra las tareas antes de esperar. El patrón `defer grupo.Done()` descuenta una tarea cuando termina la goroutine.",
    "note": "Desde Go 1.25, `WaitGroup.Go` registra y lanza una tarea en una sola llamada.",
    "related": [
      "lenguajes/go/concurrencia/goroutines",
      "lenguajes/go/canales/worker-pool"
    ],
    "reference": "https://go.dev/pkg/sync/#WaitGroup",
    "examples": [
      {
        "id": "go/concurrencia/waitgroup/esperar-procesamiento",
        "title": "Esperar dos actualizaciones de inventario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tresultados := [2]int{}\n\tvar grupo sync.WaitGroup\n\tgrupo.Add(2)\n\tfor i, cantidad := range []int{4, 7} {\n\t\tgo func() {\n\t\t\tdefer grupo.Done()\n\t\t\tresultados[i] = cantidad\n\t\t}()\n\t}\n\tgrupo.Wait()\n\tfmt.Println(resultados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Escribe en dos elementos distintos del array y lee el resultado después de Wait.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4 7]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4 7]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/mutex",
    "remember": "Protege las lecturas y escrituras de los datos compartidos con el mismo mutex.",
    "note": "El valor cero es un mutex desbloqueado. No se debe copiar después de empezar a usarlo.",
    "related": [
      "lenguajes/go/concurrencia/rwmutex",
      "lenguajes/go/concurrencia/race"
    ],
    "reference": "https://go.dev/pkg/sync/#Mutex",
    "examples": [
      {
        "id": "go/concurrencia/mutex/acumular-con-lock",
        "title": "Sumar existencias con un mutex",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\ttotal := 0\n\tvar mu sync.Mutex\n\tvar grupo sync.WaitGroup\n\tfor _, cantidad := range []int{4, 7} {\n\t\tgrupo.Go(func() {\n\t\t\tmu.Lock()\n\t\t\tdefer mu.Unlock()\n\t\t\ttotal += cantidad\n\t\t})\n\t}\n\tgrupo.Wait()\n\tfmt.Println(total)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Dos goroutines aumentan el mismo total bajo el bloqueo y el lector espera que ambas terminen.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/rwmutex",
    "remember": "Usa `RLock` y `RUnlock` para leer, y `Lock` y `Unlock` para modificar el mismo estado.",
    "note": "Separa la actualización de la lectura. Una goroutine debe liberar el bloqueo de lectura antes de intentar tomar el de escritura.",
    "related": [
      "lenguajes/go/concurrencia/mutex"
    ],
    "reference": "https://go.dev/pkg/sync/#RWMutex",
    "examples": [
      {
        "id": "go/concurrencia/rwmutex/consultar-stock-protegido",
        "title": "Consultar dos veces un estado protegido",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Inventario struct {\n\tmu    sync.RWMutex\n\tstock int\n}\n\nfunc (i *Inventario) Actualizar(stock int) {\n\ti.mu.Lock()\n\tdefer i.mu.Unlock()\n\ti.stock = stock\n}\nfunc (i *Inventario) Unidades() int {\n\ti.mu.RLock()\n\tdefer i.mu.RUnlock()\n\treturn i.stock\n}\nfunc main() {\n\tvar inventario Inventario\n\tinventario.Actualizar(7)\n\tresultados := make(chan int)\n\tfor range 2 {\n\t\tgo func() { resultados <- inventario.Unidades() }()\n\t}\n\tfmt.Println(<-resultados + <-resultados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Actualiza el inventario con un bloqueo de escritura y deja que dos lectores consulten la cantidad.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/once",
    "remember": "Comparte el mismo `Once` entre quienes necesitan la inicialización.",
    "note": "Quien llama a `Do` continúa una vez que termina la inicialización.",
    "related": [
      "lenguajes/go/concurrencia/waitgroup"
    ],
    "reference": "https://go.dev/pkg/sync/#Once",
    "examples": [
      {
        "id": "go/concurrencia/once/preparar-una-vez",
        "title": "Inicializar una tabla una sola vez",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar unaVez sync.Once\n\tvar grupo sync.WaitGroup\n\tpreparaciones := 0\n\tpreparar := func() { preparaciones++ }\n\tfor range 2 {\n\t\tgrupo.Go(func() {\n\t\t\tunaVez.Do(preparar)\n\t\t})\n\t}\n\tgrupo.Wait()\n\tfmt.Println(preparaciones)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Dos tareas solicitan preparar el inventario. El contador muestra que se ejecutó una sola inicialización.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/atomic",
    "remember": "Usa un contador atómico cuando la actualización afecta a un solo valor. Si varios datos forman un estado que debe cambiar en conjunto, protégelo con un mutex.",
    "note": "Los accesos concurrentes al contador deben mantener la misma disciplina de sincronización.",
    "related": [
      "lenguajes/go/concurrencia/mutex",
      "lenguajes/go/concurrencia/race"
    ],
    "reference": "https://go.dev/pkg/sync/atomic/",
    "examples": [
      {
        "id": "go/concurrencia/atomic/contar-en-atomico",
        "title": "Acumular cantidades con atomic.Int64",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar unidades atomic.Int64\n\tvar grupo sync.WaitGroup\n\tfor _, cantidad := range []int64{4, 3} {\n\t\tgrupo.Go(func() {\n\t\t\tunidades.Add(cantidad)\n\t\t})\n\t}\n\tgrupo.Wait()\n\tfmt.Println(unidades.Load())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Dos goroutines agregan valores a un único contador y el lector consulta la suma con Load.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/race",
    "remember": "Ejecuta el detector en una plataforma compatible con CGO y compilador C. Revisa las dos trazas de acceso que señala el informe.",
    "note": "El detector observa los recorridos ejecutados. Amplía las pruebas concurrentes para cubrir también las rutas que no ejercitó la corrida.",
    "related": [
      "lenguajes/go/concurrencia/mutex",
      "lenguajes/go/concurrencia/atomic"
    ],
    "reference": "https://go.dev/doc/articles/race_detector",
    "examples": [
      {
        "id": "go/concurrencia/race/reproducir-race",
        "title": "Detectar dos escrituras sin sincronización",
        "language": "go",
        "code": "package main\n\nimport \"sync\"\n\nfunc sumarDos() int {\n\tvar total int\n\tvar grupo sync.WaitGroup\n\tinicio := make(chan struct{})\n\tfor range 2 {\n\t\tgrupo.Go(func() {\n\t\t\t<-inicio\n\t\t\ttotal++\n\t\t})\n\t}\n\tclose(inicio)\n\tgrupo.Wait()\n\treturn total\n}\nfunc main() {}",
        "filename": "main.go",
        "commands": "go test -race -count=1 ./...",
        "instructions": "Libera dos escritores mediante la misma señal y ejecuta la prueba instrumentada para observar el diagnóstico.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Go con soporte para -race, CGO habilitado y compilador C. El fallo de la prueba es intencional.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "WARNING: DATA RACE"
        },
        "sourceFiles": [
          {
            "path": "conteo_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestConteo(t *testing.T) {\n\t_ = sumarDos()\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/carrera\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/concurrencia/race/reproducir-race.zip",
        "textOutput": "WARNING: DATA RACE",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/concurrencia/race/corregir-race",
        "title": "Proteger el mismo contador con un mutex",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc sumarDos() int {\n\tvar total int\n\tvar mu sync.Mutex\n\tvar grupo sync.WaitGroup\n\tinicio := make(chan struct{})\n\tfor range 2 {\n\t\tgrupo.Go(func() {\n\t\t\t<-inicio\n\t\t\tmu.Lock()\n\t\t\ttotal++\n\t\t\tmu.Unlock()\n\t\t})\n\t}\n\tclose(inicio)\n\tgrupo.Wait()\n\treturn total\n}\nfunc main() {\n\tfmt.Println(sumarDos())\n}",
        "filename": "main.go",
        "commands": "go test -race -count=1 ./...\ngo run .",
        "instructions": "Mantén dos escritores y la misma señal de inicio. Protege el incremento y comprueba que se contaron dos unidades.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Go con soporte para -race, CGO habilitado y compilador C. La salida esperada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "conteo_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestConteo(t *testing.T) {\n\tif total := sumarDos(); total != 2 {\n\t\tt.Fatalf(\"sumarDos() = %d, esperado 2\", total)\n\t}\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/carrera-corregida\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/concurrencia/race/corregir-race.zip",
        "textOutput": "2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/concurrencia/deadlocks",
    "remember": "Al diseñar un canal, identifica quién envía, quién recibe y quién puede cerrar el flujo.",
    "note": "El runtime puede diagnosticar un programa cuando todas las goroutines quedan bloqueadas.",
    "related": [
      "lenguajes/go/canales/envio-recepcion",
      "lenguajes/go/canales/close"
    ],
    "reference": "https://go.dev/ref/spec#Channel_types",
    "examples": [
      {
        "id": "go/concurrencia/deadlocks/reproducir-bloqueo",
        "title": "Observar una recepción sin productor",
        "language": "go",
        "code": "package main\n\nfunc main() {\n\tunidades := make(chan int)\n\t<-unidades\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Espera en un canal que no tiene ningún emisor. El programa mínimo termina con el diagnóstico de deadlock.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La terminación es intencional.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "all goroutines are asleep - deadlock!"
        },
        "textOutput": "all goroutines are asleep - deadlock!",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/concurrencia/deadlocks/emparejar-envio",
        "title": "Añadir un emisor para la misma recepción",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tunidades := make(chan int)\n\tgo func() { unidades <- 4 }()\n\tfmt.Println(<-unidades)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Inicia una goroutine que envíe una cantidad y permite que main reciba el valor.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
