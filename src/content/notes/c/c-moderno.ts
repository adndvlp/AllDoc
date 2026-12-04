// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/c-moderno/definicion",
    "remember": "Selecciona el estándar al compilar. Comprueba por separado el soporte de la sintaxis y el de las cabeceras de la biblioteca.",
    "related": [
      "lenguajes/c/c-moderno/version-deteccion",
      "lenguajes/c/introduccion/estandares"
    ],
    "examples": [
      {
        "id": "c/c-moderno/definicion/reconocer-c17",
        "title": "Identificar un modo C17 o posterior",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201710L\n    puts(\"Modo C17 o posterior\");\n    return 0;\n#else\n    return 1;\n#endif\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba la macro de versión en una compilación C17.",
        "requirements": "Compilador y biblioteca estándar con soporte C17.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Modo C17 o posterior\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Modo C17 o posterior\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c99",
    "remember": "Un inicializador designado nombra el miembro o índice que se inicializa. Los elementos omitidos de un agregado se inicializan a cero.",
    "related": [
      "lenguajes/c/arrays/inicializadores-designados",
      "lenguajes/c/tipos-datos/enteros-ancho-fijo"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c99/usar-c99",
        "title": "Inicializar dos posiciones y recorrer un array",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nint main(void) {\n    const int datos[4] = {[0] = 4, [3] = 5};\n    int total = 0;\n    // Las posiciones intermedias valen cero.\n    for (size_t i = 0; i < sizeof datos / sizeof datos[0]; ++i) {\n        total += datos[i];\n    }\n    printf(\"Total: %d\\n\", total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c99 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compila en modo C99 y suma un array con dos posiciones inicializadas.",
        "requirements": "Compilador y biblioteca estándar con soporte C99.",
        "profile": "c99-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total: 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Total: 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/generic",
    "remember": "La expresión de control no se evalúa. Una macro puede aprovecharlo para elegir la función y después evaluar el argumento en la llamada.",
    "related": [
      "lenguajes/c/estructuras-datos/tipos-genericos",
      "lenguajes/c/c-moderno/c23-inferencia"
    ],
    "examples": [
      {
        "id": "c/c-moderno/generic/elegir-segun-tipo",
        "title": "Elegir una etiqueta a partir del tipo",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define TIPO(valor) _Generic((valor), int: \"int\", double: \"double\", default: \"otro\")\n\nint main(void) {\n    int unidades = 3;\n    printf(\"%s %s %s\\n\", TIPO(unidades), TIPO(2.5), TIPO(&unidades));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Imprime etiquetas distintas para un int, un double y un puntero.",
        "requirements": "Compilador y biblioteca estándar con soporte C11.",
        "profile": "c11-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "int double otro\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "int double otro\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/static-assert",
    "remember": "Úsala para comprobar una propiedad conocida al compilar. Las entradas que llegan al ejecutar requieren una comprobación en tiempo de ejecución.",
    "related": [
      "lenguajes/c/c-moderno/c23-constantes",
      "lenguajes/c/depuracion/pruebas-assert"
    ],
    "examples": [
      {
        "id": "c/c-moderno/static-assert/comprobar-capacidad-estatica",
        "title": "Exigir una capacidad potencia de dos",
        "language": "c",
        "code": "#include <stdio.h>\n\nenum {CAPACIDAD = 8};\n_Static_assert(CAPACIDAD > 0 && (CAPACIDAD & (CAPACIDAD - 1)) == 0,\n               \"La capacidad debe ser potencia de dos\");\n\nint main(void) {\n    printf(\"Capacidad: %d\\n\", CAPACIDAD);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compila el valor 8. Cambia la capacidad a 7 para obtener el mensaje de la aserción.",
        "requirements": "Compilador y biblioteca estándar con soporte C11.",
        "profile": "c11-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Capacidad: 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Capacidad: 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/alignas",
    "remember": "La alineación solicitada debe estar soportada por el destino y no puede debilitar el requisito natural del objeto.",
    "related": [
      "lenguajes/c/tipos-agregados/alineacion-padding",
      "lenguajes/c/tipos-agregados/offsetof-alignof"
    ],
    "examples": [
      {
        "id": "c/c-moderno/alignas/alinear-bloque",
        "title": "Pedir y comprobar una alineación mínima",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Bloque {\n    _Alignas(16) unsigned char datos[16];\n};\n\n_Static_assert(_Alignof(struct Bloque) >= 16, \"Alineación insuficiente\");\n\nint main(void) {\n    puts(\"Alineación válida\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Solicita una alineación de 16 bytes para un miembro y comprueba la alineación del tipo que lo contiene.",
        "requirements": "Compilador y biblioteca estándar con soporte C11.",
        "profile": "c11-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Alineación válida\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Alineación válida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c23-bool-nullptr",
    "remember": "Comprueba que el puntero apunta a un objeto válido antes de desreferenciarlo. nullptr expresa un valor nulo sin escribir una constante entera.",
    "related": [
      "lenguajes/c/tipos-datos/bool",
      "lenguajes/c/punteros/null"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c23-bool-nullptr/usar-nullptr",
        "title": "Comprobar un puntero nulo con C23",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int *dato = nullptr;\n    const bool ausente = dato == nullptr;\n    puts(ausente ? \"Puntero nulo\" : \"Puntero presente\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa las palabras clave de C23 y toma una decisión sin desreferenciar el puntero.",
        "requirements": "GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.",
        "profile": "c23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Puntero nulo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Puntero nulo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c23-inferencia",
    "remember": "typeof conserva el const del objeto de ejemplo. typeof_unqual permite una copia que sí se puede modificar.",
    "related": [
      "lenguajes/c/variables-constantes/const",
      "lenguajes/c/variables-constantes/auto-register"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c23-inferencia/inferir-tipo-c23",
        "title": "Inferir tipos y conservar o quitar const",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int base = 6;\n    typeof(base) copia = base;\n    typeof_unqual(base) cantidad = copia;\n    cantidad += 4;\n    auto total = cantidad + 2;\n    printf(\"%d %d %d\\n\", copia, cantidad, total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Crea una copia constante, otra modificable y un total con tipo inferido.",
        "requirements": "GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.",
        "profile": "c23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6 10 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6 10 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c23-constantes",
    "remember": "constexpr se aplica a objetos en C23. Un valor conocido al compilar permite comprobar una relación entre constantes antes de ejecutar el programa.",
    "related": [
      "lenguajes/c/c-moderno/static-assert",
      "lenguajes/c/variables-constantes/constantes-simbolicas"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c23-constantes/comprobar-constexpr",
        "title": "Verificar una capacidad constexpr",
        "language": "c",
        "code": "#include <stdio.h>\n\nconstexpr int filas = 2;\nconstexpr int columnas = 4;\nstatic_assert(filas * columnas == 8);\n\nint main(void) {\n    printf(\"Celdas: %d\\n\", filas * columnas);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa dos objetos constexpr y comprueba su relación mediante una aserción estática.",
        "requirements": "GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.",
        "profile": "c23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Celdas: 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Celdas: 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c23-literales",
    "remember": "La base del literal es una decisión del código fuente. El formato de printf decide cómo se representa el valor en la salida.",
    "related": [
      "lenguajes/c/tipos-datos/bases-numericas",
      "lenguajes/c/operadores/bit-a-bit"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c23-literales/leer-literales-c23",
        "title": "Mostrar el valor de dos literales C23",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const unsigned mascara = 0b10'1010u;\n    const unsigned long importe = 100'000ul;\n    printf(\"Máscara: %u. Importe: %lu\\n\", mascara, importe);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Escribe una máscara en binario y un importe con separador de miles y muestra ambos valores en decimal.",
        "requirements": "GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.",
        "profile": "c23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Máscara: 42. Importe: 100000\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Máscara: 42. Importe: 100000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c23-atributos-embed",
    "remember": "Incluye el archivo antes de compilar. Los bytes forman parte del programa y el ejecutable puede utilizarlos aunque el archivo original no esté presente.",
    "related": [
      "lenguajes/c/preprocesador/include",
      "lenguajes/c/archivos/serializacion"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c23-atributos-embed/incorporar-recurso",
        "title": "Incorporar cuatro bytes a un array",
        "language": "c",
        "code": "#include <stdio.h>\n\n[[maybe_unused]] static const int version_recurso = 1;\nstatic const unsigned char tabla[] = {\n#embed \"datos/medidas.bin\"\n};\n\nint main(void) {\n    const size_t cantidad = sizeof tabla;\n    printf(\"Bytes: %zu, primero: %u, último: %u\\n\", cantidad,\n           (unsigned)tabla[0], (unsigned)tabla[cantidad - 1]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Incorpora los cuatro bytes de medidas.bin y comprueba el primero y el último.",
        "requirements": "GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.",
        "profile": "c23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Bytes: 4, primero: 0, último: 44\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/medidas.bin"
        ],
        "textOutput": "Bytes: 4, primero: 0, último: 44\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/c23-biblioteca",
    "remember": "Comprueba la cabecera y su versión si dependes de esta API. La receta mantiene una implementación portátil para las bibliotecas que aún no la ofrecen.",
    "related": [
      "lenguajes/c/c-moderno/version-deteccion",
      "lenguajes/c/operadores/bit-a-bit"
    ],
    "examples": [
      {
        "id": "c/c-moderno/c23-biblioteca/contar-bits-c23",
        "title": "Contar bits con biblioteca o con un recorrido",
        "language": "c",
        "code": "#include <stdio.h>\n\n#if !defined(SIN_STDBIT) && __has_include(<stdbit.h>)\n#include <stdbit.h>\n#endif\n\nstatic unsigned contar_unos(unsigned valor) {\n#if defined(__STDC_VERSION_STDBIT_H__) && __STDC_VERSION_STDBIT_H__ >= 202311L\n    return stdc_count_ones(valor);\n#else\n    unsigned total = 0;\n    while (valor != 0) {\n        total += valor & 1u;\n        valor >>= 1;\n    }\n    return total;\n#endif\n}\n\nint main(void) {\n    printf(\"Bits activos: %u\\n\", contar_unos(45u));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cuenta los bits activos de 45. Usa stdbit.h de C23 si está disponible y el recorrido de respaldo en los demás casos.",
        "requirements": "GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.",
        "profile": "c23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Bits activos: 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Bits activos: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/c-moderno/version-deteccion",
    "remember": "La versión anunciada identifica el modo. Para características opcionales, comprueba además la cabecera, un macro específico o la compilación de una prueba pequeña.",
    "related": [
      "lenguajes/c/c-moderno/c23-biblioteca",
      "lenguajes/c/preprocesador/macros-predefinidas"
    ],
    "examples": [
      {
        "id": "c/c-moderno/version-deteccion/mostrar-version-c17",
        "title": "Leer la versión declarada por el compilador",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n#ifdef __STDC_VERSION__\n    printf(\"Versión: %ld\\n\", __STDC_VERSION__);\n    return 0;\n#else\n    puts(\"Sin macro de versión\");\n    return 1;\n#endif\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compila con -std=c17 y muestra el valor de __STDC_VERSION__.",
        "requirements": "Compilador y biblioteca estándar con soporte C17.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Versión: 201710\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Versión: 201710\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
