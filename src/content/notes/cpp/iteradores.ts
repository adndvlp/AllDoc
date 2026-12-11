// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/iteradores/definicion",
    "remember": "Un intervalo se expresa como `[primero, último)`. La posición final se usa como límite y no se desreferencia.",
    "examples": [
      {
        "id": "cpp/iteradores/definicion/recorrer-intervalo",
        "title": "Reúne valores con un par de iteradores",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    const std::vector<int> medidas{2, 4, 6};\n    int total = 0;\n    for (auto it = medidas.begin(); it != medidas.end(); ++it) total += *it;\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Avanza desde el inicio hasta la posición final y suma solo los elementos del intervalo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/iteradores/begin-end",
    "remember": "Comprueba si inicio y fin coinciden antes de leer el primer elemento. Coinciden para un intervalo vacío.",
    "examples": [
      {
        "id": "cpp/iteradores/begin-end/leer-primer-elemento",
        "title": "Lee el primer elemento solo si existe",
        "language": "cpp",
        "code": "#include <initializer_list>\n#include <iostream>\n#include <vector>\n\nint main() {\n    const std::vector<int> vacio, medidas{21, 22};\n    for (const auto* serie : {&vacio, &medidas}) {\n        const auto inicio = serie->cbegin();\n        if (inicio == serie->cend()) std::cout << \"vacío\\n\";\n        else std::cout << \"Primero: \" << *inicio << '\\n';\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa iteradores constantes para distinguir una colección vacía de otra con mediciones.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "vacío\nPrimero: 21\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "vacío\nPrimero: 21\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/iteradores/categorias",
    "remember": "Un algoritmo de ordenación como `std::sort` requiere acceso aleatorio. Los iteradores de `list` son bidireccionales.",
    "examples": [
      {
        "id": "cpp/iteradores/categorias/distinguir-categorias",
        "title": "Comprueba tres capacidades de iterador",
        "language": "cpp",
        "code": "#include <forward_list>\n#include <iostream>\n#include <iterator>\n#include <list>\n#include <vector>\n\nint main() {\n    std::cout << std::boolalpha << std::contiguous_iterator<std::vector<int>::iterator> << ' '\n              << std::random_access_iterator<std::list<int>::iterator> << ' '\n              << std::forward_iterator<std::forward_list<int>::iterator> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara los requisitos que cumplen los iteradores de un vector, una lista y una lista de un solo enlace.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/iteradores/advance-distance",
    "remember": "El cálculo es constante para iteradores de acceso aleatorio y puede ser lineal en otras categorías. Respeta los límites de la secuencia.",
    "examples": [
      {
        "id": "cpp/iteradores/advance-distance/medir-desplazamiento",
        "title": "Avanza y mide lo que falta en una lista",
        "language": "cpp",
        "code": "#include <iostream>\n#include <iterator>\n#include <list>\n\nint main() {\n    const std::list<int> datos{3, 5, 8};\n    const auto primero = datos.cbegin();\n    auto segundo = std::next(primero);\n    std::cout << *primero << ' ' << *segundo << ' ' << std::distance(segundo, datos.cend()) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Avanza con una copia y comprueba que el iterador original conserva su posición.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 5 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 5 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/iteradores/reverse-iterator",
    "remember": "Incrementar el iterador inverso avanza hacia el comienzo de la secuencia original.",
    "examples": [
      {
        "id": "cpp/iteradores/reverse-iterator/recorrer-hacia-atras",
        "title": "Lee medidas del final al inicio",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 3> datos{2, 5, 9};\n    for (auto it = datos.rbegin(); it != datos.rend(); ++it) {\n        std::cout << (it == datos.rbegin() ? \"\" : \" \") << *it;\n    }\n    std::cout << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Recorre el mismo array en sentido inverso y compáralo con el orden inicial.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9 5 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9 5 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/iteradores/insercion",
    "remember": "`std::copy` hacia `back_inserter` puede agregar elementos en un vector inicialmente vacío.",
    "examples": [
      {
        "id": "cpp/iteradores/insercion/copiar-con-insercion",
        "title": "Copia a un destino que crece",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n#include <iterator>\n#include <vector>\n\nint main() {\n    const std::array<int, 3> datos{2, 5, 8};\n    std::vector<int> destino;\n    std::copy(datos.begin(), datos.end(), std::back_inserter(destino));\n    std::cout << destino.size() << ' ' << destino.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Copia una serie fija a un vector vacío sin reservar posiciones de escritura de antemano.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/iteradores/invalidacion",
    "remember": "Una reasignación del vector invalida sus iteradores anteriores. Guarda un índice solo si el orden y las posiciones que necesitas se conservan.",
    "examples": [
      {
        "id": "cpp/iteradores/invalidacion/volver-a-obtener-iterador",
        "title": "Recupera la posición tras reasignar",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> datos{2, 5};\n    const auto posicion = 1;\n    datos.reserve(datos.capacity() + 1);\n    datos.push_back(8);\n    const auto actual = datos.cbegin() + posicion;\n    std::cout << *actual << ' ' << datos.size() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Fuerza una reserva mayor que la capacidad actual y utiliza un iterador nuevo para volver al segundo elemento.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
