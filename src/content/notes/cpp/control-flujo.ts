// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/control-flujo/definicion",
    "remember": "Distingue elegir una rama de repetir un bloque. Usa nombres que expliquen la condición.",
    "examples": [
      {
        "id": "cpp/control-flujo/definicion/comprobar-definicion",
        "title": "Elegir una acción según la cantidad disponible",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int disponibles{2};\n    if (disponibles > 0) {\n        std::cout << \"Preparar pedido\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia `disponibles` a cero y comprueba qué ocurre con la sentencia que prepara el pedido.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Preparar pedido\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Preparar pedido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/bloques",
    "remember": "La indentación ayuda a leer. Las llaves delimitan el bloque que compila el lenguaje.",
    "examples": [
      {
        "id": "cpp/control-flujo/bloques/comprobar-bloques",
        "title": "Usar un dato local solo dentro de su bloque",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int base{5};\n    {\n        const int parcial{base + 2};\n        std::cout << parcial << '\\n';\n    }\n    std::cout << base << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Localiza dónde se introduce `parcial` y qué valor sigue disponible después de cerrar el bloque.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/if-else",
    "remember": "En una cadena se ejecuta la primera rama cuya condición se cumple. Coloca antes los casos más específicos.",
    "examples": [
      {
        "id": "cpp/control-flujo/if-else/comprobar-if-else",
        "title": "Clasificar una temperatura con tres ramas",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int grados{21};\n    if (grados < 0) {\n        std::cout << \"Bajo cero\\n\";\n    } else if (grados < 25) {\n        std::cout << \"Templado\\n\";\n    } else {\n        std::cout << \"Caluroso\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Prueba `21`, `-3` y `27` para recorrer una rama distinta en cada ejecución.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Templado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Templado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/switch",
    "remember": "`break` sale del `switch`. Si una rama alcanza la siguiente etiqueta sin salir, continúa allí. Marca esa intención con `[[fallthrough]]` cuando corresponda.",
    "examples": [
      {
        "id": "cpp/control-flujo/switch/comprobar-switch",
        "title": "Ejecutar una sola rama de un menú",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int opcion{2};\n    switch (opcion) {\n    case 1:\n        std::cout << \"Crear\\n\";\n        break;\n    case 2:\n        std::cout << \"Consultar\\n\";\n        break;\n    default:\n        std::cout << \"Opción inválida\\n\";\n        break;\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Prueba también la opción `9` para recorrer `default` y compara los mensajes.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Consultar\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Consultar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/while",
    "remember": "Asegúrate de que el estado usado por la condición pueda cambiar o de que haya una salida explícita.",
    "examples": [
      {
        "id": "cpp/control-flujo/while/comprobar-while",
        "title": "Contar hacia atrás mientras queden elementos",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int pendientes{3};\n    while (pendientes > 0) {\n        std::cout << pendientes << '\\n';\n        --pendientes;\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue el contador hasta que llega a cero. Cambia el valor inicial a cero para comprobar la condición previa.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n2\n1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n2\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/do-while",
    "remember": "La condición decide si se repite el bloque. Recuerda el punto y coma tras `while (condición)`.",
    "examples": [
      {
        "id": "cpp/control-flujo/do-while/comprobar-do-while",
        "title": "Ejecutar una primera comprobación con condición falsa",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int vueltas{};\n    do {\n        ++vueltas;\n    } while (vueltas < 0);\n    std::cout << vueltas << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica el momento en que se comprueba la condición y por qué `vueltas` ya vale uno.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/for",
    "remember": "Para recorrer índices desde cero, `i < cantidad` visita el último índice válido `cantidad - 1`.",
    "examples": [
      {
        "id": "cpp/control-flujo/for/comprobar-for",
        "title": "Sumar los primeros tres enteros positivos",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int suma{};\n    for (int i = 1; i <= 3; ++i) {\n        suma += i;\n    }\n    std::cout << suma << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue los valores de `i` y verifica por qué el último sumando es tres.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/break-continue",
    "remember": "En `for`, `continue` pasa por la expresión de actualización. En `while`, una actualización escrita después de `continue` quedaría omitida.",
    "examples": [
      {
        "id": "cpp/control-flujo/break-continue/comprobar-break-continue",
        "title": "Saltar una vuelta y terminar la búsqueda antes del límite",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 5; ++i) {\n        if (i == 2) {\n            continue;\n        }\n        if (i == 4) {\n            break;\n        }\n        std::cout << i << '\\n';\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Explica qué sentencia omite el valor dos y cuál detiene el recorrido antes del cinco.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/goto",
    "remember": "Una etiqueta tiene ámbito de función. Si una rama normal o una salida temprana expresa mejor el flujo, suele ser más fácil de seguir.",
    "examples": [
      {
        "id": "cpp/control-flujo/goto/comprobar-goto",
        "title": "Saltar a un punto común de cierre",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const bool interrumpir{true};\n    if (interrumpir) {\n        goto cierre;\n    }\n    std::cout << \"Procesar\\n\";\n\n    cierre:\n    std::cout << \"Cerrar\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia `interrumpir` a `false` para ver qué mensaje se añade antes del cierre.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cerrar\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Cerrar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/bucles-anidados",
    "remember": "Nombra y limita cada índice por separado. Un `break` interno no termina el bucle exterior.",
    "examples": [
      {
        "id": "cpp/control-flujo/bucles-anidados/comprobar-bucles-anidados",
        "title": "Visitar pares de fila y columna",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    for (int fila = 1; fila <= 2; ++fila) {\n        for (int columna = 1; columna <= 2; ++columna) {\n            std::cout << fila << ',' << columna << '\\n';\n        }\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica en qué momento vuelve a uno el índice de columna.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,1\n1,2\n2,1\n2,2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1,1\n1,2\n2,1\n2,2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/control-flujo/patrones-secuencias",
    "remember": "El centinela queda fuera del total. Para calcular una media necesitas una cantidad positiva. Limitar los datos de entrada también ayuda a evitar desbordamientos.",
    "examples": [
      {
        "id": "cpp/control-flujo/patrones-secuencias/sumar-hasta-centinela",
        "title": "Sumar hasta cuatro mediciones o hasta leer el centinela",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int total{};\n    for (int i = 0; i < 4; ++i) {\n        int dato{};\n        if (!(std::cin >> dato) || dato < -1 || dato > 100) {\n            std::cerr << \"Medición inválida\\n\";\n            return 1;\n        }\n        if (dato == -1) {\n            break;\n        }\n        total += dato;\n    }\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' '3 4 -1' | ./ejemplo",
        "instructions": "Comprueba que `-1` termina el recorrido y queda fuera del total.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "3 4 -1\n",
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/control-flujo/patrones-secuencias/resumen-mediciones",
        "title": "Reto de B1 · resumir mediciones",
        "language": "cpp",
        "code": "#include <cctype>\n#include <iostream>\n\nbool leer_entero(long long& valor) {\n    if (!(std::cin >> valor)) {\n        return false;\n    }\n    if (std::cin.eof()) {\n        return true;\n    }\n    const int siguiente = std::cin.peek();\n    return siguiente == std::char_traits<char>::eof() || std::isspace(siguiente) != 0;\n}\n\nint main() {\n    constexpr long long max_cantidad{1'000'000};\n    constexpr long long max_magnitud{1'000'000'000};\n    long long cantidad{};\n    if (!leer_entero(cantidad) || cantidad < 1 || cantidad > max_cantidad) {\n        std::cerr << \"Cantidad inválida\\n\";\n        return 1;\n    }\n\n    long long suma{};\n    long long maximo{-max_magnitud};\n    for (long long i = 0; i < cantidad; ++i) {\n        long long dato{};\n        if (!leer_entero(dato) || dato < -max_magnitud || dato > max_magnitud) {\n            std::cerr << \"Medición inválida\\n\";\n            return 1;\n        }\n        suma += dato;\n        if (dato > maximo) {\n            maximo = dato;\n        }\n    }\n\n    std::cin >> std::ws;\n    if (std::cin.bad() || !std::cin.eof()) {\n        std::cerr << \"Sobran datos\\n\";\n        return 1;\n    }\n\n    const double media{static_cast<double>(suma) / static_cast<double>(cantidad)};\n    std::cout << \"Cuenta: \" << cantidad << '\\n'\n              << \"Suma: \" << suma << '\\n'\n              << \"Máximo: \" << maximo << '\\n'\n              << \"Media: \" << media << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    printf '%s\\n' '4 12 0 12 4' | ./ejemplo",
        "instructions": "Lee la cantidad de mediciones y luego exactamente esa cantidad de enteros separados por espacios o saltos de línea. Admite entre 1 y 1 000 000 de mediciones y valores entre −1 000 000 000 y 1 000 000 000. Informa los errores por stderr sin producir un resumen parcial. La semilla contiene cuatro mediciones.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cuenta: 4\nSuma: 28\nMáximo: 12\nMedia: 7\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "4 12 0 12 4\n",
        "textOutput": "Cuenta: 4\nSuma: 28\nMáximo: 12\nMedia: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
