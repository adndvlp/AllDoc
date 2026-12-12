// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/funciones/definicion",
    "remember": "Los argumentos se pasan al invocar la función. La firma declara los tipos que recibe y devuelve.",
    "related": [
      "lenguajes/go/funciones/func",
      "lenguajes/go/funciones/return"
    ],
    "reference": "https://go.dev/ref/spec#Function_declarations",
    "examples": [
      {
        "id": "go/funciones/definicion/calcular-pedido",
        "title": "Calcular unidades con una función",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc unidades(cajas, porCaja int) int {\n\treturn cajas * porCaja\n}\n\nfunc main() {\n\tfmt.Println(unidades(3, 4))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Encapsula el cálculo de unidades de un pedido en una función.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/func",
    "remember": "La llamada debe entregar argumentos que correspondan a los parámetros de la firma.",
    "reference": "https://go.dev/ref/spec#Function_declarations",
    "examples": [
      {
        "id": "go/funciones/func/calcular-saldo",
        "title": "Calcular el saldo con dos parámetros int",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc saldo(inicial, vendido int) int {\n\treturn inicial - vendido\n}\n\nfunc main() {\n\tfmt.Println(saldo(12, 5))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara una función que recibe una cantidad inicial y una cantidad vendida.",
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
    "id": "lenguajes/go/funciones/return",
    "remember": "Recibe varios resultados con una asignación múltiple y respeta su orden.",
    "reference": "https://go.dev/ref/spec#Return_statements",
    "examples": [
      {
        "id": "go/funciones/return/dividir-en-cajas",
        "title": "Devolver cajas completas y unidades sueltas",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc empacar(total, capacidad int) (int, int) {\n\treturn total / capacidad, total % capacidad\n}\n\nfunc main() {\n\tcajas, sueltas := empacar(14, 6)\n\tfmt.Println(cajas, sueltas)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Descompón una cantidad en dos resultados y asígnalos a dos variables.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/resultados-nombrados",
    "remember": "Un `return` sin expresiones devuelve los valores actuales de esas variables. En una función larga, un retorno explícito ayuda a leer el flujo.",
    "reference": "https://go.dev/ref/spec#Return_statements",
    "examples": [
      {
        "id": "go/funciones/resultados-nombrados/nombrar-cajas-y-sueltas",
        "title": "Nombrar dos resultados en la firma",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc separar(total int) (cajas, sueltas int) {\n\tcajas = total / 6\n\tsueltas = total % 6\n\treturn\n}\n\nfunc main() {\n\tfmt.Println(separar(15))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Asigna ambas variables de resultado y devuélvelas con un return sin expresiones.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/variadicas",
    "remember": "Dentro de la función, recibes los argumentos juntos como un slice del tipo indicado.",
    "reference": "https://go.dev/ref/spec#Passing_arguments_to_..._parameters",
    "examples": [
      {
        "id": "go/funciones/variadicas/sumar-entregas",
        "title": "Sumar un número variable de entregas",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc sumar(cantidades ...int) int {\n\ttotal := 0\n\tfor _, cantidad := range cantidades {\n\t\ttotal += cantidad\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(sumar(), sumar(2, 3, 4))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Llama a la misma función sin argumentos y luego con tres cantidades.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/funciones-anonimas",
    "remember": "Los paréntesis después del cuerpo invocan el literal de inmediato.",
    "reference": "https://go.dev/ref/spec#Function_literals",
    "examples": [
      {
        "id": "go/funciones/funciones-anonimas/calcular-dentro-del-bloque",
        "title": "Invocar un literal de función",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbono := func(unidades int) int {\n\t\treturn unidades * 2\n\t}(3)\n\tfmt.Println(bono)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Calcula un valor dentro de una función anónima y úsalo al imprimir.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/funciones-valor",
    "remember": "Las firmas deben ser compatibles. Una variable de tipo función se invoca con los argumentos de su firma.",
    "reference": "https://go.dev/ref/spec#Function_types",
    "examples": [
      {
        "id": "go/funciones/funciones-valor/aplicar-regla",
        "title": "Pasar una función de ajuste como argumento",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc aplicar(cantidad int, regla func(int) int) int {\n\treturn regla(cantidad)\n}\n\nfunc agregarReserva(cantidad int) int {\n\treturn cantidad + 2\n}\n\nfunc main() {\n\tfmt.Println(aplicar(7, agregarReserva))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Envía una función para cambiar la cantidad y deja que aplicar decida cuándo llamarla.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/closures",
    "remember": "La función captura una variable, con sus cambios, en lugar de congelar su valor inicial.",
    "reference": "https://go.dev/ref/spec#Function_literals",
    "examples": [
      {
        "id": "go/funciones/closures/contar-registros",
        "title": "Conservar un contador en un closure",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc contador() func() int {\n\ttotal := 0\n\treturn func() int {\n\t\ttotal++\n\t\treturn total\n\t}\n}\n\nfunc main() {\n\tregistrar := contador()\n\tfmt.Println(registrar())\n\tfmt.Println(registrar())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea una función que actualiza la misma variable local en cada llamada.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/paso-valor",
    "remember": "Las referencias copiadas siguen dando acceso a los datos compartidos. Solo se copia el valor del argumento.",
    "reference": "https://go.dev/ref/spec#Calls",
    "examples": [
      {
        "id": "go/funciones/paso-valor/comparar-copia",
        "title": "Comprobar que el entero original se conserva",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc ajustar(cantidad int) int {\n\tcantidad++\n\treturn cantidad\n}\n\nfunc main() {\n\texistencias := 4\n\tnuevas := ajustar(existencias)\n\tfmt.Println(existencias, nuevas)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Ajusta una cantidad en la función y compara su resultado con la variable del llamador.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/funciones/recursion",
    "remember": "Escribe primero el caso base y comprueba que cada llamada se acerca a él.",
    "reference": "https://go.dev/ref/spec#Calls",
    "examples": [
      {
        "id": "go/funciones/recursion/sumar-hasta",
        "title": "Sumar los enteros hasta cuatro",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc sumarHasta(n int) int {\n\tif n <= 0 {\n\t\treturn 0\n\t}\n\treturn n + sumarHasta(n-1)\n}\n\nfunc main() {\n\tfmt.Println(sumarHasta(4))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Reduce n en cada llamada y devuelve cero cuando n llega al caso base.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
