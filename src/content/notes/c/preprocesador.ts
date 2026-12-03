// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/preprocesador/definicion",
    "remember": "Una macro reemplaza secuencias de tokens. El resultado de esa sustitución pasa al compilador.",
    "related": [
      "lenguajes/c/preprocesador/define",
      "lenguajes/c/compilacion-proyectos/fases-traduccion"
    ],
    "examples": [
      {
        "id": "c/preprocesador/definicion/expandir-unidades",
        "title": "Expandir una constante de inventario",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define POR_CAJA 8\n\nint main(void) {\n    printf(\"Unidades: %d\\n\", 3 * POR_CAJA);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa una macro para representar la cantidad por caja. El programa calcula cuántas unidades hay en tres cajas.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Unidades: 24\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Unidades: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/include",
    "remember": "Las comillas se usan habitualmente para cabeceras del proyecto y los ángulos para las del sistema.",
    "related": [
      "lenguajes/c/preprocesador/include-guards",
      "lenguajes/c/compilacion-proyectos/headers-fuentes"
    ],
    "examples": [
      {
        "id": "c/preprocesador/include/leer-cabecera-local",
        "title": "Leer un ajuste desde una cabecera",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"ajustes.h\"\n\nint main(void) {\n    printf(\"Unidades: %d\\n\", 4 * UNIDADES_POR_PAQUETE);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cambia UNIDADES_POR_PAQUETE en ajustes.h y vuelve a compilar para cambiar la cantidad calculada.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Unidades: 20\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "ajustes.h",
            "language": "c",
            "code": "#ifndef AJUSTES_H\n#define AJUSTES_H\n\n#define UNIDADES_POR_PAQUETE 5\n\n#endif"
          }
        ],
        "archive": "proyectos/preprocesador/include/leer-cabecera-local.zip",
        "textOutput": "Unidades: 20\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/define",
    "remember": "La definición se escribe sin signo de igualdad. El tipo de la expresión resultante se comprueba después de expandirla.",
    "related": [
      "lenguajes/c/preprocesador/macros-argumentos",
      "lenguajes/c/variables-constantes/const"
    ],
    "examples": [
      {
        "id": "c/preprocesador/define/aplicar-reserva",
        "title": "Sumar la reserva configurada",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define RESERVA 3\n\nint main(void) {\n    printf(\"%d\\n\", 7 + RESERVA);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cambia RESERVA y recompila. Observa que se puede usar la macro dentro de una expresión.",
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
    "id": "lenguajes/c/preprocesador/macros-argumentos",
    "remember": "Protege los argumentos y el resultado con paréntesis. Usa una función cuando los argumentos deban evaluarse una sola vez.",
    "related": [
      "lenguajes/c/preprocesador/define",
      "lenguajes/c/operadores/incremento-decremento"
    ],
    "examples": [
      {
        "id": "c/preprocesador/macros-argumentos/elevar-expresion",
        "title": "Elevar al cuadrado una expresión",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define CUADRADO(x) ((x) * (x))\n\nint main(void) {\n    printf(\"%d\\n\", CUADRADO(2 + 3));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Pasa una suma a CUADRADO. Los paréntesis conservan la suma como operando de cada multiplicación.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "25\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "25\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/macros-variadicas",
    "remember": "Incluir el formato en los argumentos reenviados permite usar la misma macro con un mensaje simple o con valores adicionales.",
    "related": [
      "lenguajes/c/preprocesador/macros-argumentos",
      "lenguajes/c/biblioteca-estandar/stdarg"
    ],
    "examples": [
      {
        "id": "c/preprocesador/macros-variadicas/registrar-dos-mensajes",
        "title": "Reenviar un formato y sus argumentos",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define REGISTRO(...) fprintf(stdout, __VA_ARGS__)\n\nint main(void) {\n    REGISTRO(\"Inventario\\n\");\n    REGISTRO(\"Unidades: %d\\n\", 12);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa REGISTRO con una cadena sola y con un formato que recibe un entero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario\nUnidades: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Inventario\nUnidades: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/stringify-concat",
    "remember": "Un argumento junto a # o ## se usa sin expandir primero. Una macro envolvente permite expandirlo antes de convertirlo o pegarlo.",
    "related": [
      "lenguajes/c/preprocesador/macros-argumentos",
      "lenguajes/c/cadenas/definicion"
    ],
    "examples": [
      {
        "id": "c/preprocesador/stringify-concat/nombrar-columna",
        "title": "Convertir y combinar el nombre de una columna",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define NOMBRE unidades\n#define TEXTO_LITERAL(x) #x\n#define TEXTO(x) TEXTO_LITERAL(x)\n#define PEGAR(a, b) a ## b\n#define UNIR(a, b) PEGAR(a, b)\n\nint main(void) {\n    int UNIR(col_, NOMBRE) = 12;\n    printf(\"%s: %d\\n\", TEXTO(NOMBRE), col_unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa la misma macro NOMBRE para construir el nombre de una variable y su etiqueta.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "unidades: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "unidades: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/undef",
    "remember": "El preprocesador trabaja en orden. Las expansiones anteriores conservan los tokens que ya produjeron.",
    "related": [
      "lenguajes/c/preprocesador/define",
      "lenguajes/c/preprocesador/condicional"
    ],
    "examples": [
      {
        "id": "c/preprocesador/undef/cambiar-configuracion",
        "title": "Cambiar una macro después de usarla",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define LIMITE 4\nstatic int anterior = LIMITE;\n#undef LIMITE\n#define LIMITE 9\nstatic int nuevo = LIMITE;\n\nint main(void) {\n    printf(\"%d -> %d\\n\", anterior, nuevo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Declara dos valores a partir de la misma macro, antes y después de redefinirla.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 -> 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 -> 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/condicional",
    "remember": "Usa defined o #ifdef para distinguir una macro ausente de una definida con valor cero.",
    "related": [
      "lenguajes/c/preprocesador/otras-directivas",
      "lenguajes/c/preprocesador/macros-predefinidas"
    ],
    "examples": [
      {
        "id": "c/preprocesador/condicional/seleccionar-perfil",
        "title": "Seleccionar la configuración desde el compilador",
        "language": "c",
        "code": "#include <stdio.h>\n\n#if defined(NIVEL) && NIVEL == 2\n#define MODO \"detalle\"\n#elif defined(NIVEL) && NIVEL == 1\n#define MODO \"resumen\"\n#else\n#define MODO \"normal\"\n#endif\n\nint main(void) {\n    puts(MODO);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -DNIVEL=2 main.c -o programa &&\n    ./programa",
        "instructions": "Compila con NIVEL igual a 2. Repite con NIVEL igual a 1 para seleccionar la ruta de resumen.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "detalle\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "detalle\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/include-guards",
    "remember": "Escoge un nombre de guarda propio del proyecto para evitar colisiones entre cabeceras.",
    "related": [
      "lenguajes/c/preprocesador/include",
      "lenguajes/c/compilacion-proyectos/unidades-traduccion"
    ],
    "examples": [
      {
        "id": "c/preprocesador/include-guards/incluir-dos-veces",
        "title": "Incluir la misma estructura dos veces",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"linea.h\"\n#include \"linea.h\"\n\nint main(void) {\n    Linea fila = {8};\n    printf(\"%d\\n\", fila.cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Incluye linea.h por duplicado. La guarda hace que se analice una única definición del tipo Linea.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "linea.h",
            "language": "c",
            "code": "#ifndef INVENTARIO_LINEA_H\n#define INVENTARIO_LINEA_H\n\ntypedef struct { int cantidad; } Linea;\n\n#endif"
          }
        ],
        "archive": "proyectos/preprocesador/include-guards/incluir-dos-veces.zip",
        "textOutput": "8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/macros-predefinidas",
    "remember": "__STDC_VERSION__ vale 201710L en C17. La grafía de __FILE__ puede cambiar si se pasa otra ruta al compilador.",
    "related": [
      "lenguajes/c/introduccion/estandares",
      "lenguajes/c/preprocesador/otras-directivas"
    ],
    "examples": [
      {
        "id": "c/preprocesador/macros-predefinidas/mostrar-contexto",
        "title": "Consultar la edición y el archivo",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Edición: %ld\\nArchivo: %s\\n\", __STDC_VERSION__, __FILE__);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compila pasando main.c como nombre relativo para reproducir el nombre mostrado.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Edición: 201710\nArchivo: main.c\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Edición: 201710\nArchivo: main.c\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/preprocesador/otras-directivas",
    "remember": "Reserva #error para configuraciones incompatibles. Consulta el compilador para saber qué pragmas reconoce.",
    "related": [
      "lenguajes/c/preprocesador/condicional",
      "lenguajes/c/depuracion/errores-compilacion"
    ],
    "examples": [
      {
        "id": "c/preprocesador/otras-directivas/exigir-configuracion",
        "title": "Detener una configuración incompleta",
        "language": "c",
        "code": "#ifndef APP_CONFIG\n#error Falta APP_CONFIG\n#endif\nint main(void) { return 0; }",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c",
        "instructions": "Compila sin APP_CONFIG. El diagnóstico aparece en la línea de #error. Repite con -DAPP_CONFIG=1 para permitir la compilación.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 2,
          "fragment": "Falta APP_CONFIG"
        },
        "textOutput": "Falta APP_CONFIG",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  }
];
