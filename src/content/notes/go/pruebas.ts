// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/pruebas/definicion",
    "remember": "Incluye qué resultado esperas y compara el valor observado.",
    "note": "Los comandos del ejemplo prueban Total y después muestran el resultado de ejecutar el programa.",
    "related": [
      "lenguajes/go/pruebas/testing",
      "lenguajes/go/pruebas/go-test"
    ],
    "reference": "https://go.dev/pkg/testing/",
    "examples": [
      {
        "id": "go/pruebas/definicion/verificar-total",
        "title": "Verificar el total antes de ejecutar el ejemplo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test ./...\ngo run .",
        "instructions": "Ejecuta una prueba que comprueba las unidades y luego usa la misma función desde main.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-basicas\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestTotal(t *testing.T) {\n\tif obtenido := Total([]int{4, 0, 7, 4, 1}); obtenido != 16 {\n\t\tt.Fatalf(\"Total() = %d, esperado 16\", obtenido)\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/definicion/verificar-total.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/testing",
    "remember": "Usa `t.Fatalf` para detener la prueba y mostrar valores que ayuden a explicar el fallo.",
    "note": "Los archivos `_test.go` se compilan durante `go test` y quedan fuera del ejecutable normal.",
    "related": [
      "lenguajes/go/pruebas/definicion",
      "lenguajes/go/pruebas/subtests"
    ],
    "reference": "https://go.dev/pkg/testing/",
    "examples": [
      {
        "id": "go/pruebas/testing/comprobar-vacio",
        "title": "Comprobar el caso vacío con testing.T",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -run '^TestVacio$'\ngo run .",
        "instructions": "Ejecuta solo la prueba del slice vacío y después el programa de ejemplo.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/comprobar-vacio\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestVacio(t *testing.T) {\n\tif obtenido := Total(nil); obtenido != 0 {\n\t\tt.Fatalf(\"Total(nil) = %d, esperado 0\", obtenido)\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/testing/comprobar-vacio.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/table-driven",
    "remember": "Incluye casos representativos en la tabla y usa la misma comparación para cada fila.",
    "note": "Los nombres de fila dan contexto al error que imprime la prueba.",
    "related": [
      "lenguajes/go/pruebas/subtests",
      "lenguajes/go/paquetes-modulos/internal-cmd"
    ],
    "reference": "https://go.dev/wiki/TableDrivenTests",
    "examples": [
      {
        "id": "go/pruebas/table-driven/recorrer-casos",
        "title": "Probar tres casos de inventario",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -run '^TestTotalTabla$'\ngo run .",
        "instructions": "Comprueba la semilla, el caso vacío y un único producto.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-tabla\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestTotalTabla(t *testing.T) {\n\tcasos := []struct {\n\t\tnombre   string\n\t\tentradas []int\n\t\tesperado int\n\t}{\n\t\t{\"semilla\", []int{4, 0, 7, 4, 1}, 16},\n\t\t{\"vacio\", nil, 0},\n\t\t{\"unico\", []int{4}, 4},\n\t}\n\tfor _, caso := range casos {\n\t\tif obtenido := Total(caso.entradas); obtenido != caso.esperado {\n\t\t\tt.Errorf(\"%s: total = %d, esperado %d\", caso.nombre, obtenido, caso.esperado)\n\t\t}\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/table-driven/recorrer-casos.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/subtests",
    "remember": "Usa `-run` con los componentes del nombre separados por `/` para elegir una subprueba.",
    "note": "La función exterior se ejecuta al buscar la subprueba que coincide con el filtro.",
    "related": [
      "lenguajes/go/pruebas/table-driven"
    ],
    "reference": "https://go.dev/blog/subtests",
    "examples": [
      {
        "id": "go/pruebas/subtests/filtrar-subprueba",
        "title": "Ejecutar una sola subprueba de la tabla",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -v -run '^TestTotal$/^semilla$'\ngo run .",
        "instructions": "Filtra el caso semilla y consulta su nombre en la salida detallada de go test.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-subtests\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestTotal(t *testing.T) {\n\tcasos := []struct {\n\t\tnombre   string\n\t\tentradas []int\n\t\tesperado int\n\t}{\n\t\t{\"semilla\", []int{4, 0, 7, 4, 1}, 16},\n\t\t{\"vacio\", nil, 0},\n\t}\n\tfor _, caso := range casos {\n\t\tt.Run(caso.nombre, func(t *testing.T) {\n\t\t\tif obtenido := Total(caso.entradas); obtenido != caso.esperado {\n\t\t\t\tt.Fatalf(\"Total() = %d, esperado %d\", obtenido, caso.esperado)\n\t\t\t}\n\t\t})\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/subtests/filtrar-subprueba.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/examples",
    "remember": "Usa resultados deterministas para que el ejemplo se pueda comprobar en cada ejecución.",
    "note": "El comentario `Output` contiene las líneas exactas que debe imprimir el ejemplo.",
    "related": [
      "lenguajes/go/pruebas/testing",
      "lenguajes/go/pruebas/go-doc"
    ],
    "reference": "https://go.dev/blog/examples",
    "examples": [
      {
        "id": "go/pruebas/examples/documentar-total",
        "title": "Ejecutar un Example con salida comprobada",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -run '^ExampleTotal$'\ngo run .",
        "instructions": "Verifica que ExampleTotal imprime 11 y después ejecuta el programa con su conjunto de cinco cantidades.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-ejemplos\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"fmt\"\n\nfunc ExampleTotal() {\n\tfmt.Println(Total([]int{4, 7}))\n\t// Output:\n\t// 11\n}"
          }
        ],
        "archive": "proyectos/pruebas/examples/documentar-total.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/go-test",
    "remember": "Guarda un perfil con `-coverprofile` y usa `go tool cover -func` para inspeccionar la cobertura por función.",
    "note": "Una función cubierta aún necesita casos que comprueben sus resultados.",
    "related": [
      "lenguajes/go/pruebas/testing",
      "lenguajes/go/pruebas/table-driven"
    ],
    "reference": "https://go.dev/pkg/cmd/go/#hdr-Test_packages",
    "examples": [
      {
        "id": "go/pruebas/go-test/consultar-cobertura",
        "title": "Medir la cobertura de la función Total",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -coverprofile cobertura.out ./...\ngo tool cover -func cobertura.out\ngo run .",
        "instructions": "Genera un perfil, inspecciona las funciones y comprueba la ejecución de Total.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-cobertura\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc TestTotal(t *testing.T) {\n\tif obtenido := Total([]int{4, 7}); obtenido != 11 {\n\t\tt.Fatalf(\"Total() = %d, esperado 11\", obtenido)\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/go-test/consultar-cobertura.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/benchmarks",
    "remember": "Usa `b.Loop()` para repetir el trabajo medido y deja la preparación de datos antes del bucle.",
    "note": "Los tiempos dependen del entorno. El ejemplo usa una iteración para comprobar el recorrido del benchmark.",
    "related": [
      "lenguajes/go/pruebas/depuracion-perfilado"
    ],
    "reference": "https://go.dev/pkg/testing/#hdr-Benchmarks",
    "examples": [
      {
        "id": "go/pruebas/benchmarks/medir-total",
        "title": "Ejecutar el benchmark de Total",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -run '^$' -bench '^BenchmarkTotal$' -benchtime=1x\ngo run .",
        "instructions": "Mide una iteración de la suma de existencias y prueba la salida funcional por separado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-benchmark\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc BenchmarkTotal(b *testing.B) {\n\tstock := []int{4, 0, 7, 4, 1}\n\tfor b.Loop() {\n\t\tTotal(stock)\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/benchmarks/medir-total.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/fuzzing",
    "remember": "Usa `f.Add` para incluir casos importantes y un límite de iteraciones o tiempo para controlar la corrida.",
    "note": "En el ejemplo, cualquier par de bytes suma dentro del rango de un int. La propiedad compara Total con la suma explícita.",
    "related": [
      "lenguajes/go/pruebas/testing"
    ],
    "reference": "https://go.dev/doc/security/fuzz/",
    "examples": [
      {
        "id": "go/pruebas/fuzzing/explorar-sumas",
        "title": "Explorar una propiedad de suma con un corpus pequeño",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -run '^FuzzTotal$'\ngo test -run '^$' -fuzz '^FuzzTotal$' -fuzztime=10x -parallel=1\ngo run .",
        "instructions": "Comprueba las semillas y ejecuta una exploración acotada a diez iteraciones.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-fuzz\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc FuzzTotal(f *testing.F) {\n\tf.Add(byte(4), byte(7))\n\tf.Add(byte(0), byte(0))\n\tf.Fuzz(func(t *testing.T, a, b byte) {\n\t\tesperado := int(a) + int(b)\n\t\tif obtenido := Total([]int{int(a), int(b)}); obtenido != esperado {\n\t\t\tt.Fatalf(\"Total() = %d, esperado %d\", obtenido, esperado)\n\t\t}\n\t})\n}"
          }
        ],
        "archive": "proyectos/pruebas/fuzzing/explorar-sumas.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/vet",
    "remember": "Ejecuta `go vet ./...` y sigue usando pruebas para comprobar el comportamiento.",
    "note": "El comando termina con código cero cuando las comprobaciones seleccionadas pasan.",
    "related": [
      "lenguajes/go/pruebas/go-test"
    ],
    "reference": "https://go.dev/pkg/cmd/vet/",
    "examples": [
      {
        "id": "go/pruebas/vet/cotejar-formato",
        "title": "Analizar las llamadas de formato con go vet",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"%d unidades\\n\", 16)\n}",
        "filename": "main.go",
        "commands": "go vet ./...\ngo run .",
        "instructions": "Comprueba el paquete con vet y ejecuta el programa para leer la salida.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16 unidades\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-vet\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/pruebas/vet/cotejar-formato.zip",
        "textOutput": "16 unidades\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/go-doc",
    "remember": "Escribe un comentario inmediatamente antes de la declaración exportada y empieza por el nombre del símbolo.",
    "note": "El comentario puede describir el resultado y los casos de entrada relevantes.",
    "related": [
      "lenguajes/go/pruebas/examples",
      "lenguajes/go/paquetes-modulos/exportacion"
    ],
    "reference": "https://go.dev/pkg/cmd/go/#hdr-Show_documentation_for_package_or_symbol",
    "examples": [
      {
        "id": "go/pruebas/go-doc/consultar-simbolo",
        "title": "Consultar la firma de una función local",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go doc Total\ngo run .",
        "instructions": "Obtén la firma y el comentario de Total y ejecuta el programa.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-documentacion\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/pruebas/go-doc/consultar-simbolo.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/pruebas/depuracion-perfilado",
    "remember": "Guarda un perfil durante una carga de trabajo representativa. Usa `go tool pprof -top` para inspeccionarlo desde la terminal.",
    "note": "Delve es un depurador para Go. El ejercicio usa el perfilador incluido con Go y se puede ejecutar desde la terminal.",
    "related": [
      "lenguajes/go/pruebas/benchmarks"
    ],
    "reference": "https://go.dev/doc/diagnostics",
    "examples": [
      {
        "id": "go/pruebas/depuracion-perfilado/analizar-perfil-cpu",
        "title": "Generar y abrir un perfil de CPU",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\n// Total suma las unidades de inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, unidades := range stock {\n\t\ttotal += unidades\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "main.go",
        "commands": "go test -run '^$' -bench '^BenchmarkTotal$' -benchtime=100ms -cpuprofile perfil.out\ngo tool pprof -top perfil.out\ngo run .",
        "instructions": "Ejecuta un benchmark breve, guarda perfil.out y consulta su resumen.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run. Las muestras y los tiempos pueden variar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/pruebas-perfil\n\ngo 1.27.0"
          },
          {
            "path": "stock_test.go",
            "language": "go",
            "code": "package main\n\nimport \"testing\"\n\nfunc BenchmarkTotal(b *testing.B) {\n\tstock := make([]int, 8192)\n\tfor i := range stock {\n\t\tstock[i] = i % 17\n\t}\n\tfor b.Loop() {\n\t\tTotal(stock)\n\t}\n}"
          }
        ],
        "archive": "proyectos/pruebas/depuracion-perfilado/analizar-perfil-cpu.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
