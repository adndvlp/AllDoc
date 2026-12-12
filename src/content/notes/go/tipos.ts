// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/tipos/definicion",
    "remember": "El tipo forma parte de la declaración, incluso si Go lo infiere del inicializador.",
    "related": [
      "lenguajes/go/tipos/conversion"
    ],
    "reference": "https://go.dev/ref/spec#Types",
    "examples": [
      {
        "id": "go/tipos/definicion/observar-tipos",
        "title": "Identificar los tipos inferidos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcantidad, producto, disponible := 4, \"Café\", true\n\tfmt.Printf(\"%T %T %T\\n\", cantidad, producto, disponible)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa %T para ver los tipos de tres valores de inventario.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "int string bool\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "int string bool\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/bool",
    "remember": "Las condiciones en Go deben ser booleanas.",
    "reference": "https://go.dev/ref/spec#Boolean_types",
    "examples": [
      {
        "id": "go/tipos/bool/comprobar-existencias",
        "title": "Determinar si se puede surtir un pedido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias, pedido := 8, 3\n\tfmt.Println(existencias >= pedido)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara las existencias con la cantidad solicitada y muestra el resultado booleano.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/enteros",
    "remember": "Usa `int` para índices y conteos ordinarios. Elige un tamaño explícito cuando el rango o el formato de datos importe.",
    "note": "El ancho de `int` y `uint` depende de la arquitectura.",
    "reference": "https://go.dev/ref/spec#Numeric_types",
    "examples": [
      {
        "id": "go/tipos/enteros/usar-enteros",
        "title": "Guardar una diferencia y un identificador",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar diferencia int16 = -3\n\tvar identificador uint16 = 250\n\tfmt.Printf(\"%d (%T) %d (%T)\\n\", diferencia, diferencia, identificador, identificador)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Representa una diferencia que puede ser negativa y un identificador sin signo.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-3 (int16) 250 (uint16)\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-3 (int16) 250 (uint16)\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/flotantes",
    "remember": "Usa un formato como `%.2f` para controlar cuántos decimales muestras.",
    "note": "Para importes que necesitan exactitud decimal, una opción es guardar las unidades menores en un entero.",
    "reference": "https://go.dev/ref/spec#Numeric_types",
    "examples": [
      {
        "id": "go/tipos/flotantes/calcular-promedio",
        "title": "Obtener un promedio con punto flotante",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsuma, cajas := 7, 2\n\tpromedio := float64(suma) / float64(cajas)\n\tfmt.Printf(\"%.2f\\n\", promedio)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Divide una suma convertida a float64 y muestra el resultado con dos decimales.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3.50\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3.50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/complejos",
    "remember": "`complex` construye el valor y `real` e `imag` recuperan cada componente.",
    "reference": "https://go.dev/ref/spec#Complex_numbers",
    "examples": [
      {
        "id": "go/tipos/complejos/separar-componentes",
        "title": "Consultar ambas partes de un número complejo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvalor := complex(3.0, 4.0)\n\tfmt.Println(real(valor), imag(valor))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Construye un valor complejo y muestra sus componentes.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/tipos-texto",
    "remember": "Indexar un string devuelve un byte. Un punto de código puede ocupar varios bytes con UTF-8.",
    "reference": "https://go.dev/ref/spec#String_types",
    "examples": [
      {
        "id": "go/tipos/tipos-texto/mostrar-byte-runa",
        "title": "Distinguir un byte de una runa",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttexto := \"A\"\n\tvar inicial rune = 'A'\n\tfmt.Printf(\"%d %c\\n\", texto[0], inicial)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "En un texto ASCII, imprime el valor del primer byte y el carácter de la runa A.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "65 A\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "65 A\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/conversion",
    "remember": "Convertir un flotante a entero descarta la parte fraccionaria hacia cero.",
    "related": [
      "lenguajes/go/operadores/aritmeticos"
    ],
    "reference": "https://go.dev/ref/spec#Conversions",
    "examples": [
      {
        "id": "go/tipos/conversion/convertir-fraccion",
        "title": "Convertir una cantidad fraccionaria a entero",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcantidad := 3.8\n\tfmt.Println(int(cantidad), cantidad)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Convierte 3.8 a int y conserva el flotante original para comparar ambos valores.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 3.8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 3.8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/tipos-definidos-alias",
    "remember": "Un valor de un tipo definido y otro de su tipo original pueden requerir una conversión para combinarse.",
    "reference": "https://go.dev/ref/spec#Type_declarations",
    "examples": [
      {
        "id": "go/tipos/tipos-definidos-alias/comparar-alias-tipo",
        "title": "Reconocer el tipo de dos cantidades",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Unidades int\ntype Cantidad = int\n\nfunc main() {\n\tvar cajas Unidades = 3\n\tvar tiendas Cantidad = 2\n\tfmt.Printf(\"%T %T\\n\", cajas, tiendas)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara un tipo distinto y un alias y observa qué indica %T en cada caso.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "main.Unidades int\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "main.Unidades int\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/tipos/nil-comparabilidad",
    "remember": "Un slice vacío creado con `[]int{}` tiene longitud cero y un valor diferente de `nil`.",
    "note": "Dos slices no se comparan entre sí con `==`. Compara sus elementos cuando quieras verificar su contenido.",
    "reference": "https://go.dev/ref/spec#Comparison_operators",
    "examples": [
      {
        "id": "go/tipos/nil-comparabilidad/distinguir-vacio-nil",
        "title": "Distinguir un slice nil de uno vacío",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar sinCargar []int\n\tvacio := []int{}\n\tfmt.Println(sinCargar == nil, vacio == nil, len(sinCargar), len(vacio))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba qué valor compara igual a nil y muestra la longitud de cada slice.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false 0 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false 0 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
