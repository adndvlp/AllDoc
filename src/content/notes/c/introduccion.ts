// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/introduccion/definicion",
    "remember": "En un programa alojado, la ejecución empieza en `main`. Una llamada como `printf` utiliza una función de la biblioteca estándar.",
    "related": [
      "lenguajes/c/introduccion/programa-minimo",
      "lenguajes/c/introduccion/compilar-ejecutar"
    ],
    "examples": [
      {
        "id": "c/introduccion/definicion/sumar-unidades",
        "title": "Calcular unidades",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cajas = 5;\n    int sueltas = 7;\n    printf(\"Unidades: %d\\n\", cajas + sueltas);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Suma la cantidad de dos cajas y muestra el total.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Unidades: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Unidades: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/estandares",
    "remember": "C17 revisó principalmente defectos de C11. Algunos documentos lo llaman C18 por su año de publicación.",
    "examples": [
      {
        "id": "c/introduccion/estandares/consultar-edicion",
        "title": "Identificar el modo C17",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%ld\\n\", __STDC_VERSION__);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Consulta la macro que anuncia el modo de lenguaje seleccionado al compilar.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "201710\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "201710\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/programa-minimo",
    "remember": "`int` `main`(`void`) declara una función que devuelve `int` y recibe cero argumentos.",
    "examples": [
      {
        "id": "c/introduccion/programa-minimo/salir-correctamente",
        "title": "Terminar sin imprimir",
        "language": "c",
        "code": "int main(void) {\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta el programa. Termina con estado 0 y deja los dos flujos vacíos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "",
          "status": 0
        },
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/main",
    "remember": "return 0 indica éxito. Llegar al final de `main` tiene el mismo efecto en C17.",
    "related": [
      "lenguajes/c/introduccion/programa-minimo",
      "lenguajes/c/salida-estandar/fprintf-stderr"
    ],
    "examples": [
      {
        "id": "c/introduccion/main/informar-final",
        "title": "Mostrar un mensaje desde main",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    puts(\"listo\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta el programa y confirma el mensaje y el estado de salida.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "listo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/compilar-ejecutar",
    "remember": "Encadena la compilación con && en la terminal para ejecutar el binario solo cuando la compilación y el enlace tienen éxito.",
    "examples": [
      {
        "id": "c/introduccion/compilar-ejecutar/traducir-y-ejecutar",
        "title": "Compilar un cambio de código",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 3;\n    printf(\"%d\\n\", cantidad * 2);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta los comandos, cambia el valor de la cantidad a 4 y recompila. La siguiente ejecución debe imprimir 8.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
    "id": "lenguajes/c/introduccion/identificadores",
    "remember": "C distingue mayúsculas de minúsculas. Evita palabras clave como `int` y los prefijos reservados al entorno de implementación.",
    "examples": [
      {
        "id": "c/introduccion/identificadores/nombrar-variables",
        "title": "Distinguir mayúsculas",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int total = 4;\n    int Total = 7;\n    printf(\"%d %d\\n\", total, Total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa dos identificadores que difieren en mayúsculas y observa sus valores independientes.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 7\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "c/introduccion/identificadores/detectar-identificador-no-declarado",
        "title": "Detectar un identificador sin declarar",
        "language": "c",
        "code": "int main(void) {\n    return no_declarada;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c",
        "instructions": "Compila la variante con error y localiza el identificador. Sustituye no_declarada por 0 para corregirlo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 2,
          "fragment": "no_declarada"
        },
        "textOutput": "no_declarada",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/comentarios",
    "remember": "Los comentarios de bloque no se anidan. Anota la intención o los supuestos del código.",
    "examples": [
      {
        "id": "c/introduccion/comentarios/documentar-una-cuenta",
        "title": "Anotar una operación",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    /* Las dos secciones tienen la misma capacidad. */\n    int capacidad = 7;\n    printf(\"%d\\n\", 2 * capacidad); // Total de plazas.\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba que los comentarios describen el cálculo y que la salida contiene solo el resultado.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/bloques-sentencias",
    "remember": "Una asignación como saldo += 3 termina con punto y coma. La llave de cierre del bloque no lo necesita.",
    "examples": [
      {
        "id": "c/introduccion/bloques-sentencias/agrupar-una-operacion",
        "title": "Agrupar una operación",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int saldo = 10;\n    {\n        int ajuste = 3;\n        saldo += ajuste;\n    }\n    printf(\"%d\\n\", saldo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula dentro de un bloque cuánto agregar a una variable declarada en el bloque exterior.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "13\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "13\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/introduccion/cabeceras-biblioteca",
    "remember": "Incluye la cabecera que declara cada función que uses. `printf` se declara en `<stdio.h>` y `abs` en `<stdlib.h>`.",
    "related": [
      "lenguajes/c/salida-estandar/printf"
    ],
    "examples": [
      {
        "id": "c/introduccion/cabeceras-biblioteca/usar-stdlib",
        "title": "Usar dos cabeceras estándar",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <stdlib.h>\n\nint main(void) {\n    printf(\"%d\\n\", abs(-8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula el valor absoluto con abs y muestra el resultado con printf.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
