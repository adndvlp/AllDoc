// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/clases/definicion",
    "remember": "Coloca cerca del estado las operaciones que mantienen sus invariantes.",
    "examples": [
      {
        "id": "cpp/clases/definicion/comprobar-definicion",
        "title": "Crea dos instancias independientes",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Contador { int valor{}; void sumar(int n) { valor += n; } };\n    Contador entradas, salidas;\n    entradas.sumar(3);\n    salidas.sumar(7);\n    std::cout << entradas.valor << ' ' << salidas.valor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea dos instancias independientes y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/class-struct",
    "remember": "La elección del nombre no impide usar constructores, métodos o encapsulamiento.",
    "examples": [
      {
        "id": "cpp/clases/class-struct/comprobar-class-struct",
        "title": "Compara las interfaces de dos tipos",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Punto { int x; };\n    class Nivel {\n        int valor{6};\n    public:\n        int leer() const { return valor; }\n    };\n    std::cout << Punto{4}.x << ' ' << Nivel{}.leer() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara las interfaces de dos tipos y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/miembros",
    "remember": "Un método de instancia puede acceder a los datos privados de la clase.",
    "examples": [
      {
        "id": "cpp/clases/miembros/comprobar-miembros",
        "title": "Consulta el valor a través de un método",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Producto {\n        int precio, unidades;\n        int valor() const { return precio * unidades; }\n    };\n    std::cout << Producto{3500, 3}.valor() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta el valor a través de un método y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10500\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10500\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/acceso",
    "remember": "Expón una interfaz pública para que el usuario use el objeto sin tocar su representación.",
    "examples": [
      {
        "id": "cpp/clases/acceso/comprobar-acceso",
        "title": "Lee un miembro privado desde la interfaz pública",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    class Medidor {\n        int lectura{42};\n    public:\n        int leer() const { return lectura; }\n    };\n    std::cout << Medidor{}.leer() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee un miembro privado desde la interfaz pública y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "42\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "42\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/clases/acceso/rechazar-acceso-privado",
        "title": "Comprueba que la lectura directa es privada",
        "language": "cpp",
        "code": "class Medidor {\n    int lectura{42};\n};\nint main() {\n    Medidor medidor;\n    return medidor.lectura;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Comprueba que la lectura directa es privada y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 6,
          "fragment": "private"
        },
        "textOutput": "private",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/encapsulamiento",
    "remember": "Valida una operación antes de cambiar el estado para que un rechazo lo deje intacto.",
    "examples": [
      {
        "id": "cpp/clases/encapsulamiento/comprobar-encapsulamiento",
        "title": "Retira unidades solo cuando hay existencias",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    class Existencias {\n        int unidades{5};\n    public:\n        bool retirar(int n) {\n            if (n < 0 || n > unidades) return false;\n            unidades -= n;\n            return true;\n        }\n        int total() const { return unidades; }\n    };\n    Existencias caja;\n    std::cout << std::boolalpha << caja.retirar(6) << ' ' << caja.total() << '\\n';\n    std::cout << caja.retirar(2) << ' ' << caja.total() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Retira unidades solo cuando hay existencias y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false 5\ntrue 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false 5\ntrue 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/constructor",
    "remember": "Los miembros se inicializan en orden de declaración. Un miembro const debe recibir su valor durante la inicialización.",
    "examples": [
      {
        "id": "cpp/clases/constructor/comprobar-constructor",
        "title": "Inicializa un identificador inmutable",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    struct Producto {\n        const int id;\n        std::string nombre;\n        Producto(int clave, const std::string& titulo) : id(clave), nombre(titulo) {}\n    };\n    const Producto item{3, \"Sensor\"};\n    std::cout << item.id << ' ' << item.nombre << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Inicializa un identificador inmutable y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 Sensor\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 Sensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/constructores-variantes",
    "remember": "Puedes ofrecer un estado inicial y pedir una construcción explícita cuando el valor externo haga falta.",
    "examples": [
      {
        "id": "cpp/clases/constructores-variantes/comprobar-constructores-variantes",
        "title": "Construye el nivel por defecto y con un valor",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\nint main() {\n    struct Nivel {\n        int valor{};\n        Nivel() = default;\n        explicit Nivel(int n) : valor(n) {}\n    };\n    std::cout << Nivel{}.valor << ' ' << Nivel{7}.valor << ' ' << std::boolalpha\n              << std::is_convertible_v<int, Nivel> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Construye el nivel por defecto y con un valor y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 7 false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 7 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/destructor",
    "remember": "Las variables construidas dentro del mismo bloque se destruyen en orden inverso.",
    "examples": [
      {
        "id": "cpp/clases/destructor/comprobar-destructor",
        "title": "Observa el orden al salir del bloque",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Marca { char id; ~Marca() { std::cout << \"fin \" << id << '\\n'; } };\n    Marca a{'A'};\n    Marca b{'B'};\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Observa el orden al salir del bloque y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fin B\nfin A\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "fin B\nfin A\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/metodos-const",
    "remember": "Declara const las consultas que no cambian el estado observable. Conserva la validación de vida útil de lo que devuelvan.",
    "examples": [
      {
        "id": "cpp/clases/metodos-const/comprobar-metodos-const",
        "title": "Consulta un objeto const",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Contador {\n        int valor;\n        int leer() const { return valor; }\n    };\n    const Contador contador{7};\n    std::cout << contador.leer() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta un objeto const y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/this",
    "remember": "Usa this-> para distinguir un miembro de un parámetro que lo oculta. *this representa el objeto actual.",
    "examples": [
      {
        "id": "cpp/clases/this/comprobar-this",
        "title": "Devuelve el objeto para encadenar una actualización",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    struct Medidor {\n        int valor{};\n        Medidor& fijar(int valor) { this->valor = valor; return *this; }\n    };\n    Medidor m;\n    std::cout << m.fijar(18).fijar(22).valor << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Devuelve el objeto para encadenar una actualización y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "22\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/static",
    "remember": "Consulta miembros estáticos por nombre de clase para indicar que pertenecen al tipo.",
    "examples": [
      {
        "id": "cpp/clases/static/comprobar-static",
        "title": "Cuenta dos construcciones",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Equipo {\n    inline static int total{};\n    Equipo() { ++total; }\n};\nint main() {\n    Equipo a, b;\n    std::cout << Equipo::total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Cuenta dos construcciones y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/friend",
    "remember": "Concede el acceso a la operación que lo necesita. La amistad no convierte una función libre en método.",
    "examples": [
      {
        "id": "cpp/clases/friend/comprobar-friend",
        "title": "Compara dos valores privados desde una función amiga",
        "language": "cpp",
        "code": "#include <iostream>\n\nclass Tarifa {\n    int centavos;\npublic:\n    explicit Tarifa(int valor) : centavos(valor) {}\n    friend bool menor(const Tarifa& a, const Tarifa& b) { return a.centavos < b.centavos; }\n};\nint main() { std::cout << std::boolalpha << menor(Tarifa{350}, Tarifa{475}) << '\\n'; }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara dos valores privados desde una función amiga y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/clases/composicion",
    "remember": "Un miembro por valor vive dentro del objeto. Una referencia o puntero prestado exige conservar vivo el objeto externo.",
    "examples": [
      {
        "id": "cpp/clases/composicion/comprobar-composicion",
        "title": "Combina un componente propio y una referencia prestada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string>\n\nint main() {\n    struct Sensor { int grados; };\n    struct Estacion {\n        Sensor sensor;\n        const std::string& región;\n    };\n    const std::string zona{\"Norte\"};\n    Estacion local{{21}, zona};\n    std::cout << local.región << \": \" << local.sensor.grados << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Combina un componente propio y una referencia prestada y comprueba el resultado.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Norte: 21\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Norte: 21\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
