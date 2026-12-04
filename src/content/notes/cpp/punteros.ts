// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/punteros/definicion",
    "remember": "Antes de desreferenciar verifica que haya un objeto vivo del tipo adecuado accesible desde el puntero.",
    "examples": [
      {
        "id": "cpp/punteros/definicion/comprobar-definicion",
        "title": "Lee una medición mediante un puntero",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int medicion = 19;\n    const int* vista = &medicion;\n    std::cout << *vista << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee una medición mediante un puntero y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "19\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/direccion-indireccion",
    "remember": "Modificar *p modifica el objeto apuntado. Asignar otro valor a p cambia el puntero.",
    "examples": [
      {
        "id": "cpp/punteros/direccion-indireccion/comprobar-direccion-indireccion",
        "title": "Actualiza un entero a través de su dirección",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int saldo = 12;\n    int* direccion = &saldo;\n    *direccion += 3;\n    std::cout << saldo << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Actualiza un entero a través de su dirección y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "15\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/nullptr",
    "remember": "Comprueba el puntero antes de desreferenciarlo. Un valor distinto de nullptr tampoco garantiza vida útil.",
    "examples": [
      {
        "id": "cpp/punteros/nullptr/comprobar-nullptr",
        "title": "Distingue una selección ausente de una válida",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int cantidad = 12;\n    const int* elegido = nullptr;\n    if (!elegido) std::cout << \"sin selección\\n\";\n    elegido = &cantidad;\n    if (elegido) std::cout << *elegido << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Distingue una selección ausente de una válida y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sin selección\n12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sin selección\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/const-punteros",
    "remember": "Const junto al tipo apuntado limita el acceso al objeto. Const junto al nombre del puntero limita su reasignación.",
    "examples": [
      {
        "id": "cpp/punteros/const-punteros/comprobar-const-punteros",
        "title": "Cambia la vista y modifica desde el acceso permitido",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int a = 5, b = 5;\n    const int* lectura = &a;\n    int* const fijo = &a;\n    *fijo = 8;\n    std::cout << *lectura << ' ';\n    lectura = &b;\n    std::cout << *lectura << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia la vista y modifica desde el acceso permitido y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/puntero-referencia",
    "remember": "Al asignar a una referencia escribes en el objeto enlazado. Al asignar a un puntero cambias su destino.",
    "examples": [
      {
        "id": "cpp/punteros/puntero-referencia/comprobar-puntero-referencia",
        "title": "Actualiza el original y redirige el puntero",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int a = 3, b = 9;\n    int& alias = a;\n    int* destino = &a;\n    alias = 4;\n    destino = &b;\n    std::cout << a << ' ' << *destino << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Actualiza el original y redirige el puntero y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/array-decay",
    "remember": "Un parámetro escrito como T[] se ajusta a T*. Pasa también el tamaño o utiliza un rango que lo conserve.",
    "examples": [
      {
        "id": "cpp/punteros/array-decay/comprobar-array-decay",
        "title": "Pasa el origen y la longitud por separado",
        "language": "cpp",
        "code": "#include <iostream>\n#include <iterator>\n\nint main() {\n    int datos[]{18, 20, 22};\n    const auto mostrar = [](const int* inicio, std::size_t n) {\n        if (n != 0) std::cout << n << ' ' << *inicio << '\\n';\n    };\n    mostrar(datos, std::size(datos));\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa el origen y la longitud por separado y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 18\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/aritmetica-punteros",
    "remember": "Puedes formar la posición posterior al último elemento y compararla o restarla dentro del mismo array. No la desreferencies.",
    "examples": [
      {
        "id": "cpp/punteros/aritmetica-punteros/comprobar-aritmetica-punteros",
        "title": "Mide el tramo sin leer fuera",
        "language": "cpp",
        "code": "#include <iostream>\n#include <iterator>\n\nint main() {\n    int datos[]{3, 5, 8, 10};\n    const int* primero = datos;\n    const int* fin = datos + std::size(datos);\n    std::cout << fin - primero << ' ' << *(fin - 1) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Mide el tramo sin leer fuera y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/puntero-struct",
    "remember": "Usa -> después de comprobar que el puntero designa un objeto vivo.",
    "examples": [
      {
        "id": "cpp/punteros/puntero-struct/comprobar-puntero-struct",
        "title": "Actualiza las unidades mediante el puntero al registro",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Producto { int id; int unidades; };\n    Producto caja{7, 3};\n    auto* p = &caja;\n    --p->unidades;\n    std::cout << caja.id << ' ' << caja.unidades << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Actualiza las unidades mediante el puntero al registro y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/parametros-retorno",
    "remember": "Una función puede devolver una dirección tomada del rango recibido si el llamador mantiene vivo ese rango.",
    "examples": [
      {
        "id": "cpp/punteros/parametros-retorno/comprobar-parametros-retorno",
        "title": "Devuelve un préstamo o nullptr",
        "language": "cpp",
        "code": "#include <iostream>\n#include <iterator>\n\nint main() {\n    const auto buscar = [](const int* inicio, std::size_t n, int clave) -> const int* {\n        for (std::size_t i = 0; i < n; ++i) if (inicio[i] == clave) return inicio + i;\n        return nullptr;\n    };\n    const int ids[]{3, 7, 9};\n    for (int clave : {7, 8}) {\n        if (const int* hallado = buscar(ids, std::size(ids), clave)) std::cout << *hallado << '\\n';\n        else std::cout << \"no existe\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Devuelve un préstamo o nullptr y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\nno existe\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\nno existe\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/punteros-funciones",
    "remember": "Los paréntesis de int (*)(int) distinguen el puntero a función de una función que devuelve un puntero.",
    "examples": [
      {
        "id": "cpp/punteros/punteros-funciones/comprobar-punteros-funciones",
        "title": "Cambia de operación sin cambiar la llamada",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    using Operacion = int (*)(int);\n    Operacion elegido = [](int n) { return n * 2; };\n    std::cout << elegido(4) << ' ';\n    elegido = [](int n) { return n * 3; };\n    std::cout << elegido(4) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia de operación sin cambiar la llamada y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/punteros/dangling",
    "remember": "Termina los préstamos antes de destruir el dueño. Poner a nullptr una variable no actualiza copias del puntero.",
    "related": [
      "lenguajes/cpp/memoria/vida-util",
      "lenguajes/cpp/cadenas/string-view",
      "lenguajes/cpp/copia-movimiento/propiedad"
    ],
    "examples": [
      {
        "id": "cpp/punteros/dangling/comprobar-dangling",
        "title": "Termina el préstamo antes de salir del ámbito",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int* vista = nullptr;\n    {\n        const int medicion = 29;\n        vista = &medicion;\n        std::cout << *vista << '\\n';\n        vista = nullptr;\n    }\n    if (!vista) std::cout << \"préstamo cerrado\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Termina el préstamo antes de salir del ámbito y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "29\npréstamo cerrado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "29\npréstamo cerrado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
