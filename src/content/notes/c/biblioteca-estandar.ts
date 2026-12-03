// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/biblioteca-estandar/definicion",
    "remember": "Incluye la cabecera que declara cada interfaz y consulta el contrato de sus argumentos, retorno y errores.",
    "related": [
      "lenguajes/c/introduccion/cabeceras-biblioteca",
      "lenguajes/c/biblioteca-estandar/indice-cabeceras"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/definicion/combinar-cabeceras",
        "title": "Combinar cadenas y salida de texto",
        "language": "c",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char nombre[] = \"Regla\";\n    printf(\"%s: %zu bytes\\n\", nombre, strlen(nombre));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa strlen de string.h y printf de stdio.h.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Regla: 5 bytes\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Regla: 5 bytes\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/math",
    "remember": "Comprueba el dominio de tus entradas. En compiladores y sistemas que separan la biblioteca matemática, enlaza con `-lm` después de la fuente.",
    "related": [
      "lenguajes/c/biblioteca-estandar/valor-absoluto",
      "lenguajes/c/biblioteca-estandar/errno-perror"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/math/calcular-y-redondear",
        "title": "Calcular raíces, potencias y dos redondeos",
        "language": "c",
        "code": "#include <math.h>\n#include <stdio.h>\n\nint main(void) {\n    volatile double valor = 9.0;\n    volatile double negativo = -2.25;\n    printf(\"Raíz: %.0f, cuadrado: %.0f\\n\", sqrt(valor), pow(valor, 2.0));\n    printf(\"Piso: %.0f, techo: %.0f\\n\", floor(negativo), ceil(negativo));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -lm -o programa &&\n    ./programa",
        "instructions": "Compara floor y ceil para un valor negativo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Raíz: 3, cuadrado: 81\nPiso: -3, techo: -2\n",
          "stderr": "",
          "status": 0
        },
        "libraries": [
          "m"
        ],
        "textOutput": "Raíz: 3, cuadrado: 81\nPiso: -3, techo: -2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/valor-absoluto",
    "remember": "Para enteros, comprueba que el valor positivo sea representable. En plataformas con rango asimétrico, el mínimo del tipo no cumple esa condición.",
    "related": [
      "lenguajes/c/tipos-datos/limites",
      "lenguajes/c/biblioteca-estandar/math"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/valor-absoluto/comparar-valores-absolutos",
        "title": "Elegir un valor absoluto por tipo",
        "language": "c",
        "code": "#include <math.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    printf(\"%d %ld %.2f\\n\", abs(-7), labs(-25L), fabs(-2.5));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -lm -o programa &&\n    ./programa",
        "instructions": "Usa un entero corto, un entero largo y un número real.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 25 2.50\n",
          "stderr": "",
          "status": 0
        },
        "libraries": [
          "m"
        ],
        "textOutput": "7 25 2.50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/rand-srand",
    "remember": "Comprueba propiedades de la secuencia, como el rango. Para seguridad criptográfica elige un generador diseñado para ello.",
    "related": [
      "lenguajes/c/biblioteca-estandar/time",
      "lenguajes/c/biblioteca-estandar/indice-cabeceras"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/rand-srand/comprobar-semilla-y-rango",
        "title": "Verificar rango y repetición con la misma semilla",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    srand(7u);\n    int primero = rand();\n    srand(7u);\n    int repetido = rand();\n    int valido = primero >= 0 && primero <= RAND_MAX && primero == repetido;\n    puts(valido ? \"Rango y semilla verificados\" : \"Comprobación fallida\");\n    return !valido;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El resultado comprueba propiedades y evita fijar un valor concreto de libc.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Rango y semilla verificados\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Rango y semilla verificados\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/time",
    "remember": "Usa `difftime(fin, inicio)` con valores de calendario válidos. Comprueba el retorno de cada función que pueda indicar indisponibilidad.",
    "related": [
      "lenguajes/c/biblioteca-estandar/indice-cabeceras"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/time/medir-intervalo",
        "title": "Calcular un intervalo de calendario",
        "language": "c",
        "code": "#include <stdio.h>\n#include <time.h>\n\nint main(void) {\n    time_t inicio = 15;\n    time_t fin = 75;\n    printf(\"Intervalo: %.0f s\\n\", difftime(fin, inicio));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "En POSIX, time_t representa segundos desde la época. El resultado usa dos instantes fijos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Intervalo: 60 s\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Intervalo: 60 s\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/errno-perror",
    "remember": "Comprueba primero el resultado de la función. Antes de una conversión con `strtol` inicializa `errno` a cero y valida el puntero final.",
    "related": [
      "lenguajes/c/entrada-estandar/strtol-strtoul",
      "lenguajes/c/archivos/estado-flujo"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/errno-perror/detectar-entero-fuera-de-rango",
        "title": "Detectar una conversión fuera de rango",
        "language": "c",
        "code": "#include <errno.h>\n#include <limits.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(int argc, char **argv) {\n    char texto[sizeof(long) * CHAR_BIT + 3];\n    int escritos = snprintf(texto, sizeof texto, \"%ld0\", LONG_MAX);\n    if (escritos < 0 || (size_t)escritos >= sizeof texto) {\n        fputs(\"Texto fuera del buffer\\n\", stderr);\n        return 1;\n    }\n    errno = 0;\n    char *fin;\n    long valor = strtol(texto, &fin, 10);\n    if (valor != LONG_MAX || fin == texto || *fin != '\\0' || errno != ERANGE) {\n        fputs(\"Conversión inesperada\\n\", stderr);\n        return 1;\n    }\n    if (argc == 2 && strcmp(argv[1], \"detalle\") == 0) {\n        perror(\"strtol\");\n    }\n    puts(\"ERANGE confirmado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Añade un cero a LONG_MAX. Con el argumento detalle también se imprime la descripción del sistema en stderr.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ERANGE confirmado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "ERANGE confirmado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/assert",
    "remember": "Una compilación con `NDEBUG` elimina la comprobación. Mantén los efectos del programa y la validación de entrada fuera de la aserción.",
    "related": [
      "lenguajes/c/entrada-estandar/validacion",
      "lenguajes/c/biblioteca-estandar/exit"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/assert/comprobar-invariante",
        "title": "Comprobar una condición interna",
        "language": "c",
        "code": "#include <assert.h>\n#include <stdio.h>\n\nint main(void) {\n    int existencias = 7;\n    if (existencias < 0) {\n        fputs(\"Existencias inválidas\\n\", stderr);\n        return 1;\n    }\n    int nueva_cantidad = existencias + 1;\n    assert(nueva_cantidad > existencias);\n    printf(\"Inventario válido: %d\\n\", nueva_cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La escritura de datos y su validación se conservan aunque se compile con NDEBUG.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario válido: 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Inventario válido: 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/exit",
    "remember": "Las funciones registradas se ejecutan en orden inverso. Comprueba cada registro y conserva la responsabilidad sobre los errores de cierre de los archivos propios.",
    "related": [
      "lenguajes/c/introduccion/main",
      "lenguajes/c/archivos/fclose"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/exit/observar-finalizacion",
        "title": "Observar el orden de las tareas de finalización",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic void despedir(void) {\n    puts(\"Fin\");\n}\n\nstatic void cerrar(void) {\n    puts(\"Cierre\");\n}\n\nint main(void) {\n    if (atexit(despedir) != 0 || atexit(cerrar) != 0) {\n        fputs(\"No se pudo registrar la finalización\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n    puts(\"Proceso\");\n    exit(EXIT_SUCCESS);\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La última función registrada se ejecuta primero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Proceso\nCierre\nFin\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Proceso\nCierre\nFin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/qsort",
    "remember": "Compara con relaciones cuando restar podría desbordar. Agrega un criterio de desempate si necesitas un orden reproducible, ya que `qsort` no garantiza estabilidad.",
    "related": [
      "lenguajes/c/punteros/punteros-funciones",
      "lenguajes/c/biblioteca-estandar/bsearch"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/qsort/ordenar-inventario",
        "title": "Ordenar por unidades y desempatar por ID",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nstruct Producto { int id; int unidades; };\n\nstatic int comparar(const void *izquierda, const void *derecha) {\n    const struct Producto *a = izquierda;\n    const struct Producto *b = derecha;\n    if (a->unidades != b->unidades) {\n        return (a->unidades > b->unidades) - (a->unidades < b->unidades);\n    }\n    return (a->id > b->id) - (a->id < b->id);\n}\n\nint main(int argc, char **argv) {\n    struct Producto datos[] = {{103, 12}, {101, 4}, {105, 0}, {102, 7}, {104, 12}};\n    size_t cantidad = argc == 2 && strcmp(argv[1], \"vacio\") == 0 ? 0 : sizeof datos / sizeof datos[0];\n    qsort(datos, cantidad, sizeof datos[0], comparar);\n    if (!cantidad) {\n        puts(\"Sin productos\");\n    }\n    for (size_t i = 0; i < cantidad; ++i) {\n        printf(\"%d %d\\n\", datos[i].id, datos[i].unidades);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Los productos 103 y 104 tienen las mismas unidades. Con el argumento vacio se procesa una colección de longitud cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "105 0\n101 4\n102 7\n103 12\n104 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "105 0\n101 4\n102 7\n103 12\n104 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/bsearch",
    "remember": "Usa el mismo criterio con el que ordenaste el array. Comprueba el retorno nulo antes de usar el elemento encontrado.",
    "related": [
      "lenguajes/c/biblioteca-estandar/qsort",
      "lenguajes/c/arrays/longitud"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/bsearch/buscar-id-ordenado",
        "title": "Encontrar un ID y reconocer uno ausente",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Producto { int id; const char *nombre; };\n\nstatic int comparar_id(const void *clave, const void *elemento) {\n    int id = *(const int *)clave;\n    int candidato = ((const struct Producto *)elemento)->id;\n    return (id > candidato) - (id < candidato);\n}\n\nint main(void) {\n    const struct Producto datos[] = {{101, \"Cuaderno\"}, {102, \"Regla\"}, {103, \"Lapiz\"}};\n    const int consultas[] = {102, 999};\n    for (size_t i = 0; i < sizeof consultas / sizeof consultas[0]; ++i) {\n        const struct Producto *hallado = bsearch(&consultas[i], datos,\n            sizeof datos / sizeof datos[0], sizeof datos[0], comparar_id);\n        printf(\"%d: %s\\n\", consultas[i], hallado ? hallado->nombre : \"ausente\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Busca 102 y 999 en un array ordenado por ID.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "102: Regla\n999: ausente\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "102: Regla\n999: ausente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/stdarg",
    "remember": "Respeta las promociones por defecto, como `float` a `double`. Para recorrer una lista en paralelo usa `va_copy` y finaliza las dos listas.",
    "related": [
      "lenguajes/c/funciones/prototipos",
      "lenguajes/c/salida-estandar/printf"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/stdarg/sumar-argumentos-reales",
        "title": "Sumar un número declarado de argumentos",
        "language": "c",
        "code": "#include <stdarg.h>\n#include <stdio.h>\n\nstatic double sumar(int cantidad, ...) {\n    double total = 0.0;\n    va_list argumentos;\n    va_start(argumentos, cantidad);\n    for (int i = 0; i < cantidad; ++i) {\n        total += va_arg(argumentos, double);\n    }\n    va_end(argumentos);\n    return total;\n}\n\nint main(void) {\n    printf(\"Total: %.2f\\n\", sumar(3, 1.5f, 2.0, 3.25));\n    printf(\"Vacío: %.2f\\n\", sumar(0));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El argumento float llega a la parte variádica como double.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total: 6.75\nVacío: 0.00\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Total: 6.75\nVacío: 0.00\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/complex-tgmath",
    "remember": "Consulta el soporte de complejos del compilador C17. La macro `sqrt` deriva al caso complejo cuando su argumento es complejo.",
    "related": [
      "lenguajes/c/biblioteca-estandar/math"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/complex-tgmath/calcular-raiz-compleja",
        "title": "Calcular la raíz real y la compleja",
        "language": "c",
        "code": "#include <complex.h>\n#include <stdio.h>\n#include <tgmath.h>\n\nint main(void) {\n    double complex z = -7.0 + 24.0 * I;\n    double complex raiz = sqrt(z);\n    printf(\"Real: %.2f\\n\", sqrt(9.0));\n    printf(\"Compleja: %.2f + %.2fi\\n\", creal(raiz), cimag(raiz));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -lm -o programa &&\n    ./programa",
        "instructions": "Requiere soporte de complejos de C17. La parte real e imaginaria del resultado se muestran por separado.",
        "requirements": "Compilador C17 con soporte de números complejos, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Real: 3.00\nCompleja: 3.00 + 4.00i\n",
          "stderr": "",
          "status": 0
        },
        "libraries": [
          "m"
        ],
        "textOutput": "Real: 3.00\nCompleja: 3.00 + 4.00i\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/texto-localizacion",
    "remember": "Una conversión puede fallar o necesitar más bytes. Conserva el estado `mbstate_t` por flujo y fija la configuración regional de los ejemplos reproducibles.",
    "related": [
      "lenguajes/c/cadenas/strlen",
      "lenguajes/c/cadenas/ctype"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/texto-localizacion/convertir-caracter-en-locale-c",
        "title": "Convertir un carácter en configuración regional C",
        "language": "c",
        "code": "#include <locale.h>\n#include <stdio.h>\n#include <wchar.h>\n\n#ifdef CON_UCHAR\n#include <uchar.h>\n#endif\n\nint main(void) {\n    if (!setlocale(LC_CTYPE, \"C\")) {\n        fputs(\"Configuración regional indisponible\\n\", stderr);\n        return 1;\n    }\n    mbstate_t estado_ancho = {0};\n    wchar_t ancho;\n    if (mbrtowc(&ancho, \"A\", 1, &estado_ancho) != 1 || ancho != L'A') {\n        fputs(\"Conversión ancha fallida\\n\", stderr);\n        return 1;\n    }\n#ifdef CON_UCHAR\n    mbstate_t estado_16 = {0};\n    char16_t unidad;\n    if (mbrtoc16(&unidad, \"A\", 1, &estado_16) != 1 || unidad != u'A') {\n        fputs(\"Conversión a char16_t fallida\\n\", stderr);\n        return 1;\n    }\n#endif\n    puts(\"Conversión válida\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Convierte A a carácter ancho. Si tu biblioteca ofrece `<uchar.h>`, añade `-DCON_UCHAR` al comando para verificar también la unidad `char16_t`.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Conversión válida\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Conversión válida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/biblioteca-estandar/indice-cabeceras",
    "remember": "`<stddef.h>` declara tipos como `size_t` y macros como `offsetof`. Las fichas relacionadas muestran la cabecera y el contrato de cada interfaz.",
    "related": [
      "lenguajes/c/archivos/file",
      "lenguajes/c/memoria-dinamica/malloc",
      "lenguajes/c/cadenas/strlen",
      "lenguajes/c/biblioteca-estandar/math",
      "lenguajes/c/tipos-agregados/offsetof-alignof"
    ],
    "examples": [
      {
        "id": "c/biblioteca-estandar/indice-cabeceras/elegir-cabeceras",
        "title": "Elegir las cabeceras para abrir y leer texto",
        "language": "c",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char texto[] = \"datos\";\n    FILE *archivo = tmpfile();\n    if (!archivo) {\n        fputs(\"Temporal inaccesible\\n\", stderr);\n        return 1;\n    }\n    size_t bytes = strlen(texto);\n    size_t escritos = fwrite(texto, 1, bytes, archivo);\n    if (fclose(archivo) != 0 || escritos != bytes) {\n        fputs(\"Escritura incompleta\\n\", stderr);\n        return 1;\n    }\n    printf(\"Bytes escritos: %zu\\n\", escritos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "stdio.h aporta FILE y las funciones de flujo, y string.h mide la cadena puesta en el flujo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Bytes escritos: 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Bytes escritos: 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
