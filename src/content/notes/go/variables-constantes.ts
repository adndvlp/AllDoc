// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/variables-constantes/definicion",
    "remember": "Usa una constante para un valor fijo, como el máximo de unidades por caja.",
    "related": [
      "lenguajes/go/variables-constantes/var",
      "lenguajes/go/variables-constantes/const"
    ],
    "reference": "https://go.dev/ref/spec#Declarations_and_scope",
    "examples": [
      {
        "id": "go/variables-constantes/definicion/contar-cajas",
        "title": "Combinar una cantidad variable con una constante",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tconst unidadesPorCaja = 6\n\tvar cajas = 2\n\tfmt.Println(cajas * unidadesPorCaja)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Calcula cuántas unidades hay en dos cajas con seis unidades en cada una.",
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
    "id": "lenguajes/go/variables-constantes/var",
    "remember": "`var` se puede usar dentro de una función y en el nivel de paquete.",
    "reference": "https://go.dev/ref/spec#Variable_declarations",
    "examples": [
      {
        "id": "go/variables-constantes/var/declarar-existencias",
        "title": "Declarar dos existencias con var",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar bodega int = 8\n\tvar tienda = 3\n\tfmt.Println(bodega, tienda)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara una declaración con tipo int y otra cuyo tipo se infiere.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/variables-constantes/declaracion-corta",
    "remember": "Si todos los nombres ya existen en ese bloque, usa `=` para cambiar sus valores.",
    "related": [
      "lenguajes/go/variables-constantes/asignacion",
      "lenguajes/go/fundamentos/diagnosticos"
    ],
    "reference": "https://go.dev/ref/spec#Short_variable_declarations",
    "examples": [
      {
        "id": "go/variables-constantes/declaracion-corta/redeclarar",
        "title": "Provocar una declaración sin nombres nuevos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := 4\n\texistencias := 7\n\tfmt.Println(existencias)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba qué ocurre al usar := dos veces para el mismo nombre del bloque.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 7,
          "fragment": "no new variables on left side of :="
        },
        "textOutput": "no new variables on left side of :=",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/variables-constantes/declaracion-corta/asignar",
        "title": "Actualizar una variable existente con igual",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := 4\n\texistencias = 7\n\tfmt.Println(existencias)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Conserva la declaración inicial y usa = para registrar el nuevo valor.",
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
    "id": "lenguajes/go/variables-constantes/asignacion",
    "remember": "`a, b = b, a` intercambia los dos valores usando sus contenidos previos.",
    "reference": "https://go.dev/ref/spec#Assignments",
    "examples": [
      {
        "id": "go/variables-constantes/asignacion/intercambiar-saldos",
        "title": "Intercambiar existencias entre registros",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbodega, tienda := 8, 3\n\tbodega, tienda = tienda, bodega\n\tfmt.Println(bodega, tienda)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Intercambia los valores de dos variables con una sola asignación.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/variables-constantes/identificador-blanco",
    "remember": "`_` no crea una variable que se pueda leer. Ignora solo los resultados que puedas omitir deliberadamente.",
    "reference": "https://go.dev/ref/spec#Blank_identifier",
    "examples": [
      {
        "id": "go/variables-constantes/identificador-blanco/descartar-total",
        "title": "Quedarse con una de dos cantidades",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t_, disponible := 12, 7\n\tfmt.Println(disponible)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Descarta el primer valor y conserva el disponible. El mismo patrón sirve con resultados de funciones.",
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
    "id": "lenguajes/go/variables-constantes/valores-cero",
    "remember": "El valor cero de un puntero es `nil`. Declara un inicializador explícito si el valor inicial debe ser otro.",
    "reference": "https://go.dev/ref/spec#The_zero_value",
    "examples": [
      {
        "id": "go/variables-constantes/valores-cero/mostrar-valores-cero",
        "title": "Observar tres valores iniciales",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar cantidad int\n\tvar activo bool\n\tvar nombre string\n\tfmt.Printf(\"%d %t %q\\n\", cantidad, activo, nombre)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara un contador, un indicador y un nombre sin indicarles valores.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 false \"\"\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 false \"\"\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/variables-constantes/ambito",
    "remember": "`:=` en un bloque interno puede crear otra variable con el mismo nombre. Tras salir del bloque vuelve a verse el nombre exterior.",
    "reference": "https://go.dev/ref/spec#Declarations_and_scope",
    "examples": [
      {
        "id": "go/variables-constantes/ambito/mostrar-ambitos",
        "title": "Comparar una cantidad interna y una externa",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcantidad := 8\n\t{\n\t\tcantidad := 3\n\t\tfmt.Println(cantidad)\n\t}\n\tfmt.Println(cantidad)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara el mismo nombre en dos bloques y muestra qué valor se ve en cada nivel.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/variables-constantes/const",
    "remember": "Una constante sin tipo adquiere un tipo cuando el contexto lo exige y el valor cabe en él.",
    "reference": "https://go.dev/ref/spec#Constant_declarations",
    "examples": [
      {
        "id": "go/variables-constantes/const/calcular-capacidad",
        "title": "Nombrar la capacidad máxima",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tconst maximo = 5 * 6\n\tvar cajas int = maximo\n\tvar unidades int64 = maximo\n\tfmt.Println(cajas, unidades)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa una constante sin tipo como valor inicial de una variable int y de otra int64.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "30 30\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "30 30\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/variables-constantes/iota",
    "remember": "Un nuevo bloque `const` reinicia `iota`. Si omites la expresión en una línea, Go reutiliza la anterior.",
    "reference": "https://go.dev/ref/spec#Iota",
    "examples": [
      {
        "id": "go/variables-constantes/iota/enumerar-estados",
        "title": "Asignar códigos a estados de un pedido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tconst (\n\t\tpendiente = iota\n\t\tpreparado\n\t\tenviado\n\t)\n\tfmt.Println(pendiente, preparado, enviado)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Numera tres estados con un bloque const y muestra sus códigos.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 1 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 1 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
