// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/operadores/definicion",
    "remember": "Un operador como `+` puede sumar números o concatenar cadenas. Los tipos deben ser compatibles.",
    "related": [
      "lenguajes/go/operadores/aritmeticos",
      "lenguajes/go/operadores/logicos"
    ],
    "reference": "https://go.dev/ref/spec#Operators_and_punctuation",
    "examples": [
      {
        "id": "go/operadores/definicion/combinar-valores",
        "title": "Sumar cantidades y unir texto",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttotal := 4 + 7\n\tetiqueta := \"Café\" + \" molido\"\n\tfmt.Println(etiqueta, total)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa el mismo símbolo para sumar dos enteros y construir una etiqueta.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café molido 11\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café molido 11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/operadores/aritmeticos",
    "remember": "Para conservar la parte fraccionaria, convierte los operandos antes de dividir.",
    "note": "El resto cumple `a == (a/b)*b + a%b`. Su signo coincide con el del dividendo cuando el resto es distinto de cero.",
    "related": [
      "lenguajes/go/tipos/conversion"
    ],
    "reference": "https://go.dev/ref/spec#Arithmetic_operators",
    "examples": [
      {
        "id": "go/operadores/aritmeticos/comparar-division",
        "title": "Comparar cociente, resto y división decimal",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcantidad, divisor := 5, 2\n\tfmt.Println(cantidad/divisor, -cantidad/divisor, cantidad%divisor, float64(cantidad)/float64(divisor))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Divide 5 y −5 entre 2 como enteros y convierte los operandos para observar el cociente decimal.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 -2 1 2.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 -2 1 2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/operadores/comparacion",
    "remember": "El resultado de una comparación es `bool`. Usa `==` para comparar y `=` para asignar.",
    "reference": "https://go.dev/ref/spec#Comparison_operators",
    "examples": [
      {
        "id": "go/operadores/comparacion/comparar-saldos",
        "title": "Comparar un saldo con la cantidad pedida",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsaldo, pedido := 7, 4\n\tfmt.Println(saldo == pedido, saldo >= pedido, saldo != pedido)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba si el saldo es igual al pedido, si alcanza y si es diferente.",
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
    "id": "lenguajes/go/operadores/logicos",
    "remember": "`&&` y `||` omiten el segundo operando cuando el primero determina el resultado.",
    "reference": "https://go.dev/ref/spec#Logical_operators",
    "examples": [
      {
        "id": "go/operadores/logicos/comprobar-antes-de-dividir",
        "title": "Evitar dividir por cero con cortocircuito",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdivisor := 0\n\tapto := divisor != 0 && 12/divisor > 1\n\tomitir := divisor == 0 || 12/divisor <= 1\n\tfmt.Println(apto, omitir, !apto)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Con un divisor cero, las dos expresiones obtienen su resultado sin evaluar la división.",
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
    "id": "lenguajes/go/operadores/bits",
    "remember": "`1 << n` crea una máscara con un solo bit activo en la posición `n`.",
    "reference": "https://go.dev/ref/spec#Arithmetic_operators",
    "examples": [
      {
        "id": "go/operadores/bits/modificar-permisos",
        "title": "Cambiar bits de una máscara",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tpermisos := 0b0110\n\tlectura := 1 << 1\n\tfmt.Printf(\"%04b %04b %04b\\n\", permisos|1, permisos&^lectura, permisos^0b0100)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Agrega un bit, quita otro y alterna un tercero. Muestra las máscaras en binario.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0111 0100 0010\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0111 0100 0010\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/operadores/asignacion-incremento",
    "remember": "`++` y `--` son sentencias. Úsalas por separado, fuera de una expresión.",
    "reference": "https://go.dev/ref/spec#IncDec_statements",
    "examples": [
      {
        "id": "go/operadores/asignacion-incremento/actualizar-contador",
        "title": "Actualizar el contador de existencias",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsaldo := 4\n\tsaldo += 3\n\tsaldo++\n\tsaldo--\n\tfmt.Println(saldo)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Suma una entrada de tres unidades, registra dos operaciones individuales y muestra el saldo.",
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
    "id": "lenguajes/go/operadores/precedencia",
    "remember": "Usa paréntesis para cambiar la agrupación o hacer visible el cálculo que quieres.",
    "reference": "https://go.dev/ref/spec#Operator_precedence",
    "examples": [
      {
        "id": "go/operadores/precedencia/comparar-agrupaciones",
        "title": "Comparar dos agrupaciones de un cálculo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(2+3*4, (2+3)*4)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Calcula la suma con la multiplicación primero y luego con la suma entre paréntesis.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14 20\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14 20\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
