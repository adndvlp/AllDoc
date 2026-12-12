// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/paquetes-modulos/definicion",
    "remember": "Ejecuta los comandos del proyecto desde el directorio donde está su `go.mod`.",
    "note": "En un ejecutable, la función `main` pertenece al paquete `main`.",
    "related": [
      "lenguajes/go/paquetes-modulos/paquetes",
      "lenguajes/go/paquetes-modulos/mod-init"
    ],
    "reference": "https://go.dev/ref/mod",
    "examples": [
      {
        "id": "go/paquetes-modulos/definicion/abrir-modulo",
        "title": "Ejecutar el paquete raíz de un módulo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Módulo listo\")\n}",
        "filename": "main.go",
        "commands": "go run .",
        "instructions": "Ejecuta el paquete del directorio actual y comprueba que Go encuentra su manifiesto.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Módulo listo\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/primer-modulo\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/definicion/abrir-modulo.zip",
        "textOutput": "Módulo listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/paquetes",
    "remember": "Usa `go run .` para ejecutar el paquete completo en un módulo.",
    "note": "Los archivos con restricciones de compilación se eligen según el destino y las etiquetas activas.",
    "related": [
      "lenguajes/go/paquetes-modulos/build-tags",
      "lenguajes/go/paquetes-modulos/definicion"
    ],
    "reference": "https://go.dev/ref/spec#Packages",
    "examples": [
      {
        "id": "go/paquetes-modulos/paquetes/compartir-funcion",
        "title": "Compartir una función entre dos archivos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Inventario:\", sumar(4, 7))\n}",
        "filename": "main.go",
        "commands": "go run .",
        "instructions": "Define el cálculo en un archivo y úsalo en main desde el mismo paquete.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario: 11\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "stock.go",
            "language": "go",
            "code": "package main\n\nfunc sumar(a, b int) int {\n\treturn a + b\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/dos-archivos\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/paquetes/compartir-funcion.zip",
        "textOutput": "Inventario: 11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/exportacion",
    "remember": "Importa el paquete y antepone su nombre al identificador exportado para usarlo.",
    "note": "Los identificadores no exportados son accesibles desde los archivos del mismo paquete.",
    "related": [
      "lenguajes/go/paquetes-modulos/paquetes",
      "lenguajes/go/paquetes-modulos/internal-cmd"
    ],
    "reference": "https://go.dev/ref/spec#Exported_identifiers",
    "examples": [
      {
        "id": "go/paquetes-modulos/exportacion/usar-funcion-exportada",
        "title": "Consumir una función de otro paquete",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/exportacion/rotulo\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(rotulo.Formar(\"Café\"))\n}",
        "filename": "main.go",
        "commands": "go run .",
        "instructions": "Llama a una función exportada que usa internamente un detalle privado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Producto: Café\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "rotulo/rotulo.go",
            "language": "go",
            "code": "package rotulo\n\nconst prefijo = \"Producto: \"\n\nfunc Formar(nombre string) string {\n\treturn prefijo + nombre\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/exportacion\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/exportacion/usar-funcion-exportada.zip",
        "textOutput": "Producto: Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/imports-variantes",
    "remember": "Usa un alias para resolver colisiones y deja visible el paquete de origen al llamar a sus funciones.",
    "note": "Una importación con `_` es útil cuando el paquete documenta un registro por inicialización.",
    "related": [
      "lenguajes/go/paquetes-modulos/init",
      "lenguajes/go/fundamentos/import"
    ],
    "reference": "https://go.dev/ref/spec#Import_declarations",
    "examples": [
      {
        "id": "go/paquetes-modulos/imports-variantes/registrar-por-importacion",
        "title": "Importar un registro y usar un alias de paquete",
        "language": "go",
        "code": "package main\n\nimport (\n\t_ \"example.com/alldoc/importaciones/registro\"\n\tsalida \"fmt\"\n)\n\nfunc main() {\n\tsalida.Println(\"Café\")\n}",
        "filename": "main.go",
        "commands": "go run .",
        "instructions": "Carga un paquete por su efecto de inicialización y usa un alias local de fmt.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Registro cargado\nCafé\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "registro/registro.go",
            "language": "go",
            "code": "package registro\n\nimport \"fmt\"\n\nfunc init() {\n\tfmt.Println(\"Registro cargado\")\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/importaciones\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/imports-variantes/registrar-por-importacion.zip",
        "textOutput": "Registro cargado\nCafé\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/init",
    "remember": "Coloca en `init` la preparación de un paquete que deba completarse antes de llamar a sus funciones.",
    "note": "El compilador resuelve las dependencias entre las declaraciones para inicializar las variables.",
    "related": [
      "lenguajes/go/paquetes-modulos/imports-variantes"
    ],
    "reference": "https://go.dev/ref/spec#Package_initialization",
    "examples": [
      {
        "id": "go/paquetes-modulos/init/observar-inicializacion",
        "title": "Observar variables de paquete, init y main",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nvar stock = cargar()\n\nfunc cargar() int {\n\tfmt.Println(\"variable\")\n\treturn 4\n}\nfunc init() {\n\tfmt.Println(\"init\")\n}\nfunc main() {\n\tfmt.Println(\"main\", stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Registra las tres etapas en stdout para ver en qué orden ocurren.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "variable\ninit\nmain 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "variable\ninit\nmain 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/ciclos",
    "remember": "Para romper un ciclo, cambia la dirección de una dependencia o mueve el contrato común a un paquete independiente.",
    "note": "El diagnóstico describe una cadena de importaciones que permite ubicar el ciclo.",
    "related": [
      "lenguajes/go/paquetes-modulos/paquetes"
    ],
    "reference": "https://go.dev/ref/spec#Import_declarations",
    "examples": [
      {
        "id": "go/paquetes-modulos/ciclos/reproducir-ciclo",
        "title": "Reproducir un ciclo entre paquetes",
        "language": "go",
        "code": "package main\n\nimport \"example.com/alldoc/ciclo/entrada\"\n\nfunc main() {\n\t_ = entrada.Leer()\n}",
        "filename": "main.go",
        "commands": "go build .",
        "instructions": "Intenta compilar un proyecto donde entrada importa stock y stock vuelve a importar entrada.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "compilacion",
          "fragment": "import cycle not allowed"
        },
        "sourceFiles": [
          {
            "path": "entrada/entrada.go",
            "language": "go",
            "code": "package entrada\n\nimport \"example.com/alldoc/ciclo/stock\"\n\nfunc Leer() int { return stock.Disponible() }"
          },
          {
            "path": "stock/stock.go",
            "language": "go",
            "code": "package stock\n\nimport \"example.com/alldoc/ciclo/entrada\"\n\nfunc Disponible() int { return entrada.Leer() }"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/ciclo\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/ciclos/reproducir-ciclo.zip",
        "textOutput": "import cycle not allowed",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/paquetes-modulos/ciclos/romper-ciclo",
        "title": "Romper el ciclo con una dependencia en un solo sentido",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/sin-ciclo/entrada\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(entrada.Leer())\n}",
        "filename": "main.go",
        "commands": "go run .",
        "instructions": "El paquete stock ofrece el valor base y entrada lo usa sin crear un camino de vuelta.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "entrada/entrada.go",
            "language": "go",
            "code": "package entrada\n\nimport \"example.com/alldoc/sin-ciclo/stock\"\n\nfunc Leer() int { return stock.Disponible() }"
          },
          {
            "path": "stock/stock.go",
            "language": "go",
            "code": "package stock\n\nfunc Disponible() int { return 4 }"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/sin-ciclo\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/ciclos/romper-ciclo.zip",
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/mod-init",
    "remember": "Usa una carpeta vacía y una ruta de módulo estable. El comando escribe la versión de Go en el manifiesto.",
    "note": "La versión declarada en `go.mod` informa qué lenguaje usa el módulo.",
    "related": [
      "lenguajes/go/paquetes-modulos/definicion",
      "lenguajes/go/paquetes-modulos/mod-tidy"
    ],
    "reference": "https://go.dev/ref/mod#go-mod-init",
    "examples": [
      {
        "id": "go/paquetes-modulos/mod-init/inicializar-modulo",
        "title": "Inicializar un módulo y ejecutar su paquete",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Módulo inicializado\")\n}",
        "filename": "main.go",
        "commands": "go mod init example.com/alldoc/primero\ngo run .",
        "instructions": "Guarda main.go en una carpeta sin go.mod, inicializa el módulo y ejecútalo.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Módulo inicializado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Módulo inicializado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/mod-tidy",
    "remember": "Conserva `go.mod` y `go.sum` en el repositorio para reproducir y verificar dependencias.",
    "note": "El ZIP trae un proxy de archivos con una dependencia didáctica en `v1.0.0`. La descarga desde ese proxy verifica los hashes ya fijados en `go.sum`.",
    "related": [
      "lenguajes/go/paquetes-modulos/go-get",
      "lenguajes/go/paquetes-modulos/replace-vendor"
    ],
    "reference": "https://go.dev/ref/mod#go-mod-tidy",
    "examples": [
      {
        "id": "go/paquetes-modulos/mod-tidy/verificar-dependencia",
        "title": "Descargar una versión fijada y verificar su contenido",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/etiqueta\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(etiqueta.Formar(\"Café\"))\n}",
        "filename": "main.go",
        "commands": "unzip -oq dependencias.zip\nGOPROXY=\"file://$PWD/proxy\" GOSUMDB=off go mod download example.com/alldoc/etiqueta\ngo mod tidy\ngo mod verify\ngo run .",
        "instructions": "Descomprime el proxy de ejemplo, descarga la dependencia, ajusta el manifiesto y ejecuta el programa.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Terminal POSIX con unzip. El proxy local incluido se usa solo en el comando de descarga. La salida indicada corresponde a go run.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Producto: Café\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/catalogo\n\ngo 1.27.0\n\nrequire example.com/alldoc/etiqueta v1.0.0"
          },
          {
            "path": "go.sum",
            "language": "text",
            "code": "example.com/alldoc/etiqueta v1.0.0 h1://Kw8lngnZnMfpQgDNuCJx9G5AMAnHB7YS2lPzSuKuQ=\nexample.com/alldoc/etiqueta v1.0.0/go.mod h1:Kh67kmKnS9tym+hVVG/apWZQ0LbcY2tEO7TfBnAlZqA="
          }
        ],
        "archive": "proyectos/paquetes-modulos/mod-tidy/verificar-dependencia.zip",
        "inputFiles": [
          "dependencias.zip"
        ],
        "textOutput": "Producto: Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/go-get",
    "remember": "Escribe una etiqueta de versión explícita para que la selección se pueda reproducir.",
    "note": "El proxy local de este ejercicio contiene `example.com/alldoc/etiqueta@v1.0.0`. Examina el requisito añadido en `go.mod` después del comando.",
    "related": [
      "lenguajes/go/paquetes-modulos/mod-tidy",
      "lenguajes/go/paquetes-modulos/go-install"
    ],
    "reference": "https://go.dev/ref/mod#go-get",
    "examples": [
      {
        "id": "go/paquetes-modulos/go-get/agregar-version",
        "title": "Añadir una versión explícita a go.mod",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/etiqueta\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(etiqueta.Formar(\"Pan\"))\n}",
        "filename": "main.go",
        "commands": "unzip -oq dependencias.zip\nGOPROXY=\"file://$PWD/proxy\" GOSUMDB=off go get example.com/alldoc/etiqueta@v1.0.0\ngo run .",
        "instructions": "Parte de un go.mod sin requisitos, añade la versión indicada y ejecuta el programa.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Terminal POSIX con unzip. Usa la copia inicial del proyecto para observar el cambio del manifiesto.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Producto: Pan\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/consumir-etiqueta\n\ngo 1.27.0"
          },
          {
            "path": "go.sum",
            "language": "text",
            "code": "example.com/alldoc/etiqueta v1.0.0 h1://Kw8lngnZnMfpQgDNuCJx9G5AMAnHB7YS2lPzSuKuQ=\nexample.com/alldoc/etiqueta v1.0.0/go.mod h1:Kh67kmKnS9tym+hVVG/apWZQ0LbcY2tEO7TfBnAlZqA="
          }
        ],
        "archive": "proyectos/paquetes-modulos/go-get/agregar-version.zip",
        "inputFiles": [
          "dependencias.zip"
        ],
        "textOutput": "Producto: Pan\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/go-install",
    "remember": "Usa `go install .` desde el directorio del comando del módulo actual. Para comandos externos, puedes fijar una versión en la ruta.",
    "note": "Si `GOBIN` está vacío, el binario normalmente se coloca en `GOPATH/bin`.",
    "related": [
      "lenguajes/go/paquetes-modulos/go-get",
      "lenguajes/go/paquetes-modulos/internal-cmd"
    ],
    "reference": "https://go.dev/ref/mod#go-install",
    "examples": [
      {
        "id": "go/paquetes-modulos/go-install/instalar-reporte",
        "title": "Instalar un comando del módulo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Reporte listo\")\n}",
        "filename": "main.go",
        "commands": "go install .\ngo run .",
        "instructions": "Instala el comando reporte y ejecuta el mismo paquete desde el directorio del proyecto.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a go run. Go también deja el ejecutable en el directorio de instalación.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Reporte listo\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/reporte\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/go-install/instalar-reporte.zip",
        "textOutput": "Reporte listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/internal-cmd",
    "remember": "Coloca la lógica en un paquete y llama a sus funciones desde un paquete `main` pequeño.",
    "note": "El ejemplo usa cinco cantidades de inventario y comprueba también el caso vacío mediante subpruebas de tabla.",
    "related": [
      "lenguajes/go/paquetes-modulos/paquetes",
      "lenguajes/go/pruebas/table-driven"
    ],
    "reference": "https://go.dev/doc/modules/layout",
    "examples": [
      {
        "id": "go/paquetes-modulos/internal-cmd/inventario-modular",
        "title": "Construir y probar el inventario modular",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/inventario/internal/inventario\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(inventario.Total([]int{4, 0, 7, 4, 1}))\n}",
        "filename": "cmd/inventario/main.go",
        "commands": "go fmt ./...\ngo test ./...\ngo vet ./...\ngo run ./cmd/inventario\ngo build ./cmd/inventario",
        "instructions": "Compila y verifica la lógica de un comando que suma 16 unidades de inventario.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Solo biblioteca estándar. La salida indicada corresponde a go run ./cmd/inventario.",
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
            "code": "module example.com/alldoc/inventario\n\ngo 1.27.0"
          },
          {
            "path": "internal/inventario/inventario.go",
            "language": "go",
            "code": "package inventario\n\n// Total suma las unidades de todas las posiciones del inventario.\nfunc Total(stock []int) int {\n\ttotal := 0\n\tfor _, cantidad := range stock {\n\t\ttotal += cantidad\n\t}\n\treturn total\n}"
          },
          {
            "path": "internal/inventario/inventario_test.go",
            "language": "go",
            "code": "package inventario\n\nimport \"testing\"\n\nfunc TestTotal(t *testing.T) {\n\tfor _, tc := range []struct {\n\t\tnombre   string\n\t\tstock    []int\n\t\tesperado int\n\t}{\n\t\t{\"semilla\", []int{4, 0, 7, 4, 1}, 16},\n\t\t{\"vacio\", nil, 0},\n\t} {\n\t\tt.Run(tc.nombre, func(t *testing.T) {\n\t\t\tif total := Total(tc.stock); total != tc.esperado {\n\t\t\t\tt.Fatalf(\"Total() = %d, esperado %d\", total, tc.esperado)\n\t\t\t}\n\t\t})\n\t}\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/internal-cmd/inventario-modular.zip",
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/replace-vendor",
    "remember": "Un reemplazo local apunta a un directorio con su propio `go.mod`. Conserva la directiva `require` del módulo utilizado.",
    "note": "`-mod=vendor` selecciona la copia de las dependencias generada en `vendor`.",
    "related": [
      "lenguajes/go/paquetes-modulos/go-work",
      "lenguajes/go/paquetes-modulos/mod-tidy"
    ],
    "reference": "https://go.dev/ref/mod#go-mod-vendor",
    "examples": [
      {
        "id": "go/paquetes-modulos/replace-vendor/generar-vendor",
        "title": "Crear vendor desde un reemplazo local",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/cantidades\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(cantidades.Sumar(4, 7))\n}",
        "filename": "main.go",
        "commands": "go mod vendor\ngo run -mod=vendor .",
        "instructions": "Reemplaza una dependencia por un módulo incluido en el proyecto, copia sus fuentes a vendor y ejecuta el programa.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/con-vendor\n\ngo 1.27.0\n\nrequire example.com/alldoc/cantidades v1.0.0\n\nreplace example.com/alldoc/cantidades => ./local"
          },
          {
            "path": "local/go.mod",
            "language": "text",
            "code": "module example.com/alldoc/cantidades\n\ngo 1.27.0"
          },
          {
            "path": "local/cantidades.go",
            "language": "go",
            "code": "package cantidades\n\nfunc Sumar(a, b int) int {\n\treturn a + b\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/replace-vendor/generar-vendor.zip",
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/go-work",
    "remember": "Ejecuta desde la raíz del workspace con la ruta del módulo, como `go run ./app`.",
    "note": "`go work sync` sincroniza versiones de dependencias con los módulos del workspace. En este ejercicio, `use` hace que la aplicación resuelva la biblioteca local de `lib`.",
    "related": [
      "lenguajes/go/paquetes-modulos/replace-vendor",
      "lenguajes/go/paquetes-modulos/definicion"
    ],
    "reference": "https://go.dev/doc/tutorial/workspaces",
    "examples": [
      {
        "id": "go/paquetes-modulos/go-work/ejecutar-dos-modulos",
        "title": "Ejecutar una aplicación con su biblioteca local",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/cantidades\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(cantidades.Sumar(4, 7))\n}",
        "filename": "app/main.go",
        "commands": "go work sync\ngo run ./app",
        "instructions": "Sincroniza un workspace con dos módulos y ejecuta la aplicación que consume la biblioteca.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.work",
            "language": "text",
            "code": "go 1.27.0\n\nuse (\n\t./app\n\t./lib\n)"
          },
          {
            "path": "app/go.mod",
            "language": "text",
            "code": "module example.com/alldoc/app\n\ngo 1.27.0"
          },
          {
            "path": "lib/go.mod",
            "language": "text",
            "code": "module example.com/alldoc/cantidades\n\ngo 1.27.0"
          },
          {
            "path": "lib/cantidades.go",
            "language": "go",
            "code": "package cantidades\n\nfunc Sumar(a, b int) int {\n\treturn a + b\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/go-work/ejecutar-dos-modulos.zip",
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/paquetes-modulos/build-tags",
    "remember": "Pon la restricción al principio del archivo y deja una línea en blanco antes de `package`.",
    "note": "Usa restricciones complementarias cuando dos archivos ofrecen la misma función para configuraciones diferentes.",
    "related": [
      "lenguajes/go/paquetes-modulos/paquetes"
    ],
    "reference": "https://go.dev/pkg/go/build/#hdr-Build_Constraints",
    "examples": [
      {
        "id": "go/paquetes-modulos/build-tags/elegir-configuracion",
        "title": "Elegir una implementación con una etiqueta",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(modo())\n}",
        "filename": "main.go",
        "commands": "go run .\ngo run -tags detallado .",
        "instructions": "Compara la salida de la configuración por defecto con la que activa la etiqueta detallado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. La salida indicada corresponde a la segunda ejecución. La primera imprime resumen.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "detallado\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "modo.go",
            "language": "go",
            "code": "//go:build !detallado\n\npackage main\n\nfunc modo() string {\n\treturn \"resumen\"\n}"
          },
          {
            "path": "modo_detallado.go",
            "language": "go",
            "code": "//go:build detallado\n\npackage main\n\nfunc modo() string {\n\treturn \"detallado\"\n}"
          },
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/variantes\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/paquetes-modulos/build-tags/elegir-configuracion.zip",
        "textOutput": "detallado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
