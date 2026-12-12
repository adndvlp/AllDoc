// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/errores/definicion",
    "remember": "Comprueba el error antes de usar el resultado de la operación.",
    "note": "Devuelve el error a quien llama cuando esa parte puede decidir cómo actuar.",
    "related": [
      "lenguajes/go/errores/error",
      "lenguajes/go/errores/errorf"
    ],
    "reference": "https://go.dev/ref/spec#Errors",
    "examples": [
      {
        "id": "go/errores/definicion/propagar-fallo",
        "title": "Propagar un error desde una operación",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc reservar(stock, pedido int) (int, error) {\n\tif pedido > stock {\n\t\treturn stock, errors.New(\"stock insuficiente\")\n\t}\n\treturn stock - pedido, nil\n}\nfunc main() {\n\trestante, err := reservar(4, 7)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(restante)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Intenta reservar sobre un stock insuficiente y muestra el motivo de la operación fallida.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "stock insuficiente\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "stock insuficiente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/error",
    "remember": "Comprueba `err` tras cada operación que pueda fallar y consulta los valores devueltos según el contrato de esa función.",
    "note": "Si un puntero tipado nil se asigna a `error`, la interfaz tiene tipo dinámico y se compara como distinta de nil.",
    "related": [
      "lenguajes/go/interfaces/nil-tipado",
      "lenguajes/go/errores/definicion"
    ],
    "reference": "https://go.dev/ref/spec#Errors",
    "examples": [
      {
        "id": "go/errores/error/aceptar-o-rechazar-cantidad",
        "title": "Validar entradas antes de operar",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tfor _, entrada := range []string{\"4\", \"cuatro\"} {\n\t\tcantidad, err := strconv.Atoi(entrada)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"cantidad inválida\")\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(\"cantidad\", cantidad)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Convierte dos entradas a enteros. Usa la primera y señala que la segunda es inválida.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "cantidad 4\ncantidad inválida\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "cantidad 4\ncantidad inválida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/errors-new",
    "remember": "Si quieres que el mismo error actúe como centinela, crea el valor una vez y reutilízalo.",
    "note": "Dos llamadas separadas a `errors.New` crean errores distintos aunque compartan el mensaje.",
    "related": [
      "lenguajes/go/errores/errores-propios"
    ],
    "reference": "https://go.dev/pkg/errors/#New",
    "examples": [
      {
        "id": "go/errores/errors-new/comparar-identidades",
        "title": "Comparar dos errores del mismo texto",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tprimero := errors.New(\"stock insuficiente\")\n\tsegundo := errors.New(\"stock insuficiente\")\n\tfmt.Println(primero.Error(), primero.Error() == segundo.Error(), primero == segundo)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Observa que ambos errores muestran el mismo mensaje y que son valores distintos.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "stock insuficiente true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "stock insuficiente true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/errorf",
    "remember": "Usa `%w` cuando quieras que quien llama todavía pueda identificar el error original.",
    "note": "`%v` incluye el texto del error cuando se usa para formatearlo. `%w` añade también un enlace al error envuelto.",
    "related": [
      "lenguajes/go/errores/is-as",
      "lenguajes/go/errores/join"
    ],
    "reference": "https://go.dev/pkg/fmt/#Errorf",
    "examples": [
      {
        "id": "go/errores/errorf/envolver-causa",
        "title": "Añadir contexto a un error de stock",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tagotado := errors.New(\"stock insuficiente\")\n\terr := fmt.Errorf(\"reservar %s: %w\", \"Café\", agotado)\n\tfmt.Println(err)\n\tfmt.Println(errors.Is(err, agotado))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Muestra el mensaje contextual y comprueba que la causa sigue disponible.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "reservar Café: stock insuficiente\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "reservar Café: stock insuficiente\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/is-as",
    "remember": "Pasa `&detalle` a `errors.As` cuando `detalle` sea una variable donde quieras recibir el error encontrado.",
    "note": "Las búsquedas recorren los errores que el valor envuelve, incluso si hay varios hijos.",
    "related": [
      "lenguajes/go/errores/errorf",
      "lenguajes/go/errores/errores-propios"
    ],
    "reference": "https://go.dev/pkg/errors/#As",
    "examples": [
      {
        "id": "go/errores/is-as/recuperar-causa-y-detalle",
        "title": "Identificar un error y recuperar su contexto tipado",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype ErrorProducto struct {\n\tNombre string\n\tCausa  error\n}\n\nfunc (e *ErrorProducto) Error() string { return e.Nombre + \": \" + e.Causa.Error() }\nfunc (e *ErrorProducto) Unwrap() error { return e.Causa }\nfunc main() {\n\tagotado := errors.New(\"stock insuficiente\")\n\terr := fmt.Errorf(\"reserva: %w\", &ErrorProducto{Nombre: \"Café\", Causa: agotado})\n\tvar detalle *ErrorProducto\n\tcoincide := errors.Is(err, agotado)\n\tif errors.As(err, &detalle) {\n\t\tfmt.Println(coincide, true, detalle.Nombre)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba la causa centinela y extrae el nombre del producto guardado en un error propio.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/errores-propios",
    "remember": "Usa un tipo propio cuando quien llama necesite datos como el límite o el valor rechazado.",
    "note": "Puedes implementar `Unwrap() error` para conservar una causa que consultarán `errors.Is` y `errors.As`.",
    "related": [
      "lenguajes/go/errores/is-as",
      "lenguajes/go/errores/errors-new"
    ],
    "reference": "https://go.dev/ref/spec#Errors",
    "examples": [
      {
        "id": "go/errores/errores-propios/conservar-datos-del-fallo",
        "title": "Recuperar el límite y la cantidad del pedido",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype ErrorPedido struct {\n\tLimite int\n\tPedido int\n}\n\nfunc (e ErrorPedido) Error() string {\n\treturn fmt.Sprintf(\"límite %d, pedido %d\", e.Limite, e.Pedido)\n}\nfunc main() {\n\tvar err error = ErrorPedido{Limite: 4, Pedido: 7}\n\tfmt.Println(err)\n\tvar detalle ErrorPedido\n\tif errors.As(err, &detalle) {\n\t\tfmt.Println(detalle.Limite, detalle.Pedido)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Guarda los datos de una reserva inválida y léelos desde el error tipado.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "límite 4, pedido 7\n4 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "límite 4, pedido 7\n4 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/join",
    "remember": "Úsalo si quieres conservar tanto un fallo de la operación como uno del cierre.",
    "note": "Join omite los argumentos nil. Devuelve nil si todos sus argumentos son nil.",
    "related": [
      "lenguajes/go/errores/is-as",
      "lenguajes/go/errores/cierre-recursos"
    ],
    "reference": "https://go.dev/pkg/errors/#Join",
    "examples": [
      {
        "id": "go/errores/join/conservar-dos-fallos",
        "title": "Unir dos errores y encontrar ambas causas",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\toperacion := errors.New(\"no se guardó el inventario\")\n\tcierre := errors.New(\"no se cerró el archivo\")\n\tambos := errors.Join(operacion, cierre, nil)\n\tfmt.Println(errors.Is(ambos, operacion), errors.Is(ambos, cierre), errors.Join(nil, nil) == nil)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba dos errores juntos y un caso sin errores.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/defer",
    "remember": "Go evalúa el valor de la función y sus argumentos al registrar el defer. Una clausura puede leer variables cuando se ejecute después.",
    "note": "Los defer se ejecutan después de asignar los resultados de un return y antes de devolver el control a quien llamó.",
    "related": [
      "lenguajes/go/errores/cierre-recursos",
      "lenguajes/go/errores/recover"
    ],
    "reference": "https://go.dev/ref/spec#Defer_statements",
    "examples": [
      {
        "id": "go/errores/defer/observar-lifo",
        "title": "Observar LIFO y el momento de evaluación de argumentos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdefer fmt.Println(\"liberar\")\n\tpaso := \"cerrar\"\n\tdefer fmt.Println(paso)\n\tpaso = \"trabajo\"\n\tfmt.Println(paso)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Registra dos llamadas, cambia el argumento original y observa el orden al terminar main.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "trabajo\ncerrar\nliberar\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "trabajo\ncerrar\nliberar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/panic",
    "remember": "Devuelve un `error` para un fallo esperado que pueda manejar quien llama. Reserva `panic` para fallos excepcionales.",
    "note": "En este ejemplo local, el defer imprime «liberar» antes de que el programa termine con un diagnóstico por stderr.",
    "related": [
      "lenguajes/go/errores/recover",
      "lenguajes/go/errores/defer"
    ],
    "reference": "https://go.dev/ref/spec#Handling_panics",
    "examples": [
      {
        "id": "go/errores/panic/interrumpir-inventario",
        "title": "Observar un panic sin recuperación",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdefer fmt.Println(\"liberar\")\n\tpanic(\"estado de inventario inválido\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Provoca un panic controlado y observa que el defer se ejecuta antes de terminar el programa.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "panic: estado de inventario inválido"
        },
        "textOutput": "panic: estado de inventario inválido",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/recover",
    "remember": "Tras recuperar el panic, la función que registró la recuperación retorna a quien la llamó.",
    "note": "El flujo no vuelve a la instrucción que provocó el panic.",
    "related": [
      "lenguajes/go/errores/panic",
      "lenguajes/go/errores/defer"
    ],
    "reference": "https://go.dev/ref/spec#Handling_panics",
    "examples": [
      {
        "id": "go/errores/recover/recuperar-operacion",
        "title": "Recuperar un bloqueo controlado en una función",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc cargar() {\n\tdefer func() {\n\t\tif causa := recover(); causa != nil {\n\t\t\tfmt.Println(\"recuperado:\", causa)\n\t\t}\n\t}()\n\tdefer fmt.Println(\"liberar\")\n\tpanic(\"estado de inventario inválido\")\n}\nfunc main() {\n\tcargar()\n\tfmt.Println(\"continuar\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Observa el cierre, recupera el valor del panic y continúa desde quien llamó a la función.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "liberar\nrecuperado: estado de inventario inválido\ncontinuar\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "liberar\nrecuperado: estado de inventario inválido\ncontinuar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/errores/cierre-recursos",
    "remember": "Una clausura diferida puede actualizar un resultado nombrado para conservar el fallo del trabajo y el del cierre.",
    "note": "Registra el cierre después de comprobar que abriste el recurso correctamente.",
    "related": [
      "lenguajes/go/errores/join",
      "lenguajes/go/funciones/resultados-nombrados"
    ],
    "reference": "https://go.dev/ref/spec#Defer_statements",
    "examples": [
      {
        "id": "go/errores/cierre-recursos/conservar-error-de-cierre",
        "title": "Conservar un fallo de trabajo y otro de cierre",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"io\"\n)\n\nvar errOperacion = errors.New(\"no se pudo registrar\")\nvar errCierre = errors.New(\"no se pudo cerrar\")\n\ntype CierreDePrueba struct{}\n\nfunc (CierreDePrueba) Close() error { return errCierre }\nfunc registrar(recurso io.Closer) (err error) {\n\tdefer func() {\n\t\terr = errors.Join(err, recurso.Close())\n\t}()\n\treturn errOperacion\n}\nfunc main() {\n\terr := registrar(CierreDePrueba{})\n\tfmt.Println(errors.Is(err, errOperacion), errors.Is(err, errCierre))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa un recurso local de prueba cuyo Close falla y verifica que el error final contiene ambas causas.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
