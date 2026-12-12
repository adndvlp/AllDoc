// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/fundamentos/definicion",
    "remember": "El paquete `fmt` permite imprimir texto y valores. `go run main.go` compila y ejecuta el archivo.",
    "reference": "https://go.dev/ref/spec#Program_execution",
    "examples": [
      {
        "id": "go/fundamentos/definicion/mostrar-mensaje",
        "title": "Mostrar un mensaje de inventario",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Inventario listo\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Ejecuta un programa con un único punto de entrada y un mensaje en la terminal.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario listo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Inventario listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/instalacion",
    "remember": "`go version` muestra la versión de la herramienta, el sistema operativo y la arquitectura.",
    "note": "El ejemplo imprime la versión usada para compilarlo. La salida de referencia corresponde a Go 1.27.4.",
    "related": [
      "lenguajes/go/fundamentos/run-build"
    ],
    "reference": "https://go.dev/doc/install",
    "examples": [
      {
        "id": "go/fundamentos/instalacion/comprobar-version",
        "title": "Comprobar la versión del compilador",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n)\n\nfunc main() {\n\tfmt.Println(runtime.Version())\n}",
        "filename": "main.go",
        "commands": "go version\ngo run main.go",
        "instructions": "Consulta la versión de la terminal y comprueba la versión usada para construir el programa.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "go1.27.4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "go1.27.4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/programa-main",
    "remember": "La función `main` carece de parámetros y de valores de retorno.",
    "related": [
      "lenguajes/go/fundamentos/import"
    ],
    "reference": "https://go.dev/ref/spec#Program_execution",
    "examples": [
      {
        "id": "go/fundamentos/programa-main/iniciar-inventario",
        "title": "Iniciar un programa desde main",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc mostrarInicio() {\n\tfmt.Println(\"Abriendo inventario\")\n}\n\nfunc main() {\n\tmostrarInicio()\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara una función auxiliar y llámala desde el punto de entrada.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Abriendo inventario\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Abriendo inventario\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/comentarios-identificadores",
    "remember": "Go distingue mayúsculas de minúsculas. Para exportar una función o variable de paquete, empieza su nombre con una letra mayúscula.",
    "note": "Los identificadores admiten letras Unicode. El primer `*/` termina el comentario de bloque.",
    "reference": "https://go.dev/ref/spec#Comments",
    "examples": [
      {
        "id": "go/fundamentos/comentarios-identificadores/documentar-cantidad",
        "title": "Explicar qué representa una cantidad",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Cantidades registradas en el último conteo.\n\tcajas1 := 4\n\tfmt.Println(cajas1)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Añade un comentario a una variable y usa su identificador al imprimir.",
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
    "id": "lenguajes/go/fundamentos/import",
    "remember": "Go rechaza las importaciones sin uso. Agrupa varios imports entre paréntesis.",
    "reference": "https://go.dev/ref/spec#Import_declarations",
    "examples": [
      {
        "id": "go/fundamentos/import/importar-fmt",
        "title": "Usar una función de un paquete importado",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Café\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Importa fmt y muestra el nombre de un producto con Println.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/salida-fmt",
    "remember": "Usa `\\n` en el formato cuando necesites que `Printf` termine la línea.",
    "related": [
      "lenguajes/go/fundamentos/import"
    ],
    "reference": "https://go.dev/doc/effective_go#printing",
    "examples": [
      {
        "id": "go/fundamentos/salida-fmt/imprimir-existencias",
        "title": "Mostrar producto, cantidad y precio",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Print(\"Producto: \")\n\tfmt.Println(\"Café\", 4)\n\tfmt.Printf(\"Precio: %.2f\\n\", 25.5)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Imprime una etiqueta sin salto, termina esa línea y da formato a una segunda línea.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Producto: Café 4\nPrecio: 25.50\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Producto: Café 4\nPrecio: 25.50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/run-build",
    "remember": "Con `go build main.go`, el archivo es `main` en Linux y macOS y `main.exe` en Windows.",
    "note": "La salida esperada corresponde a `go run`. La compilación correcta con `go build` no imprime una salida.",
    "reference": "https://go.dev/cmd/go/",
    "examples": [
      {
        "id": "go/fundamentos/run-build/compilar-inventario",
        "title": "Ejecutar y producir un binario",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Control de existencias\")\n}",
        "filename": "main.go",
        "commands": "go run main.go\ngo build main.go",
        "instructions": "Observa la salida del programa y compila el mismo archivo como ejecutable.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Control de existencias\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Control de existencias\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/formato",
    "remember": "`gofmt -l main.go` lista el archivo si su formato necesita cambios. `go fmt main.go` puede escribir los cambios.",
    "note": "El archivo de muestra ya tiene el formato de Go. Puedes desalinear una línea para ver el nombre del archivo en la lista.",
    "reference": "https://go.dev/cmd/gofmt/",
    "examples": [
      {
        "id": "go/fundamentos/formato/revisar-formato",
        "title": "Comprobar y ejecutar un archivo formateado",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Formato listo\")\n}",
        "filename": "main.go",
        "commands": "gofmt -l main.go\ngo fmt main.go\ngo run main.go",
        "instructions": "Revisa el formato y ejecuta el programa. Los primeros dos comandos quedan en silencio para este archivo.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Formato listo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Formato listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/fundamentos/diagnosticos",
    "remember": "Empieza por el primer diagnóstico. Usa o elimina la variable local que lo provoca.",
    "related": [
      "lenguajes/go/variables-constantes/declaracion-corta"
    ],
    "reference": "https://go.dev/doc/effective_go#blank_unused",
    "examples": [
      {
        "id": "go/fundamentos/diagnosticos/declarar-sin-usar",
        "title": "Provocar el error de una variable sin uso",
        "language": "go",
        "code": "package main\n\nfunc main() {\n\texistencias := 4\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Lee la línea del nombre señalado por el compilador.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 4,
          "fragment": "declared and not used: existencias"
        },
        "textOutput": "declared and not used: existencias",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/fundamentos/diagnosticos/usar-variable",
        "title": "Corregir el ejemplo usando la variable",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := 4\n\tfmt.Println(existencias)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Imprime la variable local para que el programa compile.",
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
  }
];
