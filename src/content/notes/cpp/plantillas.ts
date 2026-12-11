// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/plantillas/definicion",
    "remember": "La misma definición sirve para varias instancias si cada tipo cumple las operaciones que usa el código.",
    "examples": [
      {
        "id": "cpp/plantillas/definicion/comprobar-definicion",
        "title": "Reutiliza una operación con dos tipos",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class T>\nT duplicar(T valor) {\n    return valor + valor;\n}\n\nint main() {\n    std::cout << duplicar(4) << ' ' << duplicar(1.5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa cómo una sola función produce dos instancias con operaciones válidas para cada tipo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/funcion-template",
    "remember": "Si dos parámetros usan el mismo `T`, la deducción debe producir un tipo compatible para ambos. Puedes indicar un tipo explícito cuando haga falta.",
    "examples": [
      {
        "id": "cpp/plantillas/funcion-template/elegir-mayor",
        "title": "Compara valores con el mismo parámetro de tipo",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class T>\nT mayor(T primero, T segundo) {\n    return primero < segundo ? segundo : primero;\n}\n\nint main() {\n    std::cout << mayor(3, 8) << ' ' << mayor<double>(2, 4.5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Prueba la deducción con enteros y la elección explícita de `double` cuando las expresiones tienen tipos distintos.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8 4.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "8 4.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/clase-template",
    "remember": "Al declarar fuera de la clase un método de la plantilla, escribe sus parámetros y califica el método con el tipo de plantilla.",
    "examples": [
      {
        "id": "cpp/plantillas/clase-template/construir-caja",
        "title": "Define un miembro fuera de la plantilla",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class T>\nstruct Caja {\n    T valor;\n    T leer() const;\n};\n\ntemplate<class T>\nT Caja<T>::leer() const {\n    return valor;\n}\n\nint main() {\n    const Caja<int> unidades{7};\n    const Caja<double> voltaje{2.5};\n    std::cout << unidades.leer() << ' ' << voltaje.leer() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea una caja de entero y otra de doble y consulta sus valores con la misma interfaz.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 2.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/parametros",
    "remember": "Coloca el tamaño en un parámetro de valor cuando deba formar parte del tipo. Un parámetro de plantilla permite variar el contenedor interno.",
    "examples": [
      {
        "id": "cpp/plantillas/parametros/parametrizar-lote",
        "title": "Combina los tres tipos de parámetro",
        "language": "cpp",
        "code": "#include <array>\n#include <cstddef>\n#include <iostream>\n\ntemplate<class T, std::size_t N, template<class, std::size_t> class Contenedor>\nstruct Lote {\n    Contenedor<T, N> datos;\n};\n\nint main() {\n    const Lote<int, 3, std::array> lote{{2, 4, 6}};\n    std::cout << lote.datos.size() << ' ' << lote.datos.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa un tipo para los datos, un valor para el tamaño y una plantilla para el contenedor.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/deduccion",
    "remember": "Una guía describe qué argumentos se deducen. `auto` al declarar el objeto puede coexistir con la deducción del tipo de clase.",
    "examples": [
      {
        "id": "cpp/plantillas/deduccion/deducir-medida",
        "title": "Deduce el tipo de una clase sin escribirlo",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\ntemplate<class T>\nstruct Medida { T valor; };\n\ntemplate<class T>\nMedida(T) -> Medida<T>;\n\nint main() {\n    auto conteo = Medida{7};\n    auto voltaje = Medida{1.5};\n    std::cout << std::boolalpha << std::is_same_v<decltype(conteo), Medida<int>>\n              << ' ' << std::is_same_v<decltype(voltaje), Medida<double>> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba que `Medida{7}` produce `Medida<int>` y que `Medida{1.5}` produce `Medida<double>`.",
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
    "id": "lenguajes/cpp/plantillas/especializacion",
    "remember": "Usa sobrecargas para especializar parte del comportamiento de una familia de funciones. Las plantillas de función no admiten especialización parcial.",
    "examples": [
      {
        "id": "cpp/plantillas/especializacion/especializar-tipo",
        "title": "Elige la definición general o la de puntero",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\ntemplate<class T>\nstruct Categoria { static constexpr std::string_view nombre = \"valor\"; };\n\ntemplate<class T>\nstruct Categoria<T*> { static constexpr std::string_view nombre = \"puntero\"; };\n\nint main() {\n    std::cout << Categoria<int>::nombre << ' ' << Categoria<int*>::nombre << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara una instancia de entero con una que coincide con el patrón de puntero.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "valor puntero\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "valor puntero\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/instanciacion",
    "remember": "Pon la definición de la plantilla en una cabecera si distintos archivos deben instanciarla por su cuenta. La instanciación explícita es otra opción para tipos definidos de antemano.",
    "examples": [
      {
        "id": "cpp/plantillas/instanciacion/instanciar-suma",
        "title": "Instancia una operación con argumentos compatibles",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class T>\nT sumar_doble(T valor) { return valor + valor; }\n\ntemplate int sumar_doble<int>(int);\n\nint main() {\n    std::cout << sumar_doble(7) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba el resultado de la instancia explícita para enteros y contrástalo con el diagnóstico de la receta siguiente.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/plantillas/instanciacion/rechazo-instanciacion",
        "title": "Rechaza una instancia sin la operación de suma",
        "language": "cpp",
        "code": "template<class T>\nT sumar_doble(T valor) { return valor + valor; }\n\nstruct Sensor {};\nint main() { (void)sumar_doble(Sensor{}); }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "`Sensor` carece de un operador de suma compatible. Pasa un entero como en la receta anterior o define la suma para ese tipo antes de usar la plantilla.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 2,
          "fragment": "Sensor"
        },
        "textOutput": "Sensor",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/alias-variable",
    "remember": "El alias conserva el tipo al que se refiere. `inline constexpr` ayuda a definir valores de plantilla que pueden compartirse en cabeceras.",
    "examples": [
      {
        "id": "cpp/plantillas/alias-variable/nombrar-serie",
        "title": "Expresa un tipo y un valor dependientes",
        "language": "cpp",
        "code": "#include <array>\n#include <cstddef>\n#include <iostream>\n\ntemplate<class T, std::size_t N>\nusing Serie = std::array<T, N>;\n\ntemplate<std::size_t N>\ninline constexpr auto doble = N * 2;\n\nint main() {\n    const Serie<int, doble<2>> valores{2, 4, 6, 9};\n    std::cout << valores.size() << ' ' << valores.back() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Da un nombre a una familia de arrays y usa un valor de plantilla para decidir el tamaño.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/variadicas",
    "remember": "`sizeof...(Tipos)` cuenta argumentos sin recorrerlos. Un paquete puede estar vacío.",
    "examples": [
      {
        "id": "cpp/plantillas/variadicas/contar-paquete",
        "title": "Cuenta argumentos de tipos distintos",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class... Tipos>\nconstexpr auto cuenta(const Tipos&...) {\n    return sizeof...(Tipos);\n}\n\nint main() {\n    std::cout << cuenta() << ' ' << cuenta(7, \"alarma\", 2.5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara un paquete vacío y otro con tres valores de tipos diferentes.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/plantillas/fold",
    "remember": "Una expresión con valor inicial permite representar el caso vacío. Al usar resta o división, el lado en que pliegas afecta el resultado.",
    "examples": [
      {
        "id": "cpp/plantillas/fold/sumar-paquete",
        "title": "Suma un paquete con identidad cero",
        "language": "cpp",
        "code": "#include <iostream>\n\ntemplate<class... Tipos>\nauto sumar(Tipos... valores) {\n    return (0 + ... + valores);\n}\n\nint main() {\n    std::cout << sumar() << ' ' << sumar(3, 4, 7) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba que el caso sin argumentos devuelve cero y que los demás se acumulan.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
