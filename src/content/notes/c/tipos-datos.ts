// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/tipos-datos/definicion",
    "remember": "Escoge un tipo según el rango, la precisión y las operaciones necesarias.",
    "related": [
      "lenguajes/c/tipos-datos/sizeof",
      "lenguajes/c/tipos-datos/limites"
    ],
    "examples": [
      {
        "id": "c/tipos-datos/definicion/contar-y-medir",
        "title": "Contar artículos y medir su peso",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 3;\n    double peso = 2.5;\n    printf(\"%d artículos, %.1f kg\\n\", cantidad, peso);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa un entero para una cantidad y un double para una magnitud fraccionaria.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 artículos, 2.5 kg\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 artículos, 2.5 kg\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/char",
    "remember": "El signo de `char` depende de la implementación. Para manipular valores de bytes sin signo, usa `unsigned` `char`.",
    "examples": [
      {
        "id": "c/tipos-datos/char/mostrar-inicial",
        "title": "Guardar una inicial",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char inicial = 'A';\n    printf(\"%c\\n\", inicial);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Guarda el carácter A y pásalo a printf con %c.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "A\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "A\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/enteros",
    "remember": "La biblioteca de tipos no fija un número universal de bytes para `int` o long. Consulta `<limits.h>` para conocer los límites del destino.",
    "examples": [
      {
        "id": "c/tipos-datos/enteros/comparar-rangos",
        "title": "Mostrar cuatro tipos enteros",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    short ajuste = -12;\n    int cantidad = 345;\n    long subtotal = 40000L;\n    long long total = 5000000000LL;\n    printf(\"%hd %d %ld %lld\\n\", ajuste, cantidad, subtotal, total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Imprime cada valor con un formato que corresponda al tipo del argumento.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-12 345 40000 5000000000\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-12 345 40000 5000000000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/signed-unsigned",
    "remember": "Mezclar tipos con signo y sin signo puede cambiar el valor durante la conversión. Comprueba el rango antes de convertir.",
    "examples": [
      {
        "id": "c/tipos-datos/signed-unsigned/reducir-modulo",
        "title": "Cruzar el máximo sin signo",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <limits.h>\n\nint main(void) {\n    unsigned int contador = UINT_MAX;\n    contador += 1u;\n    printf(\"%u\\n\", contador);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Suma uno al máximo unsigned int. La salida es cero en todas las implementaciones C17.",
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
    "id": "lenguajes/c/tipos-datos/flotantes",
    "remember": "Comprueba la precisión que ofrece tu entorno en `<float.h>`. `printf` recibe `float` promovido a `double` y usa `%Lf` para `long double`.",
    "examples": [
      {
        "id": "c/tipos-datos/flotantes/mostrar-fracciones",
        "title": "Imprimir fracciones simples",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    float a = 1.5f;\n    double b = 2.5;\n    long double c = 3.5L;\n    printf(\"%.1f %.1f %.1Lf\\n\", a, b, c);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Observa los sufijos de los literales y los formatos de los tres argumentos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1.5 2.5 3.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1.5 2.5 3.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/bool",
    "remember": "Al usar `bool` en una condición, el valor convertido indica si el dato se interpreta como verdadero.",
    "examples": [
      {
        "id": "c/tipos-datos/bool/convertir-a-bool",
        "title": "Convertir cantidades a booleanos",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <stdbool.h>\n\nint main(void) {\n    bool vacio = 0;\n    bool disponible = -4;\n    printf(\"%d %d\\n\", vacio, disponible);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Convierte 0 y -4 a bool e imprime los valores resultantes.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/void",
    "remember": "En C17 usa (`void`) para declarar explícitamente una lista vacía de parámetros.",
    "examples": [
      {
        "id": "c/tipos-datos/void/llamar-aviso",
        "title": "Llamar una función sin valor de retorno",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic void avisar(void) {\n    puts(\"aviso\");\n}\n\nint main(void) {\n    avisar();\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Invoca una función que escribe un mensaje sin recibir argumentos ni devolver un valor.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "aviso\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "aviso\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/literales",
    "remember": "Para una constante `unsigned` usa U. Para una constante `float` usa F. En enteros el valor y la base también intervienen en la selección del tipo.",
    "examples": [
      {
        "id": "c/tipos-datos/literales/tipar-literales",
        "title": "Elegir tipos con sufijos",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%u %ld %.1f\\n\", 12u, 40000L, 1.5f);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Identifica los sufijos y muestra el valor de cada literal con su formato.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12 40000 1.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "12 40000 1.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/bases-numericas",
    "remember": "En modo C17, 010 vale ocho. El prefijo binario 0b pertenece a C23 o a extensiones de algunos compiladores.",
    "examples": [
      {
        "id": "c/tipos-datos/bases-numericas/comparar-bases",
        "title": "Representar el mismo número en tres bases",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%d %d %d\\n\", 10, 012, 0xA);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Imprime tres formas de escribir diez.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10 10 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10 10 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/bits-bytes",
    "remember": "`sizeof`(`char`) vale 1 por definición. Si tu código necesita un octeto exacto, comprueba que el destino ofrece esa representación.",
    "related": [
      "lenguajes/c/tipos-datos/sizeof",
      "lenguajes/c/operadores/bit-a-bit"
    ],
    "examples": [
      {
        "id": "c/tipos-datos/bits-bytes/verificar-byte",
        "title": "Comprobar el byte de C",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <limits.h>\n\nint main(void) {\n    printf(\"%d %d\\n\", sizeof(char) == 1, CHAR_BIT >= 8);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Verifica las dos propiedades garantizadas por C17 sin fijar el tamaño de un byte en bits.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/sizeof",
    "remember": "Imprime `size_t` con `%zu`. Un array de longitud variable puede requerir evaluar su tamaño en ejecución.",
    "related": [
      "lenguajes/c/tipos-datos/bits-bytes",
      "lenguajes/c/salida-estandar/formatos"
    ],
    "examples": [
      {
        "id": "c/tipos-datos/sizeof/medir-array",
        "title": "Medir un array de caracteres",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char codigo[3] = {'A', 'B', 'C'};\n    printf(\"%zu\\n\", sizeof codigo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa sizeof para contar los tres bytes que ocupa un array de tres objetos char.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/limites",
    "remember": "Consulta las macros del destino antes de hacer suposiciones de capacidad o precisión.",
    "examples": [
      {
        "id": "c/tipos-datos/limites/comprobar-rango-minimo",
        "title": "Comprobar garantías mínimas",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <limits.h>\n#include <float.h>\n\nint main(void) {\n    printf(\"%d %d\\n\", INT_MAX >= 32767, DBL_DIG >= 10);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba que int puede representar 32767 y que double ofrece al menos diez dígitos decimales de precisión.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/enteros-ancho-fijo",
    "remember": "Los tipos de ancho exacto como `uint32_t` son opcionales si la implementación carece de una representación apropiada. `uint_least32_t` ofrece al menos 32 bits.",
    "examples": [
      {
        "id": "c/tipos-datos/enteros-ancho-fijo/imprimir-contador",
        "title": "Imprimir un entero de al menos 32 bits",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <stdint.h>\n#include <inttypes.h>\n\nint main(void) {\n    uint_least32_t contador = 70000u;\n    printf(\"%\" PRIuLEAST32 \"\\n\", contador);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Declara un contador y usa la macro de formato que corresponde a su tipo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "70000\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "70000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/conversiones-implicitas",
    "remember": "El tipo de la expresión depende de sus operandos. Una asignación posterior aplica otra conversión al tipo de destino.",
    "examples": [
      {
        "id": "c/tipos-datos/conversiones-implicitas/sumar-promociones",
        "title": "Sumar dos valores de tipo short",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    short primero = 120;\n    short segundo = 130;\n    int suma = primero + segundo;\n    printf(\"%d\\n\", suma);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Suma dos short pequeños y guarda el resultado de tipo int.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "250\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "250\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/cast",
    "remember": "Convierte uno de los operandos antes de dividir si quieres una división flotante. Convertir el cociente entero después conserva el truncamiento anterior.",
    "related": [
      "lenguajes/c/operadores/division-resto"
    ],
    "examples": [
      {
        "id": "c/tipos-datos/cast/convertir-antes-de-dividir",
        "title": "Convertir antes de dividir",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int numerador = 5;\n    int divisor = 2;\n    printf(\"%d %.1f\\n\", numerador / divisor, (double)numerador / divisor);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compara una división entera con la división flotante de los mismos valores.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 2.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-datos/desbordamiento-precision",
    "remember": "Comprueba los límites antes de sumar. Para resultados flotantes aproximados, compara usando una tolerancia acorde al cálculo.",
    "related": [
      "lenguajes/c/tipos-datos/signed-unsigned",
      "lenguajes/c/tipos-datos/limites"
    ],
    "examples": [
      {
        "id": "c/tipos-datos/desbordamiento-precision/evitar-desbordamiento",
        "title": "Verificar una suma antes de realizarla",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <limits.h>\n\nint main(void) {\n    int valor = INT_MAX;\n    int incremento = 1;\n    if (valor > INT_MAX - incremento) {\n        puts(\"fuera de rango\");\n    } else {\n        printf(\"%d\\n\", valor + incremento);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Detecta que sumar un incremento positivo al máximo int excedería el rango. Ejecuta la rama que evita la operación.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fuera de rango\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "fuera de rango\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
