// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/cadenas/definicion",
    "remember": "Elige std::string si necesitas conservar el texto cuando desaparezca el original.",
    "examples": [
      {
        "id": "cpp/cadenas/definicion/comprobar-definicion",
        "title": "Conserva un nombre después de editar el original",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre{\"Sensor\"};\n    const std::string copia{nombre};\n    nombre = \"Cable\";\n    std::cout << copia << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Conserva un nombre después de editar el original y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/string",
    "remember": "Las posiciones cuentan elementos char. El significado de cada elemento depende de la codificación.",
    "examples": [
      {
        "id": "cpp/cadenas/string/comprobar-string",
        "title": "Agrega un sufijo al identificador",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string id{\"ref\"};\n    id += \"-07\";\n    std::cout << id << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Agrega un sufijo al identificador y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ref-07\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "ref-07\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/size-empty-at",
    "remember": "at(size()) lanza std::out_of_range porque el índice queda fuera del intervalo.",
    "examples": [
      {
        "id": "cpp/cadenas/size-empty-at/comprobar-size-empty-at",
        "title": "Consulta el tamaño y maneja el índice inválido",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n#include <string>\n\nint main() {\n    const std::string clave{\"ref\"};\n    if (!clave.empty()) std::cout << clave.size() << ' ' << clave.at(0) << '\\n';\n    try { std::cout << clave.at(clave.size()) << '\\n'; }\n    catch (const std::out_of_range&) { std::cout << \"fuera\\n\"; }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta el tamaño y maneja el índice inválido y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 r\nfuera\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 r\nfuera\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/concatenacion-comparacion",
    "remember": "Construye un std::string explícito si quieres concatenar dos literales.",
    "examples": [
      {
        "id": "cpp/cadenas/concatenacion-comparacion/comprobar-concatenacion-comparacion",
        "title": "Compara códigos con un prefijo común",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    const auto a = std::string{\"A-\"} + \"02\";\n    const auto b = std::string{\"A-\"} + \"10\";\n    if (a < b) std::cout << a << \" antes de \" << b << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara códigos con un prefijo común y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "A-02 antes de A-10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "A-02 antes de A-10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/find-npos",
    "remember": "Comprueba npos antes de operar con el índice o de pasarlo a substr.",
    "examples": [
      {
        "id": "cpp/cadenas/find-npos/comprobar-find-npos",
        "title": "Localiza un separador y comprueba la ausencia",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    const std::string texto{\"Sensor:18\"};\n    auto posicion = texto.find(':');\n    if (posicion != std::string::npos) std::cout << posicion << '\\n';\n    if (texto.find(',') == std::string::npos) std::cout << \"sin coma\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Localiza un separador y comprueba la ausencia y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\nsin coma\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6\nsin coma\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/substr",
    "remember": "El segundo argumento es una longitud. Si supera el resto de la cadena, el segmento termina al final.",
    "examples": [
      {
        "id": "cpp/cadenas/substr/comprobar-substr",
        "title": "Extrae las dos partes de un código",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    const std::string codigo{\"SEN-018\"};\n    std::cout << codigo.substr(0, 3) << ' ' << codigo.substr(4) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Extrae las dos partes de un código y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "SEN 018\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "SEN 018\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/modificacion",
    "remember": "Recalcula los índices posteriores si la edición cambió la longitud de la cadena.",
    "examples": [
      {
        "id": "cpp/cadenas/modificacion/comprobar-modificacion",
        "title": "Normaliza una etiqueta en tres pasos",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre{\"[sensor_1]\"};\n    nombre.erase(0, 1);\n    nombre.erase(nombre.size() - 1);\n    nombre.replace(6, 2, \"2\");\n    nombre.insert(6, \"-\");\n    std::cout << nombre << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Normaliza una etiqueta en tres pasos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sensor-2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sensor-2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/conversion",
    "remember": "Usa la posición final para detectar un sufijo sobrante. Contempla valores inválidos o fuera de rango.",
    "examples": [
      {
        "id": "cpp/cadenas/conversion/comprobar-conversion",
        "title": "Detecta un sufijo después del número",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    const std::string texto{\"42x\"};\n    std::size_t usados{};\n    const int valor = std::stoi(texto, &usados);\n    std::cout << std::to_string(valor) << ' ' << usados << '\\n';\n    if (usados != texto.size()) std::cout << \"sobran datos\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Detecta un sufijo después del número y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "42 2\nsobran datos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "42 2\nsobran datos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/c-strings",
    "remember": "Incluye espacio para el terminador y evita conservar el puntero de c_str() tras modificar o destruir la fuente.",
    "examples": [
      {
        "id": "cpp/cadenas/c-strings/comprobar-c-strings",
        "title": "Compara bytes reservados y longitud de texto",
        "language": "cpp",
        "code": "#include <cstring>\n#include <iostream>\n\nint main() {\n    const char etiqueta[]{\"USB2\"};\n    std::cout << sizeof etiqueta << ' ' << std::strlen(etiqueta) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara bytes reservados y longitud de texto y comprueba el resultado.",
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
    "id": "lenguajes/cpp/cadenas/string-view",
    "remember": "Usa la vista mientras su fuente siga viva y sin invalidar. El puntero de data() no garantiza un terminador al final de la vista.",
    "related": [
      "lenguajes/cpp/punteros/dangling",
      "lenguajes/cpp/memoria/vida-util"
    ],
    "examples": [
      {
        "id": "cpp/cadenas/string-view/comprobar-string-view",
        "title": "Recorta una vista mientras su fuente sigue viva",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <string_view>\n\nint main() {\n    const std::string texto{\"tag:Sensor\"};\n    std::string_view vista{texto};\n    vista.remove_prefix(4);\n    std::cout << vista << ' ' << vista.size() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Recorta una vista mientras su fuente sigue viva y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cadenas/utf8",
    "remember": "En UTF-8 size cuenta bytes. Un corte por índice arbitrario puede partir una secuencia.",
    "examples": [
      {
        "id": "cpp/cadenas/utf8/comprobar-utf8",
        "title": "Cuenta las unidades de código de una letra acentuada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nint main() {\n    const std::u8string_view letra{u8\"\\u00E9\"};\n    std::cout << letra.size() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cuenta las unidades de código de una letra acentuada y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
