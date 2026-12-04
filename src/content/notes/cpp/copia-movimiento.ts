// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/copia-movimiento/definicion",
    "remember": "Elige tipos que ya administren recursos para que los miembros especiales del tipo sigan sus reglas automáticamente.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/definicion/comprobar-definicion",
        "title": "Compara el original con una copia modificada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    struct Ficha { std::string nombre; };\n    Ficha original{\"Sensor\"};\n    auto copia = original;\n    copia.nombre = \"Cable\";\n    std::cout << original.nombre << ' ' << copia.nombre << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara el original con una copia modificada y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor Cable\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor Cable\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/constructor-copia",
    "remember": "Un constructor T(const T&) puede copiar desde un objeto const. Si los miembros representan propiedad, sus tipos deben expresar cómo copiarla.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/constructor-copia/comprobar-constructor-copia",
        "title": "Observa una copia que instancia un objeto nuevo",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Marcador {\n        int nivel;\n        explicit Marcador(int n) : nivel(n) {}\n        Marcador(const Marcador& otro) : nivel(otro.nivel) { std::cout << \"copia\\n\"; }\n    };\n    const Marcador origen{3};\n    Marcador copia{origen};\n    copia.nivel = 7;\n    std::cout << origen.nivel << ' ' << copia.nivel << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa una copia que instancia un objeto nuevo y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "copia\n3 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "copia\n3 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/asignacion-copia",
    "remember": "Devuelve T& desde un operador de asignación usual y conserva un estado válido incluso en autoasignación.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/asignacion-copia/comprobar-asignacion-copia",
        "title": "Copia el valor a una instancia ya construida",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Medidor {\n        int nivel;\n        Medidor& operator=(const Medidor& otro) {\n            nivel = otro.nivel;\n            std::cout << \"asignación\\n\";\n            return *this;\n        }\n    };\n    Medidor salida{1};\n    const Medidor entrada{4};\n    salida = entrada;\n    std::cout << salida.nivel << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Copia el valor a una instancia ya construida y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "asignación\n4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "asignación\n4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/rvalue",
    "remember": "Una variable con nombre es una expresión lvalue al usar su nombre, incluso si se declaró como referencia rvalue.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/rvalue/comprobar-rvalue",
        "title": "Distingue una variable con nombre del temporal",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const auto usar = [] (int&&) { std::cout << \"temporal\\n\"; };\n    usar(7);\n    int&& referencia = 9;\n    const auto leer = [] (int&) { std::cout << \"variable\\n\"; };\n    leer(referencia);\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Distingue una variable con nombre del temporal y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "temporal\nvariable\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "temporal\nvariable\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/move",
    "remember": "En tipos estándar, el objeto movido sigue válido según su contrato. No supongas que toda cadena movida quede vacía.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/move/comprobar-move",
        "title": "Asigna un valor nuevo al origen después de mover",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <utility>\n\nint main() {\n    std::string origen{\"Sensor\"};\n    std::string destino{std::move(origen)};\n    origen = \"Cable\";\n    std::cout << destino << ' ' << origen << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Asigna un valor nuevo al origen después de mover y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor Cable\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor Cable\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/operaciones-movimiento",
    "remember": "Si el tipo establece un estado posterior preciso, compruébalo. unique_ptr queda vacío cuando transfiere la propiedad.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/operaciones-movimiento/comprobar-operaciones-movimiento",
        "title": "Transfiere el mismo recurso por construcción y asignación",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto origen = std::make_unique<int>(7);\n    auto paso = std::move(origen);\n    auto final = std::make_unique<int>(1);\n    final = std::move(paso);\n    std::cout << std::boolalpha << (origen == nullptr) << ' ' << (paso == nullptr) << ' ' << *final << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Transfiere el mismo recurso por construcción y asignación y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/default-delete",
    "remember": "Puedes permitir construcción y movimiento, pero prohibir copia de un objeto que representa propiedad exclusiva.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/default-delete/comprobar-default-delete",
        "title": "Consulta qué operaciones conserva un tipo",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\nint main() {\n    struct Llave {\n        Llave() = default;\n        Llave(const Llave&) = delete;\n        Llave(Llave&&) = default;\n    };\n    std::cout << std::boolalpha << std::is_default_constructible_v<Llave> << ' '\n              << std::is_copy_constructible_v<Llave> << ' ' << std::is_move_constructible_v<Llave> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta qué operaciones conserva un tipo y comprueba el resultado.",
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
      },
      {
        "id": "cpp/copia-movimiento/default-delete/rechazar-copia",
        "title": "Comprueba que una llave no se puede copiar",
        "language": "cpp",
        "code": "struct Llave {\n    Llave() = default;\n    Llave(const Llave&) = delete;\n};\nint main() {\n    const Llave original;\n    const Llave copia{original};\n    (void)copia;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Comprueba que una llave no se puede copiar y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 7,
          "fragment": "deleted"
        },
        "textOutput": "deleted",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/reglas-especiales",
    "remember": "Combina RAII y miembros con propiedad clara antes de escribir funciones especiales personalizadas.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/reglas-especiales/comprobar-reglas-especiales",
        "title": "Delega la copia profunda al contenedor",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    struct Serie { std::vector<int> valores; };\n    Serie base{{19, 21}};\n    auto editada = base;\n    editada.valores.push_back(22);\n    std::cout << base.valores.size() << ' ' << editada.valores.size() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Delega la copia profunda al contenedor y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/raii",
    "remember": "Un dueño automático se destruye al salir del bloque, incluso por retorno temprano o por una excepción que desenrolle el bloque.",
    "related": [
      "lenguajes/cpp/memoria/vida-util",
      "lenguajes/cpp/excepciones/stack-unwinding"
    ],
    "examples": [
      {
        "id": "cpp/copia-movimiento/raii/comprobar-raii",
        "title": "Observa la liberación tras un retorno temprano",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Sesion {\n        Sesion() { std::cout << \"adquirir\\n\"; }\n        ~Sesion() { std::cout << \"liberar\\n\"; }\n    };\n    const auto tarea = [] { Sesion sesión; return 7; };\n    const int estado = tarea();\n    std::cout << \"estado \" << estado << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa la liberación tras un retorno temprano y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "adquirir\nliberar\nestado 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "adquirir\nliberar\nestado 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/unique-ptr",
    "remember": "Mueve el unique_ptr para transferir propiedad. Usa su acceso prestado únicamente mientras siga vivo el dueño.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/unique-ptr/comprobar-unique-ptr",
        "title": "Abandona la propiedad al transferir un recurso",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto dueño = std::make_unique<int>(18);\n    auto siguiente = std::move(dueño);\n    std::cout << std::boolalpha << (dueño == nullptr) << ' ' << *siguiente << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Abandona la propiedad al transferir un recurso y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true 18\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true 18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/shared-ptr",
    "remember": "El recurso se destruye cuando se pierde la última propiedad fuerte. Compartir propiedad no sincroniza las operaciones sobre el objeto.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/shared-ptr/comprobar-shared-ptr",
        "title": "Libera el recurso cuando sale su último dueño",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n\nint main() {\n    struct Recurso { ~Recurso() { std::cout << \"liberado\\n\"; } };\n    auto primero = std::make_shared<Recurso>();\n    auto segundo = primero;\n    primero.reset();\n    std::cout << segundo.use_count() << \"\\nvivo\\n\";\n    segundo.reset();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Libera el recurso cuando sale su último dueño y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\nvivo\nliberado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\nvivo\nliberado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/weak-ptr",
    "remember": "Usa el resultado de lock para acceder. Si devuelve un puntero vacío, ya no queda un dueño fuerte.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/weak-ptr/comprobar-weak-ptr",
        "title": "Distingue un objeto vivo de una referencia expirada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n\nint main() {\n    auto dueño = std::make_shared<int>(8);\n    std::weak_ptr<int> vista = dueño;\n    if (auto prestado = vista.lock()) std::cout << *prestado << '\\n';\n    dueño.reset();\n    if (!vista.lock()) std::cout << \"expirado\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Distingue un objeto vivo de una referencia expirada y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\nexpirado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8\nexpirado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/copia-movimiento/propiedad",
    "remember": "Usa const T& para una lectura obligatoria prestada. Recibe unique_ptr por valor cuando la función adquiere la propiedad.",
    "examples": [
      {
        "id": "cpp/copia-movimiento/propiedad/comprobar-propiedad",
        "title": "Presta el dato y conserva al dueño",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n\nint main() {\n    const auto consultar = [](const int& prestado) { std::cout << prestado << '\\n'; };\n    auto dueño = std::make_unique<int>(18);\n    consultar(*dueño);\n    std::cout << *dueño << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Presta el dato y conserva al dueño y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n18\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18\n18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
