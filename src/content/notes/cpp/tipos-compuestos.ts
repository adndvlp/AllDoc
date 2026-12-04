// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/tipos-compuestos/definicion",
    "remember": "Usa un array para valores repetidos y un registro cuando cada campo tenga un significado distinto.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/definicion/comprobar-definicion",
        "title": "Lee los miembros de una estación",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Estacion { const char* ciudad; int temperaturas[2]; };\n    Estacion costa{\"Mar\", {18, 21}};\n    std::cout << costa.ciudad << \": \" << costa.temperaturas[0] << ' ' << costa.temperaturas[1] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee los miembros de una estación y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Mar: 18 21\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Mar: 18 21\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/arrays",
    "remember": "Una inicialización con llaves y menos valores que elementos deja los enteros restantes en cero.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/arrays/comprobar-arrays",
        "title": "Comprueba el elemento omitido al inicializar",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int lecturas[3]{7, 5};\n    std::cout << lecturas[0] << ' ' << lecturas[1] << ' ' << lecturas[2] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba el elemento omitido al inicializar y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 5 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 5 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/indices",
    "remember": "Valida los índices externos antes de acceder. Un acceso fuera del intervalo tiene comportamiento indefinido.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/indices/comprobar-indices",
        "title": "Rechaza el índice negativo",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int datos[]{10, 12, 14};\n    for (int i : {-1, 1}) {\n        if (i < 0 || i >= 3) std::cout << \"fuera\\n\";\n        else std::cout << datos[i] << '\\n';\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Rechaza el índice negativo y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fuera\n12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "fuera\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/matrices",
    "remember": "Escribe matriz[fila][columna]. En C++20 matriz[fila,columna] usa la expresión coma y no designa dos índices.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/matrices/comprobar-matrices",
        "title": "Suma cada columna",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int tabla[2][3]{{1, 3, 6}, {3, 6, 8}};\n    for (int j = 0; j < 3; ++j) std::cout << (j ? \" \" : \"\") << tabla[0][j] + tabla[1][j];\n    std::cout << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Suma cada columna y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 9 14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 9 14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/std-array",
    "remember": "El número de elementos forma parte del tipo. std::array<int, 0> representa un intervalo fijo vacío.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/std-array/comprobar-std-array",
        "title": "Copia un array de tamaño fijo",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n\nint main() {\n    std::array<int, 2> original{7, 9};\n    auto copia = original;\n    copia[0] = 3;\n    std::cout << original.size() << ' ' << original[0] << ' ' << copia[0] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Copia un array de tamaño fijo y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 7 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 7 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/range-for",
    "remember": "Usa auto& para modificar cada elemento y const auto& para leer objetos sin copiarlos.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/range-for/comprobar-range-for",
        "title": "Actualiza las unidades por referencia",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int unidades[]{2, 3, 4};\n    for (auto& valor : unidades) valor *= 2;\n    std::cout << unidades[0] << ' ' << unidades[1] << ' ' << unidades[2] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Actualiza las unidades por referencia y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 6 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 6 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/struct",
    "remember": "Los inicializadores designados de C++20 siguen el orden de declaración.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/struct/comprobar-struct",
        "title": "Inicializa un producto por nombre de miembro",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    struct Producto { std::string nombre; int precio; int unidades; };\n    const Producto cable{.nombre = \"Cable USB\", .precio = 3500, .unidades = 3};\n    std::cout << cable.nombre << \": \" << cable.precio * cable.unidades << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Inicializa un producto por nombre de miembro y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cable USB: 10500\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Cable USB: 10500\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/enum",
    "remember": "Usa el nombre calificado y convierte de manera explícita si necesitas su representación.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/enum/comprobar-enum",
        "title": "Distingue dos estados del inventario",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    enum class Estado { agotado, disponible };\n    const Estado actual{Estado::disponible};\n    std::cout << (actual == Estado::disponible ? \"en stock\" : \"agotado\")\n              << ' ' << static_cast<int>(actual) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Distingue dos estados del inventario y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "en stock 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "en stock 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/union",
    "remember": "Conserva una etiqueta si otras partes del programa necesitan conocer el miembro activo. std::variant puede administrarla.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/union/comprobar-union",
        "title": "Cambia el miembro activo antes de leer",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    union Lectura { int cuenta; double medida; };\n    Lectura valor{.cuenta = 8};\n    std::cout << valor.cuenta << '\\n';\n    valor.medida = 2.5;\n    std::cout << valor.medida << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia el miembro activo antes de leer y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n2.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8\n2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-compuestos/structured-bindings",
    "remember": "auto [a, b] inicializa un objeto interno por valor. auto& [a, b] enlaza al objeto original.",
    "examples": [
      {
        "id": "cpp/tipos-compuestos/structured-bindings/comprobar-structured-bindings",
        "title": "Modifica un miembro mediante su nuevo nombre",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Tramo { int distancia; int tiempo; };\n    Tramo trayecto{10, 3};\n    auto& [distancia, tiempo] = trayecto;\n    distancia += 2;\n    std::cout << trayecto.distancia << ' ' << tiempo << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Modifica un miembro mediante su nuevo nombre y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "12 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
