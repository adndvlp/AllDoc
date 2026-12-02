// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/entrada-estandar/definicion",
    "remember": "Lee primero y comprueba el estado de la operación antes de utilizar el dato.",
    "related": [
      "lenguajes/c/entrada-estandar/stdin-eof",
      "lenguajes/c/entrada-estandar/validacion"
    ],
    "examples": [
      {
        "id": "c/entrada-estandar/definicion/leer-opcion",
        "title": "Leer una opción de un carácter",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int opcion = getchar();\n    if (opcion == EOF) {\n        fputs(\"Falta una opción\\n\", stderr);\n        return 1;\n    }\n    printf(\"Opción: %c\\n\", opcion);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s\\n' A | ./programa",
        "instructions": "Pasa una letra mediante la tubería. El programa comprueba que recibió un carácter antes de mostrarlo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Opción: A\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "A\n",
        "textOutput": "Opción: A\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/stdin-eof",
    "remember": "Guarda el resultado de `getchar` en `int`. Tras recibir `EOF`, usa `ferror` si necesitas distinguir un fallo del fin normal.",
    "examples": [
      {
        "id": "c/entrada-estandar/stdin-eof/contar-bytes",
        "title": "Contar bytes hasta que termina la entrada",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    size_t cantidad = 0;\n    while (getchar() != EOF) {\n        ++cantidad;\n    }\n    if (ferror(stdin)) {\n        fputs(\"Error de lectura\\n\", stderr);\n        return 1;\n    }\n    printf(\"Bytes: %zu\\n\", cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s' abc | ./programa",
        "instructions": "La tubería envía abc sin salto de línea y después cierra el flujo. Prueba también con /dev/null para observar un total de cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Bytes: 3\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "abc",
        "textOutput": "Bytes: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/scanf",
    "remember": "Revisa cuántas asignaciones se realizaron. Para texto numérico arbitrario, lee una línea y convierte con `strtol` para comprobar rango y sobrantes.",
    "related": [
      "lenguajes/c/entrada-estandar/validacion"
    ],
    "examples": [
      {
        "id": "c/entrada-estandar/scanf/leer-cantidad-corta",
        "title": "Comprobar si se asignó un entero corto",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad;\n    int asignadas = scanf(\"%3d\", &cantidad);\n    if (asignadas != 1) {\n        fputs(asignadas == EOF ? \"Entrada finalizada\\n\" : \"Se esperaba un entero corto\\n\", stderr);\n        return 1;\n    }\n    printf(\"Cantidad: %d\\n\", cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s\\n' 27 | ./programa",
        "instructions": "El ancho 3 acota el campo numérico de esta demostración. Cambia la entrada a abc o redirígela desde /dev/null para ver los dos estados de fallo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cantidad: 27\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "27\n",
        "textOutput": "Cantidad: 27\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/getchar",
    "remember": "Conserva el retorno en `int` hasta comprobar `EOF`. Después puedes analizar o imprimir el carácter.",
    "examples": [
      {
        "id": "c/entrada-estandar/getchar/leer-primer-caracter",
        "title": "Leer el primer carácter y conservar su valor",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int leido = getchar();\n    if (leido == EOF) {\n        fputs(\"No llegó un carácter\\n\", stderr);\n        return 1;\n    }\n    printf(\"Primero: %c\\n\", leido);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s' zq | ./programa",
        "instructions": "La entrada empieza por z. La segunda letra queda pendiente de lectura.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Primero: z\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "zq",
        "textOutput": "Primero: z\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/fgets",
    "remember": "Comprueba el retorno antes de leer el buffer. Si el salto de línea cabe, `fgets` lo conserva. Para detectar líneas demasiado largas, comprueba el límite por separado.",
    "related": [
      "lenguajes/c/entrada-estandar/entrada-truncada"
    ],
    "examples": [
      {
        "id": "c/entrada-estandar/fgets/leer-linea",
        "title": "Leer una línea corta y quitar su salto",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[32];\n    if (!fgets(texto, sizeof texto, stdin)) {\n        fputs(ferror(stdin) ? \"Error de lectura\\n\" : \"Falta una línea\\n\", stderr);\n        return 1;\n    }\n    texto[strcspn(texto, \"\\n\")] = '\\0';\n    printf(\"Línea: %s\\n\", texto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s\\n' hola | ./programa",
        "instructions": "Prueba con hola seguido de un salto, con hola seguido directamente de EOF y con un flujo vacío.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Línea: hola\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "hola\n",
        "textOutput": "Línea: hola\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/sscanf",
    "remember": "Acota el ancho de los campos y comprueba sus asignaciones. Para números con rango arbitrario, usa conversiones que permitan detectar desbordamiento.",
    "examples": [
      {
        "id": "c/entrada-estandar/sscanf/leer-campo-en-memoria",
        "title": "Leer un número corto y comprobar que no sobren caracteres",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const char texto[] = \"42\";\n    int valor;\n    char extra;\n    if (sscanf(texto, \"%3d %c\", &valor, &extra) != 1) {\n        fputs(\"Campo inválido\\n\", stderr);\n        return 1;\n    }\n    printf(\"Valor: %d\\n\", valor);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Lee un entero corto ya almacenado como texto. La segunda conversión detecta si queda algún carácter distinto de espacio en blanco.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Valor: 42\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Valor: 42\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/strtol-strtoul",
    "remember": "Pon `errno` en cero antes de convertir y valida que se leyó algún dígito, que el resto de la entrada sea coherente y que el valor quepa. `strtoul` admite signo, así que rechaza el menos si buscas una cantidad no negativa.",
    "examples": [
      {
        "id": "c/entrada-estandar/strtol-strtoul/convertir-enteros",
        "title": "Convertir un argumento con signo y otro sin signo",
        "language": "c",
        "code": "#include <errno.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(int argc, char *argv[]) {\n    if (argc != 3) {\n        fputs(\"Enteros inválidos\\n\", stderr);\n        return 1;\n    }\n\n    char *fin;\n    errno = 0;\n    long firmado = strtol(argv[1], &fin, 10);\n    if (fin == argv[1] || *fin != '\\0' || errno == ERANGE ||\n        argv[2][0] < '0' || argv[2][0] > '9') {\n        fputs(\"Enteros inválidos\\n\", stderr);\n        return 1;\n    }\n\n    errno = 0;\n    unsigned long sin_signo = strtoul(argv[2], &fin, 10);\n    if (fin == argv[2] || *fin != '\\0' || errno == ERANGE) {\n        fputs(\"Enteros inválidos\\n\", stderr);\n        return 1;\n    }\n    printf(\"%ld %lu\\n\", firmado, sin_signo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa -12 25",
        "instructions": "Ejecuta con -12 y 25. Prueba también caracteres sobrantes, un signo menos en el segundo argumento y números demasiado grandes.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-12 25\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "-12",
          "25"
        ],
        "textOutput": "-12 25\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/strtod",
    "remember": "Comprueba que consumió un número completo y verifica el rango. Si la aplicación exige medidas finitas, comprueba `isfinite`.",
    "examples": [
      {
        "id": "c/entrada-estandar/strtod/leer-medida",
        "title": "Leer una medida finita",
        "language": "c",
        "code": "#include <errno.h>\n#include <math.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(int argc, char *argv[]) {\n    if (argc != 2) {\n        fputs(\"Medida inválida\\n\", stderr);\n        return 1;\n    }\n\n    char *fin;\n    errno = 0;\n    double valor = strtod(argv[1], &fin);\n    if (fin == argv[1] || *fin != '\\0' || errno == ERANGE || !isfinite(valor)) {\n        fputs(\"Medida inválida\\n\", stderr);\n        return 1;\n    }\n    printf(\"Medida: %.1f\\n\", valor);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa 2.5",
        "instructions": "El programa acepta 2.5. Prueba nan o 1e99999 para observar el rechazo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Medida: 2.5\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "2.5"
        ],
        "textOutput": "Medida: 2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/atoi",
    "remember": "Usa `atoi` solo con un valor conocido y representable. Para datos de usuario, usa `strtol` y comprueba que el resultado cabe en `int`.",
    "related": [
      "lenguajes/c/entrada-estandar/strtol-strtoul"
    ],
    "examples": [
      {
        "id": "c/entrada-estandar/atoi/convertir-constante",
        "title": "Convertir un literal decimal conocido",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <stdlib.h>\n\nint main(void) {\n    int valor = atoi(\"42\");\n    printf(\"%d\\n\", valor);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La cadena contiene un entero válido que cabe en int.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "42\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "42\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/validacion",
    "remember": "Comprueba cada condición antes de usar el número. Maneja el fin de archivo y el error de lectura antes de convertir.",
    "related": [
      "lenguajes/c/entrada-estandar/fgets",
      "lenguajes/c/entrada-estandar/strtol-strtoul"
    ],
    "examples": [
      {
        "id": "c/entrada-estandar/validacion/validar-unidades",
        "title": "Aceptar una cantidad entre 1 y 100",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <errno.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    char linea[32];\n    if (!fgets(linea, sizeof linea, stdin)) {\n        fputs(ferror(stdin) ? \"Error de lectura\\n\" : \"Falta una cantidad\\n\", stderr);\n        return 1;\n    }\n    char *salto = strchr(linea, '\\n');\n    if (salto) {\n        *salto = '\\0';\n    } else if (!feof(stdin)) {\n        fputs(\"Unidades inválidas\\n\", stderr);\n        return 1;\n    }\n\n    char *fin;\n    errno = 0;\n    long unidades = strtol(linea, &fin, 10);\n    if (fin == linea || *fin != '\\0' || errno == ERANGE || unidades < 1 || unidades > 100) {\n        fputs(\"Unidades inválidas\\n\", stderr);\n        return 1;\n    }\n    printf(\"Unidades: %ld\\n\", unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s\\n' 25 | ./programa",
        "instructions": "Introduce un entero de una línea. Prueba 1 y 100 como límites válidos, luego 101 y 12x para comprobar el rechazo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Unidades: 25\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "25\n",
        "textOutput": "Unidades: 25\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/entrada-truncada",
    "remember": "Descarta los bytes restantes hasta el salto o `EOF` antes de leer otra línea. Conserva el retorno de `getchar` en `int` para comprobar `EOF`.",
    "examples": [
      {
        "id": "c/entrada-estandar/entrada-truncada/descartar-excedente",
        "title": "Descartar una línea larga sin perder la siguiente",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[8];\n    if (!fgets(texto, sizeof texto, stdin)) {\n        fputs(ferror(stdin) ? \"Error de lectura\\n\" : \"Sin entrada\\n\", stderr);\n        return 1;\n    }\n\n    char *salto = strchr(texto, '\\n');\n    int truncada = 0;\n    if (salto) {\n        *salto = '\\0';\n    } else {\n        int siguiente = getchar();\n        truncada = siguiente != '\\n' && siguiente != EOF;\n        while (siguiente != '\\n' && siguiente != EOF) {\n            siguiente = getchar();\n        }\n        if (ferror(stdin)) {\n            fputs(\"Error de lectura\\n\", stderr);\n            return 1;\n        }\n    }\n\n    printf(\"Primera: %s\\n\", truncada ? \"demasiado larga\" : texto);\n    if (fgets(texto, sizeof texto, stdin)) {\n        texto[strcspn(texto, \"\\n\")] = '\\0';\n        printf(\"Segunda: %s\\n\", texto);\n    }\n    if (ferror(stdin)) {\n        fputs(\"Error de lectura\\n\", stderr);\n        return 1;\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s\\n' 123456789 ok | ./programa",
        "instructions": "El buffer guarda hasta siete bytes útiles. Prueba una primera línea de exactamente siete, con o sin salto final, y otra más larga seguida por ok.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Primera: demasiado larga\nSegunda: ok\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "123456789\nok\n",
        "textOutput": "Primera: demasiado larga\nSegunda: ok\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/entrada-estandar/gets-historico",
    "remember": "Para leer texto en C17 usa `fgets` con la capacidad del buffer y comprueba su retorno. Si necesitas la línea completa, trata el posible truncamiento.",
    "related": [
      "lenguajes/c/entrada-estandar/fgets",
      "lenguajes/c/entrada-estandar/entrada-truncada"
    ],
    "examples": [
      {
        "id": "c/entrada-estandar/gets-historico/sustituir-lectura-historica",
        "title": "Leer con la alternativa acotada",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char texto[8];\n    if (!fgets(texto, sizeof texto, stdin)) {\n        fputs(\"No se pudo leer texto\\n\", stderr);\n        return 1;\n    }\n    fputs(texto, stdout);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    printf '%s\\n' sol | ./programa",
        "instructions": "Pasa un texto corto a fgets. El código actual usa la capacidad real del buffer y distingue una lectura ausente.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sol\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "sol\n",
        "textOutput": "sol\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
