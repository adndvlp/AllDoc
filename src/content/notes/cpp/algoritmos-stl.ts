// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/algoritmos-stl/definicion",
    "remember": "Comprueba qué categoría de iterador exige cada algoritmo y si modifica el intervalo o escribe en otro destino.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/definicion/ordenar-intervalo",
        "title": "Ordena un intervalo y verifica su orden",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    std::array<int, 3> lecturas{22, 18, 21};\n    std::sort(lecturas.begin(), lecturas.end());\n    std::cout << lecturas.front() << ' ' << lecturas.back() << ' '\n              << std::boolalpha << std::is_sorted(lecturas.begin(), lecturas.end()) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ordena las mediciones y comprueba que el intervalo resultante es ascendente.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18 22 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18 22 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/find",
    "remember": "Ambas búsquedas son lineales y devuelven el iterador final si no encuentran una coincidencia.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/find/encontrar-o-llegar-al-fin",
        "title": "Busca un valor ausente y un umbral presente",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 4> datos{18, 17, 22, 25};\n    if (std::find(datos.cbegin(), datos.cend(), 99) == datos.cend()) std::cout << \"ausente\\n\";\n    const auto elegido = std::find_if(datos.cbegin(), datos.cend(), [](int n) { return n > 20; });\n    if (elegido != datos.cend()) std::cout << *elegido << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba que 99 no aparece y recupera la primera lectura que pasa de 20.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ausente\n22\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "ausente\n22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/count",
    "remember": "El conteo examina el intervalo completo. Para comprobar solamente si hay una coincidencia, puedes usar `find` o `any_of`.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/count/contar-repeticiones",
        "title": "Cuenta los duplicados y las lecturas altas",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 4> datos{18, 21, 21, 22};\n    int llamadas = 0;\n    const auto altas = std::count_if(datos.begin(), datos.end(), [&](int n) {\n        ++llamadas;\n        return n > 20;\n    });\n    std::cout << std::count(datos.begin(), datos.end(), 21) << ' ' << altas << ' '\n              << std::count(datos.begin(), datos.begin(), 21) << '\\n';\n    std::cout << llamadas << \" llamadas al predicado\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cuenta cuántas veces aparece 21 y mide las llamadas al predicado que identifica lecturas altas.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 3 0\n4 llamadas al predicado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 3 0\n4 llamadas al predicado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/predicados-rango",
    "remember": "En un intervalo vacío, `all_of` y `none_of` devuelven verdadero. `any_of` devuelve falso.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/predicados-rango/evaluar-intervalo",
        "title": "Compara tres preguntas también en el caso vacío",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 3> datos{18, 21, 22};\n    const auto alta = [](int n) { return n > 20; };\n    const auto mostrar = [&](auto ultimo) {\n        std::cout << std::boolalpha << std::all_of(datos.begin(), ultimo, alta) << ' '\n                  << std::any_of(datos.begin(), ultimo, alta) << ' '\n                  << std::none_of(datos.begin(), ultimo, alta) << '\\n';\n    };\n    mostrar(datos.end());\n    mostrar(datos.begin());\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Haz las mismas comprobaciones sobre lecturas mixtas y sobre un intervalo vacío.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false true false\ntrue false true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false true false\ntrue false true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/sort",
    "remember": "`sort` realiza O(n log n) comparaciones. Para fijar el orden de los empates, usa estabilidad o agrega un criterio secundario al comparador.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/sort/ordenar-con-empates",
        "title": "Compara estabilidad con un desempate explícito",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    struct Alerta { int prioridad; char id; };\n    std::array<Alerta, 3> estable{{{2, 'A'}, {1, 'B'}, {2, 'C'}}};\n    auto explicito = estable;\n    std::stable_sort(estable.begin(), estable.end(), [](Alerta a, Alerta b) { return a.prioridad < b.prioridad; });\n    std::sort(explicito.begin(), explicito.end(), [](Alerta a, Alerta b) {\n        if (a.prioridad != b.prioridad) return a.prioridad < b.prioridad;\n        return a.id > b.id;\n    });\n    for (const auto& alerta : estable) std::cout << alerta.id;\n    std::cout << '\\n';\n    for (const auto& alerta : explicito) std::cout << alerta.id;\n    std::cout << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ordena las mismas tres alertas por prioridad. Una variante conserva el orden de llegada y la otra desempata por identificador descendente.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "BAC\nBCA\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "BAC\nBCA\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/algoritmos-stl/sort/biblioteca-generica",
        "title": "Reto de B3 · filtrar, ordenar y buscar productos",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <iomanip>\n#include <iostream>\n#include <iterator>\n#include <optional>\n#include <string>\n#include <unordered_set>\n#include <utility>\n#include <vector>\n\nstruct Producto {\n    int id;\n    std::string nombre;\n    int precio_centavos;\n    int unidades;\n};\n\ntemplate<class T, class Predicado>\nstd::optional<T> buscar(const std::vector<T>& datos, Predicado coincide) {\n    const auto encontrado = std::find_if(datos.cbegin(), datos.cend(), coincide);\n    if (encontrado == datos.cend()) return std::nullopt;\n    return *encontrado;\n}\n\nint main() {\n    std::vector<Producto> inventario;\n    std::unordered_set<int> ids;\n    for (;;) {\n        std::cin >> std::ws;\n        if (std::cin.eof() && !std::cin.bad()) break;\n        Producto fila{};\n        if (!(std::cin >> fila.id >> std::quoted(fila.nombre) >> fila.precio_centavos >> fila.unidades)\n            || fila.id <= 0 || fila.nombre.empty() || fila.precio_centavos < 0 || fila.unidades < 0\n            || !ids.insert(fila.id).second) {\n            std::cerr << \"Producto inválido\\n\";\n            return 1;\n        }\n        inventario.push_back(std::move(fila));\n    }\n\n    std::vector<Producto> disponibles;\n    std::copy_if(inventario.cbegin(), inventario.cend(), std::back_inserter(disponibles),\n        [](const Producto& fila) { return fila.unidades > 0; });\n    std::sort(disponibles.begin(), disponibles.end(), [](const Producto& a, const Producto& b) {\n        return std::pair{a.precio_centavos, a.id} < std::pair{b.precio_centavos, b.id};\n    });\n    for (const auto& fila : disponibles) {\n        std::cout << fila.id << ' ' << fila.nombre << ' ' << fila.precio_centavos << '\\n';\n    }\n    const auto buscado = buscar(disponibles, [](const Producto& fila) { return fila.id == 99; });\n    std::cout << \"99: \" << (buscado ? buscado->nombre : \"ausente\") << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo <<'DATOS'\n1 \"Sensor\" 12500 2\n2 \"Cable USB\" 3500 3\n3 \"Adaptador\" 12500 0\nDATOS",
        "instructions": "Da a cada línea un identificador, nombre entre comillas, precio en centavos y unidades. Conserva los productos en stock con identificadores únicos, ordena por precio e id y busca el identificador 99 con una función genérica que devuelve `optional`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 Cable USB 3500\n1 Sensor 12500\n99: ausente\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "1 \"Sensor\" 12500 2\n2 \"Cable USB\" 3500 3\n3 \"Adaptador\" 12500 0\n",
        "textOutput": "2 Cable USB 3500\n1 Sensor 12500\n99: ausente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/busqueda-ordenada",
    "remember": "En una secuencia ordenada usa el mismo criterio para buscar. Las comparaciones son logarítmicas, aunque con iteradores no aleatorios los avances pueden ser lineales.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/busqueda-ordenada/delimitar-duplicados",
        "title": "Delimita los repetidos y comprueba un ausente",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 5> ids{2, 4, 4, 7, 9};\n    const auto inicio = std::lower_bound(ids.cbegin(), ids.cend(), 4);\n    const auto fin = std::upper_bound(ids.cbegin(), ids.cend(), 4);\n    std::cout << inicio - ids.cbegin() << ' ' << fin - ids.cbegin() << ' ' << fin - inicio << ' '\n              << std::boolalpha << std::binary_search(ids.cbegin(), ids.cend(), 8) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Obtén las posiciones que encierran el valor repetido y verifica que otro identificador no aparece.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 3 2 false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 3 2 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/min-max",
    "remember": "El recorrido es lineal. Comprueba el iterador final antes de leer el resultado en un intervalo que pueda estar vacío.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/min-max/leer-extremos",
        "title": "Consulta extremos y maneja un intervalo vacío",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 3> datos{21, 17, 25};\n    const auto mostrar = [&](auto fin) {\n        const auto minimo = std::min_element(datos.cbegin(), fin);\n        if (minimo == fin) {\n            std::cout << \"vacío\\n\";\n            return;\n        }\n        std::cout << *minimo << ' ' << *std::max_element(datos.cbegin(), fin) << '\\n';\n    };\n    mostrar(datos.cend());\n    mostrar(datos.cbegin());\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Calcula el mínimo y máximo de lecturas. Repite la operación sobre un intervalo sin valores.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "17 25\nvacío\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "17 25\nvacío\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/transform",
    "remember": "Prepara espacio válido para todos los resultados o usa un iterador de inserción.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/transform/transformar-lecturas",
        "title": "Escala una serie en un destino independiente",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array<int, 3> original{2, 3, 5};\n    std::array<int, 3> escalada{};\n    std::transform(original.begin(), original.end(), escalada.begin(), [](int n) { return n * 10; });\n    std::cout << original.back() << ' ' << escalada.front() << ' ' << escalada.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Convierte los valores a otra escala y comprueba que el origen conserva los valores iniciales.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 20 50\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 20 50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/copy",
    "remember": "El destino necesita espacio suficiente o un adaptador que inserte elementos. No uses `copy` si el destino inicial cae dentro del intervalo de origen.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/copy/filtrar-a-vector",
        "title": "Copia todas las lecturas y filtra las disponibles",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n#include <iterator>\n#include <vector>\n\nint main() {\n    const std::array<int, 4> datos{0, 12, 0, 19};\n    std::vector<int> todos, disponibles;\n    std::copy(datos.cbegin(), datos.cend(), std::back_inserter(todos));\n    std::copy_if(datos.cbegin(), datos.cend(), std::back_inserter(disponibles), [](int n) { return n > 0; });\n    std::cout << todos.size() << ' ' << disponibles.size() << ' '\n              << disponibles.front() << ' ' << disponibles.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa dos destinos y comprueba el tamaño de la copia completa y de los resultados filtrados.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 2 12 19\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 2 12 19\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/erase-remove",
    "remember": "El algoritmo `remove` por sí solo no reduce `size()`. Borra desde el final lógico hasta el final real.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/erase-remove/borrar-valores",
        "title": "Elimina ceros y valores negativos",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> datos{4, 0, -1, 6, 0, 9};\n    datos.erase(std::remove(datos.begin(), datos.end(), 0), datos.end());\n    datos.erase(std::remove_if(datos.begin(), datos.end(), [](int n) { return n < 0; }), datos.end());\n    std::cout << datos.size() << ' ' << datos.front() << ' ' << datos.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Quita los ceros mediante igualdad y luego elimina los negativos con un predicado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 4 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 4 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/unique",
    "remember": "Ordena primero si quieres juntar todos los iguales y puedes cambiar el orden. Después de `unique`, usa `erase` si necesitas reducir el contenedor.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/unique/compactar-consecutivos",
        "title": "Conserva valores iguales separados por otro dato",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> ids{2, 2, 5, 2, 2};\n    ids.erase(std::unique(ids.begin(), ids.end()), ids.end());\n    std::cout << ids.size() << ' ' << ids[0] << ' ' << ids[1] << ' ' << ids[2] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Elimina los duplicados seguidos y verifica que todavía hay un 2 a cada lado del 5.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 2 5 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 2 5 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/for-each",
    "remember": "Usa un recorrido explícito o `find_if` si necesitas cortar al encontrar una coincidencia.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/for-each/ajustar-muestras",
        "title": "Actualiza todos los valores por referencia",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    std::array<int, 3> lecturas{18, 21, 22};\n    std::for_each(lecturas.begin(), lecturas.end(), [](int& lectura) { ++lectura; });\n    std::cout << lecturas.front() << ' ' << lecturas.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Incrementa cada lectura sin crear otro contenedor y consulta los extremos.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19 23\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "19 23\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/accumulate",
    "remember": "El tipo del valor inicial determina el tipo del acumulador. Usa `0.0` para conservar fracciones al sumar dobles.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/accumulate/sumar-fracciones",
        "title": "Compara acumuladores entero y decimal",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <numeric>\n\nint main() {\n    const std::array<double, 3> medidas{1.25, 2.0, 1.5};\n    std::cout << std::accumulate(medidas.begin(), medidas.end(), 0) << ' '\n              << std::accumulate(medidas.begin(), medidas.end(), 0.0) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Suma la misma secuencia con dos tipos de valor inicial y observa cuál conserva las fracciones.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 4.75\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 4.75\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/algoritmos-stl/reverse-rotate",
    "remember": "Para rotar una posición a la izquierda, elige como punto medio el segundo elemento si la secuencia tiene al menos dos.",
    "examples": [
      {
        "id": "cpp/algoritmos-stl/reverse-rotate/invertir-y-rotar",
        "title": "Invierte una cola y luego rota su primer elemento",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    std::array<int, 4> datos{1, 2, 3, 4};\n    const auto imprimir = [&] {\n        for (int n : datos) std::cout << n;\n        std::cout << '\\n';\n    };\n    std::reverse(datos.begin(), datos.end());\n    imprimir();\n    std::rotate(datos.begin(), datos.begin() + 1, datos.end());\n    imprimir();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Imprime la serie después de invertirla y otra vez después de rotarla a la izquierda.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4321\n3214\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4321\n3214\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
