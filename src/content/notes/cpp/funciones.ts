// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/funciones/definicion",
    "remember": "Al llamar a una función, cada argumento inicializa su parámetro. `return` entrega el valor de regreso a quien hizo la llamada.",
    "related": [
      "lenguajes/cpp/funciones/referencias"
    ],
    "examples": [
      {
        "id": "cpp/funciones/definicion/calcular-doble",
        "title": "Calcular el doble de una cantidad",
        "language": "cpp",
        "code": "#include <iostream>\n\nint doble(int cantidad) {\n    return cantidad * 2;\n}\n\nint main() {\n    std::cout << doble(3) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo && ./ejemplo",
        "instructions": "Llama a una función con un entero y usa el valor que devuelve.",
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
    "id": "lenguajes/cpp/funciones/declaracion-llamada",
    "remember": "Declara la función antes de usarla. Si su definición está en otro archivo, el enlazador necesita el objeto correspondiente.",
    "examples": [
      {
        "id": "cpp/funciones/declaracion-llamada/comprobar-declaracion-llamada",
        "title": "Llamar a una función cuya definición aparece después de main",
        "language": "cpp",
        "code": "#include <iostream>\n\nint sumar(int izquierda, int derecha);\n\nint main() {\n    std::cout << sumar(4, 5) << '\\n';\n}\n\nint sumar(int izquierda, int derecha) {\n    return izquierda + derecha;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Localiza el prototipo visible desde `main` y comprueba que requiere dos argumentos enteros.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/return",
    "remember": "En una función ordinaria que devuelve un valor, proporciona un resultado por cada camino que termine normalmente. `main` permite llegar al final con estado cero.",
    "examples": [
      {
        "id": "cpp/funciones/return/comprobar-return",
        "title": "Devolver un resultado y omitir un mensaje innecesario",
        "language": "cpp",
        "code": "#include <iostream>\n\nint ajustar(int unidades) {\n    return unidades * 2;\n}\n\nvoid mostrar_aviso(int unidades) {\n    if (unidades == 0) {\n        return;\n    }\n    std::cout << \"Hay unidades\\n\";\n}\n\nint main() {\n    mostrar_aviso(0);\n    std::cout << ajustar(3) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "El aviso termina antes de escribir y `ajustar` entrega el número que imprime `main`.",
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
    "id": "lenguajes/cpp/funciones/por-valor",
    "remember": "Para tipos simples, el paso por valor es una forma directa de trabajar con una copia. Si la función debe modificar el dato original, una referencia permite compartirlo.",
    "examples": [
      {
        "id": "cpp/funciones/por-valor/comprobar-por-valor",
        "title": "Modificar la copia sin cambiar la cantidad original",
        "language": "cpp",
        "code": "#include <iostream>\n\nint incrementar_copia(int valor) {\n    ++valor;\n    return valor;\n}\n\nint main() {\n    int original{4};\n    const int resultado{incrementar_copia(original)};\n    std::cout << resultado << ' ' << original << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue qué variable incrementa la función y compara el resultado con `original`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/referencias",
    "remember": "Una referencia `T&` permite modificar el objeto original. Si asignas a la referencia, cambia el valor del objeto al que está vinculada.",
    "note": "`incrementar(4)` produce un error de compilación. Para este parámetro `int&`, declara un entero modificable y pasa esa variable.",
    "related": [
      "lenguajes/cpp/funciones/definicion"
    ],
    "examples": [
      {
        "id": "cpp/funciones/referencias/modificar-valor",
        "title": "Modificar el valor original",
        "language": "cpp",
        "code": "#include <iostream>\n\nvoid incrementar(int& valor) {\n    ++valor;\n}\n\nint main() {\n    int cantidad{4};\n    incrementar(cantidad);\n    std::cout << cantidad << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo && ./ejemplo",
        "instructions": "Observa cómo `incrementar` modifica `cantidad`. Después cambia su valor inicial de `4` a `9` y comprueba que el programa imprime `10`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/referencia-const",
    "remember": "Un parámetro `const T&` puede vincularse a un temporal adecuado para la llamada. Evita guardar esa referencia más allá de la vida útil del objeto.",
    "examples": [
      {
        "id": "cpp/funciones/referencia-const/comprobar-referencia-const",
        "title": "Leer la longitud de un texto mediante una referencia constante",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nstd::string::size_type longitud(const std::string& texto) {\n    return texto.size();\n}\n\nint main() {\n    const std::string categoria{\"Sol\"};\n    std::cout << longitud(categoria) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica el objeto que lee `longitud` y comprueba qué operación permite el parámetro constante.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/sobrecarga",
    "remember": "El tipo devuelto por sí solo no distingue dos sobrecargas. Usa argumentos con tipos claros para evitar conversiones ambiguas.",
    "examples": [
      {
        "id": "cpp/funciones/sobrecarga/comprobar-sobrecarga",
        "title": "Elegir una sobrecarga con int y otra con double",
        "language": "cpp",
        "code": "#include <iostream>\n\nconst char* tipo(int) {\n    return \"Entero\";\n}\n\nconst char* tipo(double) {\n    return \"Flotante\";\n}\n\nint main() {\n    std::cout << tipo(4) << '\\n';\n    std::cout << tipo(4.5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa qué candidata empareja exactamente con cada tipo de literal.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Entero\nFlotante\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Entero\nFlotante\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/argumentos-defecto",
    "remember": "Omite los argumentos al final de la llamada. Si documentas la interfaz en una cabecera, coloca allí los valores por defecto para que las llamadas los vean.",
    "examples": [
      {
        "id": "cpp/funciones/argumentos-defecto/comprobar-argumentos-defecto",
        "title": "Comparar una llamada abreviada con otra explícita",
        "language": "cpp",
        "code": "#include <iostream>\n\nint aumentar(int base, int incremento = 1) {\n    return base + incremento;\n}\n\nint main() {\n    std::cout << aumentar(10) << ' ' << aumentar(10, 5) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba qué valor se toma al omitir el segundo argumento y cuál prevalece al proporcionarlo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11 15\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "11 15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/ambito",
    "remember": "El operador `::` al comienzo de un nombre permite buscarlo en el espacio de nombres global. El ámbito del nombre y la duración del objeto son propiedades diferentes.",
    "examples": [
      {
        "id": "cpp/funciones/ambito/comprobar-ambito",
        "title": "Distinguir un límite de bloque de uno global",
        "language": "cpp",
        "code": "#include <iostream>\n\nconst int limite{10};\n\nint main() {\n    const int limite{3};\n    std::cout << limite << ' ' << ::limite << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Sigue la búsqueda sin calificar de `limite` y la búsqueda global de `::limite`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/duracion",
    "remember": "Un local `static` conserva su estado entre llamadas. Un `thread_local` mantiene un objeto por hilo. Un objeto dinámico puede vivir más allá del bloque que lo creó si se transfiere su propiedad.",
    "examples": [
      {
        "id": "cpp/funciones/duracion/comprobar-duracion",
        "title": "Comparar dos llamadas con cuatro duraciones",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n\nvoid mostrar() {\n    int automatico{};\n    static int estatico{};\n    thread_local int de_hilo{};\n    auto dinamico = std::make_unique<int>(4);\n\n    ++automatico;\n    ++estatico;\n    ++de_hilo;\n\n    std::cout << automatico << ' ' << estatico << ' ' << de_hilo << ' ' << *dinamico << '\\n';\n}\n\nint main() {\n    mostrar();\n    mostrar();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara las dos líneas para identificar qué valores se reinician y cuáles se conservan.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1 1 4\n1 2 2 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1 1 4\n1 2 2 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/inline",
    "remember": "`inline` regula cómo pueden coexistir las definiciones. El compilador decide si sustituye una llamada por el cuerpo como optimización.",
    "examples": [
      {
        "id": "cpp/funciones/inline/comprobar-inline",
        "title": "Llamar a una función breve definida como inline",
        "language": "cpp",
        "code": "#include <iostream>\n\ninline int centimetros(int metros) {\n    return metros * 100;\n}\n\nint main() {\n    std::cout << centimetros(3) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Identifica el especificador `inline` y comprueba que llamar a `centimetros` devuelve el producto.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "300\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "300\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/funciones/recursividad",
    "remember": "Cada llamada debe acercarse a una condición de salida. Una recursión profunda también consume recursos aunque el cálculo sea finito.",
    "examples": [
      {
        "id": "cpp/funciones/recursividad/comprobar-recursividad",
        "title": "Sumar del uno al cuatro con un caso base",
        "language": "cpp",
        "code": "#include <iostream>\n\nint suma_hasta(int n) {\n    if (n <= 0) {\n        return 0;\n    }\n    return n + suma_hasta(n - 1);\n}\n\nint main() {\n    std::cout << suma_hasta(4) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Enumera las llamadas hasta llegar a cero y verifica la suma al retornar.",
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
    "id": "lenguajes/cpp/funciones/contrato-funcion",
    "remember": "Documenta cómo se informa un dato inválido y qué pasa con los parámetros de salida cuando falla la operación.",
    "note": "Con unidades no negativas y al menos una persona, la función devuelve `true` y escribe el cociente entero. Si rechaza los datos, devuelve `false` y conserva el valor anterior de `resultado`.",
    "examples": [
      {
        "id": "cpp/funciones/contrato-funcion/comprobar-contrato-funcion",
        "title": "Comprobar el resultado de un reparto y el estado tras un rechazo",
        "language": "cpp",
        "code": "#include <iostream>\n\nbool repartir(int unidades, int personas, int& resultado) {\n    if (unidades < 0 || personas <= 0) {\n        return false;\n    }\n    resultado = unidades / personas;\n    return true;\n}\n\nint main() {\n    int por_persona{};\n    const bool valido{repartir(10, 3, por_persona)};\n    std::cout << std::boolalpha << valido << ' ' << por_persona << '\\n';\n    const bool invalido{repartir(10, 0, por_persona)};\n    std::cout << invalido << ' ' << por_persona << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara el cociente de la primera llamada con el contenido de `por_persona` después de la entrada inválida.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true 3\nfalse 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true 3\nfalse 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
