// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/operadores/definicion",
    "remember": "Usa paréntesis para mostrar qué cálculo quieres agrupar. Una expresión de comparación produce un booleano.",
    "examples": [
      {
        "id": "cpp/operadores/definicion/comprobar-definicion",
        "title": "Combinar un cálculo y una comparación",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int total{2 * (3 + 4)};\n    std::cout << total << ' ' << std::boolalpha << (total > 10) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue qué valor se calcula primero y cuál de las dos expresiones produce el booleano.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/aritmeticos",
    "remember": "Un resultado fuera del rango de un entero con signo tiene comportamiento indefinido. Elige un rango que cubra las operaciones intermedias.",
    "examples": [
      {
        "id": "cpp/operadores/aritmeticos/comprobar-aritmeticos",
        "title": "Calcular el precio de varias unidades con un descuento",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int precio_centavos{250};\n    const int unidades{4};\n    const int descuento_centavos{50};\n    const int total{precio_centavos * unidades - descuento_centavos};\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Calcula el importe bruto y resta cincuenta centavos para cotejar el total de 950.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "950\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "950\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/division-modulo",
    "remember": "Comprueba que el divisor sea distinto de cero. Un resto negativo puede aparecer cuando el dividendo es negativo.",
    "examples": [
      {
        "id": "cpp/operadores/division-modulo/comprobar-division-modulo",
        "title": "Comparar cociente y resto con un dividendo negativo",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int valor{-7};\n    const int divisor{3};\n    std::cout << valor / divisor << ' ' << valor % divisor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba la identidad `cociente * divisor + resto == valor` con los tres valores del programa.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-2 -1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-2 -1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/asignacion",
    "remember": "`saldo += cambio` expresa una actualización. A diferencia de una comparación `==`, la asignación modifica el objeto.",
    "examples": [
      {
        "id": "cpp/operadores/asignacion/comprobar-asignacion",
        "title": "Actualizar un contador y calcular su doble",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int unidades{3};\n    unidades += 2;\n    unidades *= 2;\n    std::cout << unidades << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue los dos cambios al entero y verifica que primero pasa a cinco y después a diez.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/incremento",
    "remember": "Separa los cambios a una variable en sentencias cuando el orden importe.",
    "examples": [
      {
        "id": "cpp/operadores/incremento/comprobar-incremento",
        "title": "Guardar el valor antes y después de dos actualizaciones",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int n{4};\n    const int anterior{n++};\n    const int posterior{--n};\n    std::cout << anterior << ' ' << posterior << ' ' << n << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica qué valor entrega `n++` antes de cambiar `n` y qué valor entrega `--n` después del cambio.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 4 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 4 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/comparacion",
    "remember": "Evita encadenar `0 < x < 10` como si fuese una comparación matemática. Escribe `0 < x && x < 10`.",
    "examples": [
      {
        "id": "cpp/operadores/comparacion/comprobar-comparacion",
        "title": "Comprobar un límite y una igualdad",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int cantidad{7};\n    std::cout << std::boolalpha << (0 < cantidad && cantidad < 10)\n              << ' ' << (cantidad == 10) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Prueba con `cantidad` igual a diez y observa la diferencia entre pertenecer al intervalo e igualar el límite.",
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
    "id": "lenguajes/cpp/operadores/logicos",
    "remember": "Coloca primero la comprobación de seguridad. Si el divisor es cero, `divisor != 0 && total / divisor > 2` termina antes de dividir.",
    "examples": [
      {
        "id": "cpp/operadores/logicos/comprobar-logicos",
        "title": "Proteger una división con cortocircuito",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int total{12};\n    const int divisor{0};\n    const bool supera_limite{divisor != 0 && total / divisor > 2};\n    std::cout << std::boolalpha << supera_limite << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue qué condición falla primero y por qué la expresión integrada puede omitir la división.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/bits",
    "remember": "Para máscaras, usa valores sin signo y verifica que el desplazamiento sea no negativo y menor que el ancho del operando izquierdo promovido.",
    "examples": [
      {
        "id": "cpp/operadores/bits/comprobar-bits",
        "title": "Activar, borrar y alternar bits con máscaras",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    unsigned opciones{1U};\n    const unsigned mascara{1U << 2U};\n    opciones |= mascara;\n    std::cout << opciones << ' ';\n    opciones &= ~1U;\n    std::cout << opciones << ' ';\n    opciones ^= mascara;\n    std::cout << opciones << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee los resultados `5`, `4` y `0` como patrones de bits y localiza qué bit cambia en cada paso.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 4 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 4 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/ternario",
    "remember": "El ternario resulta claro cuando eliges un valor con una condición breve. Para ramas con varios pasos, usa `if`.",
    "examples": [
      {
        "id": "cpp/operadores/ternario/comprobar-ternario",
        "title": "Elegir un mensaje según la cantidad",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    const int disponibles{0};\n    const char* estado{disponibles > 0 ? \"Disponible\" : \"Agotado\"};\n    std::cout << estado << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia `disponibles` a uno para ver qué cadena se elige en la otra rama.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Agotado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Agotado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/precedencia",
    "remember": "`2 + 3 * 4` agrupa primero el producto. `10 - 4 - 2` se agrupa como `(10 - 4) - 2`.",
    "examples": [
      {
        "id": "cpp/operadores/precedencia/comprobar-precedencia",
        "title": "Cambiar la agrupación con paréntesis",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    std::cout << 2 + 3 * 4 << ' ' << (2 + 3) * 4 << '\\n';\n    std::cout << 10 - 4 - 2 << ' ' << 10 - (4 - 2) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Predice los cuatro resultados observando dónde cambia la agrupación de los cálculos.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14 20\n4 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "14 20\n4 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/operadores/evaluacion",
    "remember": "Si necesitas efectos en un orden concreto, calcula los argumentos en sentencias separadas antes de hacer la llamada.",
    "examples": [
      {
        "id": "cpp/operadores/evaluacion/comprobar-evaluacion",
        "title": "Registrar los argumentos antes de llamar al producto",
        "language": "cpp",
        "code": "#include <iostream>\n\nint medir(const char* nombre, int valor) {\n    std::cout << nombre << '\\n';\n    return valor;\n}\n\nint producto(int a, int b) {\n    return a * b;\n}\n\nint main() {\n    const int ancho{medir(\"ancho\", 3)};\n    const int alto{medir(\"alto\", 4)};\n    std::cout << producto(ancho, alto) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa que aparecen `ancho` y `alto` en el orden de las sentencias antes de calcular el producto.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ancho\nalto\n12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "ancho\nalto\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
