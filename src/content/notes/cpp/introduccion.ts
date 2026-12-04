// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/introduccion/definicion",
    "remember": "Un archivo `.cpp` contiene código fuente. El compilador y el enlazador preparan el ejecutable.",
    "examples": [
      {
        "id": "cpp/introduccion/definicion/comprobar-definicion",
        "title": "Imprimir un mensaje desde C++",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Hola, C++\" << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia el mensaje entre comillas y observa qué escribe el ejecutable en la salida estándar.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Hola, C++\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Hola, C++\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/introduccion/main",
    "remember": "Llegar al final de `main` equivale a `return 0`. Usa un estado distinto de cero para indicar un fallo.",
    "examples": [
      {
        "id": "cpp/introduccion/main/comprobar-main",
        "title": "Mostrar un mensaje y devolver estado cero",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Programa listo\" << '\\n';\n    return 0;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica la línea que se imprime y el valor que `main` devuelve al sistema.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Programa listo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Programa listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/introduccion/comentarios",
    "remember": "Los comentarios de bloque no se anidan. Explica la razón de una decisión o una condición que el código por sí solo no muestra.",
    "examples": [
      {
        "id": "cpp/introduccion/comentarios/comprobar-comentarios",
        "title": "Documentar una conversión de unidades",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    // La tarifa está expresada en centavos.\n    const int centavos_por_unidad{250};\n    /* Conservamos la cuenta en enteros para no perder centavos. */\n    std::cout << 3 * centavos_por_unidad << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Conserva el resultado de 750 centavos al cambiar el texto de los comentarios.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "750\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "750\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/introduccion/identificadores",
    "remember": "Para nombres portables en ASCII, empieza con una letra y sigue con letras, números o guiones bajos. Evita los nombres reservados que contienen `__` o comienzan con un guion bajo seguido de mayúscula.",
    "examples": [
      {
        "id": "cpp/introduccion/identificadores/comprobar-identificadores",
        "title": "Usar un nombre que describe su unidad",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int espera_segundos{30};\n    std::cout << espera_segundos << \" s\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "El nombre `espera_segundos` identifica el dato y su unidad. Cambia el valor inicial para comprobar qué parte se actualiza.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "30 s\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "30 s\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/introduccion/compilar-ejecutar",
    "remember": "`-c` produce un objeto y se detiene antes del enlace. Ejecuta `./ejemplo` solo cuando el enlace termina correctamente.",
    "examples": [
      {
        "id": "cpp/introduccion/compilar-ejecutar/comprobar-compilar-ejecutar",
        "title": "Compilar un objeto y enlazar el ejecutable",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::cout << 6 * 7 << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o &&\n    c++ main.o -o ejemplo && ./ejemplo",
        "instructions": "Conserva `main.o` después del primer paso e identifica en qué momento aparece `ejemplo`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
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
    "id": "lenguajes/cpp/introduccion/diagnosticos",
    "remember": "Primero identifica la fase y luego lee el diagnóstico asociado a tu código. Dos compiladores pueden describir el mismo problema con mensajes distintos.",
    "examples": [
      {
        "id": "cpp/introduccion/diagnosticos/nombre-sin-declarar",
        "title": "Detectar un nombre que no se ha declarado",
        "language": "cpp",
        "code": "int main() {\n    return limite_ausente;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Localiza `limite_ausente` en el diagnóstico y declara ese entero antes del `return` para corregir el programa.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 2,
          "fragment": "limite_ausente"
        },
        "textOutput": "limite_ausente",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "cpp/introduccion/diagnosticos/variable-sin-usar",
        "title": "Observar una advertencia por una variable sin uso",
        "language": "cpp",
        "code": "int main() {\n    int sin_usar{4};\n    return 0;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o",
        "instructions": "Comprueba que se genera `main.o`. Usa la variable en el `return` para eliminar la advertencia.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "advertencia",
          "fragment": "sin_usar"
        },
        "textOutput": "sin_usar",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "cpp/introduccion/diagnosticos/definicion-sin-enlazar",
        "title": "Detectar una función declarada cuya definición falta en el enlace",
        "language": "cpp",
        "code": "int calcular_total();\n\nint main() {\n    return calcular_total();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o &&\n    c++ main.o -o ejemplo",
        "instructions": "Comprueba que se genera `main.o`. Define `calcular_total` con la misma firma para que el enlace pueda completarse.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "enlace",
          "fragment": "calcular_total"
        },
        "textOutput": "calcular_total",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/introduccion/argumentos-main",
    "remember": "Comprueba `argc` antes de usar un argumento. En la terminal, las comillas conservan un texto con espacios como un solo argumento.",
    "examples": [
      {
        "id": "cpp/introduccion/argumentos-main/comprobar-argumentos-main",
        "title": "Leer un nombre recibido desde la terminal",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main(int argc, char* argv[]) {\n    if (argc != 2) {\n        std::cerr << \"Uso: ejemplo NOMBRE\\n\";\n        return 1;\n    }\n\n    std::cout << \"Hola, \" << argv[1] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo 'Ana María'",
        "instructions": "Pasa `Ana María` como un argumento entre comillas. Ejecuta el programa sin argumentos para ver el diagnóstico de uso.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Hola, Ana María\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "Ana María"
        ],
        "textOutput": "Hola, Ana María\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
