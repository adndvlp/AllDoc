// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/excepciones/definicion",
    "remember": "Documenta qué errores devuelve una operación y cuáles propaga como excepciones.",
    "examples": [
      {
        "id": "cpp/excepciones/definicion/comprobar-definicion",
        "title": "Transforma una excepción en un estado de operación",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    const auto validar = [](int n) { if (n < 0) throw std::invalid_argument{\"cantidad\"}; };\n    try { validar(-1); }\n    catch (const std::invalid_argument&) { std::cout << \"operación inválida\\n\"; }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Transforma una excepción en un estado de operación y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "operación inválida\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "operación inválida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/try-catch",
    "remember": "Captura por referencia const y ordena primero los tipos más específicos.",
    "examples": [
      {
        "id": "cpp/excepciones/try-catch/comprobar-try-catch",
        "title": "Captura un fallo de rango y continúa",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    try { throw std::out_of_range{\"fuera\"}; }\n    catch (const std::out_of_range& problema) { std::cout << problema.what() << '\\n'; }\n    std::cout << \"sigue\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Captura un fallo de rango y continúa y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fuera\nsigue\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "fuera\nsigue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/throw",
    "remember": "Relanza con throw; dentro del manejador para conservar el tipo original. Sin una excepción activa, esa forma termina el programa.",
    "examples": [
      {
        "id": "cpp/excepciones/throw/comprobar-throw",
        "title": "Registra el fallo antes de relanzar",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    try {\n        try { throw std::out_of_range{\"fuera\"}; }\n        catch (const std::exception&) { std::cout << \"registrado\\n\"; throw; }\n    } catch (const std::out_of_range& problema) {\n        std::cout << problema.what() << '\\n';\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Registra el fallo antes de relanzar y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "registrado\nfuera\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "registrado\nfuera\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/exception",
    "remember": "Para una prueba reproducible, usa un mensaje que defina el ejemplo o verifica el tipo que exige la biblioteca.",
    "examples": [
      {
        "id": "cpp/excepciones/exception/comprobar-exception",
        "title": "Maneja diferentes tipos mediante su clase base",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    for (int caso : {0, 1}) {\n        try {\n            if (caso == 0) throw std::invalid_argument{\"argumento\"};\n            throw std::out_of_range{\"rango\"};\n        } catch (const std::exception& problema) {\n            std::cout << problema.what() << '\\n';\n        }\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Maneja diferentes tipos mediante su clase base y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "argumento\nrango\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "argumento\nrango\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/stack-unwinding",
    "remember": "Los recursos deben tener dueño antes de una operación que pueda fallar.",
    "related": [
      "lenguajes/cpp/clases/destructor",
      "lenguajes/cpp/copia-movimiento/raii"
    ],
    "examples": [
      {
        "id": "cpp/excepciones/stack-unwinding/comprobar-stack-unwinding",
        "title": "Comprueba el orden de destrucción al lanzar",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    struct Marca {\n        char nombre;\n        explicit Marca(char id) : nombre(id) { std::cout << \"adquirir \" << nombre << '\\n'; }\n        ~Marca() { std::cout << \"liberar \" << nombre << '\\n'; }\n    };\n    try {\n        Marca a{'A'}, b{'B'};\n        throw std::runtime_error{\"fallo\"};\n    } catch (const std::runtime_error&) {\n        std::cout << \"capturada\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba el orden de destrucción al lanzar y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "adquirir A\nadquirir B\nliberar B\nliberar A\ncapturada\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "adquirir A\nadquirir B\nliberar B\nliberar A\ncapturada\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/noexcept",
    "remember": "Si una excepción escapa a noexcept, se llama a std::terminate. Usa la declaración cuando puedas cumplirla.",
    "examples": [
      {
        "id": "cpp/excepciones/noexcept/comprobar-noexcept",
        "title": "Consulta dos contratos de llamada sin ejecutarlos",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    const auto fijo = []() noexcept { return 7; };\n    const auto variable = []() { throw std::runtime_error{\"fallo\"}; };\n    std::cout << std::boolalpha << noexcept(fijo()) << ' ' << noexcept(variable()) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta dos contratos de llamada sin ejecutarlos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/garantias",
    "remember": "Para preservar el estado anterior, valida y prepara el cambio antes de la operación que lo confirma.",
    "examples": [
      {
        "id": "cpp/excepciones/garantias/comprobar-garantias",
        "title": "Conserva el estado si la actualización falla",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    int nivel = 5;\n    const auto actualizar = [&nivel](int nuevo) {\n        if (nuevo < 0) throw std::invalid_argument{\"nivel\"};\n        nivel = nuevo;\n    };\n    try { actualizar(-2); }\n    catch (const std::invalid_argument&) { std::cout << nivel << '\\n'; }\n    actualizar(8);\n    std::cout << nivel << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Conserva el estado si la actualización falla y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/error-code",
    "remember": "Compara la condición con un valor de std::errc cuando sea aplicable y evita depender del mensaje localizado.",
    "examples": [
      {
        "id": "cpp/excepciones/error-code/comprobar-error-code",
        "title": "Distingue el error de una operación satisfactoria",
        "language": "cpp",
        "code": "#include <iostream>\n#include <system_error>\n\nint main() {\n    const auto verificar = [](int n) {\n        return n < 0 ? std::make_error_code(std::errc::invalid_argument) : std::error_code{};\n    };\n    if (verificar(-3) == std::errc::invalid_argument) std::cout << \"inválido\\n\";\n    if (!verificar(2)) std::cout << \"correcto\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Distingue el error de una operación satisfactoria y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "inválido\ncorrecto\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "inválido\ncorrecto\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/excepciones/assert",
    "remember": "Usa comprobaciones normales para datos externos. Con NDEBUG, assert puede desaparecer y su argumento dejar de evaluarse.",
    "examples": [
      {
        "id": "cpp/excepciones/assert/comprobar-assert",
        "title": "Comprueba una capacidad constante y una invariante local",
        "language": "cpp",
        "code": "#include <array>\n#include <cassert>\n#include <iostream>\n\nint main() {\n    constexpr std::array<int, 3> muestras{1, 2, 3};\n    static_assert(muestras.size() == 3);\n    const int total = muestras[0] + muestras[1];\n    assert(total == 3);\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba una capacidad constante y una invariante local y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
