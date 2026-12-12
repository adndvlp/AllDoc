// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/punteros/definicion",
    "remember": "Usa un puntero cuando dos partes del programa necesiten acceder a la misma variable.",
    "note": "El valor cero de un puntero es `nil`.",
    "related": [
      "lenguajes/go/punteros/direccion-desreferencia",
      "lenguajes/go/punteros/puntero-nil"
    ],
    "reference": "https://go.dev/ref/spec#Pointer_types",
    "examples": [
      {
        "id": "go/punteros/definicion/consultar-ubicacion",
        "title": "Consultar las existencias mediante un puntero",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := 4\n\tubicacion := &existencias\n\tfmt.Printf(\"%T %d\\n\", ubicacion, *ubicacion)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Guarda la dirección de un entero y lee su valor a través del puntero.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "*int 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "*int 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/punteros/direccion-desreferencia",
    "remember": "Asignar a `*p` cambia la variable a la que apunta `p`.",
    "note": "Go admite tomar la dirección de un literal compuesto. El valor de otras expresiones debe ser direccionable según las reglas del lenguaje.",
    "related": [
      "lenguajes/go/punteros/mutacion"
    ],
    "reference": "https://go.dev/ref/spec#Address_operators",
    "examples": [
      {
        "id": "go/punteros/direccion-desreferencia/ajustar-existencias",
        "title": "Ajustar una cantidad a través de su dirección",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcantidad := 4\n\treferencia := &cantidad\n\t*referencia += 3\n\tfmt.Println(cantidad, *referencia)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Actualiza mediante el puntero y observa el mismo valor desde ambos nombres.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/punteros/puntero-nil",
    "remember": "Comprueba `p != nil` antes de usar `*p` cuando la referencia pueda faltar.",
    "note": "Desreferenciar un puntero nil provoca un panic.",
    "related": [
      "lenguajes/go/tipos/nil-comparabilidad",
      "lenguajes/go/punteros/new"
    ],
    "reference": "https://go.dev/ref/spec#Address_operators",
    "examples": [
      {
        "id": "go/punteros/puntero-nil/comprobar-referencia",
        "title": "Comprobar un puntero antes de leer",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar pendiente *int\n\tfaltaba := pendiente == nil\n\tcantidad := 4\n\tpendiente = &cantidad\n\tfmt.Println(faltaba, pendiente == nil, *pendiente)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Observa el estado inicial, asigna la dirección de una cantidad y solo entonces lee su valor.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/punteros/new",
    "remember": "Con `new(expresión)`, la variable nueva guarda una copia del valor calculado.",
    "note": "Para versiones anteriores, asigna el valor a una variable y toma su dirección.",
    "related": [
      "lenguajes/go/punteros/direccion-desreferencia"
    ],
    "reference": "https://go.dev/ref/spec#Allocation",
    "examples": [
      {
        "id": "go/punteros/new/comparar-inicializadores",
        "title": "Comparar valor cero y expresión",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbase := 4\n\tvacio := new(int)\n\ttotal := new(base + 3)\n\tfmt.Println(*vacio, *total, base)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un entero con new(int) y otro con el resultado de una suma.",
        "requirements": "Go 1.26 o posterior instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 7 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 7 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/punteros/mutacion",
    "remember": "Si quieres cambiar la variable del llamador, modifica `*p`. Reasignar `p` dentro de la función cambia solo el parámetro.",
    "related": [
      "lenguajes/go/funciones/paso-valor",
      "lenguajes/go/punteros/aliasing"
    ],
    "reference": "https://go.dev/ref/spec#Calls",
    "examples": [
      {
        "id": "go/punteros/mutacion/registrar-entrega",
        "title": "Sumar existencias desde una función",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc registrar(stock *int, unidades int) {\n\t*stock += unidades\n}\nfunc main() {\n\tstock := 4\n\tregistrar(&stock, 3)\n\tfmt.Println(stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Pasa la dirección de un contador para que la función lo actualice.",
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
    "id": "lenguajes/go/punteros/aliasing",
    "remember": "Copia el valor señalado para editar una variable independiente cuando el valor es escalar.",
    "note": "Imprimir direcciones no garantiza una salida reproducible. Comprueba la igualdad y el efecto de modificar los valores.",
    "related": [
      "lenguajes/go/punteros/mutacion",
      "lenguajes/go/slices/aliasing"
    ],
    "reference": "https://go.dev/ref/spec#Pointer_types",
    "examples": [
      {
        "id": "go/punteros/aliasing/identificar-stock-compartido",
        "title": "Comparar un puntero compartido y un valor copiado",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := 4\n\tprimero := &stock\n\tsegundo := primero\n\tindependiente := *primero\n\t*segundo = 9\n\tfmt.Println(primero == segundo, stock, *primero, independiente)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Cambia la cantidad mediante un alias y observa que la copia del entero conserva su valor.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true 9 9 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true 9 9 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
