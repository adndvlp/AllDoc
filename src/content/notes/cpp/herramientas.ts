// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/herramientas/definicion",
    "remember": "Registra los comandos y la versión de las herramientas con las que comprobaste el resultado.",
    "related": [
      "lenguajes/cpp/preprocesador/traduccion-enlazado"
    ],
    "examples": [
      {
        "id": "cpp/herramientas/definicion/compilar-con-advertencias",
        "title": "Construye un ejecutable pequeño con advertencias",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <numeric>\n\nint main() {\n    const std::array lecturas{18, 21, 24};\n    std::cout << \"Suma: \" << std::accumulate(lecturas.begin(), lecturas.end(), 0) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compila y enlaza una sola unidad con advertencias activadas y ejecuta el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Suma: 63\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Suma: 63\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/compiladores",
    "remember": "Registra la versión y selecciona el modo explícitamente. Para compilar esta ficha con MSVC puedes usar `cl /nologo /std:c++20 /EHsc main.cpp` desde Developer Command Prompt.",
    "examples": [
      {
        "id": "cpp/herramientas/compiladores/comprobar-modo",
        "title": "Comprueba el modo de compilación con una aserción",
        "language": "cpp",
        "code": "#include <iostream>\n\n#if defined(_MSVC_LANG)\nconstexpr auto modo = _MSVC_LANG;\n#else\nconstexpr auto modo = __cplusplus;\n#endif\n\nstatic_assert(modo >= 202002L);\n\nint main() {\n    std::cout << \"Modo compatible con C++20\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba en compilación que el modo es C++20 o posterior y ejecuta el binario.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Modo compatible con C++20\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Modo compatible con C++20\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/build",
    "remember": "Configura en un directorio de build separado para mantener las fuentes y los artefactos independientes.",
    "related": [
      "lenguajes/cpp/preprocesador/traduccion-enlazado"
    ],
    "examples": [
      {
        "id": "cpp/herramientas/build/construir-con-make-y-cmake",
        "title": "Construye el mismo programa con Make y CMake",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Lecturas: 3\\n\";\n}",
        "filename": "main.cpp",
        "commands": "make -s CXX=\"${CXX:-c++}\" &&\n    ./ejemplo &&\n    cmake -S . -B build -DCMAKE_CXX_STANDARD=20 >/dev/null &&\n    cmake --build build >/dev/null &&\n    ./build/ejemplo",
        "instructions": "Usa el proyecto descargable para compilar la misma unidad con ambas herramientas y comparar sus salidas.",
        "requirements": "GNU Make, CMake 3.20 o posterior, GCC o Clang y una terminal POSIX.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lecturas: 3\nLecturas: 3\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Makefile",
            "language": "makefile",
            "code": "CXXFLAGS = -std=c++20 -Wall -Wextra -Wpedantic\n\nejemplo: main.cpp\n\t$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@"
          },
          {
            "path": "CMakeLists.txt",
            "language": "cmake",
            "code": "cmake_minimum_required(VERSION 3.20)\nproject(lecturas LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nset(CMAKE_CXX_EXTENSIONS OFF)\nadd_executable(ejemplo main.cpp)"
          }
        ],
        "archive": "proyectos/herramientas/build/construir-con-make-y-cmake.zip",
        "textOutput": "Lecturas: 3\nLecturas: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/paquetes",
    "remember": "Registra las versiones y el origen de las dependencias externas. Vincula el target provisto por el paquete para heredar sus requisitos de uso.",
    "related": [
      "lenguajes/cpp/herramientas/build"
    ],
    "examples": [
      {
        "id": "cpp/herramientas/paquetes/consumir-paquete-local",
        "title": "Consume el target de un paquete incluido en el proyecto",
        "language": "cpp",
        "code": "#include <medicion.h>\n#include <iostream>\n\nint main() {\n    std::cout << \"Calibrada: \" << ajustar_lectura(28) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "cmake -S . -B build -DCMAKE_CXX_STANDARD=20 >/dev/null &&\n    cmake --build build >/dev/null &&\n    ./build/ejemplo",
        "instructions": "CMake busca la configuración incluida en el ZIP y propaga el directorio de cabeceras del paquete a la aplicación.",
        "requirements": "CMake 3.20 o posterior, GCC o Clang y una terminal POSIX. El paquete de cabeceras se incluye en el ZIP.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Calibrada: 30\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "CMakeLists.txt",
            "language": "cmake",
            "code": "cmake_minimum_required(VERSION 3.20)\nproject(paquete_local LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nset(CMAKE_CXX_EXTENSIONS OFF)\nfind_package(medicion CONFIG REQUIRED PATHS \"${CMAKE_CURRENT_SOURCE_DIR}/paquete\" NO_DEFAULT_PATH)\nadd_executable(ejemplo main.cpp)\ntarget_link_libraries(ejemplo PRIVATE medicion::ajuste)"
          },
          {
            "path": "paquete/medicion-config.cmake",
            "language": "cmake",
            "code": "add_library(medicion::ajuste INTERFACE IMPORTED)\nset_target_properties(medicion::ajuste PROPERTIES\n    INTERFACE_INCLUDE_DIRECTORIES \"${CMAKE_CURRENT_LIST_DIR}/../include\")"
          },
          {
            "path": "include/medicion.h",
            "language": "c",
            "code": "#ifndef ALLDOC_PAQUETE_MEDICION_H\n#define ALLDOC_PAQUETE_MEDICION_H\n\ninline int ajustar_lectura(int valor) {\n    return valor + 2;\n}\n\n#endif"
          }
        ],
        "archive": "proyectos/herramientas/paquetes/consumir-paquete-local.zip",
        "textOutput": "Calibrada: 30\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/debug",
    "remember": "Detén el programa en una función y examina el marco seleccionado. Usa `frame variable` en LLDB o `info locals` en GDB después de ejecutar hasta ese punto.",
    "examples": [
      {
        "id": "cpp/herramientas/debug/localizar-punto-de-interrupcion",
        "title": "Resuelve un punto de interrupción por nombre",
        "language": "cpp",
        "code": "#include <iostream>\n\nint calcular(int lectura) { return lectura + 2; }\n\nint main() {\n    std::cout << calcular(20) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -g -O0 main.cpp -o ejemplo &&\n    if command -v gdb >/dev/null 2>&1; then\n        gdb -nx -batch -ex 'break calcular' -ex 'info breakpoints' ./ejemplo > depuracion.txt\n    else\n        lldb --batch -o 'breakpoint set --name calcular' -o 'breakpoint list' ./ejemplo > depuracion.txt\n    fi &&\n    grep -Eq 'Breakpoint [0-9]+(:| at)' depuracion.txt &&\n    ./ejemplo",
        "instructions": "Guarda el informe del depurador en depuracion.txt, comprueba que se resolvió el punto y ejecuta el binario.",
        "requirements": "GCC o Clang, una terminal POSIX y GDB o LLDB.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "22\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/sanitizers",
    "remember": "Un informe indica qué ocurrió en el recorrido probado. Corrige el defecto y repite la ejecución instrumentada.",
    "related": [
      "lenguajes/cpp/memoria/errores-memoria",
      "lenguajes/cpp/memoria/ub"
    ],
    "examples": [
      {
        "id": "cpp/herramientas/sanitizers/detectar-acceso-fuera",
        "title": "Detecta una lectura fuera del vector con ASan",
        "language": "cpp",
        "code": "#include <cstddef>\n#include <vector>\n\nint main() {\n    const std::vector datos{1, 2, 3};\n    volatile std::size_t indice = 3;\n    return datos[indice] == 3 ? 0 : 1;\n}",
        "filename": "main.cpp",
        "commands": "clang++ -std=c++20 -g -O1 -fno-omit-frame-pointer -fsanitize=address main.cpp -o ejemplo &&\n    ASAN_OPTIONS=detect_leaks=0:abort_on_error=0 ./ejemplo",
        "instructions": "Ejecuta la lectura intencional del índice 3 con AddressSanitizer. Después corrige el índice a 2 y repite con ASan.",
        "requirements": "Clang con runtime de AddressSanitizer y una terminal POSIX.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "heap-buffer-overflow"
        },
        "textOutput": "heap-buffer-overflow",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "cpp/herramientas/sanitizers/detectar-desbordamiento",
        "title": "Detecta un desbordamiento con UBSan",
        "language": "cpp",
        "code": "#include <limits>\n\nint main() {\n    volatile int incremento = 1;\n    const int limite = std::numeric_limits<int>::max();\n    const int resultado = limite + incremento;\n    return resultado == limite ? 0 : 1;\n}",
        "filename": "main.cpp",
        "commands": "clang++ -std=c++20 -g -O1 -fno-sanitize-recover=all -fsanitize=undefined main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ejecuta la suma intencional sobre el máximo de int con UBSan. Después cambia el incremento a cero para comprobar la corrección.",
        "requirements": "Clang con runtime de UndefinedBehaviorSanitizer y una terminal POSIX.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "phase": "ejecucion",
          "fragment": "signed integer overflow"
        },
        "textOutput": "signed integer overflow",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/pruebas",
    "remember": "Incluye entradas válidas e inválidas. Usa un código de salida que indique si la aserción pasó, incluso en una compilación Release.",
    "related": [
      "lenguajes/cpp/herramientas/build"
    ],
    "examples": [
      {
        "id": "cpp/herramientas/pruebas/comprobar-con-ctest",
        "title": "Ejecuta dos pruebas de dominio con CTest",
        "language": "cpp",
        "code": "#include <optional>\n#include <string_view>\n\nstd::optional<int> convertir(int decenas) {\n    if (decenas < 0 || decenas > 100) return std::nullopt;\n    return decenas * 10;\n}\n\nint main(int argc, char** argv) {\n    if (argc != 2) return 2;\n    const std::string_view caso{argv[1]};\n    if (caso == \"valido\") return convertir(3) == 30 ? 0 : 1;\n    if (caso == \"invalido\") return !convertir(-1) ? 0 : 1;\n    return 2;\n}",
        "filename": "main.cpp",
        "commands": "cmake -S . -B build -DCMAKE_CXX_STANDARD=20 >/dev/null &&\n    cmake --build build >/dev/null &&\n    ctest --test-dir build --output-on-failure > pruebas.log &&\n    grep -Fq '100% tests passed, 0 tests failed out of 2' pruebas.log &&\n    printf 'Dos pruebas correctas\\n'",
        "instructions": "Registra un caso válido y un caso con entrada inválida. Consulta pruebas.log para ver el informe de CTest.",
        "requirements": "CMake y CTest 3.20 o posteriores, GCC o Clang y una terminal POSIX.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Dos pruebas correctas\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "CMakeLists.txt",
            "language": "cmake",
            "code": "cmake_minimum_required(VERSION 3.20)\nproject(pruebas_unidad LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nset(CMAKE_CXX_EXTENSIONS OFF)\nenable_testing()\nadd_executable(comprobar main.cpp)\nadd_test(NAME cantidad_valida COMMAND comprobar valido)\nadd_test(NAME cantidad_invalida COMMAND comprobar invalido)"
          }
        ],
        "archive": "proyectos/herramientas/pruebas/comprobar-con-ctest.zip",
        "textOutput": "Dos pruebas correctas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herramientas/optimizacion",
    "remember": "Primero comprueba que las variantes producen el mismo resultado. Mide con una entrada representativa y registra el compilador, sus opciones y el entorno.",
    "related": [
      "lenguajes/cpp/utilidades/chrono"
    ],
    "examples": [
      {
        "id": "cpp/herramientas/optimizacion/comparar-niveles",
        "title": "Compara la misma operación con dos niveles de optimización",
        "language": "cpp",
        "code": "#include <charconv>\n#include <cstdint>\n#include <iostream>\n#include <string_view>\n#include <system_error>\n\nint main(int argc, char** argv) {\n    if (argc != 2) return 1;\n    int lecturas = 0;\n    const std::string_view entrada{argv[1]};\n    const auto fin = entrada.data() + entrada.size();\n    const auto [cursor, error] = std::from_chars(entrada.data(), fin, lecturas);\n    if (error != std::errc{} || cursor != fin || lecturas < 1 || lecturas > 1'000'000) return 2;\n    std::int64_t suma = 0;\n    for (int i = 0; i < lecturas; ++i) suma += (i % 100) + 1;\n    std::cout << \"Suma: \" << suma << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -O0 main.cpp -o base &&\n    c++ -std=c++20 -O2 main.cpp -o optimizado &&\n    ./base 1000 &&\n    ./optimizado 1000",
        "instructions": "Construye dos variantes y dales el mismo número de lecturas. Después puedes medirlas por separado con time ./base 1000 y time ./optimizado 1000.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Suma: 50500\nSuma: 50500\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Suma: 50500\nSuma: 50500\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
