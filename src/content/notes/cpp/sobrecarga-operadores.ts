// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/definicion",
    "remember": "Conserva la intención habitual del operador. Por ejemplo, `a + b` suele devolver un valor sin cambiar los operandos.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/definicion/sumar-desplazamientos",
        "title": "Suma dos desplazamientos",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Desplazamiento { int x, y; };\n\nDesplazamiento operator+(Desplazamiento a, Desplazamiento b) {\n    return {a.x + b.x, a.y + b.y};\n}\n\nint main() {\n    const auto total = Desplazamiento{2, 4} + Desplazamiento{5, 1};\n    std::cout << total.x << ' ' << total.y << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba que la suma produce un vector nuevo a partir de los componentes de cada operando.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/reglas",
    "remember": "La sobrecarga usa operadores existentes. Operadores como `.` y `::` no se pueden sobrecargar. Evita `&&` y `||` sobrecargados si dependes del cortocircuito.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/reglas/sumar-a-tipo-propio",
        "title": "Suma un entero a un tipo propio",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Puntos { int cantidad; };\n\nPuntos operator+(Puntos base, int extra) {\n    return {base.cantidad + extra};\n}\n\nint main() {\n    const Puntos total = Puntos{12} + 7;\n    std::cout << total.cantidad << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba cómo el operando de tipo `Puntos` permite elegir la sobrecarga.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "19\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/sobrecarga-operadores/reglas/rechazo-operador-enteros",
        "title": "Rechaza redefinir la suma de dos enteros",
        "language": "cpp",
        "code": "int operator+(int a, int b) { return a - b; }\nint main() {}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Observa el rechazo de `operator+`. Dale un tipo propio a uno de los operandos, como en la receta anterior, o usa una función con otro nombre para operar dos enteros.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 1,
          "fragment": "operator+"
        },
        "textOutput": "operator+",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/unarios",
    "remember": "Decide si la operación devuelve un valor nuevo o cambia el objeto, según el significado habitual del operador.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/unarios/invertir-tramo",
        "title": "Invierte el desplazamiento",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Tramo {\n    int pasos;\n    Tramo operator-() const { return {-pasos}; }\n};\n\nint main() {\n    const Tramo ida{3};\n    const Tramo vuelta = -ida;\n    std::cout << ida.pasos << ' ' << vuelta.pasos << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Aplica la negación unaria y compara el valor nuevo con el original.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 -3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 -3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/binarios",
    "remember": "Para implementar `+` puedes reutilizar `+=` sobre una copia del operando izquierdo.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/binarios/reutilizar-suma",
        "title": "Reutiliza la suma que modifica el acumulador",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Centavos {\n    int valor;\n    Centavos& operator+=(Centavos otro) {\n        valor += otro.valor;\n        return *this;\n    }\n};\n\nCentavos operator+(Centavos izquierda, Centavos derecha) {\n    izquierda += derecha;\n    return izquierda;\n}\n\nint main() {\n    const Centavos base{350};\n    const Centavos total = base + Centavos{125};\n    std::cout << base.valor << ' ' << total.valor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Suma dos cantidades sin alterar la primera. Comprueba que ambos resultados tienen valores distintos.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "350 475\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "350 475\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/incremento-decremento",
    "remember": "Implementa la versión sufija guardando el estado previo y delegando la actualización a la prefija.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/incremento-decremento/comparar-prefijo-sufijo",
        "title": "Contrasta el valor anterior con el actualizado",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Contador {\n    int valor;\n    Contador& operator++() { ++valor; return *this; }\n    Contador operator++(int) {\n        const Contador anterior = *this;\n        ++*this;\n        return anterior;\n    }\n    Contador& operator--() { --valor; return *this; }\n    Contador operator--(int) {\n        const Contador anterior = *this;\n        --*this;\n        return anterior;\n    }\n};\n\nint main() {\n    Contador cuenta{5};\n    const auto anterior = cuenta++;\n    const auto vigente = ++cuenta;\n    const auto previo = cuenta--;\n    const auto final = --cuenta;\n    std::cout << anterior.valor << ' ' << vigente.valor << ' ' << previo.valor\n              << ' ' << final.valor << ' ' << cuenta.valor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Captura el resultado de cada variante antes de pasar a la siguiente y comprueba el estado final.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 7 7 5 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 7 7 5 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/comparaciones",
    "remember": "Una comparación defaulted visita los miembros en su orden de declaración. Si declaras `<=> = default` y no declaras `operator==`, el compilador puede generarlo también.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/comparaciones/comparar-versiones",
        "title": "Ordena versiones por sus dos componentes",
        "language": "cpp",
        "code": "#include <compare>\n#include <iostream>\n\nstruct Version {\n    int mayor;\n    int menor;\n    auto operator<=>(const Version&) const = default;\n};\n\nint main() {\n    const Version anterior{1, 9}, siguiente{2, 0};\n    std::cout << std::boolalpha << (anterior < siguiente) << ' '\n              << (siguiente == Version{2, 0}) << ' '\n              << ((siguiente <=> Version{2, 1}) < 0) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba una versión mayor, una igualdad y el resultado de tres vías al comparar versiones de la misma serie.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/acceso-llamada",
    "remember": "El operador de acceso puede devolver una referencia si permite escribir. Valida límites cuando el índice proviene de fuera del objeto.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/acceso-llamada/acceder-y-calcular",
        "title": "Modifica por índice y combina mediante una llamada",
        "language": "cpp",
        "code": "#include <array>\n#include <cstddef>\n#include <iostream>\n\nclass Mediciones {\n    std::array<int, 3> grados{18, 20, 22};\npublic:\n    int& operator[](std::size_t i) { return grados.at(i); }\n    int operator()(std::size_t a, std::size_t b) const {\n        return grados.at(a) + grados.at(b);\n    }\n};\n\nint main() {\n    Mediciones sala;\n    sala[1] = 24;\n    std::cout << sala[1] << ' ' << sala(0, 1) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cambia una medición y comprueba que la llamada usa los valores actualizados.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24 42\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "24 42\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/streams",
    "remember": "Al extraer un registro, lee primero en variables temporales y confirma la actualización cuando el registro sea válido.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/streams/leer-registro",
        "title": "Lee un registro y conserva su estado ante un error",
        "language": "cpp",
        "code": "#include <iostream>\n#include <sstream>\n\nstruct Lectura { int id; int grados; };\n\nstd::ostream& operator<<(std::ostream& salida, const Lectura& lectura) {\n    return salida << lectura.id << ':' << lectura.grados;\n}\n\nstd::istream& operator>>(std::istream& entrada, Lectura& lectura) {\n    int id{}, grados{};\n    char separador{};\n    if (entrada >> id >> separador >> grados) {\n        if (separador == ':') lectura = {id, grados};\n        else entrada.setstate(std::ios::failbit);\n    }\n    return entrada;\n}\n\nint main() {\n    Lectura datos{};\n    std::istringstream valida{\"12:19\"};\n    if (!(valida >> datos)) return 1;\n    std::cout << datos << '\\n';\n    std::istringstream invalida{\"7/20\"};\n    invalida >> datos;\n    std::cout << \"Error: \" << std::boolalpha << invalida.fail() << '\\n' << datos << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Extrae un registro con separador de dos puntos. Prueba un separador incorrecto y comprueba que el flujo falla y el objeto conserva el dato anterior.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12:19\nError: true\n12:19\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "12:19\nError: true\n12:19\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/sobrecarga-operadores/conversion",
    "remember": "`explicit operator bool` permite usar el objeto como condición de `if`, a la vez que limita las conversiones implícitas ordinarias.",
    "examples": [
      {
        "id": "cpp/sobrecarga-operadores/conversion/probar-estado",
        "title": "Consulta el estado con una conversión a bool",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\nstruct Enlace {\n    bool activo;\n    explicit operator bool() const { return activo; }\n};\n\nint main() {\n    const Enlace red{true};\n    if (red) std::cout << \"Conectado\\n\";\n    std::cout << std::boolalpha << std::is_convertible_v<Enlace, bool> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa el objeto en una condición y comprueba que `bool` no figura como conversión implícita general.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Conectado\nfalse\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Conectado\nfalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
