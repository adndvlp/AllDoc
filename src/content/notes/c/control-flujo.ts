// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/control-flujo/definicion",
    "remember": "Mantén las condiciones cerca de lo que controlan y usa llaves para que el alcance del cuerpo sea claro.",
    "examples": [
      {
        "id": "c/control-flujo/definicion/decidir-por-umbral",
        "title": "Elegir qué mensaje se ejecuta",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int saldo = 3;\n    if (saldo < 5) {\n        puts(\"recarga necesaria\");\n    } else {\n        puts(\"saldo suficiente\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba el saldo disponible antes de escribir el mensaje.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "recarga necesaria\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "recarga necesaria\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/if-else",
    "remember": "Usa llaves para que se vea qué bloque pertenece a cada decisión. Puedes encadenar condiciones con `else if`.",
    "examples": [
      {
        "id": "c/control-flujo/if-else/clasificar-temperatura",
        "title": "Clasificar una temperatura",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int temperatura = 19;\n    if (temperatura < 10) {\n        puts(\"frío\");\n    } else if (temperatura < 25) {\n        puts(\"templado\");\n    } else {\n        puts(\"caliente\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Recorre una cadena if, else if y else con una temperatura intermedia.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "templado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "templado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/switch",
    "remember": "Usa `break` para terminar un caso. Si omites `break`, la ejecución puede continuar en el caso siguiente.",
    "related": [
      "lenguajes/c/variables-constantes/constantes-simbolicas",
      "lenguajes/c/control-flujo/break"
    ],
    "examples": [
      {
        "id": "c/control-flujo/switch/elegir-accion",
        "title": "Elegir una acción por código",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int opcion = 2;\n    switch (opcion) {\n        case 1:\n            puts(\"consultar\");\n            break;\n        case 2:\n            puts(\"exportar\");\n            break;\n        default:\n            puts(\"sin acción\");\n            break;\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Prueba primero el valor 2. Sustitúyelo por 0 y recompila para recorrer default.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "exportar\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "exportar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/while",
    "remember": "Una condición falsa al inicio hace que el cuerpo se ejecute cero veces.",
    "related": [
      "lenguajes/c/control-flujo/do-while"
    ],
    "examples": [
      {
        "id": "c/control-flujo/while/contar-regresivamente",
        "title": "Completar una cuenta regresiva",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int faltan = 3;\n    while (faltan > 0) {\n        printf(\"%d \", faltan);\n        --faltan;\n    }\n    puts(\"fin\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa la condición del bucle para detener la cuenta al llegar a cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 2 1 fin\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 2 1 fin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/do-while",
    "remember": "Escribe un punto y coma después de la condición final. Usa esta estructura si necesitas hacer un intento antes de comprobar.",
    "examples": [
      {
        "id": "c/control-flujo/do-while/realizar-primer-intento",
        "title": "Comprobar la condición después del primer intento",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int intentos = 0;\n    do {\n        puts(\"intento\");\n        ++intentos;\n    } while (intentos < 0);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La condición es falsa desde el inicio, pero el cuerpo se ejecuta una vez.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "intento\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "intento\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/for",
    "remember": "Con límites conocidos, expresa inicio, tope y cambio junto a la cabecera del bucle.",
    "related": [
      "lenguajes/c/control-flujo/continue",
      "lenguajes/c/control-flujo/bucles-anidados"
    ],
    "examples": [
      {
        "id": "c/control-flujo/for/sumar-primeros-enteros",
        "title": "Sumar del 1 al 4",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int suma = 0;\n    for (int i = 1; i <= 4; ++i) {\n        suma += i;\n    }\n    printf(\"%d\\n\", suma);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Acumula la suma con un contador local y observa el total.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
  },
  {
    "id": "lenguajes/c/control-flujo/break",
    "remember": "En un `switch` dentro de un bucle, un `break` dentro del `switch` sale del `switch`.",
    "examples": [
      {
        "id": "c/control-flujo/break/detener-cuenta",
        "title": "Detener un bucle en un valor",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; ++i) {\n        if (i == 3) {\n            break;\n        }\n        printf(\"%d \", i);\n    }\n    puts(\"fin\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba la condición antes de imprimir. El valor 3 y los posteriores quedan sin mostrar.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 2 fin\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 2 fin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/continue",
    "remember": "En un `while`, actualiza lo necesario antes de saltar a la condición para que el bucle pueda avanzar.",
    "examples": [
      {
        "id": "c/control-flujo/continue/omitir-pares",
        "title": "Sumar solo números impares",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int suma = 0;\n    for (int i = 1; i <= 5; ++i) {\n        if (i % 2 == 0) {\n            continue;\n        }\n        suma += i;\n    }\n    printf(\"%d\\n\", suma);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Salta los pares y suma los valores 1, 3 y 5.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
    "id": "lenguajes/c/control-flujo/bucles-anidados",
    "remember": "Usa contadores distintos para distinguir fila y columna. El bucle interno vuelve a inicializar su contador en cada fila.",
    "examples": [
      {
        "id": "c/control-flujo/bucles-anidados/recorrer-coordenadas",
        "title": "Recorrer una cuadrícula de 2 por 3",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    for (int fila = 1; fila <= 2; ++fila) {\n        for (int columna = 1; columna <= 3; ++columna) {\n            printf(\"(%d,%d)%c\", fila, columna, columna == 3 ? '\\n' : ' ');\n        }\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Enumera las seis coordenadas en orden de fila y columna.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "(1,1) (1,2) (1,3)\n(2,1) (2,2) (2,3)\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "(1,1) (1,2) (1,3)\n(2,1) (2,2) (2,3)\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/control-flujo/goto",
    "remember": "En C, un salto hacia una salida común puede ayudar a concentrar la limpieza de recursos de varias ramas. Para decisiones y bucles corrientes usa sus estructuras directas.",
    "examples": [
      {
        "id": "c/control-flujo/goto/compartir-salida",
        "title": "Llegar a una salida común",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = -1;\n    int estado = 0;\n    if (cantidad < 0) {\n        estado = 2;\n        goto fin;\n    }\n    printf(\"Cantidad: %d\\n\", cantidad);\nfin:\n    puts(\"fin\");\n    return estado;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Haz que la rama de error salte a la etiqueta final y conserve el estado 2.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fin\n",
          "stderr": "",
          "status": 2
        },
        "textOutput": "fin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
