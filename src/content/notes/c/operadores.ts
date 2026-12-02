// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/operadores/definicion",
    "remember": "Separa los cálculos de las actualizaciones cuando quieras dejar claro en qué orden ocurren los efectos.",
    "examples": [
      {
        "id": "c/operadores/definicion/evaluar-expresion",
        "title": "Calcular una expresión y usar su resultado",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int precio = 5;\n    int cantidad = 3;\n    int descuento = 2;\n    int total = precio * cantidad - descuento;\n    printf(\"%d\\n\", total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula un precio multiplicado por cantidad y aplica un descuento.",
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
    "id": "lenguajes/c/operadores/aritmeticos",
    "remember": "Con enteros, verifica el rango del resultado y usa un divisor distinto de cero. El operador % solo admite operandos enteros.",
    "examples": [
      {
        "id": "c/operadores/aritmeticos/calcular-operaciones",
        "title": "Comparar suma, resta y producto",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int b = 2;\n    printf(\"%d %d %d\\n\", a + b, a - b, a * b);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Opera con los mismos dos enteros y comprueba cada resultado.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9 5 14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9 5 14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/division-resto",
    "remember": "El resto distinto de cero tiene el signo del dividendo. Evita dividir por cero y verifica que el cociente quepa en su tipo.",
    "examples": [
      {
        "id": "c/operadores/division-resto/dividir-entero-negativo",
        "title": "Dividir un entero negativo",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = -7;\n    int b = 3;\n    printf(\"%d %d\\n\", a / b, a % b);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compara el cociente y el resto de dividir -7 entre 3.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-2 -1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-2 -1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/incremento-decremento",
    "remember": "Pon las actualizaciones en sentencias separadas si también necesitas leer la variable. Así dejas clara la secuencia.",
    "examples": [
      {
        "id": "c/operadores/incremento-decremento/comparar-prefijo-posfijo",
        "title": "Comparar los valores antes y después",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int i = 4;\n    int antes = i++;\n    int despues = --i;\n    printf(\"%d %d %d\\n\", antes, despues, i);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Guarda los resultados de un incremento posfijo y de un decremento prefijo en variables separadas.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 4 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 4 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/asignacion-compuesta",
    "remember": "Para una variable simple, n += 2 actualiza n como lo haría n = n + 2.",
    "examples": [
      {
        "id": "c/operadores/asignacion-compuesta/ajustar-inventario",
        "title": "Actualizar un valor en dos pasos",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stock = 5;\n    stock += 2;\n    stock *= 3;\n    printf(\"%d\\n\", stock);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Agrega unidades y multiplica el acumulado. Comprueba el estado final.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "21\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "21\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/comparacion",
    "remember": "Para comprobar un intervalo combina dos comparaciones con &&, como 0 <= x && x < 10.",
    "related": [
      "lenguajes/c/operadores/logicos"
    ],
    "examples": [
      {
        "id": "c/operadores/comparacion/comparar-cantidades",
        "title": "Comparar enteros con cuatro operadores",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 3;\n    int b = 8;\n    printf(\"%d %d %d %d\\n\", a == b, a != b, a < b, b >= a);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba igualdad, desigualdad y orden sin cambiar el valor de los operandos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 1 1 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 1 1 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/logicos",
    "remember": "En && se evalúa el lado derecho solo si el izquierdo es verdadero. En || se evalúa solo si el izquierdo es falso.",
    "examples": [
      {
        "id": "c/operadores/logicos/evitar-division-cero",
        "title": "Proteger una división con &&",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int divisor = 0;\n    int util = divisor != 0 && 12 / divisor > 2;\n    printf(\"%d\\n\", util);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa la condición izquierda para omitir la división cuando el divisor vale cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/condicional",
    "remember": "Úsalo para seleccionar un valor cuando ambas alternativas se entienden de un vistazo.",
    "related": [
      "lenguajes/c/control-flujo/if-else"
    ],
    "examples": [
      {
        "id": "c/operadores/condicional/elegir-menor",
        "title": "Elegir el menor valor",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 9;\n    int b = 4;\n    int menor = a < b ? a : b;\n    printf(\"%d\\n\", menor);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa el operador condicional para guardar e imprimir el menor de dos enteros.",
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
    "id": "lenguajes/c/operadores/bit-a-bit",
    "remember": "Usa tipos `unsigned` para máscaras y combina & para comprobar, | para encender y ^ para alternar bits.",
    "examples": [
      {
        "id": "c/operadores/bit-a-bit/manipular-mascara",
        "title": "Seleccionar y combinar bits",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int a = 0xAu;\n    unsigned int b = 0xCu;\n    printf(\"%x %x %x\\n\", a & b, a | b, a ^ b);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Aplica las tres operaciones binarias a las mismas máscaras. Usa %x para ver los resultados en hexadecimal.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 e 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 e 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/desplazamientos",
    "remember": "Usa operandos sin signo para desplazamientos de bits. El desplazamiento a la derecha de un entero negativo con signo depende de la implementación en C17.",
    "examples": [
      {
        "id": "c/operadores/desplazamientos/desplazar-bandera",
        "title": "Desplazar una máscara en ambas direcciones",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int bandera = 1u << 3;\n    printf(\"%u %u\\n\", bandera, bandera >> 2);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Mueve un bit a la cuarta posición desde la derecha y desplázalo dos posiciones de vuelta.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/coma",
    "remember": "La coma que separa argumentos de una función es un separador. Por sí sola, no establece un orden de evaluación entre esos argumentos.",
    "examples": [
      {
        "id": "c/operadores/coma/secuenciar-con-coma",
        "title": "Evaluar dos expresiones en orden",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int i = 2;\n    int valor = (++i, i * 3);\n    printf(\"%d %d\\n\", i, valor);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa paréntesis para distinguir la coma operadora y calcula el resultado después de incrementar i.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/precedencia",
    "remember": "La multiplicación se agrupa antes que la suma. Los paréntesis pueden cambiar ese agrupamiento y aclarar la intención.",
    "examples": [
      {
        "id": "c/operadores/precedencia/comparar-agrupamientos",
        "title": "Cambiar un cálculo con paréntesis",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%d %d %d\\n\", 2 + 3 * 4, (2 + 3) * 4, 9 - 3 - 1);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compara dos agrupamientos de suma y multiplicación y cómo se agrupa una cadena de restas.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14 20 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14 20 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/operadores/orden-evaluacion",
    "remember": "Si necesitas pasar dos incrementos de una misma variable, hazlos en sentencias previas separadas. Los paréntesis no fijan el orden de los argumentos.",
    "related": [
      "lenguajes/c/operadores/coma",
      "lenguajes/c/operadores/precedencia"
    ],
    "examples": [
      {
        "id": "c/operadores/orden-evaluacion/ordenar-incrementos",
        "title": "Hacer explícito el orden de dos incrementos",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int i = 1;\n    int primero = ++i;\n    int segundo = ++i;\n    printf(\"%d %d\\n\", primero, segundo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Incrementa la variable en dos sentencias y pasa los dos resultados ya guardados.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
  }
];
