// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/colecciones-basicas/definicion",
    "remember": "Usa centavos enteros y amplía el tipo antes de multiplicar precio y unidades.",
    "related": [
      "lenguajes/cpp/tipos-compuestos/struct",
      "lenguajes/cpp/archivos/lectura-lineas",
      "lenguajes/cpp/preprocesador/traduccion-enlazado"
    ],
    "examples": [
      {
        "id": "cpp/colecciones-basicas/definicion/comprobar-definicion",
        "title": "Calcula el valor de dos productos",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    struct Entrada { int centavos; int unidades; };\n    const std::vector<Entrada> filas{{12500, 2}, {3500, 3}};\n    long long valor{};\n    for (const auto& [centavos, unidades] : filas) valor += 1LL * centavos * unidades;\n    std::cout << valor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Calcula el valor de dos productos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "35500\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "35500\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/colecciones-basicas/definicion/valorar-inventario",
        "title": "Reto de B2 · valorar inventario",
        "language": "cpp",
        "code": "#include <iomanip>\n#include <iostream>\n#include <stdexcept>\n#include <utility>\n\n#include \"inventario.h\"\n\nint main() {\n    try {\n        std::vector<Producto> filas;\n        for (;;) {\n            std::cin >> std::ws;\n            if (std::cin.bad()) throw std::invalid_argument{\"entrada\"};\n            if (std::cin.eof()) break;\n            Producto producto{};\n            if (!(std::cin >> producto.id >> std::quoted(producto.nombre)\n                  >> producto.precio_centavos >> producto.unidades)) {\n                throw std::invalid_argument{\"entrada\"};\n            }\n            filas.push_back(std::move(producto));\n        }\n        const auto valor = valor_total(filas);\n        std::cout << valor << '\\n';\n    } catch (const std::invalid_argument&) {\n        std::cerr << \"Producto inválido\\n\";\n        return 1;\n    } catch (const std::overflow_error&) {\n        std::cerr << \"Valor fuera de rango\\n\";\n        return 1;\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp inventario.cpp -o ejemplo &&\n    ./ejemplo <<'DATOS'\n1 \"Sensor\" 12500 2\n2 \"Cable USB\" 3500 3\n3 \"Adaptador\" 12500 0\nDATOS",
        "instructions": "Calcula el valor total en centavos. Cada fila tiene identificador, nombre entre comillas, precio en centavos y unidades. Prueba un inventario vacío, un identificador repetido y un precio negativo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "35500\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "inventario.h",
            "language": "c",
            "code": "#ifndef ALLDOC_CPP_INVENTARIO_H\n#define ALLDOC_CPP_INVENTARIO_H\n\n#include <cstdint>\n#include <string>\n#include <vector>\n\nstruct Producto {\n    int id;\n    std::string nombre;\n    int precio_centavos;\n    int unidades;\n};\n\nstd::int64_t valor_total(const std::vector<Producto>& filas);\n\n#endif"
          },
          {
            "path": "inventario.cpp",
            "language": "cpp",
            "code": "#include \"inventario.h\"\n\n#include <limits>\n#include <stdexcept>\n#include <unordered_set>\n\nstd::int64_t valor_total(const std::vector<Producto>& filas) {\n    std::unordered_set<int> ids;\n    std::int64_t total = 0;\n    for (const auto& producto : filas) {\n        if (producto.id <= 0 || producto.nombre.empty()\n            || producto.precio_centavos < 0 || producto.unidades < 0\n            || !ids.insert(producto.id).second) {\n            throw std::invalid_argument{\"producto\"};\n        }\n        constexpr auto maximo = std::numeric_limits<std::int64_t>::max();\n        const std::int64_t precio = producto.precio_centavos;\n        if (precio != 0 && producto.unidades > maximo / precio) {\n            throw std::overflow_error{\"importe\"};\n        }\n        const auto valor = precio * producto.unidades;\n        if (valor > maximo - total) throw std::overflow_error{\"total\"};\n        total += valor;\n    }\n    return total;\n}"
          }
        ],
        "archive": "proyectos/colecciones-basicas/definicion/valorar-inventario.zip",
        "stdin": "1 \"Sensor\" 12500 2\n2 \"Cable USB\" 3500 3\n3 \"Adaptador\" 12500 0\n",
        "textOutput": "35500\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/vector",
    "remember": "Si necesita reasignar su almacenamiento, las referencias, los punteros y los iteradores anteriores quedan invalidados.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/vector/comprobar-vector",
        "title": "Agrega una observación y consulta el frente",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> lecturas{18, 20};\n    lecturas.push_back(22);\n    std::cout << lecturas.size() << ' ' << lecturas.front() << ' ' << lecturas.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Agrega una observación y consulta el frente y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 18 22\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 18 22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/size-capacity-reserve",
    "remember": "reserve no cambia size. Usa resize para crear elementos accesibles por índice.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/size-capacity-reserve/comprobar-size-capacity-reserve",
        "title": "Observa el tamaño después de reservar capacidad",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> ids{1, 2};\n    ids.reserve(8);\n    std::cout << ids.size() << ' ' << std::boolalpha << (ids.capacity() >= 8) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa el tamaño después de reservar capacidad y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/modificar-vector",
    "remember": "Comprueba que haya elementos antes de pop_back. Si resize crece con un valor explícito, usa ese valor para los nuevos elementos.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/modificar-vector/comprobar-modificar-vector",
        "title": "Ajusta el vector con las tres operaciones",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> unidades{4, 6};\n    unidades.push_back(8);\n    unidades.pop_back();\n    unidades.resize(4, 0);\n    std::cout << unidades[0] << ' ' << unidades[1] << ' ' << unidades[2] << ' ' << unidades[3] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ajusta el vector con las tres operaciones y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 6 0 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 6 0 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/acceso-vector",
    "remember": "En C++20 un índice inválido con [] incumple su precondición. at lanza std::out_of_range.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/acceso-vector/comprobar-acceso-vector",
        "title": "Lee un elemento y maneja un acceso fuera de rango",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stdexcept>\n#include <vector>\n\nint main() {\n    const std::vector<int> ids{1, 2, 3};\n    std::cout << ids[1] << '\\n';\n    try { std::cout << ids.at(3) << '\\n'; }\n    catch (const std::out_of_range&) { std::cout << \"fuera\\n\"; }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee un elemento y maneja un acceso fuera de rango y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\nfuera\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2\nfuera\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/busqueda-lineal",
    "remember": "No exige orden previo. Devolver en la primera coincidencia selecciona el primer índice aunque haya duplicados.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/busqueda-lineal/comprobar-busqueda-lineal",
        "title": "Busca un identificador presente y otro ausente",
        "language": "cpp",
        "code": "#include <iostream>\n#include <optional>\n#include <vector>\n\nint main() {\n    const std::vector<int> ids{2, 1, 2};\n    const auto buscar = [&ids](int clave) -> std::optional<std::size_t> {\n        for (std::size_t i = 0; i < ids.size(); ++i) if (ids[i] == clave) return i;\n        return std::nullopt;\n    };\n    for (int clave : {2, 99}) {\n        if (auto i = buscar(clave)) std::cout << *i << '\\n';\n        else std::cout << \"no existe\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Busca un identificador presente y otro ausente y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\nno existe\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0\nno existe\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/busqueda-binaria",
    "remember": "Usa un intervalo [inicio, fin) y calcula su mitad como inicio + (fin - inicio) / 2.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/busqueda-binaria/comprobar-busqueda-binaria",
        "title": "Encuentra la primera aparición entre duplicados",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    const std::vector<int> ids{1, 2, 2, 5, 8};\n    for (int clave : {2, 7}) {\n        std::size_t inicio = 0, fin = ids.size();\n        while (inicio < fin) {\n            const auto mitad = inicio + (fin - inicio) / 2;\n            if (ids[mitad] < clave) inicio = mitad + 1;\n            else fin = mitad;\n        }\n        if (inicio != ids.size() && ids[inicio] == clave) std::cout << inicio << '\\n';\n        else std::cout << \"no existe\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Encuentra la primera aparición entre duplicados y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\nno existe\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\nno existe\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/ordenacion-manual",
    "remember": "El peor caso de los tres es cuadrático. Inserción con comparación estricta conserva el orden de elementos equivalentes.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/ordenacion-manual/comprobar-ordenacion-manual",
        "title": "Ordena los mismos datos con los tres métodos",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <utility>\n\nint main() {\n    using Datos = std::array<int, 4>;\n    const Datos origen{4, 2, 1, 2};\n    auto seleccion = origen, burbuja = origen, insercion = origen;\n    for (std::size_t i = 0; i < seleccion.size(); ++i) {\n        auto menor = i;\n        for (auto j = i + 1; j < seleccion.size(); ++j)\n            if (seleccion[j] < seleccion[menor]) menor = j;\n        std::swap(seleccion[i], seleccion[menor]);\n    }\n    for (auto fin = burbuja.size(); fin > 1; --fin)\n        for (std::size_t j = 1; j < fin; ++j)\n            if (burbuja[j] < burbuja[j - 1]) std::swap(burbuja[j], burbuja[j - 1]);\n    for (std::size_t i = 1; i < insercion.size(); ++i) {\n        const int valor = insercion[i];\n        auto j = i;\n        while (j > 0 && valor < insercion[j - 1]) { insercion[j] = insercion[j - 1]; --j; }\n        insercion[j] = valor;\n    }\n    for (const auto& datos : {seleccion, burbuja, insercion}) {\n        for (int n : datos) std::cout << n;\n        std::cout << '\\n';\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ordena los mismos datos con los tres métodos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1224\n1224\n1224\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1224\n1224\n1224\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/colecciones-basicas/complejidad",
    "remember": "Identifica qué operación cuentas y bajo qué caso. Una cota asintótica no equivale a tiempo de reloj.",
    "examples": [
      {
        "id": "cpp/colecciones-basicas/complejidad/comprobar-complejidad",
        "title": "Cuenta comparaciones en una búsqueda ausente",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 4> datos{2, 4, 7, 10};\n    int comparaciones = 0;\n    for (int valor : datos) {\n        ++comparaciones;\n        if (valor == 99) break;\n    }\n    std::cout << comparaciones << \" comparaciones\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cuenta comparaciones en una búsqueda ausente y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 comparaciones\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 comparaciones\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
