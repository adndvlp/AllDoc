// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/control-flujo/definicion",
    "remember": "Cada bloque agrupa sentencias entre llaves. Una condición se escribe sin paréntesis obligatorios.",
    "related": [
      "lenguajes/go/control-flujo/if",
      "lenguajes/go/control-flujo/for-clausulas"
    ],
    "reference": "https://go.dev/ref/spec#Statements",
    "examples": [
      {
        "id": "go/control-flujo/definicion/elegir-estado",
        "title": "Mostrar un mensaje según el saldo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsaldo := 7\n\tif saldo > 0 {\n\t\tfmt.Println(\"Disponible\")\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba si el saldo es positivo y ejecuta el bloque correspondiente.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Disponible\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Disponible\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/if",
    "remember": "Ordena primero las condiciones más específicas cuando varias podrían ser verdaderas.",
    "reference": "https://go.dev/ref/spec#If_statements",
    "examples": [
      {
        "id": "go/control-flujo/if/clasificar-saldo",
        "title": "Clasificar el nivel de existencias",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsaldo := 3\n\tif saldo == 0 {\n\t\tfmt.Println(\"Agotado\")\n\t} else if saldo < 5 {\n\t\tfmt.Println(\"Reponer\")\n\t} else {\n\t\tfmt.Println(\"Suficiente\")\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Distingue entre falta de existencias, un saldo bajo y un saldo suficiente.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Reponer\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Reponer\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/if-inicializacion",
    "remember": "Una variable declarada allí se puede usar en la condición y en las ramas del mismo `if`.",
    "reference": "https://go.dev/ref/spec#If_statements",
    "examples": [
      {
        "id": "go/control-flujo/if-inicializacion/calcular-faltante",
        "title": "Calcular lo que falta al evaluar una condición",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsaldo, pedido := 3, 8\n\tif faltante := pedido - saldo; faltante > 0 {\n\t\tfmt.Println(\"Faltan\", faltante)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara el faltante dentro del if y úsalo solo para resolver esa decisión.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Faltan 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Faltan 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/switch",
    "remember": "El caso elegido termina al final de su bloque. Usa `break` si quieres salir antes.",
    "reference": "https://go.dev/ref/spec#Switch_statements",
    "examples": [
      {
        "id": "go/control-flujo/switch/traducir-estado",
        "title": "Mostrar el texto de un estado",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\testado := 2\n\tswitch estado {\n\tcase 1:\n\t\tfmt.Println(\"Recibido\")\n\tcase 2:\n\t\tfmt.Println(\"Preparado\")\n\tdefault:\n\t\tfmt.Println(\"Desconocido\")\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Asocia un código con su descripción mediante un switch.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Preparado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Preparado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/fallthrough",
    "remember": "Pon `fallthrough` al final de un caso que tenga otro caso después.",
    "reference": "https://go.dev/ref/spec#Expression_switches",
    "examples": [
      {
        "id": "go/control-flujo/fallthrough/compartir-avisos",
        "title": "Mostrar un aviso adicional en el caso urgente",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\testado := \"urgente\"\n\tswitch estado {\n\tcase \"urgente\":\n\t\tfmt.Println(\"Atender ahora\")\n\t\tfallthrough\n\tcase \"normal\":\n\t\tfmt.Println(\"Registrar seguimiento\")\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Pasa al bloque siguiente para mostrar el mismo recordatorio que se aplica al estado normal.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Atender ahora\nRegistrar seguimiento\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Atender ahora\nRegistrar seguimiento\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/for-condicion",
    "remember": "Actualiza el valor que controla el bucle para que la condición pueda volverse falsa.",
    "reference": "https://go.dev/ref/spec#For_statements",
    "examples": [
      {
        "id": "go/control-flujo/for-condicion/descontar-pendientes",
        "title": "Descontar pendientes hasta llegar a cero",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tpendientes := 3\n\tfor pendientes > 0 {\n\t\tfmt.Println(pendientes)\n\t\tpendientes--\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa un contador que disminuye en cada vuelta del bucle.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n2\n1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n2\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/for-clausulas",
    "remember": "Una condición como `i < n` produce `n` iteraciones cuando `i` empieza en cero y avanza de uno en uno.",
    "reference": "https://go.dev/ref/spec#For_statements",
    "examples": [
      {
        "id": "go/control-flujo/for-clausulas/sumar-posiciones",
        "title": "Sumar los identificadores de tres posiciones",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i <= 3; i++ {\n\t\ttotal += i\n\t}\n\tfmt.Println(total)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Acumula los valores del 1 al 3 con un for de tres cláusulas.",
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
    "id": "lenguajes/go/control-flujo/for-infinito",
    "remember": "Si el bucle debe terminar, deja una salida que se pueda alcanzar.",
    "reference": "https://go.dev/ref/spec#For_statements",
    "examples": [
      {
        "id": "go/control-flujo/for-infinito/parar-tras-dos",
        "title": "Terminar el bucle al llegar a dos registros",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tregistrados := 0\n\tfor {\n\t\tregistrados++\n\t\tif registrados == 2 {\n\t\t\tbreak\n\t\t}\n\t}\n\tfmt.Println(registrados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa un contador y break para demostrar una salida controlada.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/break-continue",
    "remember": "En un `for` con tres cláusulas, `continue` pasa por la cláusula de avance antes de evaluar otra vez la condición.",
    "related": [
      "lenguajes/go/control-flujo/for-clausulas"
    ],
    "reference": "https://go.dev/ref/spec#Continue_statements",
    "examples": [
      {
        "id": "go/control-flujo/break-continue/saltar-y-parar",
        "title": "Omitir una posición y detener el recorrido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor i := 1; i <= 5; i++ {\n\t\tif i == 2 {\n\t\t\tcontinue\n\t\t}\n\t\tif i == 4 {\n\t\t\tbreak\n\t\t}\n\t\tfmt.Println(i)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara el efecto de continue para omitir el 2 con el de break para detenerse en el 4.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/etiquetas-goto",
    "remember": "`goto` no puede saltarse una declaración si la variable queda en el ámbito de la etiqueta de destino.",
    "reference": "https://go.dev/ref/spec#Goto_statements",
    "examples": [
      {
        "id": "go/control-flujo/etiquetas-goto/saltar-a-cierre",
        "title": "Ir al cierre de la operación",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsaldo := 0\n\tif saldo == 0 {\n\t\tgoto cierre\n\t}\n\tfmt.Println(\"Preparar pedido\")\ncierre:\n\tfmt.Println(\"Operación cerrada\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Salta a una etiqueta de la misma función cuando no hay unidades.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Operación cerrada\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Operación cerrada\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/control-flujo/range-entero",
    "remember": "Si `n` es cero o negativo, el cuerpo no se ejecuta.",
    "reference": "https://go.dev/ref/spec#For_range",
    "examples": [
      {
        "id": "go/control-flujo/range-entero/enumerar-posiciones",
        "title": "Enumerar tres posiciones desde cero",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor i := range 3 {\n\t\tfmt.Println(i)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa un entero como origen del recorrido y observa los tres índices.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n1\n2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0\n1\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
