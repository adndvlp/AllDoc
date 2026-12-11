// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/herencia/definicion",
    "remember": "Usa herencia pública cuando un objeto derivado pueda cumplir el contrato de la base.",
    "examples": [
      {
        "id": "cpp/herencia/definicion/reutilizar-base",
        "title": "Usa una operación heredada del equipo",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nstruct Equipo {\n    std::string_view nombre;\n    void identificar() const { std::cout << \"equipo: \" << nombre << '\\n'; }\n};\n\nstruct Sensor : Equipo {\n    int temperatura;\n};\n\nint main() {\n    const Sensor sala{{\"sala norte\"}, 21};\n    sala.identificar();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Construye un sensor y consulta su nombre mediante la operación que hereda de `Equipo`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "equipo: sala norte\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "equipo: sala norte\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/base-derivada",
    "remember": "Una referencia a la base permite acceder a su interfaz y conserva el objeto completo.",
    "examples": [
      {
        "id": "cpp/herencia/base-derivada/leer-dos-partes",
        "title": "Consulta la base y la parte específica",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Equipo { int serie; };\nstruct Sensor : Equipo { int lectura; };\n\nvoid identificar(const Equipo& equipo) {\n    std::cout << \"Serie: \" << equipo.serie << '\\n';\n}\n\nint main() {\n    const Sensor exterior{{42}, 19};\n    identificar(exterior);\n    std::cout << \"Lectura: \" << exterior.lectura << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa el sensor como referencia a `Equipo`. Luego lee el valor propio del sensor.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Serie: 42\nLectura: 19\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Serie: 42\nLectura: 19\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/acceso-herencia",
    "remember": "Con `public` los miembros conservan su acceso. `protected` los expone como protegidos y `private` como privados. Los miembros privados de la base siguen bajo control de la base.",
    "examples": [
      {
        "id": "cpp/herencia/acceso-herencia/comprobar-conversiones",
        "title": "Compara conversiones accesibles desde fuera",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\nstruct Equipo {};\nstruct Publico : public Equipo {};\nstruct Protegido : protected Equipo {};\nstruct Privado : private Equipo {};\n\nint main() {\n    std::cout << std::boolalpha << std::is_convertible_v<Publico*, Equipo*> << ' '\n              << std::is_convertible_v<Protegido*, Equipo*> << ' '\n              << std::is_convertible_v<Privado*, Equipo*> << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba qué derivada se puede convertir a un puntero de la base desde un contexto externo a la jerarquía.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false false\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/herencia/acceso-herencia/rechazo-base-privada",
        "title": "Rechaza convertir una base privada desde fuera",
        "language": "cpp",
        "code": "struct Equipo {};\nstruct Sensor : private Equipo {};\nvoid usar(Equipo&) {}\nint main() { Sensor dispositivo; usar(dispositivo); }",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Localiza la conversión inaccesible. Si el sensor debe cumplir la interfaz pública de `Equipo`, declara la herencia como `public` y vuelve a compilar.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 4,
          "fragment": "base"
        },
        "textOutput": "base",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/orden-construccion",
    "remember": "Entre bases directas no virtuales y entre miembros manda el orden de declaración, con independencia de cómo se escriba la lista de inicialización.",
    "examples": [
      {
        "id": "cpp/herencia/orden-construccion/trazar-jerarquia",
        "title": "Observa el orden de base, miembro y derivada",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Base {\n    Base() { std::cout << \"Construye base\\n\"; }\n    ~Base() { std::cout << \"Destruye base\\n\"; }\n};\n\nstruct Miembro {\n    Miembro() { std::cout << \"Construye miembro\\n\"; }\n    ~Miembro() { std::cout << \"Destruye miembro\\n\"; }\n};\n\nstruct Derivada : Base {\n    Miembro parte;\n    Derivada() { std::cout << \"Construye derivada\\n\"; }\n    ~Derivada() { std::cout << \"Destruye derivada\\n\"; }\n};\n\nint main() {\n    { const Derivada equipo; }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea un equipo derivado dentro de un bloque. La salida muestra cuándo se construye y destruye cada parte.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Construye base\nConstruye miembro\nConstruye derivada\nDestruye derivada\nDestruye miembro\nDestruye base\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Construye base\nConstruye miembro\nConstruye derivada\nDestruye derivada\nDestruye miembro\nDestruye base\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/ocultacion",
    "remember": "Usa `using Base::nombre` para incluir las variantes de la base al resolver la llamada en la derivada.",
    "examples": [
      {
        "id": "cpp/herencia/ocultacion/recuperar-sobrecarga",
        "title": "Recupera una sobrecarga de la base",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nstruct Base {\n    void configurar(int n) const { std::cout << \"Canal: \" << n << '\\n'; }\n};\n\nstruct Sensor : Base {\n    using Base::configurar;\n    void configurar(std::string_view nombre) const { std::cout << \"Etiqueta: \" << nombre << '\\n'; }\n};\n\nint main() {\n    const Sensor equipo;\n    equipo.configurar(7);\n    equipo.configurar(\"norte\");\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara la llamada con entero y la llamada con texto. Quita la declaración `using` para observar cuál deja de compilar.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Canal: 7\nEtiqueta: norte\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Canal: 7\nEtiqueta: norte\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/herencia-multiple",
    "remember": "Si dos bases ofrecen el mismo nombre, califica la llamada con la clase a la que quieres acceder.",
    "examples": [
      {
        "id": "cpp/herencia/herencia-multiple/calificar-llamadas",
        "title": "Distingue dos miembros homónimos",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Entrada { int canal() const { return 5; } };\nstruct Salida { int canal() const { return 8; } };\nstruct Controlador : Entrada, Salida {};\n\nint main() {\n    const Controlador io;\n    std::cout << \"Entrada: \" << io.Entrada::canal() << '\\n';\n    std::cout << \"Salida: \" << io.Salida::canal() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Lee dos canales distintos usando el nombre de la base que controla cada uno.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Entrada: 5\nSalida: 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Entrada: 5\nSalida: 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/herencia-virtual",
    "remember": "La clase más derivada inicializa la base virtual. Sin herencia virtual, las dos ramas del ejemplo contendrían dos subobjetos de esa base.",
    "examples": [
      {
        "id": "cpp/herencia/herencia-virtual/compartir-base",
        "title": "Comprueba que las dos ramas comparten la base",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Identidad {\n    int serie;\n    explicit Identidad(int n) : serie(n) {}\n};\nstruct Medicion : virtual Identidad { Medicion() : Identidad(1) {} };\nstruct Control : virtual Identidad { Control() : Identidad(2) {} };\nstruct Equipo : Medicion, Control { Equipo() : Identidad(17) {} };\n\nint main() {\n    const Equipo equipo;\n    const Medicion& medicion = equipo;\n    const Control& control = equipo;\n    const Identidad* a = &medicion;\n    const Identidad* b = &control;\n    std::cout << std::boolalpha << (a == b) << ' ' << b->serie << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara las direcciones convertidas a puntero de la base sin imprimirlas. Las dos vistas observan el mismo número de serie.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true 17\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true 17\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/herencia/composicion-herencia",
    "remember": "Si el equipo tiene un reloj, guarda el reloj como miembro. Expón solo las operaciones que necesita el equipo.",
    "examples": [
      {
        "id": "cpp/herencia/composicion-herencia/delegar-reloj",
        "title": "Delega la consulta a un componente",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Reloj {\n    int hora;\n    int leer() const { return hora; }\n};\n\nclass Controlador {\n    Reloj reloj;\npublic:\n    explicit Controlador(int hora) : reloj{hora} {}\n    int hora() const { return reloj.leer(); }\n};\n\nint main() {\n    const Controlador central{9};\n    std::cout << \"Hora: \" << central.hora() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pide la hora al controlador y observa cómo la obtiene del reloj que contiene.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Hora: 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Hora: 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
