// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/slices/definicion",
    "remember": "Dos slices del mismo array pueden compartir elementos. Escribir en uno puede cambiar lo que se lee a través del otro.",
    "related": [
      "lenguajes/go/slices/append"
    ],
    "reference": "https://go.dev/ref/spec#Slice_types",
    "examples": [
      {
        "id": "go/slices/definicion/consultar-existencias",
        "title": "Consultar las últimas dos existencias",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := [3]int{4, 7, 9}\n\ttramo := existencias[1:]\n\tfmt.Println(tramo, len(tramo), cap(tramo))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un slice que empieza en el índice 1 y muestra sus elementos, longitud y capacidad.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[7 9] 2 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[7 9] 2 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/append",
    "remember": "Guarda el slice devuelto por `append` para usar su nueva longitud.",
    "note": "Si queda capacidad suficiente, `append` usa el mismo array subyacente. Si hace falta más espacio, crea otro array. El tamaño de esa nueva capacidad puede variar.",
    "related": [
      "lenguajes/go/slices/definicion"
    ],
    "reference": "https://go.dev/ref/spec#Appending_and_copying_slices",
    "examples": [
      {
        "id": "go/slices/append/agregar-elementos",
        "title": "Añadir dos cantidades a un slice vacío",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := make([]int, 0, 3)\n\texistencias = append(existencias, 4, 7)\n\tfmt.Println(existencias, len(existencias), cap(existencias))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Reserva tres posiciones y registra dos cantidades de existencias. Observa qué cambia en la longitud y la capacidad.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4 7] 2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4 7] 2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
