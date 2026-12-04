// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/compilacion-proyectos/definicion",
    "remember": "Una declaración permite llamar a una función. Para completar el enlace debe existir una definición compatible.",
    "related": [
      "lenguajes/c/compilacion-proyectos/headers-fuentes",
      "lenguajes/c/compilacion-proyectos/compilacion-separada"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/definicion/construir-subtotal",
        "title": "Construir un proyecto de tres archivos",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c subtotal.c -o programa &&\n    ./programa",
        "instructions": "Compila main.c y subtotal.c juntos. La cabecera compartida declara la interfaz que usa main.",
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
        "archive": "proyectos/compilacion-proyectos/definicion/construir-subtotal.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/fases-traduccion",
    "remember": "Usa -E para obtener texto preprocesado, -S para obtener ensamblador y -c para producir un objeto. El controlador también puede invocar el enlace.",
    "related": [
      "lenguajes/c/preprocesador/definicion",
      "lenguajes/c/compilacion-proyectos/compilacion-separada"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/fases-traduccion/conservar-intermedios",
        "title": "Generar los archivos intermedios",
        "language": "c",
        "code": "#define ESTADO 0\n\nint main(void) {\n    return ESTADO;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -E -P main.c -o main.i &&\n    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -S main.i -o main.s &&\n    cc -c main.s -o main.o &&\n    cc main.o -o programa &&\n    ./programa &&\n    printf '%s\\n' 'Programa enlazado'",
        "instructions": "Conserva el texto preprocesado, el ensamblador y el objeto. Observa cómo se expande `ESTADO` en `main.i`. La opción `-P` omite los marcadores de línea. La terminal confirma el resultado cuando el ejecutable termina con estado cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Programa enlazado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Programa enlazado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/unidades-traduccion",
    "remember": "Un nombre con enlace interno puede repetirse en unidades distintas. Cada unidad conserva su propia entidad.",
    "related": [
      "lenguajes/c/compilacion-proyectos/headers-fuentes",
      "lenguajes/c/variables-constantes/ambito"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/unidades-traduccion/separar-nombres-internos",
        "title": "Reutilizar un nombre con enlace interno",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"ajuste.h\"\n\nstatic int base = 10;\n\nint main(void) {\n    printf(\"%d\\n\", ajuste(base));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c ajuste.c -o programa &&\n    ./programa",
        "instructions": "Cada fuente guarda su propia variable static base. El programa suma ambos valores mediante la interfaz pública.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "13\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "ajuste.h",
            "language": "c",
            "code": "int ajuste(int cantidad);"
          },
          {
            "path": "ajuste.c",
            "language": "c",
            "code": "#include \"ajuste.h\"\n\nstatic int base = 3;\n\nint ajuste(int cantidad) {\n    return cantidad + base;\n}"
          }
        ],
        "archive": "proyectos/compilacion-proyectos/unidades-traduccion/separar-nombres-internos.zip",
        "textOutput": "13\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/headers-fuentes",
    "remember": "Incluye la cabecera en la implementación y en el código que la usa para que el compilador pueda comprobar la compatibilidad.",
    "related": [
      "lenguajes/c/compilacion-proyectos/unidades-traduccion",
      "lenguajes/c/preprocesador/include-guards"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/headers-fuentes/compartir-prototipo",
        "title": "Compartir un prototipo entre dos fuentes",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c subtotal.c -o programa &&\n    ./programa",
        "instructions": "Identifica la declaración de subtotal en subtotal.h y su implementación en subtotal.c.",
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
        "archive": "proyectos/compilacion-proyectos/headers-fuentes/compartir-prototipo.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/compilacion-separada",
    "remember": "Recompila los objetos afectados por un cambio de fuente o cabecera y vuelve a enlazar el programa.",
    "related": [
      "lenguajes/c/compilacion-proyectos/fases-traduccion",
      "lenguajes/c/depuracion/errores-enlace"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/compilacion-separada/enlazar-dos-objetos",
        "title": "Compilar dos objetos y enlazarlos",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c main.c -o main.o &&\n    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&\n    cc main.o subtotal.o -o programa &&\n    ./programa",
        "instructions": "Cambia el cálculo en subtotal.c, recompila subtotal.o y vuelve a enlazarlo con main.o.",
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
        "archive": "proyectos/compilacion-proyectos/compilacion-separada/enlazar-dos-objetos.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/bibliotecas-estaticas",
    "remember": "Presenta el archivo de biblioteca después del objeto que necesita sus símbolos. ar rcs crea el archivo y actualiza su índice.",
    "related": [
      "lenguajes/c/compilacion-proyectos/compilacion-separada",
      "lenguajes/c/compilacion-proyectos/bibliotecas-dinamicas"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/bibliotecas-estaticas/crear-archivo-estatico",
        "title": "Crear y usar una biblioteca estática propia",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&\n    ar rcs libsubtotal.a subtotal.o &&\n    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c libsubtotal.a -o programa &&\n    ./programa",
        "instructions": "Compila la implementación, archívala con ar y enlaza la biblioteca con el programa principal.",
        "requirements": "Compilador C17, ar y una terminal POSIX.",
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
        "archive": "proyectos/compilacion-proyectos/bibliotecas-estaticas/crear-archivo-estatico.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/bibliotecas-dinamicas",
    "remember": "El enlazador y el cargador resuelven rutas en momentos distintos. En este proyecto de prueba el ejecutable busca la biblioteca en su propia carpeta.",
    "related": [
      "lenguajes/c/compilacion-proyectos/bibliotecas-estaticas",
      "lenguajes/c/depuracion/portabilidad-abi"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/bibliotecas-dinamicas/cargar-biblioteca-vecina",
        "title": "Compartir una biblioteca desde la carpeta del ejecutable",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fPIC -c subtotal.c -o subtotal.o || exit 1\ncase \"$(uname -s)\" in\n    Linux) cc -shared -o libsubtotal.so subtotal.o &&\n        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -L. -lsubtotal -Wl,-rpath,'$ORIGIN' -o programa ;;\n    Darwin) cc -dynamiclib -Wl,-install_name,@executable_path/libsubtotal.dylib -o libsubtotal.dylib subtotal.o &&\n        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -L. -lsubtotal -o programa ;;\n    *) echo \"Este ejemplo requiere Linux o macOS\" >&2; exit 1 ;;\nesac && ./programa",
        "instructions": "Construye la biblioteca que corresponde a tu plataforma y ejecuta el programa junto a ella.",
        "requirements": "GCC o Clang con soporte C17, en Linux o macOS con una terminal POSIX.",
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
        "archive": "proyectos/compilacion-proyectos/bibliotecas-dinamicas/cargar-biblioteca-vecina.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/make",
    "remember": "Una cabecera compartida debe figurar como dependencia de los objetos que la incluyen. Las recetas de este Makefile empiezan con tabulación.",
    "related": [
      "lenguajes/c/compilacion-proyectos/headers-fuentes",
      "lenguajes/c/compilacion-proyectos/compilacion-separada"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/make/probar-proyecto-con-make",
        "title": "Construir el proyecto y ejecutar su prueba",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"subtotal.h\"\n\nint main(void) {\n    printf(\"Subtotal: %d\\n\", subtotal(3, 8));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "make -s test",
        "instructions": "Ejecuta el objetivo test. Si cambias subtotal.h, Make volverá a compilar ambos objetos antes de enlazar.",
        "requirements": "Compilador C17, GNU Make y una terminal POSIX.",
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
          },
          {
            "path": "Makefile",
            "language": "makefile",
            "code": "CFLAGS += -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors\n\nprograma: main.o subtotal.o\n\t$(CC) $(LDFLAGS) $^ $(LDLIBS) -o $@\n\n%.o: %.c subtotal.h\n\t$(CC) $(CPPFLAGS) $(CFLAGS) -c $< -o $@\n\n.PHONY: test clean\ntest: programa\n\t@resultado=$$(./programa) && test \"$$resultado\" = \"Subtotal: 24\" && printf \"%s\\n\" \"$$resultado\"\n\nclean:\n\trm -f main.o subtotal.o programa"
          }
        ],
        "archive": "proyectos/compilacion-proyectos/make/probar-proyecto-con-make.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/tipos-opacos",
    "remember": "El cliente maneja un puntero y llama a las funciones públicas. Documenta quién crea y quién libera el objeto.",
    "related": [
      "lenguajes/c/tipos-agregados/tipos-incompletos",
      "lenguajes/c/memoria-dinamica/propiedad"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/tipos-opacos/usar-contador-opaco",
        "title": "Usar un contador sin conocer sus miembros",
        "language": "c",
        "code": "#include <stdio.h>\n#include \"contador.h\"\n\nint main(void) {\n    Contador *contador = contador_nuevo();\n    if (contador == NULL) return 1;\n    contador_sumar(contador);\n    printf(\"%d\\n\", contador_valor(contador));\n    contador_liberar(contador);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c contador.c -o programa &&\n    ./programa",
        "instructions": "Crea el contador con la API, añade una unidad y libera el objeto después de consultarlo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "contador.h",
            "language": "c",
            "code": "#ifndef CONTADOR_H\n#define CONTADOR_H\n\ntypedef struct Contador Contador;\nContador *contador_nuevo(void);\nvoid contador_sumar(Contador *contador);\nint contador_valor(const Contador *contador);\nvoid contador_liberar(Contador *contador);\n\n#endif"
          },
          {
            "path": "contador.c",
            "language": "c",
            "code": "#include <limits.h>\n#include <stdlib.h>\n#include \"contador.h\"\n\nstruct Contador { int valor; };\n\nContador *contador_nuevo(void) {\n    Contador *contador = malloc(sizeof *contador);\n    if (contador != NULL) contador->valor = 0;\n    return contador;\n}\n\nvoid contador_sumar(Contador *contador) {\n    if (contador->valor < INT_MAX) ++contador->valor;\n}\n\nint contador_valor(const Contador *contador) { return contador->valor; }\nvoid contador_liberar(Contador *contador) { free(contador); }"
          }
        ],
        "archive": "proyectos/compilacion-proyectos/tipos-opacos/usar-contador-opaco.zip",
        "textOutput": "1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/compilacion-proyectos/interop-cpp",
    "remember": "Compila los archivos .c como C. Usa el controlador C++ para construir el ejecutable que contiene código C++ y enlazar su biblioteca estándar.",
    "related": [
      "lenguajes/c/compilacion-proyectos/headers-fuentes",
      "lenguajes/c/depuracion/portabilidad-abi"
    ],
    "examples": [
      {
        "id": "c/compilacion-proyectos/interop-cpp/llamar-c-desde-cpp",
        "title": "Llamar a una función C desde C++",
        "language": "c",
        "code": "#include \"subtotal.h\"\n\nint subtotal(int cantidad, int precio) {\n    return cantidad * precio;\n}",
        "filename": "subtotal.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&\n    c++ -std=c++17 -Wall -Wextra -pedantic-errors cliente.cpp subtotal.o -o programa &&\n    ./programa",
        "instructions": "Compila la implementación en modo C17 y enlázala con un cliente C++17.",
        "requirements": "Compiladores C17 y C++17 compatibles con el mismo target y una terminal POSIX.",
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
            "code": "#ifndef SUBTOTAL_H\n#define SUBTOTAL_H\n\n#ifdef __cplusplus\nextern \"C\" {\n#endif\n\nint subtotal(int cantidad, int precio);\n\n#ifdef __cplusplus\n}\n#endif\n\n#endif"
          },
          {
            "path": "cliente.cpp",
            "language": "cpp",
            "code": "#include <iostream>\n#include \"subtotal.h\"\n\nint main() {\n    std::cout << \"Subtotal: \" << subtotal(3, 8) << '\\n';\n}"
          }
        ],
        "archive": "proyectos/compilacion-proyectos/interop-cpp/llamar-c-desde-cpp.zip",
        "textOutput": "Subtotal: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
