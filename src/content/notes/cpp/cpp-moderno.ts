// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/cpp-moderno/definicion",
    "remember": "Identifica el estándar mínimo y comprueba que tu biblioteca estándar incluya las cabeceras y las funciones de la receta.",
    "related": [
      "lenguajes/cpp/plantillas/definicion",
      "lenguajes/cpp/utilidades/definicion"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/definicion/contar-lecturas",
        "title": "Cuenta las lecturas del rango con un predicado",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nint main() {\n    const std::array lecturas{18, 21, 24, 17};\n    const auto altas = std::ranges::count_if(lecturas, [](int n) { return n >= 20; });\n    std::cout << altas << \" de \" << lecturas.size() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa el arreglo completo al algoritmo y cuenta las lecturas de al menos 20.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 de 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 de 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/if-constexpr",
    "remember": "Las dos ramas deben poder analizarse como código C++. Haz que las operaciones que dependen del tipo permanezcan en su rama.",
    "related": [
      "lenguajes/cpp/plantillas/instanciacion"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/if-constexpr/elegir-conversion",
        "title": "Selecciona la conversión que corresponde al tipo",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <string_view>\n#include <type_traits>\n\ntemplate<class T>\nstd::string etiqueta(const T& dato) {\n    if constexpr (std::is_integral_v<T>) {\n        return std::to_string(dato);\n    } else {\n        return std::string{dato};\n    }\n}\n\nint main() {\n    std::cout << etiqueta(24) << '\\n' << etiqueta(std::string_view{\"sensor\"}) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Representa un entero con std::to_string y copia una vista de texto en la otra instanciación.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\nsensor\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "24\nsensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/consteval-constinit",
    "remember": "Usa `consteval` para exigir evaluación constante y `constinit` para controlar el momento de inicialización. Una variable `constinit` puede cambiar si su tipo permite escritura.",
    "related": [
      "lenguajes/cpp/tipos-variables/constexpr"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/consteval-constinit/inicializar-contador",
        "title": "Inicializa un contador y luego cambia su valor",
        "language": "cpp",
        "code": "#include <iostream>\n\nconsteval int canales_por_equipo(int equipos) { return equipos * 4; }\n\nstatic_assert(canales_por_equipo(2) == 8);\nconstinit int canales = canales_por_equipo(2);\n\nint main() {\n    std::cout << canales << '\\n';\n    ++canales;\n    std::cout << canales << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Evalúa una conversión en compilación, comprueba el resultado con static_assert y modifica el contador durante la ejecución.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/type-traits",
    "remember": "Normaliza el tipo cuando quieras clasificar el valor subyacente. Conserva los calificadores y referencias si son parte de la propiedad que buscas.",
    "related": [
      "lenguajes/cpp/callables/lambdas-variantes"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/type-traits/normalizar-tipo",
        "title": "Compara el tipo original y su forma normalizada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\nint main() {\n    using Entrada = const int&;\n    using Valor = std::remove_cvref_t<Entrada>;\n    static_assert(std::is_same_v<Valor, int>);\n    std::cout << std::boolalpha\n              << std::is_reference_v<Entrada> << ' '\n              << std::is_integral_v<Entrada> << ' '\n              << std::is_integral_v<Valor> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba que const int& es una referencia y que su tipo normalizado es int.",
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
    "id": "lenguajes/cpp/cpp-moderno/forward",
    "remember": "Un parámetro con nombre es una expresión lvalue. Usa el mismo `T` deducido al reenviar y deja que la función de destino decida si consume el argumento.",
    "related": [
      "lenguajes/cpp/copia-movimiento/move",
      "lenguajes/cpp/copia-movimiento/rvalue"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/forward/reenviar-categoria",
        "title": "Conserva la categoría al delegar la llamada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n#include <utility>\n\nconst char* categoria(const std::string&) { return \"lvalue\"; }\nconst char* categoria(std::string&&) { return \"rvalue\"; }\n\ntemplate<class T>\nconst char* delegar(T&& texto) {\n    return categoria(std::forward<T>(texto));\n}\n\nint main() {\n    const std::string sensor = \"Temperatura\";\n    std::cout << delegar(sensor) << '\\n' << delegar(std::string{\"Presión\"}) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Envía una cadena con nombre y una cadena temporal a la misma envoltura y observa qué sobrecarga recibe cada una.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "lvalue\nrvalue\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "lvalue\nrvalue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/concepts",
    "remember": "Expresa en la interfaz el contrato que necesita tu algoritmo. Una llamada que incumple la restricción recibe un diagnóstico de resolución o de restricción.",
    "related": [
      "lenguajes/cpp/plantillas/funcion-template"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/concepts/leer-medida",
        "title": "Lee un objeto cuyo método devuelve un entero",
        "language": "cpp",
        "code": "#include <concepts>\n#include <iostream>\n\ntemplate<class T>\nconcept EnteroMedible = std::integral<T> && !std::same_as<T, bool>;\n\ntemplate<class T>\nconcept Medible = requires(const T& objeto) {\n    { objeto.valor() } -> EnteroMedible;\n};\n\nstruct Sensor { int valor() const { return 21; } };\nstruct Estado { bool valor() const { return true; } };\n\nint leer(const Medible auto& objeto) { return objeto.valor(); }\n\nstatic_assert(Medible<Sensor>);\nstatic_assert(!Medible<Estado>);\n\nint main() { std::cout << leer(Sensor{}) << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Combina un concept estándar con una expresión requires que comprueba la llamada y su tipo de resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "21\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "21\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/cpp-moderno/concepts/rechazar-texto",
        "title": "Rechaza un argumento de texto",
        "language": "cpp",
        "code": "#include <concepts>\n\ntemplate<class T>\nconcept EnteroMedible = std::integral<T> && !std::same_as<T, bool>;\n\nint tomar(EnteroMedible auto n) { return n; }\n\nint main() {\n    return tomar(\"21\") == 21 ? 0 : 1;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Observa el rechazo de una llamada con texto. Sustituye \"21\" por 21 para satisfacer EnteroMedible.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 9,
          "fragment": "EnteroMedible"
        },
        "textOutput": "EnteroMedible",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/ranges",
    "remember": "Usa una proyección para ordenar o buscar por un miembro sin copiarlo a otro contenedor. Comprueba el iterador de fin antes de leer una coincidencia.",
    "related": [
      "lenguajes/cpp/algoritmos-stl/sort",
      "lenguajes/cpp/iteradores/begin-end"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/ranges/ordenar-proyeccion",
        "title": "Ordena y localiza lecturas por su valor",
        "language": "cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <iostream>\n\nstruct Muestra { const char* sensor; int valor; };\n\nint main() {\n    std::array datos{Muestra{\"A\", 24}, Muestra{\"B\", 18}, Muestra{\"C\", 21}};\n    std::ranges::sort(datos, {}, &Muestra::valor);\n    for (const auto& lectura : datos) std::cout << lectura.valor << '\\n';\n    const auto result = std::ranges::find(datos, 18, &Muestra::valor);\n    if (result != datos.end()) std::cout << \"Sensor \" << result->sensor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ordena tres registros por su campo valor y busca la etiqueta de la lectura 18 por la misma proyección.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n21\n24\nSensor B\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18\n21\n24\nSensor B\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/views",
    "remember": "Si la vista referencia un contenedor, conserva ese contenedor vivo mientras la uses. Materializa los valores si deben sobrevivir al rango de origen.",
    "related": [
      "lenguajes/cpp/cpp-moderno/ranges",
      "lenguajes/cpp/contenedores/span"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/views/recorrer-vista",
        "title": "Mide cuándo se ejecuta la transformación",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <ranges>\n\nint main() {\n    const std::array lecturas{11, 18, 21, 24};\n    int transformadas = 0;\n    auto vista = lecturas\n        | std::views::filter([](int n) { return n % 2 == 0; })\n        | std::views::transform([&transformadas](int n) {\n            ++transformadas;\n            return n / 2;\n        });\n    std::cout << \"Antes: \" << transformadas << '\\n';\n    for (int valor : vista) std::cout << valor << '\\n';\n    std::cout << \"Después: \" << transformadas << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compón un filtro y una transformación, mide las llamadas antes del recorrido y compara los valores obtenidos.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Antes: 0\n9\n12\nDespués: 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Antes: 0\n9\n12\nDespués: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/modules",
    "remember": "Construye la interfaz antes del importador y enlaza el código del módulo. Regenera la interfaz compilada si cambian el compilador, las opciones o las fuentes.",
    "related": [
      "lenguajes/cpp/preprocesador/traduccion-enlazado",
      "lenguajes/cpp/preprocesador/include"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/modules/importar-mediciones",
        "title": "Importa un módulo desde dos archivos",
        "language": "cpp",
        "code": "#include <iostream>\n\nimport mediciones;\n\nint main() {\n    std::cout << \"Muestra: \" << lectura_base() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "(\n    compilador=${CXX:-c++}\n    version=$(\"$compilador\" --version) || exit 1\n    case \"$version\" in\n        *clang*)\n            opciones=()\n            case \"$version\" in\n                *\"Apple clang\"*) opciones=(-Xclang -fcxx-modules) ;;\n            esac\n            \"$compilador\" -std=c++20 \"${opciones[@]}\" --precompile mediciones.cppm -o mediciones.pcm &&\n                \"$compilador\" -std=c++20 \"${opciones[@]}\" -fprebuilt-module-path=. main.cpp mediciones.pcm -o ejemplo\n            ;;\n        *)\n            \"$compilador\" -std=c++20 -fmodules-ts -x c++ -c mediciones.cppm -o mediciones.o &&\n                \"$compilador\" -std=c++20 -fmodules-ts main.cpp mediciones.o -o ejemplo\n            ;;\n    esac && ./ejemplo\n)",
        "instructions": "Descarga ambos archivos y compila la interfaz de mediciones antes de ejecutar el importador.",
        "requirements": "GCC con -fmodules-ts o Clang con módulos de C++20. La receta incluye la opción comprobada en Apple Clang 21. Ejecuta los comandos en Bash desde la carpeta del ZIP.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Muestra: 17\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "mediciones.cppm",
            "language": "cpp",
            "code": "export module mediciones;\n\nnamespace {\nconstexpr int base = 17;\n}\n\nexport int lectura_base() { return base; }"
          }
        ],
        "archive": "proyectos/cpp-moderno/modules/importar-mediciones.zip",
        "textOutput": "Muestra: 17\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/coroutines",
    "remember": "El tipo de retorno define cómo se reanuda y destruye la corutina. Una corutina puede avanzar en el mismo hilo.",
    "related": [
      "lenguajes/cpp/copia-movimiento/raii"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/coroutines/reanudar-lecturas",
        "title": "Extrae dos lecturas de una corutina suspendida",
        "language": "cpp",
        "code": "#include <coroutine>\n#include <exception>\n#include <iostream>\n#include <optional>\n#include <utility>\n\nclass Lecturas {\npublic:\n    struct promise_type;\n    using Handle = std::coroutine_handle<promise_type>;\n\n    struct promise_type {\n        std::optional<int> actual;\n        Lecturas get_return_object() { return Lecturas{Handle::from_promise(*this)}; }\n        std::suspend_always initial_suspend() noexcept { return {}; }\n        std::suspend_always final_suspend() noexcept { return {}; }\n        std::suspend_always yield_value(int dato) noexcept {\n            actual = dato;\n            return {};\n        }\n        void return_void() noexcept {}\n        void unhandled_exception() { std::terminate(); }\n    };\n\n    Lecturas(const Lecturas&) = delete;\n    Lecturas(Lecturas&& otra) noexcept : estado(std::exchange(otra.estado, {})) {}\n    ~Lecturas() { if (estado) estado.destroy(); }\n\n    std::optional<int> extraer() {\n        while (estado && !estado.done()) {\n            estado.promise().actual.reset();\n            estado.resume();\n            if (estado.promise().actual) return estado.promise().actual;\n        }\n        return std::nullopt;\n    }\n\nprivate:\n    explicit Lecturas(Handle h) : estado(h) {}\n    Handle estado;\n};\n\nLecturas generar() {\n    std::cout << \"Preparando\\n\";\n    co_await std::suspend_always{};\n    co_yield 18;\n    co_yield 21;\n    co_return;\n}\n\nint main() {\n    auto lecturas = generar();\n    std::cout << \"Inicio\\n\";\n    while (const auto valor = lecturas.extraer()) std::cout << *valor << '\\n';\n    std::cout << \"Fin\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea una corutina inicialmente suspendida, reanúdala bajo demanda y destruye su estado mediante RAII.",
        "requirements": "GCC o Clang con corutinas de C++20 y la cabecera <coroutine>. La receta reanuda la corutina en el hilo que la consume.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inicio\nPreparando\n18\n21\nFin\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Inicio\nPreparando\n18\n21\nFin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/expected",
    "remember": "Después de comprobar el resultado, usa `*` para leer el valor o `error()` para obtener el error. Para esta API, busca `__cpp_lib_expected` desde `<version>`.",
    "related": [
      "lenguajes/cpp/utilidades/optional",
      "lenguajes/cpp/excepciones/error-code"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/expected/validar-entrada",
        "title": "Valida una cantidad sin lanzar excepciones",
        "language": "cpp",
        "code": "#include <charconv>\n#include <array>\n#include <expected>\n#include <iostream>\n#include <string_view>\n#include <system_error>\n\nstd::expected<int, std::string_view> cantidad(std::string_view texto) {\n    if (texto.empty()) return std::unexpected{std::string_view{\"entero inválido\"}};\n    int valor{};\n    const char* fin = texto.data() + texto.size();\n    const auto [cursor, codigo] = std::from_chars(texto.data(), fin, valor);\n    if (codigo != std::errc{} || cursor != fin) {\n        return std::unexpected{std::string_view{\"entero inválido\"}};\n    }\n    if (valor <= 0) return std::unexpected{std::string_view{\"debe ser positiva\"}};\n    return valor;\n}\n\nint main() {\n    for (std::string_view texto : std::array<std::string_view, 3>{\"24\", \"7x\", \"-1\"}) {\n        const auto resultado = cantidad(texto);\n        if (resultado) std::cout << \"Cantidad: \" << *resultado << '\\n';\n        else std::cout << \"Error: \" << resultado.error() << '\\n';\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++23 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Devuelve el valor de una cantidad positiva o distingue un problema de lectura de un valor fuera del dominio.",
        "requirements": "GCC o Clang con C++23 y una biblioteca que defina __cpp_lib_expected >= 202202L.",
        "profile": "cpp23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cantidad: 24\nError: entero inválido\nError: debe ser positiva\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Cantidad: 24\nError: entero inválido\nError: debe ser positiva\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/cpp-moderno/print",
    "remember": "El formato reutiliza los campos de `std::format`. Comprueba `__cpp_lib_print` desde `<version>` antes de depender de la función.",
    "related": [
      "lenguajes/cpp/utilidades/format",
      "lenguajes/cpp/entrada-salida/cerr-clog"
    ],
    "examples": [
      {
        "id": "cpp/cpp-moderno/print/formatear-salida",
        "title": "Formatea una medida y separa los canales de salida",
        "language": "cpp",
        "code": "#include <cstdio>\n#include <print>\n\nint main() {\n    std::print(\"Equipo {:03d}\", 7);\n    std::println(\" · {:.1f} V\", 2.5);\n    std::println(stderr, \"Canal {}\", \"diagnóstico\");\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++23 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Combina print con println y escribe un diagnóstico independiente en stderr.",
        "requirements": "GCC o Clang con C++23 y una biblioteca que defina __cpp_lib_print >= 202207L. Con libstdc++ de GCC 14 en Windows, añade -lstdc++exp al enlace.",
        "profile": "cpp23-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Equipo 007 · 2.5 V\n",
          "stderr": "Canal diagnóstico\n",
          "status": 0
        },
        "textOutput": "Equipo 007 · 2.5 V\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
