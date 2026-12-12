// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/arrays/definicion",
    "remember": "`[2]int` y `[3]int` son tipos distintos.",
    "related": [
      "lenguajes/go/slices/definicion"
    ],
    "reference": "https://go.dev/ref/spec#Array_types",
    "examples": [
      {
        "id": "go/arrays/definicion/guardar-turnos",
        "title": "Guardar cantidades de dos turnos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tturnos := [2]int{4, 7}\n\tfmt.Printf(\"%T %v\\n\", turnos, turnos)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara un array de dos enteros y consulta su tipo y contenido.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[2]int [4 7]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[2]int [4 7]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/arrays/declaracion",
    "remember": "Los elementos que no inicialices reciben el valor cero del tipo.",
    "related": [
      "lenguajes/go/arrays/indices"
    ],
    "reference": "https://go.dev/ref/spec#Composite_literals",
    "examples": [
      {
        "id": "go/arrays/declaracion/declarar-tamanos",
        "title": "Declarar longitudes fijas e inferidas",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfijo := [3]int{4}\n\tinferido := [...]int{2: 7}\n\tfmt.Println(fijo, inferido, len(inferido))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Combina un literal de tamaño explícito con uno que fija la última posición mediante un índice.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4 0 0] [0 0 7] 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4 0 0] [0 0 7] 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/arrays/indices",
    "remember": "Comprueba `0 <= i && i < len(a)` antes de acceder con un índice recibido.",
    "note": "Un índice constante fuera de los límites se rechaza al compilar. Un índice variable fuera de rango provoca un panic al evaluarse.",
    "reference": "https://go.dev/ref/spec#Index_expressions",
    "examples": [
      {
        "id": "go/arrays/indices/leer-ultima",
        "title": "Leer la última casilla",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tapartados := [3]int{4, 7, 9}\n\tultimo := len(apartados) - 1\n\tanterior := apartados[ultimo]\n\tapartados[ultimo] = 5\n\tfmt.Println(ultimo, anterior, apartados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa `len` para obtener el índice del último elemento y modificarlo.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 9 [4 7 5]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 9 [4 7 5]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/arrays/range",
    "remember": "Para modificar elementos, recorre índices y asigna mediante `a[i]`.",
    "note": "La variable del valor recibe una copia del elemento.",
    "related": [
      "lenguajes/go/arrays/indices"
    ],
    "reference": "https://go.dev/ref/spec#For_range",
    "examples": [
      {
        "id": "go/arrays/range/sumar-casillas",
        "title": "Sumar los conteos de cada casilla",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcasillas := [3]int{4, 7, 9}\n\ttotal := 0\n\tfor indice, cantidad := range casillas {\n\t\tfmt.Printf(\"%d=%d \", indice, cantidad)\n\t\ttotal += cantidad\n\t}\n\tfmt.Printf(\"total=%d\\n\", total)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Enumera índice y cantidad, y acumula la suma.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0=4 1=7 2=9 total=20\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0=4 1=7 2=9 total=20\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/arrays/multidimensionales",
    "remember": "Cada dimensión tiene longitud fija y se puede consultar con `len`.",
    "related": [
      "lenguajes/go/arrays/indices"
    ],
    "reference": "https://go.dev/ref/spec#Array_types",
    "examples": [
      {
        "id": "go/arrays/multidimensionales/leer-estante",
        "title": "Consultar una casilla por fila y columna",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\testantes := [2][3]int{{4, 7, 9}, {2, 5, 7}}\n\tfmt.Println(len(estantes), len(estantes[0]), estantes[1][2])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa dos índices y muestra el número de filas y columnas.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 3 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 3 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/arrays/copia-comparacion",
    "remember": "Si un elemento contiene una referencia, copiar su valor puede conservar acceso a datos compartidos.",
    "related": [
      "lenguajes/go/slices/aliasing",
      "lenguajes/go/mapas/claves"
    ],
    "reference": "https://go.dev/ref/spec#Comparison_operators",
    "examples": [
      {
        "id": "go/arrays/copia-comparacion/copiar-antes-de-ajustar",
        "title": "Comparar un array antes y después de cambiar la copia",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tactual := [2]int{4, 7}\n\tajuste := actual\n\tiguales := actual == ajuste\n\tajuste[0] = 9\n\tfmt.Println(iguales, actual == ajuste, actual, ajuste)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba la igualdad, modifica solo un elemento de la copia y vuelve a comparar.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false [4 7] [9 7]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false [4 7] [9 7]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
