// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/archivos/definicion",
    "remember": "Comprueba la apertura y luego el resultado de la operación. La apertura exitosa no garantiza que los datos sean válidos.",
    "examples": [
      {
        "id": "cpp/archivos/definicion/comprobar-definicion",
        "title": "Abre un flujo y extrae el primer dato",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n\nint main() {\n    std::ifstream entrada{\"datos/lecturas.txt\"};\n    int valor{};\n    if (!(entrada >> valor)) { std::cerr << \"Lectura inválida\\n\"; return 1; }\n    std::cout << valor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Abre un flujo y extrae el primer dato y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/lecturas.txt"
        ],
        "textOutput": "19\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/stringstream",
    "remember": "Usa istringstream para parsear una línea completa sin consumir datos de la siguiente.",
    "examples": [
      {
        "id": "cpp/archivos/stringstream/comprobar-stringstream",
        "title": "Extrae una pareja y prepara su informe",
        "language": "cpp",
        "code": "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream linea{\"7 5\"};\n    int a{}, b{};\n    if (!(linea >> a >> b)) return 1;\n    std::ostringstream salida;\n    salida << \"Suma: \" << a + b;\n    std::cout << salida.str() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Extrae una pareja y prepara su informe y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Suma: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Suma: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/ifstream",
    "remember": "Comprueba el estado al abrir. Una extracción posterior puede fallar por datos inválidos, fin o un error de lectura.",
    "examples": [
      {
        "id": "cpp/archivos/ifstream/comprobar-ifstream",
        "title": "Lee un número y comprueba que se extrajo",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n\nint main() {\n    std::ifstream archivo{\"datos/lecturas.txt\"};\n    if (!archivo) { std::cerr << \"No se abrió el archivo\\n\"; return 1; }\n    int medida{};\n    if (!(archivo >> medida)) { std::cerr << \"No hay una medida válida\\n\"; return 2; }\n    std::cout << medida << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee un número y comprueba que se extrajo y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/lecturas.txt"
        ],
        "textOutput": "19\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/archivos/ifstream/rechazar-medida-invalida",
        "title": "Rechaza un archivo con texto en lugar de la medida",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n\nint main() {\n    std::ifstream archivo{\"datos/lecturas-invalidas.txt\"};\n    if (!archivo) { std::cerr << \"No se abrió el archivo\\n\"; return 1; }\n    int medida{};\n    if (!(archivo >> medida)) { std::cerr << \"Medida inválida\\n\"; return 2; }\n    std::cout << medida << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Rechaza un archivo con texto en lugar de la medida y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "Medida inválida\n",
          "status": 2
        },
        "inputFiles": [
          "datos/lecturas-invalidas.txt"
        ],
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/ofstream",
    "remember": "Usa ios::app para añadir al final. Comprueba también el estado después de cerrar si necesitas verificar la escritura.",
    "examples": [
      {
        "id": "cpp/archivos/ofstream/comprobar-ofstream",
        "title": "Escribe una fila y comprueba el cierre",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n\nint main() {\n    std::ofstream salida{\"informe.txt\"};\n    if (!salida) return 1;\n    salida << \"Sensor,19\\n\";\n    salida.close();\n    if (!salida) return 2;\n    std::cout << \"grabado\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Escribe una fila y comprueba el cierre y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "grabado\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "informe.txt": "Sensor,19\n"
        },
        "textOutput": "grabado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/fstream",
    "remember": "Combina los modos con |. trunc descarta el contenido, mientras app coloca cada escritura al final.",
    "examples": [
      {
        "id": "cpp/archivos/fstream/comprobar-fstream",
        "title": "Escribe y vuelve a leer los datos con el mismo flujo",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::fstream archivo{\"estado.txt\", std::ios::in | std::ios::out | std::ios::trunc};\n    if (!archivo) return 1;\n    archivo << \"ON\\n\";\n    archivo.seekg(0);\n    std::string estado;\n    if (!(archivo >> estado)) return 2;\n    std::cout << estado << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Escribe y vuelve a leer los datos con el mismo flujo y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ON\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "estado.txt": "ON\n"
        },
        "textOutput": "ON\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/lectura-lineas",
    "remember": "Usa while (getline(...)). Comprueba bad y distingue el fin normal de un fallo de lectura.",
    "note": "Este recorrido cuenta filas de una semilla sencilla. Para interpretar campos con comillas, comas o saltos internos hace falta un parser CSV.",
    "examples": [
      {
        "id": "cpp/archivos/lectura-lineas/comprobar-lectura-lineas",
        "title": "Cuenta las tres filas de la semilla de productos",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::ifstream entrada{\"datos/productos.csv\"};\n    std::string linea;\n    if (!std::getline(entrada, linea) || linea != \"id,nombre,precio_centavos,unidades\") return 1;\n    int filas = 0;\n    while (std::getline(entrada, linea)) {\n        if (!linea.empty()) ++filas;\n    }\n    if (entrada.bad() || !entrada.eof()) return 2;\n    std::cout << filas << \" productos\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cuenta las tres filas de la semilla de productos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 productos\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/productos.csv"
        ],
        "textOutput": "3 productos\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/archivos/lectura-lineas/leer-final-sin-salto",
        "title": "Lee la última línea aunque no termine en salto",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::ifstream entrada{\"datos/lecturas.txt\"};\n    if (!entrada) return 1;\n    int filas = 0;\n    std::string linea;\n    while (std::getline(entrada, linea)) ++filas;\n    if (entrada.bad() || !entrada.eof()) return 2;\n    std::cout << filas << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee la última línea aunque no termine en salto y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/lecturas.txt"
        ],
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/posicion",
    "remember": "Comprueba el estado antes de usar la posición devuelta. Usa modo binario si quieres trabajar por posiciones de byte.",
    "examples": [
      {
        "id": "cpp/archivos/posicion/comprobar-posicion",
        "title": "Sobrescribe un byte y mide la posición actual",
        "language": "cpp",
        "code": "#include <fstream>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::fstream archivo{\"posicion.bin\", std::ios::in | std::ios::out | std::ios::binary | std::ios::trunc};\n    if (!archivo) return 1;\n    archivo.write(\"abc\", 3);\n    const auto escritos = archivo.tellp();\n    archivo.seekp(1, std::ios::beg);\n    archivo.put('X');\n    archivo.seekg(2, std::ios::beg);\n    const auto lectura = archivo.tellg();\n    archivo.seekg(0, std::ios::beg);\n    std::string bytes(3, '\\0');\n    if (!archivo.read(bytes.data(), 3)) return 2;\n    std::cout << escritos << ' ' << lectura << ' ' << bytes << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sobrescribe un byte y mide la posición actual y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 2 aXc\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "posicion.bin": [
            97,
            88,
            99
          ]
        },
        "textOutput": "3 2 aXc\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/binario",
    "remember": "Define los bytes del formato de manera explícita. Volcar un struct puede depender del tamaño, relleno y orden de bytes de la plataforma.",
    "examples": [
      {
        "id": "cpp/archivos/binario/comprobar-binario",
        "title": "Escribe cuatro bytes y comprueba el mayor",
        "language": "cpp",
        "code": "#include <array>\n#include <fstream>\n#include <iostream>\n\nint main() {\n    const std::array<unsigned char, 4> datos{0, 127, 255, 1};\n    std::ofstream salida{\"muestra.bin\", std::ios::binary};\n    if (!salida.write(reinterpret_cast<const char*>(datos.data()), datos.size())) return 1;\n    salida.close();\n    if (!salida) return 2;\n    std::ifstream entrada{\"muestra.bin\", std::ios::binary};\n    std::array<unsigned char, 4> copia{};\n    if (!entrada.read(reinterpret_cast<char*>(copia.data()), copia.size())) return 3;\n    std::cout << static_cast<int>(copia[2]) << ' ' << entrada.gcount() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Escribe cuatro bytes y comprueba el mayor y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "255 4\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "muestra.bin": [
            0,
            127,
            255,
            1
          ]
        },
        "textOutput": "255 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/archivos/filesystem",
    "remember": "Combina componentes con /. Las APIs que reciben std::error_code permiten comprobar fallos sin depender del texto del sistema.",
    "examples": [
      {
        "id": "cpp/archivos/filesystem/comprobar-filesystem",
        "title": "Consulta el tamaño de un archivo por su ruta",
        "language": "cpp",
        "code": "#include <filesystem>\n#include <iostream>\n#include <system_error>\n\nint main() {\n    const auto ruta = std::filesystem::path{\"datos\"} / \"lecturas.txt\";\n    std::error_code error;\n    const auto bytes = std::filesystem::file_size(ruta, error);\n    if (error) return 1;\n    std::cout << ruta.generic_string() << ' ' << bytes << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta el tamaño de un archivo por su ruta y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "datos/lecturas.txt 8\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/lecturas.txt"
        ],
        "textOutput": "datos/lecturas.txt 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
