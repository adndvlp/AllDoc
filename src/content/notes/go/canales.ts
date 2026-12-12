// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/canales/definicion",
    "remember": "Da a cada canal una responsabilidad. Envía resultados por un canal y señala su cierre cuando termine el último envío.",
    "note": "La dirección de un canal se puede restringir en los parámetros de una función.",
    "related": [
      "lenguajes/go/canales/creacion",
      "lenguajes/go/canales/direccionales"
    ],
    "reference": "https://go.dev/ref/spec#Channel_types",
    "examples": [
      {
        "id": "go/canales/definicion/transferir-unidades",
        "title": "Transferir una cantidad entre goroutines",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tunidades := make(chan int)\n\tgo func() { unidades <- 4 }()\n\tfmt.Println(\"Unidades:\", <-unidades)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Envía un número desde una goroutine y recíbelo desde main.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Unidades: 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Unidades: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/canales/creacion",
    "remember": "Inicializa un canal antes de enviar o recibir por él. En un `select`, un canal nil deja su caso bloqueado.",
    "note": "Un envío o recepción directa por un canal nil espera indefinidamente.",
    "related": [
      "lenguajes/go/canales/buffer",
      "lenguajes/go/canales/select"
    ],
    "reference": "https://go.dev/ref/spec#Channel_types",
    "examples": [
      {
        "id": "go/canales/creacion/comparar-canal-nil",
        "title": "Distinguir el canal nil de uno inicializado",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar unidades chan int\n\tfmt.Println(unidades == nil, cap(unidades))\n\tunidades = make(chan int, 1)\n\tunidades <- 4\n\tfmt.Println(unidades == nil, cap(unidades), <-unidades)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba el estado inicial, crea un canal con espacio para un valor y úsalo.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true 0\nfalse 1 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true 0\nfalse 1 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/canales/envio-recepcion",
    "remember": "Lee la posición de la flecha para distinguir el sentido de cada operación.",
    "note": "La recepción bloquea hasta que llega un valor o el cierre del canal permite terminarla.",
    "related": [
      "lenguajes/go/canales/close",
      "lenguajes/go/canales/direccionales"
    ],
    "reference": "https://go.dev/ref/spec#Receive_operator",
    "examples": [
      {
        "id": "go/canales/envio-recepcion/coordinar-envio",
        "title": "Coordinar un envío y una recepción",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcanal := make(chan int)\n\tgo func() {\n\t\tcanal <- 7\n\t}()\n\tvalor := <-canal\n\tfmt.Println(valor)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Empareja un envío de una goroutine con una recepción de main.",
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
    "id": "lenguajes/go/canales/buffer",
    "remember": "Usa un buffer para una cola acotada y planifica cómo seguir cuando el productor alcance el límite.",
    "note": "`len` muestra los valores en espera en el momento de consultarlo. Entre goroutines usa `select` para comprobar si una operación puede avanzar.",
    "related": [
      "lenguajes/go/canales/select",
      "lenguajes/go/canales/creacion"
    ],
    "reference": "https://go.dev/ref/spec#Channel_types",
    "examples": [
      {
        "id": "go/canales/buffer/observar-capacidad",
        "title": "Observar longitud y capacidad del buffer",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tpendientes := make(chan int, 2)\n\tpendientes <- 4\n\tpendientes <- 7\n\tfmt.Println(len(pendientes), cap(pendientes))\n\tprimero := <-pendientes\n\tfmt.Println(primero, len(pendientes))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Encola dos cantidades, lee una y muestra cuántas quedan.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 2\n4 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 2\n4 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/canales/direccionales",
    "remember": "Recibe un canal de solo envío en el productor y uno de solo recepción en el consumidor.",
    "note": "Cerrar el canal requiere el extremo con capacidad de envío.",
    "related": [
      "lenguajes/go/canales/envio-recepcion",
      "lenguajes/go/canales/close"
    ],
    "reference": "https://go.dev/ref/spec#Channel_types",
    "examples": [
      {
        "id": "go/canales/direccionales/separar-extremos",
        "title": "Separar los extremos de productor y consumidor",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc producir(salida chan<- int) {\n\tdefer close(salida)\n\tsalida <- 4\n\tsalida <- 7\n}\nfunc total(entrada <-chan int) int {\n\tsuma := 0\n\tfor valor := range entrada {\n\t\tsuma += valor\n\t}\n\treturn suma\n}\nfunc main() {\n\tcantidades := make(chan int)\n\tgo producir(cantidades)\n\tfmt.Println(total(cantidades))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Envía dos cantidades desde una función de solo envío y consúmelas en otra de solo recepción.",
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
    "id": "lenguajes/go/canales/close",
    "remember": "Cierra desde quien coordina el final de los envíos. Usa el booleano para distinguir el valor cero real del canal agotado.",
    "note": "Los valores ya encolados se pueden recibir después del cierre. Enviar después de cerrar provoca un panic.",
    "related": [
      "lenguajes/go/canales/range",
      "lenguajes/go/canales/direccionales"
    ],
    "reference": "https://go.dev/ref/spec#Close",
    "examples": [
      {
        "id": "go/canales/close/distinguir-cierre",
        "title": "Distinguir un dato pendiente de un canal agotado",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := make(chan int, 1)\n\tstock <- 4\n\tclose(stock)\n\tvalor, ok := <-stock\n\tfmt.Println(valor, ok)\n\tvalor, ok = <-stock\n\tfmt.Println(valor, ok)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Lee un dato del buffer tras cerrar el canal. La siguiente recepción distingue el cierre por su booleano.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 true\n0 false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 true\n0 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/canales/range",
    "remember": "Usa `range` cuando el productor o un coordinador vaya a cerrar el canal al terminar.",
    "related": [
      "lenguajes/go/canales/close",
      "lenguajes/go/canales/worker-pool"
    ],
    "reference": "https://go.dev/ref/spec#For_range",
    "examples": [
      {
        "id": "go/canales/range/drenar-canal",
        "title": "Consumir todos los valores antes de terminar",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcantidades := make(chan int, 3)\n\tfor _, valor := range []int{4, 7, 5} {\n\t\tcantidades <- valor\n\t}\n\tclose(cantidades)\n\ttotal := 0\n\tfor valor := range cantidades {\n\t\ttotal += valor\n\t}\n\tfmt.Println(total)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Cierra la cola después de enviar tres cantidades y suma sus elementos con range.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/canales/select",
    "remember": "Añade `default` para una operación que deba responder enseguida cuando el canal no tenga datos.",
    "note": "Si el canal puede cerrarse, comprueba el booleano de la recepción para distinguir esa situación.",
    "related": [
      "lenguajes/go/canales/close",
      "lenguajes/go/tiempo-cancelacion/timeout"
    ],
    "reference": "https://go.dev/ref/spec#Select_statements",
    "examples": [
      {
        "id": "go/canales/select/consultar-sin-espera",
        "title": "Leer si hay dato disponible",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc consultar(entrada <-chan int) {\n\tselect {\n\tcase dato := <-entrada:\n\t\tfmt.Println(\"disponible\", dato)\n\tdefault:\n\t\tfmt.Println(\"sin dato\")\n\t}\n}\nfunc main() {\n\tentrada := make(chan int, 1)\n\tentrada <- 4\n\tconsultar(entrada)\n\tconsultar(entrada)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Consulta dos veces un canal abierto con un único valor en el buffer. La segunda consulta toma default.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "disponible 4\nsin dato\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "disponible 4\nsin dato\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/canales/worker-pool",
    "remember": "Haz que el productor cierre los trabajos. Espera al productor y a los workers antes de cerrar los resultados.",
    "note": "La función de trabajo recibe el contexto para poder cooperar con la cancelación. El ejemplo devuelve los resultados entregados y los ordena por ID.",
    "related": [
      "lenguajes/go/concurrencia/waitgroup",
      "lenguajes/go/tiempo-cancelacion/propagacion"
    ],
    "reference": "https://go.dev/blog/pipelines",
    "examples": [
      {
        "id": "go/canales/worker-pool/procesar-inventario",
        "title": "Procesar un inventario con dos workers",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"context\"\n\t\"fmt\"\n\t\"slices\"\n\t\"sync\"\n)\n\ntype Producto struct {\n\tID    int\n\tStock int\n}\n\ntype Resultado struct {\n\tID       int\n\tUnidades int\n}\n\nvar inventario = []Producto{{1, 4}, {2, 0}, {3, 7}, {4, 4}, {5, 1}}\n\nfunc contar(_ context.Context, producto Producto) Resultado {\n\treturn Resultado{ID: producto.ID, Unidades: producto.Stock}\n}\n\nfunc procesar(ctx context.Context, productos []Producto, contarUnidades func(context.Context, Producto) Resultado) []Resultado {\n\tif ctx.Err() != nil {\n\t\treturn nil\n\t}\n\n\ttrabajos := make(chan Producto)\n\tresultados := make(chan Resultado)\n\tvar grupo sync.WaitGroup\n\n\tgrupo.Go(func() {\n\t\tdefer close(trabajos)\n\t\tfor _, producto := range productos {\n\t\t\tselect {\n\t\t\tcase trabajos <- producto:\n\t\t\tcase <-ctx.Done():\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t})\n\n\tfor range 2 {\n\t\tgrupo.Go(func() {\n\t\t\tfor producto := range trabajos {\n\t\t\t\tif ctx.Err() != nil {\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t\tresultado := contarUnidades(ctx, producto)\n\t\t\t\tif ctx.Err() != nil {\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t\tselect {\n\t\t\t\tcase resultados <- resultado:\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t}\n\t\t})\n\t}\n\n\tgo func() {\n\t\tgrupo.Wait()\n\t\tclose(resultados)\n\t}()\n\n\tvar salida []Resultado\n\tfor resultado := range resultados {\n\t\tsalida = append(salida, resultado)\n\t}\n\tslices.SortFunc(salida, func(a, b Resultado) int {\n\t\treturn cmp.Compare(a.ID, b.ID)\n\t})\n\treturn salida\n}\n\nfunc main() {\n\tresultados := procesar(context.Background(), inventario, contar)\n\tids := make([]int, 0, len(resultados))\n\tunidades := 0\n\tfor _, resultado := range resultados {\n\t\tids = append(ids, resultado.ID)\n\t\tunidades += resultado.Unidades\n\t}\n\tfmt.Println(\"IDs:\", ids)\n\tfmt.Println(\"Unidades:\", unidades)\n}",
        "filename": "main.go",
        "commands": "go test ./...\ngo run .",
        "instructions": "Envía cinco productos a dos workers, comprueba la terminación y la cancelación en curso, y muestra cada ID y la suma de unidades.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida esperada corresponde a go run. Las pruebas usan canales para coordinar la cancelación y un temporizador solo como límite de espera.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "IDs: [1 2 3 4 5]\nUnidades: 16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "inventario_test.go",
            "language": "go",
            "code": "package main\n\nimport (\n\t\"context\"\n\t\"slices\"\n\t\"testing\"\n\t\"time\"\n)\n\nfunc TestProcesamientoCompleto(t *testing.T) {\n\tcontexto, cancelar := context.WithTimeout(context.Background(), 5*time.Second)\n\tdefer cancelar()\n\tesperado := []Resultado{{1, 4}, {2, 0}, {3, 7}, {4, 4}, {5, 1}}\n\tobtenido := procesar(contexto, inventario, contar)\n\tif !slices.Equal(obtenido, esperado) {\n\t\tt.Fatalf(\"resultados = %v, esperados %v\", obtenido, esperado)\n\t}\n\ttotal := 0\n\tfor _, resultado := range obtenido {\n\t\ttotal += resultado.Unidades\n\t}\n\tif total != 16 {\n\t\tt.Fatalf(\"total = %d, esperado 16\", total)\n\t}\n}\n\nfunc TestLoteVacio(t *testing.T) {\n\tif obtenido := procesar(context.Background(), nil, contar); len(obtenido) != 0 {\n\t\tt.Fatalf(\"resultados inesperados: %v\", obtenido)\n\t}\n}\n\nfunc TestCancelacionEnCurso(t *testing.T) {\n\tcontexto, cancelar := context.WithCancel(context.Background())\n\tdefer cancelar()\n\tiniciados := make(chan struct{}, 2)\n\tterminados := make(chan []Resultado, 1)\n\tgo func() {\n\t\tterminados <- procesar(contexto, inventario, func(ctx context.Context, p Producto) Resultado {\n\t\t\tiniciados <- struct{}{}\n\t\t\t<-ctx.Done()\n\t\t\treturn contar(ctx, p)\n\t\t})\n\t}()\n\n\tlimite := time.NewTimer(5 * time.Second)\n\tdefer limite.Stop()\n\tfor range 2 {\n\t\tselect {\n\t\tcase <-iniciados:\n\t\tcase <-limite.C:\n\t\t\tt.Fatal(\"los dos workers deben iniciar antes de cancelar\")\n\t\t}\n\t}\n\tcancelar()\n\tselect {\n\tcase resultados := <-terminados:\n\t\tif len(resultados) != 0 {\n\t\t\tt.Fatalf(\"se entregaron resultados después de cancelar: %v\", resultados)\n\t\t}\n\tcase <-limite.C:\n\t\tt.Fatal(\"el productor y los workers deben terminar al cancelar\")\n\t}\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/inventario-concurrente\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/canales/worker-pool/procesar-inventario.zip",
        "textOutput": "IDs: [1 2 3 4 5]\nUnidades: 16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
