// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/punteros/definicion",
    "remember": "Usa `&` para obtener la dirección de un objeto y conserva su vida útil mientras necesites acceder a él mediante el puntero.",
    "related": [
      "lenguajes/c/punteros/indireccion"
    ],
    "examples": [
      {
        "id": "c/punteros/definicion/leer-entero",
        "title": "Leer un entero por su dirección",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 4;\n    int *referencia = &cantidad;\n    printf(\"%d\\n\", *referencia);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Obtener la dirección de un entero y leer su valor mediante un puntero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
    "id": "lenguajes/c/punteros/indireccion",
    "remember": "Una asignación a `*p` cambia el objeto designado. Una asignación a `p` cambia la dirección que guarda el puntero.",
    "note": "Si pasas un puntero como argumento, la función recibe una copia de ese puntero y puede alcanzar el mismo objeto.",
    "related": [
      "lenguajes/c/punteros/definicion"
    ],
    "examples": [
      {
        "id": "c/punteros/indireccion/modificar-entero",
        "title": "Modificar un entero a través de un puntero",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 4;\n    int *p = &cantidad;\n    *p += 3;\n    printf(\"%d\\n\", cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprobar que la asignación indirecta cambia el entero original. Cambia `3` a `5` y vuelve a compilar para obtener `9`.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
  }
];
