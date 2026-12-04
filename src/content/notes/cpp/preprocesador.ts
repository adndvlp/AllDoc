// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/preprocesador/definicion",
    "remember": "Una declaración permite compilar el uso. Para una función usada normalmente también hace falta una definición durante el enlace.",
    "related": [
      "lenguajes/cpp/preprocesador/traduccion-enlazado"
    ],
    "examples": [
      {
        "id": "cpp/preprocesador/definicion/comprobar-definicion",
        "title": "Combina una declaración con su definición",
        "language": "cpp",
        "code": "#include <iostream>\n\nint duplicar(int valor);\nint main() { std::cout << duplicar(4) << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp doble.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Combina una declaración con su definición y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "doble.cpp",
            "language": "cpp",
            "code": "int duplicar(int valor) { return valor * 2; }"
          }
        ],
        "archive": "proyectos/preprocesador/definicion/comprobar-definicion.zip",
        "textOutput": "8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/include",
    "remember": "Incluye directamente la cabecera que declara lo que usas. \"#include entre comillas\" se usa habitualmente para archivos del proyecto.",
    "examples": [
      {
        "id": "cpp/preprocesador/include/comprobar-include",
        "title": "Importa una constante definida en una cabecera",
        "language": "cpp",
        "code": "#include <iostream>\n\n#include \"config.h\"\nint main() {\n    std::cout << capacidad << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Importa una constante definida en una cabecera y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "config.h",
            "language": "c",
            "code": "inline constexpr int capacidad = 8;"
          }
        ],
        "archive": "proyectos/preprocesador/include/comprobar-include.zip",
        "textOutput": "8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/include-guards",
    "remember": "Usa una macro con nombre único para cada cabecera.",
    "examples": [
      {
        "id": "cpp/preprocesador/include-guards/comprobar-include-guards",
        "title": "Incluye la misma cabecera dos veces sin redefinir su tipo",
        "language": "cpp",
        "code": "#include <iostream>\n\n#include \"medida.h\"\n#include \"medida.h\"\nint main() { std::cout << Medida{7}.valor << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Incluye la misma cabecera dos veces sin redefinir su tipo y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "medida.h",
            "language": "c",
            "code": "#ifndef ALLDOC_CPP_MEDIDA_H\n#define ALLDOC_CPP_MEDIDA_H\n\nstruct Medida { int valor; };\n\n#endif"
          }
        ],
        "archive": "proyectos/preprocesador/include-guards/comprobar-include-guards.zip",
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/define",
    "remember": "Prefiere constexpr o una función para expresar valores u operaciones con tipos. Evita pasar efectos secundarios a una macro.",
    "examples": [
      {
        "id": "cpp/preprocesador/define/comprobar-define",
        "title": "Expande una macro con una expresión como argumento",
        "language": "cpp",
        "code": "#include <iostream>\n\n#define CUADRADO(x) ((x) * (x))\nint main() {\n    std::cout << CUADRADO(2 + 3) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Expande una macro con una expresión como argumento y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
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
    "id": "lenguajes/cpp/preprocesador/compilacion-condicional",
    "remember": "Un nombre controlado por el comando de compilación permite seleccionar capacidades de la plataforma.",
    "examples": [
      {
        "id": "cpp/preprocesador/compilacion-condicional/comprobar-compilacion-condicional",
        "title": "Genera dos ejecutables con opciones distintas",
        "language": "cpp",
        "code": "#include <iostream>\n\n#ifdef DETALLE\nconstexpr const char* modo = \"detallado\";\n#else\nconstexpr const char* modo = \"normal\";\n#endif\nint main() { std::cout << modo << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o normal &&\n    ./normal &&\nc++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -DDETALLE main.cpp -o detallado &&\n    ./detallado",
        "instructions": "Genera dos ejecutables con opciones distintas y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "normal\ndetallado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "normal\ndetallado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/traduccion-enlazado",
    "remember": "Compila cada archivo .cpp con -c y enlaza los objetos con el driver de C++.",
    "related": [
      "lenguajes/cpp/colecciones-basicas/definicion"
    ],
    "examples": [
      {
        "id": "cpp/preprocesador/traduccion-enlazado/comprobar-traduccion-enlazado",
        "title": "Compila dos unidades y enlaza sus objetos",
        "language": "cpp",
        "code": "#include <iostream>\n\n#include \"tasas.h\"\nint main() { std::cout << sumar_tasa(6) << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o &&\nc++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c tasas.cpp -o tasas.o &&\nc++ main.o tasas.o -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compila dos unidades y enlaza sus objetos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "tasas.h",
            "language": "c",
            "code": "int sumar_tasa(int base);"
          },
          {
            "path": "tasas.cpp",
            "language": "cpp",
            "code": "#include \"tasas.h\"\n\nint sumar_tasa(int base) { return base + 3; }"
          }
        ],
        "archive": "proyectos/preprocesador/traduccion-enlazado/comprobar-traduccion-enlazado.zip",
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/namespace",
    "remember": "Califica los nombres al usar dos APIs distintas que ofrecen el mismo identificador.",
    "examples": [
      {
        "id": "cpp/preprocesador/namespace/comprobar-namespace",
        "title": "Llama a dos funciones homónimas sin ambigüedad",
        "language": "cpp",
        "code": "#include <iostream>\n\nnamespace ventas { int total() { return 5; } }\nnamespace bodega { int total() { return 8; } }\nint main() { std::cout << ventas::total() << ' ' << bodega::total() << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Llama a dos funciones homónimas sin ambigüedad y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/linkage-odr",
    "remember": "Para un objeto ordinario compartido, coloca la declaración extern en una cabecera y la definición en un único archivo.",
    "examples": [
      {
        "id": "cpp/preprocesador/linkage-odr/comprobar-linkage-odr",
        "title": "Comparte una variable con una única definición",
        "language": "cpp",
        "code": "#include <iostream>\n\n#include \"limite.h\"\nint main() { std::cout << limite << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp limite.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comparte una variable con una única definición y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "limite.h",
            "language": "c",
            "code": "extern int limite;"
          },
          {
            "path": "limite.cpp",
            "language": "cpp",
            "code": "#include \"limite.h\"\n\nint limite = 12;"
          }
        ],
        "archive": "proyectos/preprocesador/linkage-odr/comprobar-linkage-odr.zip",
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/preprocesador/bibliotecas",
    "remember": "La biblioteca dinámica debe estar disponible al ejecutar. Las extensiones y la búsqueda dependen del sistema.",
    "examples": [
      {
        "id": "cpp/preprocesador/bibliotecas/comprobar-bibliotecas",
        "title": "Usa la misma función desde una biblioteca estática y una dinámica",
        "language": "cpp",
        "code": "#include <iostream>\n\n#include \"saldo.h\"\nint main() { std::cout << con_cargo(15) << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fPIC -c saldo.cpp -o saldo.o &&\nar rcs libsaldo.a saldo.o &&\nc++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp ./libsaldo.a -o estatico &&\n./estatico || exit 1\n\ncase \"$(uname -s)\" in\n    Linux)\n        c++ -shared saldo.o -o libsaldo.so &&\n        c++ -std=c++20 main.cpp ./libsaldo.so -Wl,-rpath,'$ORIGIN' -o dinamico\n        ;;\n    Darwin)\n        c++ -dynamiclib saldo.o -Wl,-install_name,@rpath/libsaldo.dylib -o libsaldo.dylib &&\n        c++ -std=c++20 main.cpp ./libsaldo.dylib -Wl,-rpath,@executable_path -o dinamico\n        ;;\n    *)\n        printf '%s\\n' 'Este comando requiere Linux o macOS' >&2\n        exit 1\n        ;;\nesac && ./dinamico",
        "instructions": "Usa la misma función desde una biblioteca estática y una dinámica y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20, ar y una terminal POSIX en Linux o macOS.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "17\n17\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "saldo.h",
            "language": "c",
            "code": "int con_cargo(int importe);"
          },
          {
            "path": "saldo.cpp",
            "language": "cpp",
            "code": "#include \"saldo.h\"\n\nint con_cargo(int importe) { return importe + 2; }"
          }
        ],
        "archive": "proyectos/preprocesador/bibliotecas/comprobar-bibliotecas.zip",
        "textOutput": "17\n17\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
