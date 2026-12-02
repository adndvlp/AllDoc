// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/salida-estandar/definicion",
    "remember": "Escribe los resultados normales en stdout y reserva stderr para avisos y errores.",
    "examples": [
      {
        "id": "c/salida-estandar/definicion/mostrar-resumen",
        "title": "Imprimir un resumen de inventario",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    puts(\"Inventario\");\n    printf(\"%d unidades\\n\", 7);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Genera dos líneas de salida estándar con funciones de <stdio.h>.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario\n7 unidades\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Inventario\n7 unidades\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/printf",
    "remember": "Usa una cadena de formato fija para mostrar datos de texto. Pasa el texto como argumento de `%s`.",
    "related": [
      "lenguajes/c/salida-estandar/formatos",
      "lenguajes/c/salida-estandar/escapes"
    ],
    "examples": [
      {
        "id": "c/salida-estandar/printf/ajustar-decimales",
        "title": "Formatear nombre, cantidad y precio",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%s: %d a %.2f\\n\", \"Cuaderno\", 3, 2.5);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Combina una cadena, un entero y un double con dos posiciones decimales.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cuaderno: 3 a 2.50\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Cuaderno: 3 a 2.50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/formatos",
    "remember": "El argumento de `%f` llega como `double` y el de `%zu` como `size_t`. Un tipo incompatible con el formato puede causar comportamiento indefinido.",
    "examples": [
      {
        "id": "c/salida-estandar/formatos/combinar-formatos",
        "title": "Imprimir con formatos compatibles",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%d %u %zu 100%%\\n\", -3, 12u, sizeof \"abc\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Muestra un entero negativo, un número sin signo, una longitud y el signo de porcentaje.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-3 12 4 100%\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-3 12 4 100%\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/escapes",
    "remember": "Una barra inversa dentro de una cadena puede iniciar un escape. Para imprimir esa barra escribe dos en el código.",
    "examples": [
      {
        "id": "c/salida-estandar/escapes/mostrar-escapes",
        "title": "Imprimir separadores y comillas",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Nombre\\tCantidad\\n\\\"Lápiz\\\"\\\\3\\n\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La salida tiene un tabulador, dos líneas, comillas y una barra inversa literal.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Nombre\tCantidad\n\"Lápiz\"\\3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Nombre\tCantidad\n\"Lápiz\"\\3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/puts",
    "remember": "Pasa una cadena terminada en nulo. `puts` añade su propio salto de línea.",
    "examples": [
      {
        "id": "c/salida-estandar/puts/escribir-lineas",
        "title": "Escribir dos líneas de texto",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    puts(\"primera\");\n    puts(\"segunda\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba el salto agregado tras cada llamada.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "primera\nsegunda\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "primera\nsegunda\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/putchar",
    "remember": "Pasa un carácter como 'A'. Para terminar la línea, escribe también '`\\n`'.",
    "examples": [
      {
        "id": "c/salida-estandar/putchar/escribir-marcas",
        "title": "Escribir una marca de tres caracteres",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    putchar('[');\n    putchar('x');\n    putchar(']');\n    putchar('\\n');\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Emite los caracteres por separado y termina con el salto de línea.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[x]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[x]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/flujos-salida",
    "remember": "La combinación de los dos flujos no garantiza el orden visible que sugieren las llamadas, porque su almacenamiento en búfer puede diferir.",
    "related": [
      "lenguajes/c/salida-estandar/fprintf-stderr"
    ],
    "examples": [
      {
        "id": "c/salida-estandar/flujos-salida/escribir-en-ambos-flujos",
        "title": "Separar resultados y avisos",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    fprintf(stdout, \"resultado: %d\\n\", 7);\n    fputs(\"aviso: datos de muestra\\n\", stderr);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta el programa y compara los textos esperados de cada flujo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "resultado: 7\n",
          "stderr": "aviso: datos de muestra\n",
          "status": 0
        },
        "textOutput": "resultado: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/salida-estandar/fprintf-stderr",
    "remember": "Cuando el programa detecte un error, describe la causa en stderr y devuelve un estado de fallo adecuado.",
    "examples": [
      {
        "id": "c/salida-estandar/fprintf-stderr/notificar-cantidad",
        "title": "Informar una cantidad inválida",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = -2;\n    if (cantidad < 0) {\n        fprintf(stderr, \"Cantidad inválida: %d\\n\", cantidad);\n        return 2;\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Detecta una cantidad negativa, escribe el diagnóstico de ejecución y devuelve 2 en esta receta.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "Cantidad inválida: -2\n",
          "status": 2
        },
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
