// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/callables/definicion",
    "remember": "Un algoritmo puede recibir una operación sin fijar de antemano qué función realizará el trabajo.",
    "examples": [
      {
        "id": "cpp/callables/definicion/aplicar-operacion",
        "title": "Aplica una operación recibida como argumento",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class Operacion>\nint aplicar(int valor, Operacion operacion) {\n    return operacion(valor);\n}\n\nint main() {\n    const auto triple = [](int n) { return n * 3; };\n    std::cout << aplicar(4, triple) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa una lambda a una función genérica y verifica el resultado del cálculo.",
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
    "id": "lenguajes/cpp/callables/functors",
    "remember": "Guarda en el objeto los parámetros que cambian entre configuraciones, como el umbral de un filtro.",
    "examples": [
      {
        "id": "cpp/callables/functors/usar-umbral",
        "title": "Filtra con un umbral almacenado",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Aceptar {\n    int umbral;\n    bool operator()(int valor) const { return valor >= umbral; }\n};\n\nint main() {\n    const Aceptar puede_pasar{20};\n    std::cout << std::boolalpha << puede_pasar(19) << ' ' << puede_pasar(20) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea un objeto con un límite y comprueba una lectura que queda debajo y otra que llega al umbral.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/callables/lambdas",
    "remember": "La captura por valor conserva una copia. La captura por referencia usa el objeto original y exige que siga vivo.",
    "examples": [
      {
        "id": "cpp/callables/lambdas/comparar-capturas",
        "title": "Compara las dos capturas sobre el mismo dato",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int umbral = 3;\n    const auto copia = [umbral] { return umbral; };\n    const auto consulta = [&umbral] { return umbral; };\n    umbral = 8;\n    std::cout << copia() << ' ' << consulta() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia la variable después de crear las lambdas y observa qué valor lee cada una.",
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
    "id": "lenguajes/cpp/callables/lambdas-variantes",
    "remember": "Modificar una captura por valor cambia el estado interno de esa lambda. La variable exterior conserva su valor.",
    "examples": [
      {
        "id": "cpp/callables/lambdas-variantes/usar-auto-y-mutable",
        "title": "Reutiliza la operación y conserva un contador interno",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const auto doble = [](auto n) { return n + n; };\n    std::cout << doble(4) << ' ' << doble(1.5) << '\\n';\n    int original = 0;\n    auto cuenta = [original]() mutable { return ++original; };\n    std::cout << cuenta() << ' ' << cuenta() << ' ' << original << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Llama a la operación con valores de dos tipos y consulta el contador interno antes de leer su original.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 3\n1 2 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 3\n1 2 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/callables/function",
    "remember": "Comprueba si la envoltura tiene destino antes de llamarla. Una llamada sin destino lanza `std::bad_function_call`.",
    "examples": [
      {
        "id": "cpp/callables/function/cambiar-operacion",
        "title": "Cambia el invocable conservando su firma",
        "language": "cpp",
        "code": "#include <functional>\n#include <iostream>\n\nint main() {\n    std::function<int(int)> operacion;\n    if (!operacion) std::cout << \"vacía\\n\";\n    operacion = [](int n) { return n * 2; };\n    std::cout << operacion(5) << ' ';\n    operacion = [](int n) { return n * 3; };\n    std::cout << operacion(5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa una envoltura vacía y después utilízala con dos lambdas distintas.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "vacía\n10 15\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "vacía\n10 15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/callables/invoke",
    "remember": "Para un método, pasa primero el puntero al método y después el objeto y los argumentos de la llamada.",
    "examples": [
      {
        "id": "cpp/callables/invoke/invocar-metodo",
        "title": "Aplica un método a una instancia",
        "language": "cpp",
        "code": "#include <functional>\n#include <iostream>\n\nint main() {\n    struct Tarifa {\n        int por_unidad;\n        int calcular(int n) const { return por_unidad * n; }\n    };\n    const Tarifa preferente{70};\n    std::cout << std::invoke(&Tarifa::calcular, preferente, 5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa una tarifa al puntero a método y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "350\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "350\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/callables/predicados",
    "remember": "Para ordenar, mantén un orden débil estricto. Usa `<` para ordenar números ascendentemente, pues `<=` declararía que un valor va antes que sí mismo.",
    "examples": [
      {
        "id": "cpp/callables/predicados/separar-filtro-y-orden",
        "title": "Distingue un filtro de una regla de orden",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const auto disponible = [](int unidades) { return unidades > 0; };\n    const auto mas_barato = [](int a, int b) { return a < b; };\n    std::cout << std::boolalpha << disponible(2) << ' ' << disponible(0) << ' '\n              << mas_barato(12, 17) << ' ' << mas_barato(12, 12) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Prueba una condición de disponibilidad y compárala con el criterio que ordena dos precios.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
