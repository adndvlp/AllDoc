// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/depuracion/definicion",
    "remember": "Conserva el comando, la entrada, la versión del compilador y las opciones que reprodujeron el problema.",
    "related": [
      "lenguajes/c/depuracion/errores-compilacion",
      "lenguajes/c/depuracion/errores-enlace",
      "lenguajes/c/depuracion/sanitizers"
    ],
    "examples": [
      {
        "id": "c/depuracion/definicion/reproducir-division",
        "title": "Reproducir una división entera",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Cociente: %d · resto: %d\\n\", 7 / 2, 7 % 2);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Reduce el caso a 7 dividido entre 2 y registra el cociente y el resto antes de modificar el programa original.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cociente: 3 · resto: 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Cociente: 3 · resto: 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/errores-compilacion",
    "remember": "Empieza por el primer diagnóstico. Varios mensajes pueden provenir de un solo error inicial.",
    "related": [
      "lenguajes/c/introduccion/identificadores",
      "lenguajes/c/depuracion/errores-enlace"
    ],
    "examples": [
      {
        "id": "c/depuracion/errores-compilacion/detectar-nombre-invalido",
        "title": "Detectar una variable sin declarar",
        "language": "c",
        "code": "int main(void) {\n    return cantidad;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c",
        "instructions": "Usa -fsyntax-only para ubicar el fallo antes del enlace. Declara cantidad o corrige el nombre para volver a comprobar el archivo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 2,
          "fragment": "cantidad"
        },
        "textOutput": "cantidad",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/errores-enlace",
    "remember": "Si los objetos se construyen pero el enlace falla, comprueba qué archivo o biblioteca aporta el símbolo y si aparece en el comando final.",
    "related": [
      "lenguajes/c/compilacion-proyectos/compilacion-separada",
      "lenguajes/c/compilacion-proyectos/bibliotecas-estaticas"
    ],
    "examples": [
      {
        "id": "c/depuracion/errores-enlace/simbolo-ausente",
        "title": "Reproducir un símbolo ausente al enlazar",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c main.c -o main.o &&\n    cc main.o -o programa",
        "instructions": "Compila main.c con su prototipo válido. Intenta enlazar solo main.o para que el enlazador señale la definición ausente.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "enlace",
          "fragment": "subtotal"
        },
        "sourceFiles": [
          {
            "path": "subtotal.h",
            "language": "c",
            "code": "#ifndef SUBTOTAL_H\n#define SUBTOTAL_H\n\nint subtotal(int cantidad, int precio);\n\n#endif"
          },
          {
            "path": "subtotal.c",
            "language": "c",
            "code": "#include \"subtotal.h\"\n\nint subtotal(int cantidad, int precio) {\n    return cantidad * precio;\n}"
          }
        ],
        "archive": "proyectos/depuracion/errores-enlace/simbolo-ausente.zip",
        "textOutput": "subtotal",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "c/depuracion/errores-enlace/resolver-simbolo",
        "title": "Incluir el objeto que define la función",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c main.c -o main.o &&\n    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&\n    cc main.o subtotal.o -o programa &&\n    ./programa",
        "instructions": "Compila el mismo main.c, agrega el objeto subtotal.o y vuelve a enlazar.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Subtotal: 24\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "subtotal.h",
            "language": "c",
            "code": "#ifndef SUBTOTAL_H\n#define SUBTOTAL_H\n\nint subtotal(int cantidad, int precio);\n\n#endif"
          },
          {
            "path": "subtotal.c",
            "language": "c",
            "code": "#include \"subtotal.h\"\n\nint subtotal(int cantidad, int precio) {\n    return cantidad * precio;\n}"
          }
        ],
        "archive": "proyectos/depuracion/errores-enlace/resolver-simbolo.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/advertencias",
    "remember": "Lee la opción que acompaña al aviso. Puedes elevar avisos concretos a errores cuando quieras convertirlos en una condición de construcción.",
    "related": [
      "lenguajes/c/depuracion/errores-compilacion",
      "lenguajes/c/depuracion/pruebas-assert"
    ],
    "examples": [
      {
        "id": "c/depuracion/advertencias/variable-sin-uso",
        "title": "Detectar una variable local sin uso",
        "language": "c",
        "code": "int main(void) {\n    int sin_usar = 7;\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c",
        "instructions": "Compila con -Wall y -Wextra. La advertencia identifica sin_usar y el compilador devuelve éxito.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "advertencia",
          "fragment": "sin_usar"
        },
        "textOutput": "sin_usar",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/codigos-salida",
    "remember": "Guarda $? justo después del comando que quieres examinar. El código 7 de esta receta es una convención del programa.",
    "related": [
      "lenguajes/c/introduccion/main",
      "lenguajes/c/biblioteca-estandar/exit",
      "lenguajes/c/salida-estandar/fprintf-stderr"
    ],
    "examples": [
      {
        "id": "c/depuracion/codigos-salida/comprobar-estado-propio",
        "title": "Comprobar un estado distinto de cero",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    fputs(\"Registro inválido\\n\", stderr);\n    return 7;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta un programa que informa por stderr y termina con código 7. Consulta el estado en la terminal con `echo $?` inmediatamente después.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "Registro inválido\n",
          "status": 7
        },
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/ub",
    "remember": "Comprueba el rango antes de la operación. El depurador y los sanitizadores ayudan a investigar casos concretos.",
    "related": [
      "lenguajes/c/depuracion/comportamientos",
      "lenguajes/c/depuracion/sanitizers"
    ],
    "examples": [
      {
        "id": "c/depuracion/ub/evitar-desborde-firmado",
        "title": "Comprobar el límite antes de sumar",
        "language": "c",
        "code": "#include <limits.h>\n#include <stdio.h>\n\nint main(void) {\n    int valor = INT_MAX;\n    if (valor == INT_MAX) {\n        puts(\"Incremento fuera de rango\");\n        return 0;\n    }\n    printf(\"%d\\n\", valor + 1);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Prueba el caso extremo INT_MAX. El programa detecta el límite antes de evaluar valor + 1.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Incremento fuera de rango\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Incremento fuera de rango\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/comportamientos",
    "remember": "El orden de evaluación de los argumentos puede variar. El signo de char simple depende de la implementación.",
    "related": [
      "lenguajes/c/operadores/orden-evaluacion",
      "lenguajes/c/depuracion/ub",
      "lenguajes/c/depuracion/portabilidad-abi"
    ],
    "examples": [
      {
        "id": "c/depuracion/comportamientos/evitar-dependencia-del-orden",
        "title": "Calcular el mismo resultado con cualquier orden",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int dos(void) { return 2; }\nstatic int tres(void) { return 3; }\nstatic int sumar(int a, int b) { return a + b; }\n\nint main(void) {\n    printf(\"%d\\n\", sumar(dos(), tres()));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Las funciones dos y tres carecen de efectos laterales. Su orden de evaluación puede variar y la suma sigue dando cinco.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/depuradores",
    "remember": "Compila con -g para conservar información de depuración. Empieza con -O0 cuando quieras seguir con facilidad el código fuente.",
    "related": [
      "lenguajes/c/depuracion/definicion",
      "lenguajes/c/depuracion/sanitizers"
    ],
    "examples": [
      {
        "id": "c/depuracion/depuradores/inspeccionar-argumentos",
        "title": "Inspeccionar los argumentos de subtotal",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int subtotal(int cantidad, int precio) {\n    return cantidad * precio;\n}\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -g -O0 main.c -o programa &&\n    ./programa\n\n# Elige uno de los dos depuradores.\n# GDB\n# gdb -q --batch -ex 'break subtotal' -ex run -ex 'info args' -ex bt -ex continue ./programa\n\n# LLDB\n# lldb --batch -o 'breakpoint set --name subtotal' -o run -o 'frame variable' -o bt -o continue ./programa",
        "instructions": "Detén el programa dentro de subtotal con el comando de tu depurador. En ese punto puedes leer cantidad igual a 3 y precio igual a 8.",
        "requirements": "Compilador C17 y GDB o LLDB con permisos para iniciar el programa local.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Subtotal: 24\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/sanitizers",
    "remember": "Usa las opciones del sanitizador al compilar y enlazar. Verifica el tipo de diagnóstico en lugar de comparar direcciones o toda la traza.",
    "related": [
      "lenguajes/c/depuracion/ub",
      "lenguajes/c/memoria-dinamica/errores-memoria"
    ],
    "examples": [
      {
        "id": "c/depuracion/sanitizers/detectar-desborde-heap",
        "title": "Observar un acceso de escritura fuera del bloque",
        "language": "c",
        "code": "#include <stdlib.h>\n\nint main(void) {\n    volatile size_t indice = 4;\n    volatile unsigned char *datos = malloc(4);\n    if (datos == NULL) return 2;\n    datos[indice] = 1;\n    free((void *)datos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -g -O1 -fno-omit-frame-pointer -fno-sanitize-recover=all -fsanitize=address main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta únicamente el binario instrumentado. El desplazamiento 4 queda justo después de una reserva de cuatro bytes.",
        "requirements": "Clang o GCC con el runtime de AddressSanitizer disponible.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "heap-buffer-overflow"
        },
        "textOutput": "heap-buffer-overflow",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "c/depuracion/sanitizers/detectar-desborde-int",
        "title": "Observar un desbordamiento de int",
        "language": "c",
        "code": "#include <limits.h>\n\nint main(void) {\n    volatile int limite = INT_MAX;\n    return limite + 1;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -g -O1 -fno-omit-frame-pointer -fno-sanitize-recover=all -fsanitize=undefined main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta el programa instrumentado con UBSan. El valor volatile mantiene la lectura en tiempo de ejecución para provocar el caso límite.",
        "requirements": "Clang o GCC con el runtime de UndefinedBehaviorSanitizer disponible.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "signed integer overflow"
        },
        "textOutput": "signed integer overflow",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/pruebas-assert",
    "remember": "Deja los efectos laterales fuera de assert y valida las entradas externas mediante código que se ejecute en cualquier configuración.",
    "related": [
      "lenguajes/c/biblioteca-estandar/assert",
      "lenguajes/c/entrada-estandar/validacion"
    ],
    "examples": [
      {
        "id": "c/depuracion/pruebas-assert/comprobar-casos-limite",
        "title": "Comprobar un subtotal y el caso cero",
        "language": "c",
        "code": "#include <assert.h>\n#include <stdio.h>\n\nstatic int subtotal(int cantidad, int precio) { return cantidad * precio; }\n\nint main(void) {\n    assert(subtotal(3, 8) == 24);\n    assert(subtotal(0, 8) == 0);\n    puts(\"Pruebas correctas\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba dos casos con assert. Si ambos se cumplen, el programa muestra un único mensaje.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pruebas correctas\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Pruebas correctas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/depuracion/portabilidad-abi",
    "remember": "Los objetos que se enlazan deben ser compatibles con el mismo target y ABI. Para intercambiar datos, define la representación externa por separado.",
    "related": [
      "lenguajes/c/tipos-agregados/alineacion-padding",
      "lenguajes/c/archivos/serializacion",
      "lenguajes/c/compilacion-proyectos/interop-cpp"
    ],
    "examples": [
      {
        "id": "c/depuracion/portabilidad-abi/codificar-campo-portable",
        "title": "Codificar un valor en orden explícito",
        "language": "c",
        "code": "#include <stdint.h>\n#include <stdio.h>\n\nint main(void) {\n    uint16_t valor = 0x012c;\n    unsigned alto = (unsigned)(valor >> 8);\n    unsigned bajo = (unsigned)(valor & 0xffu);\n    printf(\"%02x %02x\\n\", alto, bajo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Extrae los dos bytes en orden big endian con desplazamiento y máscara. La salida es la misma con independencia del orden de bytes del equipo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "01 2c\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "01 2c\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
