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
  }
];
