// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/entrada-salida/definicion",
    "remember": "`std::cin` recibe la entrada, `std::cout` escribe resultados y `std::cerr` es apropiado para diagnósticos.",
    "examples": [
      {
        "id": "cpp/entrada-salida/definicion/comprobar-definicion",
        "title": "Leer una medida y mostrar su valor en una línea",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int medida{};\n    if (!(std::cin >> medida)) {\n        std::cerr << \"Se esperaba un entero\\n\";\n        return 1;\n    }\n    std::cout << \"Medida: \" << medida << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' '12' | ./ejemplo",
        "instructions": "Envía `12` por la entrada estándar y comprueba cómo se presenta la salida con su etiqueta.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Medida: 12\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "12\n",
        "textOutput": "Medida: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/cout",
    "remember": "Agrega espacios y saltos de línea donde deban aparecer. El flujo no añade separadores automáticamente.",
    "examples": [
      {
        "id": "cpp/entrada-salida/cout/comprobar-cout",
        "title": "Construir una línea con texto y números",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int aprobadas{3};\n    std::cout << \"Aprobadas: \" << aprobadas << \" de \" << 5 << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ubica en la cadena de inserciones los dos números, sus separadores y el salto final.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Aprobadas: 3 de 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Aprobadas: 3 de 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/cin",
    "remember": "Una lectura correcta del tipo no garantiza un dato válido para tu programa. Comprueba también el rango admitido.",
    "examples": [
      {
        "id": "cpp/entrada-salida/cin/comprobar-cin",
        "title": "Leer y validar una cantidad no negativa",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int cantidad{};\n    if (!(std::cin >> cantidad) || cantidad < 0) {\n        std::cerr << \"Cantidad inválida\\n\";\n        return 1;\n    }\n    std::cout << \"Cantidad: \" << cantidad << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' '4' | ./ejemplo",
        "instructions": "Ejecuta el programa con `4` y después con `-1` para distinguir un valor aceptado de uno fuera de rango.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cantidad: 4\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "4\n",
        "textOutput": "Cantidad: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/cerr-clog",
    "remember": "Reserva `std::cout` para resultados y separa los diagnósticos. Un programa que procesa la salida puede tratar cada canal por separado.",
    "examples": [
      {
        "id": "cpp/entrada-salida/cerr-clog/comprobar-cerr-clog",
        "title": "Distinguir el registro, el error y el estado de salida",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::clog << \"Registro: inicio\\n\" << std::flush;\n    std::cerr << \"Error simulado\\n\";\n    return 1;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Separa la salida normal y la de errores en tu terminal para comprobar dónde quedan las dos líneas.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "Registro: inicio\nError simulado\n",
          "status": 1
        },
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/endl-flush",
    "remember": "Usa un salto normal en líneas ordinarias. Solicita el vaciado cuando sea necesario entregar lo pendiente, por ejemplo antes de esperar una respuesta.",
    "examples": [
      {
        "id": "cpp/entrada-salida/endl-flush/comprobar-endl-flush",
        "title": "Combinar un salto de línea y un vaciado explícito",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Uno\" << std::endl;\n    std::cout << \"Dos\" << std::flush;\n    std::cout << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Localiza qué operación añade un salto y cuál solo entrega los caracteres pendientes.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Uno\nDos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Uno\nDos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/getline",
    "remember": "La lectura por líneas conserva los espacios internos. Comprueba si la lectura tuvo éxito antes de usar el texto.",
    "examples": [
      {
        "id": "cpp/entrada-salida/getline/comprobar-getline",
        "title": "Leer un nombre con espacios",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre;\n    if (!std::getline(std::cin, nombre)) {\n        std::cerr << \"Falta el nombre\\n\";\n        return 1;\n    }\n    std::cout << \"Nombre: [\" << nombre << \"]\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' 'Ana María' | ./ejemplo",
        "instructions": "Verifica que el espacio interno de `Ana María` aparece entre los corchetes de la salida.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Nombre: [Ana María]\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "Ana María\n",
        "textOutput": "Nombre: [Ana María]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/ws-ignore",
    "remember": "Para pasar a la siguiente línea sin quitar sus espacios iniciales, descarta la línea actual con `ignore`. Usa `std::ws` cuando sí quieras omitir espacios y líneas vacías.",
    "examples": [
      {
        "id": "cpp/entrada-salida/ws-ignore/comprobar-ws-ignore",
        "title": "Pasar de una lectura numérica a dos lecturas por línea",
        "language": "cpp",
        "code": "#include <iostream>\n#include <limits>\n#include <string>\n\nint main() {\n    int codigo{};\n    std::string primera;\n    std::string segunda;\n\n    if (!(std::cin >> codigo)) {\n        std::cerr << \"Falta el código\\n\";\n        return 1;\n    }\n    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');\n    if (!std::getline(std::cin, primera) || !std::getline(std::cin >> std::ws, segunda)) {\n        std::cerr << \"Faltan las líneas\\n\";\n        return 1;\n    }\n\n    std::cout << codigo << \": [\" << primera << \"] [\" << segunda << \"]\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' '7 resto descartado' '  primera' '' '  segunda' | ./ejemplo",
        "instructions": "Compara los espacios conservados en `primera` con los que consume `std::ws` antes de `segunda`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7: [  primera] [segunda]\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "7 resto descartado\n  primera\n\n  segunda\n",
        "textOutput": "7: [  primera] [segunda]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/estado-flujo",
    "remember": "El fin de entrada se detecta al leer. Para continuar tras un error de formato, restablece el estado con `clear()` y descarta el dato que causó el fallo.",
    "examples": [
      {
        "id": "cpp/entrada-salida/estado-flujo/comprobar-estado-flujo",
        "title": "Distinguir formato incorrecto y fin de entrada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <limits>\n\nint main() {\n    int dato{};\n    std::cin >> dato;\n    std::cout << std::boolalpha << \"Formato: good=\" << std::cin.good()\n              << \" fail=\" << std::cin.fail() << \" bad=\" << std::cin.bad()\n              << \" eof=\" << std::cin.eof() << '\\n';\n\n    std::cin.clear();\n    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');\n    std::cin >> dato;\n    std::cout << \"Fin: eof=\" << std::cin.eof() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' 'abc' | ./ejemplo",
        "instructions": "Lee los indicadores después del texto inválido y después de descartar la línea y llegar al fin de entrada.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Formato: good=false fail=true bad=false eof=false\nFin: eof=true\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "abc\n",
        "textOutput": "Formato: good=false fail=true bad=false eof=false\nFin: eof=true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/entrada-salida/formato",
    "remember": "`fixed` y la precisión persisten en el flujo. Si necesitas alinear varias columnas, aplica `setw` a cada valor.",
    "examples": [
      {
        "id": "cpp/entrada-salida/formato/comprobar-formato",
        "title": "Alinear un importe y mostrar dos decimales",
        "language": "cpp",
        "code": "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << '|' << std::fixed << std::setprecision(2)\n              << std::setw(8) << 12.5 << \"|\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa los separadores `|` para contar los caracteres del campo y localizar el relleno.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "|   12.50|\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "|   12.50|\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
