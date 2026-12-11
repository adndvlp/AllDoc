// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/utilidades/definicion",
    "remember": "Elige un tipo que exprese el contrato del resultado. Usa `optional` cuando una consulta pueda terminar sin un valor.",
    "related": [
      "lenguajes/cpp/utilidades/optional",
      "lenguajes/cpp/utilidades/variant"
    ],
    "examples": [
      {
        "id": "cpp/utilidades/definicion/consultar-valor-opcional",
        "title": "Devuelve el primer elemento solo si existe",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <optional>\n#include <span>\n\nint main() {\n    const auto primero = [](std::span<const int> datos) -> std::optional<int> {\n        if (datos.empty()) return std::nullopt;\n        return datos.front();\n    };\n    const std::array<int, 2> lecturas{19, 21};\n    const std::array<int, 0> vacio{};\n    for (auto valor : {primero(lecturas), primero(vacio)}) {\n        if (valor) std::cout << *valor << '\\n';\n        else std::cout << \"sin lectura\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta un array de medidas y un array vacío mediante la misma función.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19\nsin lectura\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "19\nsin lectura\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/pair-tuple",
    "remember": "Usa nombres de miembros con `struct` si los campos requieren significado de dominio más allá de su posición.",
    "related": [
      "lenguajes/cpp/tipos-compuestos/structured-bindings"
    ],
    "examples": [
      {
        "id": "cpp/utilidades/pair-tuple/agrupar-datos",
        "title": "Lee una pareja y descompón una tupla",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <tuple>\n#include <utility>\n\nint main() {\n    const std::pair extremos{18, 22};\n    const std::tuple datos{std::string{\"Sensor\"}, 21, true};\n    const auto& [nombre, grados, activo] = datos;\n    std::cout << extremos.first << \" · \" << nombre << ' ' << grados << ' ' << std::boolalpha << activo << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta la primera posición de la pareja y asigna nombres a los tres campos de la tupla.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18 · Sensor 21 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18 · Sensor 21 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/optional",
    "remember": "Consulta el estado antes de desreferenciar o usa `value_or` para proporcionar un valor de respaldo.",
    "examples": [
      {
        "id": "cpp/utilidades/optional/elegir-valor-o-respaldo",
        "title": "Busca una medición presente y otra ausente",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n#include <optional>\n\nint main() {\n    const std::array<int, 3> datos{4, 7, 12};\n    const auto buscar = [&](int clave) -> std::optional<int> {\n        const auto posicion = std::find(datos.begin(), datos.end(), clave);\n        if (posicion == datos.end()) return std::nullopt;\n        return *posicion;\n    };\n    std::cout << buscar(7).value_or(-1) << ' ' << buscar(99).value_or(-1) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Muestra el dato encontrado y el valor de respaldo elegido cuando no hay coincidencia.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 -1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 -1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/variant",
    "remember": "El visitante debe aceptar todas las alternativas posibles. Usa `get_if` si solo necesitas comprobar una en particular.",
    "examples": [
      {
        "id": "cpp/utilidades/variant/visitar-dos-alternativas",
        "title": "Procesa una lectura numérica y un estado textual",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <variant>\n\nint main() {\n    std::variant<int, std::string> dato{21};\n    const auto mostrar = [](const auto& valor) { std::cout << valor << '\\n'; };\n    std::visit(mostrar, dato);\n    dato = std::string{\"sin señal\"};\n    std::visit(mostrar, dato);\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia la alternativa activa y deja que el mismo visitante imprima ambas formas.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "21\nsin señal\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "21\nsin señal\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/any",
    "remember": "La variante de `any_cast` que recibe un puntero devuelve nulo si el tipo no coincide. Si conoces todas las alternativas, considera `variant`.",
    "examples": [
      {
        "id": "cpp/utilidades/any/comprobar-tipo-guardado",
        "title": "Consulta un valor sin lanzar ante un tipo distinto",
        "language": "cpp",
        "code": "#include <any>\n#include <iostream>\n#include <string>\n\nint main() {\n    const std::any resultado{7};\n    if (const auto* entero = std::any_cast<int>(&resultado)) std::cout << *entero << '\\n';\n    if (!std::any_cast<std::string>(&resultado)) std::cout << \"sin texto\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Extrae el entero y comprueba que una extracción como cadena no encuentra un valor compatible.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\nsin texto\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\nsin texto\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/cmath",
    "remember": "Comprueba el dominio de la operación. Para presentar una cantidad decimal, elige una precisión de salida que tenga sentido para la medida.",
    "examples": [
      {
        "id": "cpp/utilidades/cmath/medir-diagonal",
        "title": "Calcula una diagonal y redondea hacia arriba",
        "language": "cpp",
        "code": "#include <cmath>\n#include <iostream>\n\nint main() {\n    const double diagonal = std::hypot(3.0, 4.0);\n    std::cout << diagonal << ' ' << std::ceil(3.2) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Calcula la diagonal de lados 3 y 4 y redondea hacia arriba un precio expresado en unidades.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/numeric",
    "remember": "`iota` escribe valores consecutivos en un rango existente. `gcd` y `lcm` operan sobre enteros representables.",
    "related": [
      "lenguajes/cpp/algoritmos-stl/accumulate"
    ],
    "examples": [
      {
        "id": "cpp/utilidades/numeric/generar-serie",
        "title": "Rellena una serie y compara dos relaciones numéricas",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <numeric>\n\nint main() {\n    std::array<int, 3> ids{};\n    std::iota(ids.begin(), ids.end(), 4);\n    std::cout << ids.front() << ' ' << ids.back() << ' ' << std::gcd(18, 12) << ' ' << std::lcm(18, 12) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Rellena el array desde 4 y calcula el divisor y múltiplo comunes de dos enteros pequeños.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 6 6 36\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 6 6 36\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/random",
    "remember": "Una semilla fija ayuda a reproducir pruebas. La secuencia exacta de una distribución puede variar entre bibliotecas, así que comprueba propiedades como el intervalo.",
    "examples": [
      {
        "id": "cpp/utilidades/random/verificar-distribucion",
        "title": "Comprueba límites y repetibilidad con semilla fija",
        "language": "cpp",
        "code": "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 motor_a{47}, motor_b{47};\n    std::uniform_int_distribution<int> dado_a{1, 6}, dado_b{1, 6};\n    bool igual = true, en_intervalo = true;\n    for (int i = 0; i < 10; ++i) {\n        const int a = dado_a(motor_a);\n        const int b = dado_b(motor_b);\n        igual = igual && a == b;\n        en_intervalo = en_intervalo && a >= 1 && a <= 6;\n    }\n    std::cout << std::boolalpha << igual << ' ' << en_intervalo << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea dos motores y dos distribuciones iguales. Comprueba que las tiradas coinciden y siempre quedan entre 1 y 6.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/chrono",
    "remember": "Usa `steady_clock` para medir intervalos. Convertir a una unidad entera más gruesa descarta la fracción.",
    "examples": [
      {
        "id": "cpp/utilidades/chrono/convertir-duracion",
        "title": "Convierte una duración sin depender del reloj",
        "language": "cpp",
        "code": "#include <chrono>\n#include <iostream>\n\nint main() {\n    using namespace std::chrono;\n    const auto total = milliseconds{1500} + milliseconds{250};\n    std::cout << total.count() << ' ' << duration_cast<seconds>(total).count() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Suma dos duraciones conocidas y compara el conteo en milisegundos y en segundos enteros.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1750 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1750 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/regex",
    "remember": "Usa cadenas literales sin escapes de C++ para leer el patrón con facilidad. Consulta los grupos solo si la coincidencia fue válida.",
    "examples": [
      {
        "id": "cpp/utilidades/regex/validar-codigo",
        "title": "Valida un código y extrae el sufijo",
        "language": "cpp",
        "code": "#include <iostream>\n#include <regex>\n\nint main() {\n    const std::regex patron{R\"(SEN-([0-9]{2}))\"};\n    std::cmatch partes;\n    if (!std::regex_match(\"SEN-07\", partes, patron)) return 1;\n    std::cout << partes[1] << ' ' << std::boolalpha << std::regex_match(\"SEN-07X\", patron) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Captura dos dígitos en un código confirmado y comprueba que un carácter adicional impide la coincidencia completa.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "07 false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "07 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/utilidades/format",
    "remember": "Los campos de formato permiten fijar ancho y precisión. Comprueba que la biblioteca estándar de tu compilador incluya `<format>`.",
    "examples": [
      {
        "id": "cpp/utilidades/format/comprobar-format",
        "title": "Alinea un código y fija la precisión de una medida",
        "language": "cpp",
        "code": "#include <format>\n#include <iostream>\n\nint main() {\n    const auto etiqueta = std::format(\"Ref {:04d} · {:.1f} V\", 7, 2.5);\n    std::cout << etiqueta << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Rellena el identificador hasta cuatro dígitos con ceros y muestra el voltaje con un decimal.",
        "requirements": "GCC o Clang con C++20 y una biblioteca estándar que incluya <format>.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ref 0007 · 2.5 V\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Ref 0007 · 2.5 V\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
