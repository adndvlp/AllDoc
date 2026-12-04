// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/tipos-variables/definicion",
    "remember": "Elige el tipo por lo que representa el dato. Inicializa las variables antes de leer su valor.",
    "examples": [
      {
        "id": "cpp/tipos-variables/definicion/comprobar-definicion",
        "title": "Representar una cantidad y una condición",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int cantidad{3};\n    bool disponible{cantidad > 0};\n    std::cout << cantidad << ' ' << std::boolalpha << disponible << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia `cantidad` a cero y comprueba cómo cambia el booleano derivado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/inicializacion",
    "remember": "`int cantidad{4}` declara, define e inicializa. Las llaves son útiles para rechazar conversiones reductoras como `int cantidad{2.5}`.",
    "examples": [
      {
        "id": "cpp/tipos-variables/inicializacion/comprobar-inicializacion",
        "title": "Inicializar dos enteros con llaves",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int cantidad{4};\n    int total{};\n    total += cantidad;\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa que `total{}` empieza en cero y que la suma produce el mismo valor que `cantidad`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/enteros",
    "remember": "El máximo de un `unsigned` puede pasar a cero al sumar uno. El desbordamiento con signo tiene comportamiento indefinido. Consulta los límites del tipo en lugar de asumir un ancho.",
    "examples": [
      {
        "id": "cpp/tipos-variables/enteros/comprobar-enteros",
        "title": "Observar el paso modular a cero",
        "language": "cpp",
        "code": "#include <iostream>\n#include <limits>\n\nint main() {\n    unsigned contador{std::numeric_limits<unsigned>::max()};\n    ++contador;\n    std::cout << contador << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue el incremento desde el valor máximo hasta cero. El programa obtiene el límite de su implementación.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/flotantes",
    "remember": "Elige el tipo por el rango y la precisión necesarios. Para comparar cálculos aproximados, usa una tolerancia apropiada para el problema.",
    "examples": [
      {
        "id": "cpp/tipos-variables/flotantes/comprobar-flotantes",
        "title": "Comparar literales y mostrar una suma exacta",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    float base{0.5F};\n    double ancho{1.0};\n    long double total{base + ancho + 0.25L};\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Reconoce los tipos de los tres literales y comprueba la suma con un valor fraccionario pequeño.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1.75\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1.75\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/bool",
    "remember": "La salida suele mostrar `0` y `1`. `std::boolalpha` muestra los nombres de los valores en el flujo.",
    "examples": [
      {
        "id": "cpp/tipos-variables/bool/comprobar-bool",
        "title": "Mostrar el resultado de dos condiciones",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int mediciones{3};\n    std::cout << std::boolalpha << (mediciones > 0) << ' ' << (mediciones == 0) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara las dos condiciones y retira `std::boolalpha` para ver la representación numérica.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/char",
    "remember": "No presupongas que `char` tiene signo ni que la longitud en unidades de una cadena es su cantidad de caracteres visibles.",
    "examples": [
      {
        "id": "cpp/tipos-variables/char/comprobar-char",
        "title": "Escribir dos caracteres consecutivos",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const char prefijo{'A'};\n    const char digito{'7'};\n    std::cout << prefijo << digito << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Modifica el prefijo o el dígito para identificar qué unidades inserta el programa en el flujo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "A7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "A7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/void",
    "remember": "Llama a una función `void` como sentencia para usar su efecto. `return;` permite salir de ella antes del final.",
    "examples": [
      {
        "id": "cpp/tipos-variables/void/comprobar-void",
        "title": "Imprimir un mensaje desde una función void",
        "language": "cpp",
        "code": "#include <iostream>\n\nvoid mostrar() {\n    std::cout << \"Listo\\n\";\n}\n\nint main() {\n    mostrar();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ubica la escritura en el cuerpo de `mostrar` y el punto donde se llama desde `main`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Listo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/literales",
    "remember": "Los apóstrofos separan dígitos sin cambiar el valor. El punto decimal es parte de la sintaxis de los literales flotantes.",
    "examples": [
      {
        "id": "cpp/tipos-variables/literales/comprobar-literales",
        "title": "Combinar bases y separadores de dígitos",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const unsigned mascara{0b1010U};\n    const int codigo{0x2A};\n    const long umbral{10'000L};\n    std::cout << mascara << ' ' << codigo << ' ' << umbral << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee los tres literales en su base original y comprueba que la salida predeterminada es decimal.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10 42 10000\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10 42 10000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/const",
    "remember": "Usa `const` para documentar un dato que calculas una vez y lees después. `constexpr` exige además una inicialización apta para una expresión constante.",
    "examples": [
      {
        "id": "cpp/tipos-variables/const/comprobar-const",
        "title": "Fijar una conversión cuyo dato llega por teclado",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int horas{};\n    if (!(std::cin >> horas) || horas < 0 || horas > 24) {\n        std::cerr << \"Horas inválidas\\n\";\n        return 1;\n    }\n    const int minutos{horas * 60};\n    std::cout << minutos << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' '3' | ./ejemplo",
        "instructions": "Suministra tres horas por entrada estándar y observa que el valor constante se calcula después de la lectura.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "180\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "3\n",
        "textOutput": "180\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/constexpr",
    "remember": "Usa `static_assert` para comprobar una propiedad del programa durante la compilación. Una llamada a una función `constexpr` puede ejecutarse también en tiempo de ejecución.",
    "examples": [
      {
        "id": "cpp/tipos-variables/constexpr/comprobar-constexpr",
        "title": "Comprobar una conversión de unidades al compilar",
        "language": "cpp",
        "code": "#include <iostream>\n\nconstexpr int a_minutos(int horas) {\n    return horas * 60;\n}\n\nint main() {\n    constexpr int minutos{a_minutos(2)};\n    static_assert(minutos == 120);\n    std::cout << minutos << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Prueba a cambiar las horas a `3` y observa la comprobación de `static_assert` al recompilar.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "120\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "120\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/deduccion-tipos",
    "remember": "`auto copia = dato` crea un valor independiente. En `decltype((dato))`, el paréntesis hace que se aplique la regla de la expresión lvalue y puede producir una referencia.",
    "examples": [
      {
        "id": "cpp/tipos-variables/deduccion-tipos/comprobar-deduccion-tipos",
        "title": "Comparar una copia deducida con una referencia",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int dato{3};\n    auto copia = dato;\n    decltype((dato)) alias = dato;\n    alias = 9;\n    std::cout << copia << ' ' << dato << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba qué valor cambia cuando asignas `9` a `alias` y cuál conserva el inicializador original.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/sizeof-limites",
    "remember": "El tamaño de `char` es una unidad. La cantidad de bits de esa unidad y el tamaño de los demás tipos pueden depender de la implementación.",
    "examples": [
      {
        "id": "cpp/tipos-variables/sizeof-limites/comprobar-sizeof-limites",
        "title": "Comprobar propiedades portables sin fijar el tamaño de int",
        "language": "cpp",
        "code": "#include <iostream>\n#include <limits>\n\nint main() {\n    std::cout << std::boolalpha\n              << (sizeof(char) == 1) << ' '\n              << (std::numeric_limits<int>::max() >= 32767) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Verifica el tamaño unitario de `char` y el mínimo garantizado para el mayor `int` positivo.",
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
    "id": "lenguajes/cpp/tipos-variables/conversion-implicita",
    "remember": "Con operandos `int`, `5 / 2` se calcula como entero antes de asignar. Si uno de los operandos es `double`, la operación se hace en punto flotante.",
    "examples": [
      {
        "id": "cpp/tipos-variables/conversion-implicita/comprobar-conversion-implicita",
        "title": "Comparar la conversión después y antes de dividir",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int total{5};\n    const double despues = total / 2;\n    const double antes = total / 2.0;\n    std::cout << despues << ' ' << antes << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara qué tipo tienen los operandos en cada división antes de considerar el tipo de la variable de destino.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 2.5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/static-cast",
    "remember": "Al convertir de flotante a entero se descarta la fracción hacia cero. Comprueba que el resultado cabe antes de convertir un dato externo.",
    "examples": [
      {
        "id": "cpp/tipos-variables/static-cast/comprobar-static-cast",
        "title": "Elegir el tipo antes de dividir y mostrar el truncamiento",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int total{5};\n    const double media = static_cast<double>(total) / 2;\n    const int entero = static_cast<int>(media);\n    std::cout << media << ' ' << entero << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Convierte el numerador a `double` y observa cómo el segundo cast elimina la fracción de `2.5`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2.5 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2.5 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/tipos-variables/alias-tipos",
    "remember": "Un alias conserva las operaciones y conversiones del tipo original. Dos alias de un mismo tipo se pueden mezclar sin que el compilador distinga sus unidades.",
    "examples": [
      {
        "id": "cpp/tipos-variables/alias-tipos/comprobar-alias-tipos",
        "title": "Nombrar un entero que representa centavos",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    using Centavos = long long;\n    typedef long long Importe;\n    const Centavos base{400};\n    const Importe envio{50};\n    std::cout << base + envio << \" centavos\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica el tipo base de ambos alias y verifica el total expresado en centavos.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "450 centavos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "450 centavos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
