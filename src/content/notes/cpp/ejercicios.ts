// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/ejercicios/definicion",
    "remember": "Ejecuta primero la semilla y luego cambia una condición, como una entrada vacía, un identificador repetido o un fichero ausente.",
    "related": [
      "lenguajes/cpp/ejercicios/resumen-mediciones",
      "lenguajes/cpp/ejercicios/inventario",
      "lenguajes/cpp/ejercicios/inventario-archivos",
      "lenguajes/cpp/ejercicios/equipos-polimorficos",
      "lenguajes/cpp/ejercicios/biblioteca-generica",
      "lenguajes/cpp/ejercicios/proyecto-cmake"
    ],
    "examples": []
  },
  {
    "id": "lenguajes/cpp/ejercicios/resumen-mediciones",
    "remember": "Con la semilla `4 12 0 12 4`, espera cuenta 4, suma 28, máximo 12 y media 7. Repite con una medición faltante o sobrante.",
    "related": [
      "lenguajes/cpp/control-flujo/patrones-secuencias"
    ],
    "examples": []
  },
  {
    "id": "lenguajes/cpp/ejercicios/inventario",
    "remember": "La semilla de tres productos suma 35500 centavos. Comprueba una entrada vacía, una fila duplicada y una búsqueda del identificador 99 antes de acceder al resultado.",
    "related": [
      "lenguajes/cpp/colecciones-basicas/definicion",
      "lenguajes/cpp/colecciones-basicas/busqueda-lineal"
    ],
    "examples": []
  },
  {
    "id": "lenguajes/cpp/ejercicios/inventario-archivos",
    "remember": "Descarga y construye el proyecto CMake enlazado abajo. Desde su raíz, ejecuta `./build/app datos/productos.csv copia.csv` y compara ambos archivos con `cmp datos/productos.csv copia.csv`.",
    "note": "Usa la cabecera `id,nombre,precio_centavos,unidades` y una fila por producto. El CSV usa campos separados por coma y nombres sin comillas, comas ni saltos. El programa acepta LF y CRLF y escribe con LF. Prueba un archivo ausente, una fila incompleta y un id repetido. El programa valida la entrada antes de guardar la copia.",
    "related": [
      "lenguajes/cpp/ejercicios/proyecto-cmake",
      "lenguajes/cpp/archivos/lectura-lineas"
    ],
    "examples": []
  },
  {
    "id": "lenguajes/cpp/ejercicios/equipos-polimorficos",
    "remember": "Agrega un tercer equipo y comprueba que el recorrido sirve para los tres tipos. Observa que se usa el destructor de cada equipo al liberar la colección.",
    "related": [
      "lenguajes/cpp/polimorfismo/destructor-virtual",
      "lenguajes/cpp/polimorfismo/virtual-pura"
    ],
    "examples": []
  },
  {
    "id": "lenguajes/cpp/ejercicios/biblioteca-generica",
    "remember": "La semilla coloca Cable USB antes de Sensor. Adaptador queda fuera por falta de existencias y el id 99 devuelve ausencia. Prueba dos precios iguales para comprobar el desempate.",
    "related": [
      "lenguajes/cpp/algoritmos-stl/sort",
      "lenguajes/cpp/utilidades/optional"
    ],
    "examples": []
  },
  {
    "id": "lenguajes/cpp/ejercicios/proyecto-cmake",
    "remember": "Desde la raíz del ZIP, construye en `build` y consulta `pruebas.log` para ver los casos de CTest. `./build/app` usa el inventario en memoria y `./build/app datos/productos.csv copia.csv` ejecuta el recorrido por archivo.",
    "note": "Para reproducir el fallo de enlace, ejecuta `c++ -std=c++20 -Iinclude src/main.cpp -o app-sin-biblioteca`. El encabezado declara las funciones, pero el enlazador necesita sus definiciones. Corrige con `c++ -std=c++20 -Iinclude src/main.cpp src/inventario.cpp src/inventario_csv.cpp -o app` o usa el target `app` de CMake.",
    "related": [
      "lenguajes/cpp/ejercicios/inventario-archivos",
      "lenguajes/cpp/herramientas/build",
      "lenguajes/cpp/herramientas/pruebas"
    ],
    "examples": [
      {
        "id": "cpp/ejercicios/proyecto-cmake/construir-inventario",
        "title": "Construye y prueba el inventario modular",
        "language": "cpp",
        "code": "#include \"inventario.hpp\"\n\n#include <exception>\n#include <filesystem>\n#include <fstream>\n#include <iostream>\n#include <stdexcept>\n#include <system_error>\n\nnamespace fs = std::filesystem;\n\nnamespace {\nclass CopiaTemporal {\npublic:\n    explicit CopiaTemporal(const fs::path& ruta)\n        : carpeta{ruta}, archivo{carpeta / \"productos.csv\"} {\n        if (!fs::create_directory(carpeta)) {\n            throw std::runtime_error{\"Ya existe una carpeta de copia temporal\"};\n        }\n    }\n    CopiaTemporal(const CopiaTemporal&) = delete;\n    CopiaTemporal& operator=(const CopiaTemporal&) = delete;\n    ~CopiaTemporal() {\n        std::error_code ignorado;\n        fs::remove(archivo, ignorado);\n        fs::remove(carpeta, ignorado);\n    }\n\n    const fs::path& ruta() const { return archivo; }\n\nprivate:\n    fs::path carpeta;\n    fs::path archivo;\n};\n\nstd::int64_t copiar(const fs::path& origen, const fs::path& destino) {\n    std::ifstream entrada{origen, std::ios::binary};\n    if (!entrada) throw std::runtime_error{\"No se pudo abrir el CSV de entrada\"};\n    const auto filas = leer_csv(entrada);\n    const auto total = valor_total(filas);\n    entrada.close();\n    if (fs::exists(destino) && fs::equivalent(origen, destino)) {\n        throw std::invalid_argument{\"Usa una ruta distinta para la copia\"};\n    }\n\n    auto carpeta_temporal = destino;\n    carpeta_temporal += \".temporal\";\n    const CopiaTemporal temporal{carpeta_temporal};\n    std::ofstream salida{temporal.ruta(), std::ios::binary};\n    if (!salida) throw std::runtime_error{\"No se pudo crear la copia CSV\"};\n    escribir_csv(salida, filas);\n    salida.close();\n    if (!salida) throw std::runtime_error{\"No se pudo cerrar la copia CSV\"};\n    fs::rename(temporal.ruta(), destino);\n    return total;\n}\n} // namespace\n\nint main(int argc, char** argv) {\n    try {\n        if (argc == 1) {\n            const std::vector<Producto> semilla{\n                {1, \"Sensor\", 12500, 2},\n                {2, \"Cable USB\", 3500, 3},\n                {3, \"Adaptador\", 12500, 0},\n            };\n            std::cout << valor_total(semilla) << '\\n';\n        } else if (argc == 3) {\n            const auto total = copiar(argv[1], argv[2]);\n            std::cout << total << '\\n';\n        } else {\n            std::cerr << \"Uso: app [entrada.csv copia.csv]\\n\";\n            return 2;\n        }\n    } catch (const std::exception& error) {\n        std::cerr << error.what() << '\\n';\n        return 1;\n    }\n}",
        "filename": "src/main.cpp",
        "commands": "cmake -S . -B build -DCMAKE_CXX_STANDARD=20 -DCMAKE_BUILD_TYPE=Release >/dev/null &&\n    cmake --build build >/dev/null &&\n    ctest --test-dir build --output-on-failure > pruebas.log &&\n    ./build/app &&\n    ./build/app datos/productos.csv copia.csv &&\n    cmp datos/productos.csv copia.csv",
        "instructions": "Compila desde el ZIP, ejecuta las cinco pruebas de CTest y comprueba que las variantes de memoria y CSV dan 35500 centavos. Compara la semilla con copia.csv.",
        "requirements": "GCC o Clang con C++20, CMake y CTest 3.20 o posteriores, y una terminal POSIX con generador CMake de configuración única.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "35500\n35500\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "include/inventario.hpp",
            "language": "cpp",
            "code": "#ifndef ALLDOC_CPP_INVENTARIO_HPP\n#define ALLDOC_CPP_INVENTARIO_HPP\n\n#include <cstdint>\n#include <iosfwd>\n#include <string>\n#include <vector>\n\nstruct Producto {\n    int id;\n    std::string nombre;\n    int precio_centavos;\n    int unidades;\n\n    bool operator==(const Producto&) const = default;\n};\n\nstd::int64_t valor_total(const std::vector<Producto>& productos);\nstd::vector<Producto> leer_csv(std::istream& entrada);\nvoid escribir_csv(std::ostream& salida, const std::vector<Producto>& productos);\n\n#endif"
          },
          {
            "path": "src/inventario.cpp",
            "language": "cpp",
            "code": "#include \"inventario.hpp\"\n\n#include <limits>\n#include <stdexcept>\n#include <unordered_set>\n\nstd::int64_t valor_total(const std::vector<Producto>& productos) {\n    std::unordered_set<int> ids;\n    std::int64_t total = 0;\n    constexpr auto maximo = std::numeric_limits<std::int64_t>::max();\n\n    for (const auto& producto : productos) {\n        if (producto.id <= 0 || producto.nombre.empty()\n            || producto.precio_centavos < 0 || producto.unidades < 0) {\n            throw std::invalid_argument{\"Producto inválido\"};\n        }\n        if (!ids.insert(producto.id).second) {\n            throw std::invalid_argument{\"Identificador repetido\"};\n        }\n        const std::int64_t precio = producto.precio_centavos;\n        if (precio != 0 && producto.unidades > maximo / precio) {\n            throw std::overflow_error{\"Valor fuera de rango\"};\n        }\n        const auto importe = precio * producto.unidades;\n        if (importe > maximo - total) throw std::overflow_error{\"Valor fuera de rango\"};\n        total += importe;\n    }\n    return total;\n}"
          },
          {
            "path": "src/inventario_csv.cpp",
            "language": "cpp",
            "code": "#include \"inventario.hpp\"\n\n#include <array>\n#include <charconv>\n#include <istream>\n#include <ostream>\n#include <stdexcept>\n#include <string_view>\n#include <system_error>\n#include <utility>\n\nnamespace {\nconstexpr std::string_view cabecera = \"id,nombre,precio_centavos,unidades\";\n\nbool leer_linea(std::istream& entrada, std::string& linea) {\n    if (!std::getline(entrada, linea)) return false;\n    if (!linea.empty() && linea.back() == '\\r') linea.pop_back();\n    return true;\n}\n\nbool separar(std::string_view linea, std::array<std::string_view, 4>& campos) {\n    for (std::size_t i = 0; i < campos.size() - 1; ++i) {\n        const auto coma = linea.find(',');\n        if (coma == std::string_view::npos) return false;\n        campos[i] = linea.substr(0, coma);\n        linea.remove_prefix(coma + 1);\n    }\n    campos.back() = linea;\n    return linea.find(',') == std::string_view::npos;\n}\n\nbool entero(std::string_view texto, int& valor) {\n    if (texto.empty()) return false;\n    const auto fin = texto.data() + texto.size();\n    const auto [cursor, error] = std::from_chars(texto.data(), fin, valor);\n    return error == std::errc{} && cursor == fin;\n}\n\nbool nombre_csv(std::string_view nombre) {\n    return !nombre.empty() && nombre.find_first_of(\",\\\"\\r\\n\") == std::string_view::npos;\n}\n} // namespace\n\nstd::vector<Producto> leer_csv(std::istream& entrada) {\n    std::string linea;\n    if (!leer_linea(entrada, linea) || linea != cabecera) {\n        throw std::invalid_argument{\"Cabecera CSV inválida\"};\n    }\n\n    std::vector<Producto> productos;\n    for (std::size_t numero = 2; leer_linea(entrada, linea); ++numero) {\n        std::array<std::string_view, 4> campos{};\n        Producto producto{};\n        if (!separar(linea, campos) || !nombre_csv(campos[1])\n            || !entero(campos[0], producto.id) || !entero(campos[2], producto.precio_centavos)\n            || !entero(campos[3], producto.unidades)) {\n            throw std::invalid_argument{\"Fila CSV inválida en línea \" + std::to_string(numero)};\n        }\n        producto.nombre = campos[1];\n        productos.push_back(std::move(producto));\n    }\n    if (entrada.bad() || !entrada.eof()) throw std::runtime_error{\"No se pudo leer el CSV\"};\n    return productos;\n}\n\nvoid escribir_csv(std::ostream& salida, const std::vector<Producto>& productos) {\n    salida << cabecera << '\\n';\n    for (const auto& producto : productos) {\n        if (!nombre_csv(producto.nombre)) throw std::invalid_argument{\"Nombre inválido para CSV\"};\n        salida << producto.id << ',' << producto.nombre << ',' << producto.precio_centavos\n               << ',' << producto.unidades << '\\n';\n    }\n    if (!salida) throw std::runtime_error{\"No se pudo escribir la copia CSV\"};\n}"
          },
          {
            "path": "tests/inventario_test.cpp",
            "language": "cpp",
            "code": "#include \"inventario.hpp\"\n\n#include <limits>\n#include <sstream>\n#include <stdexcept>\n#include <string_view>\n\nint main(int argc, char** argv) {\n    if (argc != 2) return 2;\n    const std::string_view caso{argv[1]};\n    if (caso == \"total\") {\n        const std::vector<Producto> semilla{\n            {1, \"Sensor\", 12500, 2}, {2, \"Cable USB\", 3500, 3}, {3, \"Adaptador\", 12500, 0}\n        };\n        return valor_total(semilla) == 35500 ? 0 : 1;\n    }\n    if (caso == \"vacio\") return valor_total({}) == 0 ? 0 : 1;\n    if (caso == \"invalido\") {\n        try {\n            (void)valor_total({{1, \"Sensor\", 12500, -1}});\n        } catch (const std::invalid_argument&) {\n            return 0;\n        }\n        return 1;\n    }\n    if (caso == \"desbordamiento\") {\n        constexpr int grande = std::numeric_limits<int>::max();\n        try {\n            (void)valor_total({{1, \"A\", grande, grande}, {2, \"B\", grande, grande},\n                               {3, \"C\", grande, grande}});\n        } catch (const std::overflow_error&) {\n            return 0;\n        }\n        return 1;\n    }\n    if (caso == \"csv\") {\n        std::istringstream entrada{\"id,nombre,precio_centavos,unidades\\r\\n2,Cable USB,3500,3\\r\\n\"};\n        const auto productos = leer_csv(entrada);\n        if (productos != std::vector<Producto>{{2, \"Cable USB\", 3500, 3}}) return 1;\n        std::ostringstream salida;\n        escribir_csv(salida, productos);\n        std::istringstream copia{salida.str()};\n        return leer_csv(copia) == productos && valor_total(productos) == 10500 ? 0 : 1;\n    }\n    return 2;\n}"
          },
          {
            "path": "CMakeLists.txt",
            "language": "cmake",
            "code": "cmake_minimum_required(VERSION 3.20)\nproject(inventario LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nset(CMAKE_CXX_EXTENSIONS OFF)\n\nadd_library(inventario STATIC src/inventario.cpp src/inventario_csv.cpp)\ntarget_include_directories(inventario PUBLIC include)\n\nadd_executable(app src/main.cpp)\ntarget_link_libraries(app PRIVATE inventario)\n\nenable_testing()\nadd_executable(inventario_test tests/inventario_test.cpp)\ntarget_link_libraries(inventario_test PRIVATE inventario)\nadd_test(NAME valor_total COMMAND inventario_test total)\nadd_test(NAME inventario_vacio COMMAND inventario_test vacio)\nadd_test(NAME producto_invalido COMMAND inventario_test invalido)\nadd_test(NAME valor_fuera_de_rango COMMAND inventario_test desbordamiento)\nadd_test(NAME ida_y_vuelta_csv COMMAND inventario_test csv)"
          }
        ],
        "archive": "proyectos/ejercicios/proyecto-cmake/construir-inventario.zip",
        "inputFiles": [
          "datos/productos.csv"
        ],
        "expectedFiles": {
          "copia.csv": "id,nombre,precio_centavos,unidades\n1,Sensor,12500,2\n2,Cable USB,3500,3\n3,Adaptador,12500,0\n"
        },
        "textOutput": "35500\n35500\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
