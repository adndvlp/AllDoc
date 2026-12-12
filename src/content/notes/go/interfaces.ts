// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/interfaces/definicion",
    "remember": "Declara las operaciones que el consumidor necesita y acepta el valor mediante la interfaz.",
    "note": "Las interfaces que incluyen restricciones de tipos se estudian con los genéricos.",
    "related": [
      "lenguajes/go/interfaces/satisfaccion",
      "lenguajes/go/interfaces/composicion"
    ],
    "reference": "https://go.dev/ref/spec#Interface_types",
    "examples": [
      {
        "id": "go/interfaces/definicion/leer-unidades",
        "title": "Consultar las unidades a través de una interfaz",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Medible interface {\n\tUnidades() int\n}\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) Unidades() int { return p.Stock }\nfunc imprimir(valor Medible) {\n\tfmt.Println(valor.Unidades())\n}\nfunc main() {\n\timprimir(Producto{Stock: 4})\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Pasa un producto a una función que recibe cualquier valor con el método Unidades.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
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
  },
  {
    "id": "lenguajes/go/interfaces/satisfaccion",
    "remember": "Una declaración como `var _ Medible = Producto{}` comprueba la compatibilidad al compilar.",
    "note": "Si un método requerido solo pertenece al conjunto de `*Producto`, usa un puntero en la comprobación.",
    "related": [
      "lenguajes/go/metodos/method-set",
      "lenguajes/go/interfaces/definicion"
    ],
    "reference": "https://go.dev/ref/spec#Implementing_an_interface",
    "examples": [
      {
        "id": "go/interfaces/satisfaccion/verificar-medible",
        "title": "Acreditar un método en tiempo de compilación",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Medible interface {\n\tUnidades() int\n}\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) Unidades() int { return p.Stock }\n\nvar _ Medible = Producto{}\n\nfunc main() {\n\tvar inventario Medible = Producto{Stock: 7}\n\tfmt.Println(inventario.Unidades())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba que Producto satisface Medible y llama al método a través de una variable de interfaz.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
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
    "id": "lenguajes/go/interfaces/valor-dinamico",
    "remember": "La interfaz determina qué métodos puedes llamar. El tipo dinámico proporciona la implementación.",
    "note": "Una interfaz nil carece de tipo dinámico.",
    "related": [
      "lenguajes/go/interfaces/nil-tipado",
      "lenguajes/go/interfaces/type-assertion"
    ],
    "reference": "https://go.dev/ref/spec#Variables",
    "examples": [
      {
        "id": "go/interfaces/valor-dinamico/inspeccionar-tipo",
        "title": "Observar el tipo dinámico al cambiar de implementación",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Medible interface {\n\tCantidad() int\n}\ntype Unidades int\n\nfunc (u Unidades) Cantidad() int { return int(u) }\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) Cantidad() int { return p.Stock }\nfunc main() {\n\tvar valor Medible = Unidades(4)\n\tfmt.Printf(\"%T %d\\n\", valor, valor.Cantidad())\n\tvalor = Producto{Stock: 7}\n\tfmt.Printf(\"%T %d\\n\", valor, valor.Cantidad())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Guarda primero un entero con nombre y luego un registro que implementa la misma interfaz.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "main.Unidades 4\nmain.Producto 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "main.Unidades 4\nmain.Producto 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/any",
    "remember": "Para usar operaciones del tipo concreto de un valor `any`, recupera ese tipo con una assertion o un type switch.",
    "note": "`any` está disponible desde Go 1.18.",
    "related": [
      "lenguajes/go/interfaces/type-assertion",
      "lenguajes/go/interfaces/type-switch"
    ],
    "reference": "https://go.dev/ref/spec#Interface_types",
    "examples": [
      {
        "id": "go/interfaces/any/recibir-datos-distintos",
        "title": "Guardar texto y números mediante any",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvalores := []any{\"Café\", 4}\n\tfor _, valor := range valores {\n\t\tfmt.Printf(\"%T %v\\n\", valor, valor)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Imprime el tipo dinámico de una etiqueta y de una cantidad.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "string Café\nint 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "string Café\nint 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/nil-tipado",
    "remember": "Para devolver ausencia como valor de interfaz, devuelve el literal `nil` directamente.",
    "note": "Esto también se aplica a `error` cuando su tipo dinámico es un puntero.",
    "related": [
      "lenguajes/go/interfaces/valor-dinamico",
      "lenguajes/go/errores/error"
    ],
    "reference": "https://go.dev/ref/spec#Variables",
    "examples": [
      {
        "id": "go/interfaces/nil-tipado/detectar-nil-tipado",
        "title": "Distinguir interfaz nil de puntero nil",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tStock int\n}\n\nfunc main() {\n\tvar producto *Producto\n\tvar dato any = producto\n\tpuntero, coincide := dato.(*Producto)\n\tfmt.Println(dato == nil, coincide, puntero == nil)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba la interfaz, extrae su puntero con una assertion y verifica el valor extraído.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false true true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false true true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/type-assertion",
    "remember": "Usa `dato, ok := v.(T)` cuando el tipo pueda variar. Si la comprobación falla, recibes el valor cero de `T` y `false`.",
    "note": "La forma de un solo resultado provoca un panic cuando el tipo no coincide.",
    "related": [
      "lenguajes/go/interfaces/type-switch",
      "lenguajes/go/errores/panic"
    ],
    "reference": "https://go.dev/ref/spec#Type_assertions",
    "examples": [
      {
        "id": "go/interfaces/type-assertion/provocar-assertion-incorrecta",
        "title": "Provocar un panic por una assertion incorrecta",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar dato any = 4\n\tfmt.Println(dato.(string))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Guarda un entero en any y prueba la forma de un resultado con string.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "interface conversion: interface {} is int, not string"
        },
        "textOutput": "interface conversion: interface {} is int, not string",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/interfaces/type-assertion/comprobar-con-comma-ok",
        "title": "Comprobar una assertion con dos resultados",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor _, dato := range []any{\"Café\", 4} {\n\t\tetiqueta, ok := dato.(string)\n\t\tfmt.Printf(\"%q %t\\n\", etiqueta, ok)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Intenta obtener string de una etiqueta y de un entero, y muestra el booleano de cada comprobación.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "\"Café\" true\n\"\" false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "\"Café\" true\n\"\" false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/type-switch",
    "remember": "En una rama con un único tipo concreto, puedes operar con la variable de esa rama como un valor de ese tipo.",
    "note": "Con varios tipos en el mismo caso, la variable conserva el tipo de interfaz del switch.",
    "related": [
      "lenguajes/go/interfaces/type-assertion"
    ],
    "reference": "https://go.dev/ref/spec#Type_switches",
    "examples": [
      {
        "id": "go/interfaces/type-switch/clasificar-datos",
        "title": "Clasificar datos de inventario por tipo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc imprimir(valor any) {\n\tswitch dato := valor.(type) {\n\tcase string:\n\t\tfmt.Println(\"etiqueta\", dato)\n\tcase int:\n\t\tfmt.Println(\"unidades\", dato)\n\tcase nil:\n\t\tfmt.Println(\"sin dato\")\n\tdefault:\n\t\tfmt.Println(\"otro\")\n\t}\n}\nfunc main() {\n\tfor _, valor := range []any{\"Café\", 4, nil, false} {\n\t\timprimir(valor)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Distingue texto, enteros, nil y otros tipos al recorrer una lista heterogénea.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "etiqueta Café\nunidades 4\nsin dato\notro\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "etiqueta Café\nunidades 4\nsin dato\notro\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/composicion",
    "remember": "Combina interfaces cuando quien recibe el valor necesita usar ambos conjuntos de operaciones.",
    "note": "Los métodos con el mismo nombre provenientes de interfaces embebidas deben tener firmas idénticas.",
    "related": [
      "lenguajes/go/interfaces/reader-writer"
    ],
    "reference": "https://go.dev/ref/spec#Embedded_interfaces",
    "examples": [
      {
        "id": "go/interfaces/composicion/combinar-lectura-y-reposicion",
        "title": "Combinar consulta y modificación",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Medible interface {\n\tUnidades() int\n}\ntype Reponedor interface {\n\tReponer(int)\n}\ntype Inventario interface {\n\tMedible\n\tReponedor\n}\ntype Producto struct {\n\tStock int\n}\n\nfunc (p *Producto) Unidades() int       { return p.Stock }\nfunc (p *Producto) Reponer(ingreso int) { p.Stock += ingreso }\nfunc main() {\n\tvar inventario Inventario = &Producto{Stock: 4}\n\tantes := inventario.Unidades()\n\tinventario.Reponer(3)\n\tfmt.Println(antes, inventario.Unidades())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Recibe un inventario que ofrece un método de consulta y otro de reposición.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/reader-writer",
    "remember": "Procesa los bytes devueltos por `Read` cuando `n > 0` antes de actuar sobre el error.",
    "note": "`io.Copy(destino, origen)` transfiere datos hasta encontrar EOF u otro error.",
    "related": [
      "lenguajes/go/interfaces/composicion",
      "lenguajes/go/errores/error"
    ],
    "reference": "https://go.dev/pkg/io/#Reader",
    "examples": [
      {
        "id": "go/interfaces/reader-writer/transferir-etiqueta",
        "title": "Copiar una etiqueta entre un Reader y un Writer",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar destino bytes.Buffer\n\tvar entrada io.Reader = strings.NewReader(\"Café\")\n\tn, err := io.Copy(&destino, entrada)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(n, destino.String())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa un lector de cadenas y un búfer para observar la cuenta de bytes y el texto transferido.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/stringer",
    "remember": "Construye el texto a partir de los campos. Pasar el mismo receptor a un formato que vuelve a llamar `String` podría producir recursión.",
    "related": [
      "lenguajes/go/interfaces/satisfaccion",
      "lenguajes/go/metodos/receptor"
    ],
    "reference": "https://go.dev/pkg/fmt/#Stringer",
    "examples": [
      {
        "id": "go/interfaces/stringer/formatear-producto",
        "title": "Controlar cómo se imprime un producto",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\nfunc (p Producto) String() string {\n\treturn fmt.Sprintf(\"%s (%d)\", p.Nombre, p.Stock)\n}\nfunc main() {\n\tfmt.Println(Producto{Nombre: \"Café\", Stock: 4})\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Implementa String para combinar el nombre del producto y su cantidad.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café (4)\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café (4)\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/interfaces/inyeccion",
    "remember": "Recibe un escritor si tu función debe producir texto para varios destinos.",
    "note": "Un búfer permite probar el texto sin depender de archivos ni de una terminal.",
    "related": [
      "lenguajes/go/interfaces/reader-writer",
      "lenguajes/go/funciones/func"
    ],
    "reference": "https://go.dev/ref/spec#Interface_types",
    "examples": [
      {
        "id": "go/interfaces/inyeccion/intercambiar-escritores",
        "title": "Capturar un informe en un búfer",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n)\n\nfunc informe(destino io.Writer, producto string, cantidad int) error {\n\t_, err := fmt.Fprintf(destino, \"Stock de %s: %d\\n\", producto, cantidad)\n\treturn err\n}\nfunc main() {\n\tvar captura bytes.Buffer\n\tif err := informe(&captura, \"Café\", 4); err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Print(captura.String())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Entrega una implementación de io.Writer y comprueba su contenido después de escribir.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Stock de Café: 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Stock de Café: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
