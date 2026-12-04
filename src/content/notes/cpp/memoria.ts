// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/memoria/definicion",
    "remember": "Distingue la duración del espacio de las operaciones de construcción y destrucción del objeto.",
    "examples": [
      {
        "id": "cpp/memoria/definicion/comprobar-definicion",
        "title": "Observa cuándo acaba la vida del recurso",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Registro {\n        Registro() { std::cout << \"abierto\\n\"; }\n        ~Registro() { std::cout << \"cerrado\\n\"; }\n    };\n    { Registro registro; }\n    std::cout << \"fuera\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa cuándo acaba la vida del recurso y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "abierto\ncerrado\nfuera\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "abierto\ncerrado\nfuera\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/vida-util",
    "remember": "El alcance del nombre y la duración del objeto pueden ser diferentes aunque la declaración esté dentro de una función.",
    "examples": [
      {
        "id": "cpp/memoria/vida-util/comprobar-vida-util",
        "title": "Distingue el contador local del estático",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const auto visitar = [] {\n        int local = 0;\n        static int total = 0;\n        std::cout << ++local << ' ' << ++total << '\\n';\n    };\n    visitar();\n    visitar();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Distingue el contador local del estático y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1\n1 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1\n1 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/new-delete",
    "remember": "Cada asignación exitosa con new necesita un dueño claro. En código ordinario, encarga la liberación a unique_ptr o un contenedor.",
    "examples": [
      {
        "id": "cpp/memoria/new-delete/comprobar-new-delete",
        "title": "Construye un entero y libera su reserva",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int* dueño = new int{18};\n    const int copia = *dueño;\n    delete dueño;\n    dueño = nullptr;\n    std::cout << copia << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Construye un entero y libera su reserva y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/new-delete-array",
    "remember": "El par debe coincidir. Conserva la longitud para recorrer el array o usa std::vector.",
    "examples": [
      {
        "id": "cpp/memoria/new-delete-array/comprobar-new-delete-array",
        "title": "Conserva los valores antes de liberar el array",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int* lista = new int[3]{2, 3, 4};\n    const int suma = lista[0] + lista[1] + lista[2];\n    delete[] lista;\n    std::cout << suma << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Conserva los valores antes de liberar el array y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/errores-memoria",
    "remember": "Expresa la propiedad con RAII. Deja de usar los préstamos antes de que se destruya el dueño.",
    "examples": [
      {
        "id": "cpp/memoria/errores-memoria/comprobar-errores-memoria",
        "title": "Libera el recurso una vez desde el dueño",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n\nint main() {\n    struct Recurso {\n        ~Recurso() { std::cout << \"liberado\\n\"; }\n    };\n    auto dueño = std::make_unique<Recurso>();\n    std::cout << \"uso\\n\";\n    dueño.reset();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Libera el recurso una vez desde el dueño y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "uso\nliberado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "uso\nliberado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/ub",
    "remember": "Comprueba precondiciones antes de operar. Un resultado observado no convierte una operación indefinida en válida.",
    "examples": [
      {
        "id": "cpp/memoria/ub/comprobar-ub",
        "title": "Comprueba los dos caminos antes de sumar",
        "language": "cpp",
        "code": "#include <iostream>\n#include <limits>\n\nint main() {\n    const auto sumar_uno = [](int valor) {\n        if (valor == std::numeric_limits<int>::max()) std::cout << \"fuera de rango\\n\";\n        else std::cout << valor + 1 << '\\n';\n    };\n    sumar_uno(std::numeric_limits<int>::max());\n    sumar_uno(7);\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba los dos caminos antes de sumar y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fuera de rango\n8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "fuera de rango\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/copia-registros",
    "remember": "Identifica si los miembros son dueños o préstamos. Un vector de enteros copia sus elementos.",
    "examples": [
      {
        "id": "cpp/memoria/copia-registros/comprobar-copia-registros",
        "title": "Compara el alias compartido con el vector copiado",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    int base = 1;\n    struct Vista { int* datos; };\n    Vista original{&base};\n    const auto copia_vista = original;\n    *copia_vista.datos = 8;\n    struct Registro { std::vector<int> datos; };\n    Registro registro{{3}};\n    auto copia_registro = registro;\n    copia_registro.datos[0] = 9;\n    std::cout << base << ' ' << registro.datos[0] << ' ' << copia_registro.datos[0] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara el alias compartido con el vector copiado y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 3 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 3 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/listas-enlazadas",
    "remember": "Antes de destruir un nodo, guarda la posición siguiente. Cada nodo del ejemplo se libera en el mismo dueño.",
    "examples": [
      {
        "id": "cpp/memoria/listas-enlazadas/comprobar-listas-enlazadas",
        "title": "Recorre dos nodos y libera ambos",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    struct Nodo { int dato; std::unique_ptr<Nodo> siguiente; };\n    auto cola = std::make_unique<Nodo>(Nodo{5, nullptr});\n    auto lista = std::make_unique<Nodo>(Nodo{2, std::move(cola)});\n    std::cout << lista->dato << ' ' << lista->siguiente->dato << '\\n';\n    while (lista) {\n        auto siguiente = std::move(lista->siguiente);\n        lista = std::move(siguiente);\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Recorre dos nodos y libera ambos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/memoria/contenedores-memoria",
    "remember": "Usa std::vector si necesitas una secuencia dinámica contigua con tamaño administrado.",
    "examples": [
      {
        "id": "cpp/memoria/contenedores-memoria/comprobar-contenedores-memoria",
        "title": "Cambia de tamaño y recorre los datos que existen",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> datos{3, 6};\n    datos.push_back(9);\n    std::cout << datos[0] << ' ' << datos[1] << ' ' << datos[2] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia de tamaño y recorre los datos que existen y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 6 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 6 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
