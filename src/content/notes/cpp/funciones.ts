// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/funciones/definicion",
    "remember": "Al llamar a una función, cada argumento inicializa su parámetro. `return` entrega el valor de regreso a quien hizo la llamada.",
    "related": [
      "lenguajes/cpp/funciones/referencias"
    ],
    "examples": [
      {
        "id": "cpp/funciones/definicion/calcular-doble",
        "title": "Calcular el doble de una cantidad",
        "language": "cpp",
        "code": "#include <iostream>\n\nint doble(int cantidad) {\n    return cantidad * 2;\n}\n\nint main() {\n    std::cout << doble(3) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo && ./ejemplo",
        "instructions": "Llama a una función con un entero y usa el valor que devuelve.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/referencias",
    "remember": "Una referencia `T&` permite modificar el objeto original. Si asignas a la referencia, cambia el valor del objeto al que está vinculada.",
    "note": "`incrementar(4)` produce un error de compilación. Para este parámetro `int&`, declara un entero modificable y pasa esa variable.",
    "related": [
      "lenguajes/cpp/funciones/definicion"
    ],
    "examples": [
      {
        "id": "cpp/funciones/referencias/modificar-valor",
        "title": "Modificar el valor original",
        "language": "cpp",
        "code": "#include <iostream>\n\nvoid incrementar(int& valor) {\n    ++valor;\n}\n\nint main() {\n    int cantidad{4};\n    incrementar(cantidad);\n    std::cout << cantidad << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo && ./ejemplo",
        "instructions": "Observa cómo `incrementar` modifica `cantidad`. Después cambia su valor inicial de `4` a `9` y comprueba que el programa imprime `10`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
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
  }
];
