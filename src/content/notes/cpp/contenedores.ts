// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/contenedores/definicion",
    "remember": "Elige según el orden que necesites, la búsqueda por clave y las operaciones que harás más a menudo.",
    "related": [
      "lenguajes/cpp/colecciones-basicas/vector",
      "lenguajes/cpp/tipos-compuestos/std-array",
      "lenguajes/cpp/contenedores/seleccion-contenedor"
    ],
    "examples": [
      {
        "id": "cpp/contenedores/definicion/guardar-lecturas",
        "title": "Reúne un historial en orden de llegada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> lecturas{18, 21};\n    lecturas.push_back(22);\n    std::cout << lecturas.size() << ' ' << lecturas.front() << ' ' << lecturas.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Agrega una lectura a la secuencia y consulta su primera y última posición.",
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
    "id": "lenguajes/cpp/contenedores/deque",
    "remember": "El acceso por índice es de tiempo constante. Las inserciones al comienzo o al final son de tiempo constante, aunque pueden invalidar iteradores.",
    "examples": [
      {
        "id": "cpp/contenedores/deque/agregar-extremos",
        "title": "Agrega un registro en cada extremo",
        "language": "cpp",
        "code": "#include <deque>\n#include <iostream>\n\nint main() {\n    std::deque<int> lecturas{21};\n    lecturas.push_front(18);\n    lecturas.push_back(22);\n    std::cout << lecturas[0] << ' ' << lecturas[1] << ' ' << lecturas[2] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Inserta una lectura antigua y una nueva alrededor del valor que ya existe.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18 21 22\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18 21 22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/list",
    "remember": "Insertar en una posición ya conocida puede ser constante. Encontrar esa posición por recorrido puede ser lineal.",
    "examples": [
      {
        "id": "cpp/contenedores/list/insertar-listas",
        "title": "Inserta en una posición conocida de dos listas",
        "language": "cpp",
        "code": "#include <forward_list>\n#include <iostream>\n#include <iterator>\n#include <list>\n\nint main() {\n    std::list<int> orden{2, 4};\n    orden.insert(std::next(orden.begin()), 3);\n    for (auto it = orden.begin(); it != orden.end(); ++it) {\n        std::cout << (it == orden.begin() ? \"\" : \" \") << *it;\n    }\n    std::cout << '\\n';\n    std::forward_list<int> fila{9, 7};\n    fila.insert_after(fila.begin(), 8);\n    for (auto it = fila.begin(); it != fila.end(); ++it) {\n        std::cout << (it == fila.begin() ? \"\" : \" \") << *it;\n    }\n    std::cout << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa `insert` antes de la posición y `insert_after` después de ella.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 3 4\n9 8 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 3 4\n9 8 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/stack",
    "remember": "`top` consulta y `pop` retira sin devolver el valor. Comprueba `empty` antes de usar cualquiera.",
    "examples": [
      {
        "id": "cpp/contenedores/stack/retirar-ultima-accion",
        "title": "Recupera la última acción antes de quitarla",
        "language": "cpp",
        "code": "#include <iostream>\n#include <stack>\n#include <string>\n\nint main() {\n    std::stack<std::string> acciones;\n    acciones.push(\"crear\");\n    acciones.push(\"editar\");\n    const auto ultima = acciones.top();\n    acciones.pop();\n    std::cout << ultima << ' ' << acciones.top() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Coloca dos acciones en la pila y observa cuál queda accesible tras retirar la primera.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "editar crear\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "editar crear\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/queue",
    "remember": "`push` agrega al final. `front` consulta el primer elemento y `pop` lo retira.",
    "examples": [
      {
        "id": "cpp/contenedores/queue/atender-cola",
        "title": "Atiende las solicitudes en orden de llegada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <queue>\n\nint main() {\n    std::queue<int> turnos;\n    turnos.push(21);\n    turnos.push(22);\n    const int atendido = turnos.front();\n    turnos.pop();\n    std::cout << atendido << ' ' << turnos.front() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Agrega dos solicitudes, retira la primera y comprueba cuál sigue.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "21 22\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "21 22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/priority-queue",
    "remember": "Consultar la cima es constante. Agregar y retirar suelen requerir un número logarítmico de comparaciones. Con `std::greater` queda arriba el menor.",
    "examples": [
      {
        "id": "cpp/contenedores/priority-queue/usar-menor-prioridad",
        "title": "Atiende primero el plazo más corto",
        "language": "cpp",
        "code": "#include <functional>\n#include <iostream>\n#include <queue>\n#include <vector>\n\nint main() {\n    std::priority_queue<int, std::vector<int>, std::greater<int>> plazos;\n    for (int dias : {9, 2, 5}) plazos.push(dias);\n    const int primero = plazos.top();\n    plazos.pop();\n    std::cout << primero << ' ' << plazos.top() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa una cola con `std::greater` y observa cómo cambia la cima tras el primer retiro.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/map",
    "remember": "La búsqueda de una clave es logarítmica. `operator[]` de `map` puede insertar una entrada ausente.",
    "examples": [
      {
        "id": "cpp/contenedores/map/consultar-mapas",
        "title": "Consulta una clave única y luego sus equivalentes",
        "language": "cpp",
        "code": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    const std::map<int, std::string> equipos{{1, \"Sensor\"}, {2, \"Cable\"}};\n    const std::multimap<int, std::string> alertas{{2, \"norte\"}, {1, \"sur\"}, {2, \"centro\"}};\n    std::cout << equipos.at(1) << ' ' << alertas.count(2) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Busca una etiqueta en el mapa y cuenta cuántas veces aparece una prioridad en el multimapa.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/set",
    "remember": "Usa `set` para pertenencia sin duplicados y `multiset` si la multiplicidad forma parte de los datos.",
    "examples": [
      {
        "id": "cpp/contenedores/set/comprobar-conjuntos",
        "title": "Compara pertenencia y multiplicidad",
        "language": "cpp",
        "code": "#include <iostream>\n#include <set>\n\nint main() {\n    const std::set<int> ids{3, 2, 2, 1};\n    const std::multiset<int> conteos{3, 2, 2, 1};\n    std::cout << *ids.begin() << ' ' << conteos.count(2) << ' ' << ids.count(2) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Construye ambos contenedores con los mismos valores y verifica cuántos doses conservan.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 2 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 2 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/unordered-map",
    "remember": "La búsqueda tiene coste constante promedio y lineal en el peor caso. Consulta claves concretas cuando el orden de salida importe.",
    "examples": [
      {
        "id": "cpp/contenedores/unordered-map/contar-unidades",
        "title": "Acumula unidades por una clave",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <unordered_map>\n\nint main() {\n    std::unordered_map<std::string, int> unidades;\n    unidades[\"SEN\"] += 2;\n    unidades[\"SEN\"] += 3;\n    std::cout << unidades.at(\"SEN\") << ' ' << std::boolalpha << unidades.contains(\"USB\") << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Inicializa un conteo y acumula dos movimientos de la misma clave. Comprueba también una clave ausente.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/unordered-set",
    "remember": "La búsqueda tiene coste constante promedio y lineal en el peor caso. Usa un conjunto ordenado cuando necesites recorrer las claves en orden.",
    "examples": [
      {
        "id": "cpp/contenedores/unordered-set/detectar-duplicado",
        "title": "Descarta un identificador repetido",
        "language": "cpp",
        "code": "#include <iostream>\n#include <unordered_set>\n\nint main() {\n    std::unordered_set<int> vistos;\n    const bool nuevo = vistos.insert(7).second;\n    const bool repetido = vistos.insert(7).second;\n    std::cout << std::boolalpha << nuevo << ' ' << repetido << ' ' << vistos.contains(7) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba el indicador devuelto por dos inserciones iguales y la pertenencia posterior.",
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
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/span",
    "remember": "La fuente tiene que seguir viva y conservar el almacenamiento observado. El tramo permite pasar la longitud junto con la vista.",
    "examples": [
      {
        "id": "cpp/contenedores/span/editar-subtramo",
        "title": "Modifica una parte de un array sin copiarlo",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <span>\n\nint main() {\n    std::array<int, 3> datos{2, 4, 9};\n    std::span<int> vista{datos};\n    auto final = vista.subspan(1);\n    final[0] = 8;\n    std::cout << final.size() << ' ' << datos[1] << ' ' << final[1] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Toma la vista del final del array y cambia un elemento a través de ella.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 8 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 8 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/contenedores/seleccion-contenedor",
    "remember": "`vector` encaja en una secuencia contigua que cambia de tamaño. `array` encaja con tamaño fijo y `map` cuando necesitas recorrer claves ordenadas.",
    "related": [
      "lenguajes/cpp/colecciones-basicas/vector",
      "lenguajes/cpp/tipos-compuestos/std-array",
      "lenguajes/cpp/contenedores/map"
    ],
    "examples": [
      {
        "id": "cpp/contenedores/seleccion-contenedor/elegir-posicion-o-clave",
        "title": "Distingue una posición de una clave",
        "language": "cpp",
        "code": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\n\nint main() {\n    const std::vector<int> serie{18, 21, 22};\n    const std::map<int, std::string> etiquetas{{8, \"sensor\"}, {11, \"cable\"}};\n    std::cout << serie.front() << \" · \" << etiquetas.at(8) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee la primera medida de una serie y luego consulta una etiqueta por su clave.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18 · sensor\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18 · sensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
