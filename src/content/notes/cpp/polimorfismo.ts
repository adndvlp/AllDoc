// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/polimorfismo/definicion",
    "remember": "Conserva la identidad del objeto con referencias o punteros a la base cuando uses despacho dinámico.",
    "examples": [
      {
        "id": "cpp/polimorfismo/definicion/describir-dispositivos",
        "title": "Invoca la misma operación en dos dispositivos",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nstruct Equipo {\n    virtual std::string_view estado() const = 0;\n    virtual ~Equipo() = default;\n};\n\nstruct Sensor : Equipo {\n    std::string_view estado() const override { return \"Sensor ambiente\"; }\n};\n\nstruct Actuador : Equipo {\n    std::string_view estado() const override { return \"Actuador activo\"; }\n};\n\nvoid informar(const Equipo& equipo) {\n    std::cout << equipo.estado() << '\\n';\n}\n\nint main() {\n    informar(Sensor{});\n    informar(Actuador{});\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa cada instancia por la misma referencia de base. La operación elige la salida del dispositivo recibido.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor ambiente\nActuador activo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor ambiente\nActuador activo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/tipos-estatico-dinamico",
    "remember": "Una referencia a `Equipo` puede designar un `Sensor`. Para consultar el tipo dinámico con `typeid` se necesita una expresión glvalue de tipo polimórfico.",
    "examples": [
      {
        "id": "cpp/polimorfismo/tipos-estatico-dinamico/comparar-tipos",
        "title": "Distingue la referencia del objeto que designa",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n#include <typeinfo>\n\nstruct Equipo { virtual ~Equipo() = default; };\nstruct Sensor : Equipo {};\n\nint main() {\n    Sensor sala;\n    Equipo& equipo = sala;\n    std::cout << std::boolalpha << std::is_same_v<decltype(equipo), Equipo&> << ' '\n              << (typeid(equipo) == typeid(Sensor)) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba el tipo declarado con `decltype` y el tipo del objeto en ejecución con `typeid`.",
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
    "id": "lenguajes/cpp/polimorfismo/virtual",
    "remember": "Una llamada calificada con el nombre de la clase selecciona explícitamente esa implementación. Una llamada virtual sin calificar usa el despacho dinámico.",
    "examples": [
      {
        "id": "cpp/polimorfismo/virtual/comparar-despacho",
        "title": "Compara despacho y llamada calificada",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nstruct Equipo {\n    virtual std::string_view nombre() const { return \"Equipo\"; }\n    virtual ~Equipo() = default;\n};\n\nstruct Sensor : Equipo {\n    std::string_view nombre() const override { return \"Sensor\"; }\n};\n\nint main() {\n    const Sensor sensor;\n    const Equipo& equipo = sensor;\n    std::cout << equipo.nombre() << '\\n' << equipo.Equipo::nombre() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Llama al método por referencia dos veces. En la segunda llamada, califica el método con la clase base.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor\nEquipo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor\nEquipo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/override-final",
    "remember": "Conserva los calificadores de la firma, incluido `const` cuando aparece en el método base. Escribe `override` para que el compilador detecte discrepancias.",
    "examples": [
      {
        "id": "cpp/polimorfismo/override-final/redefinir-metodo",
        "title": "Sobrescribe un método const y ciérralo",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Equipo {\n    virtual int medir() const { return 0; }\n    virtual ~Equipo() = default;\n};\n\nstruct Sensor : Equipo {\n    int medir() const override final { return 17; }\n};\n\nint main() {\n    const Sensor sensor;\n    const Equipo& equipo = sensor;\n    std::cout << equipo.medir() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa una referencia a la base y comprueba que se ejecuta la redefinición marcada con `final`.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "17\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "17\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/polimorfismo/override-final/rechazo-firma-distinta",
        "title": "Rechaza una firma que pierde const",
        "language": "cpp",
        "code": "struct Equipo {\n    virtual int medir() const { return 0; }\n};\nstruct Sensor : Equipo {\n    int medir() override { return 17; }\n};\nint main() {}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Localiza la función que declara `override` sin coincidencia con la base. Agrega `const` antes de `override`, como en la receta anterior.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 5,
          "fragment": "override"
        },
        "textOutput": "override",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "cpp/polimorfismo/override-final/rechazo-metodo-final",
        "title": "Rechaza una redefinición de un método final",
        "language": "cpp",
        "code": "struct Sensor {\n    virtual int medir() const final { return 17; }\n};\n\nstruct SensorRemoto : Sensor {\n    int medir() const override { return 21; }\n};\nint main() {}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "El segundo sensor intenta reemplazar un método cerrado. Quita esa redefinición para heredar la implementación. Cambia el contrato de la base solo si una extensión debe poder reemplazarlo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 6,
          "fragment": "final"
        },
        "textOutput": "final",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/virtual-pura",
    "remember": "Para crear una instancia concreta del ejemplo, implementa la operación que la base deja pendiente.",
    "examples": [
      {
        "id": "cpp/polimorfismo/virtual-pura/implementar-medicion",
        "title": "Implementa una operación pendiente",
        "language": "cpp",
        "code": "#include <iostream>\n\nstruct Equipo {\n    virtual int medir() const = 0;\n    virtual ~Equipo() = default;\n};\n\nstruct Sensor : Equipo {\n    int medir() const override { return 21; }\n};\n\nint main() {\n    const Sensor sala;\n    const Equipo& equipo = sala;\n    std::cout << equipo.medir() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Invoca `medir` desde la interfaz y observa la medición del objeto concreto.",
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
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/abstractas",
    "remember": "Crea el objeto de un tipo concreto y usa la referencia a la base al definir el consumidor.",
    "examples": [
      {
        "id": "cpp/polimorfismo/abstractas/recibir-interfaz",
        "title": "Recibe un objeto concreto por su interfaz",
        "language": "cpp",
        "code": "#include <iostream>\n#include <type_traits>\n\nstruct Dispositivo {\n    virtual int potencia() const = 0;\n    virtual ~Dispositivo() = default;\n};\n\nstruct Lampara : Dispositivo {\n    int potencia() const override { return 42; }\n};\n\nint main() {\n    const Lampara luz;\n    const Dispositivo& carga = luz;\n    std::cout << std::boolalpha << std::is_abstract_v<Dispositivo> << ' '\n              << std::is_abstract_v<Lampara> << '\\n';\n    std::cout << carga.potencia() << \" W\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba los dos tipos con `std::is_abstract_v` y llama a una operación del tipo concreto mediante la interfaz.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false\n42 W\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false\n42 W\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/polimorfismo/abstractas/rechazo-instancia-abstracta",
        "title": "Rechaza una instancia abstracta",
        "language": "cpp",
        "code": "struct Dispositivo {\n    virtual int potencia() const = 0;\n};\nint main() {\n    Dispositivo carga;\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp",
        "instructions": "Detecta qué requisito queda pendiente. Declara una derivada que implemente `potencia() const` e instancia esa derivada.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 5,
          "fragment": "abstract"
        },
        "textOutput": "abstract",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/destructor-virtual",
    "remember": "Cuando el usuario puede destruir por medio de la interfaz, ofrece un destructor público virtual. `unique_ptr<Base>` usa la misma regla al liberar el objeto.",
    "related": [
      "lenguajes/cpp/herencia/orden-construccion",
      "lenguajes/cpp/copia-movimiento/raii"
    ],
    "examples": [
      {
        "id": "cpp/polimorfismo/destructor-virtual/destruir-por-base",
        "title": "Libera un sensor por medio de su interfaz",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n\nstruct Equipo {\n    virtual ~Equipo() { std::cout << \"Destruye equipo\\n\"; }\n};\n\nstruct Sensor : Equipo {\n    ~Sensor() override { std::cout << \"Destruye sensor\\n\"; }\n};\n\nint main() {\n    std::unique_ptr<Equipo> equipo = std::make_unique<Sensor>();\n    equipo.reset();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Libera una instancia de la derivada a través de `unique_ptr<Equipo>`. Observa que primero termina la derivada.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Destruye sensor\nDestruye equipo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Destruye sensor\nDestruye equipo\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/polimorfismo/destructor-virtual/equipos-polimorficos",
        "title": "Reto de B3 · recorrer y liberar equipos polimórficos",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <vector>\n\nclass Equipo {\npublic:\n    virtual void describir() const = 0;\n    virtual ~Equipo() = default;\n};\n\nclass Sensor final : public Equipo {\npublic:\n    void describir() const override { std::cout << \"Sensor: 21 C\\n\"; }\n    ~Sensor() override { std::cout << \"Destruye sensor\\n\"; }\n};\n\nclass Actuador final : public Equipo {\npublic:\n    void describir() const override { std::cout << \"Actuador: encendido\\n\"; }\n    ~Actuador() override { std::cout << \"Destruye actuador\\n\"; }\n};\n\nint main() {\n    std::vector<std::unique_ptr<Equipo>> equipos;\n    equipos.push_back(std::make_unique<Sensor>());\n    equipos.push_back(std::make_unique<Actuador>());\n    for (const auto& equipo : equipos) equipo->describir();\n    while (!equipos.empty()) equipos.pop_back();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Recorre el sensor y el actuador por la interfaz común. Agrega un tercer equipo con su propio mensaje sin cambiar el recorrido. Retira desde el final para observar el orden de destrucción.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor: 21 C\nActuador: encendido\nDestruye actuador\nDestruye sensor\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor: 21 C\nActuador: encendido\nDestruye actuador\nDestruye sensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/slicing",
    "remember": "Recibe por referencia a la base si quieres conservar el tipo dinámico del argumento.",
    "examples": [
      {
        "id": "cpp/polimorfismo/slicing/observar-recorte",
        "title": "Compara pasar por valor y por referencia",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nstruct Equipo {\n    virtual std::string_view nombre() const { return \"Equipo\"; }\n    virtual ~Equipo() = default;\n};\n\nstruct Sensor : Equipo {\n    std::string_view nombre() const override { return \"Sensor\"; }\n};\n\nvoid por_valor(Equipo equipo) {\n    std::cout << \"valor: \" << equipo.nombre() << '\\n';\n}\n\nvoid por_referencia(const Equipo& equipo) {\n    std::cout << \"referencia: \" << equipo.nombre() << '\\n';\n}\n\nint main() {\n    const Sensor sala;\n    por_valor(sala);\n    por_referencia(sala);\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Envía el mismo sensor a dos funciones. La primera crea otra instancia de la base y la segunda conserva el sensor.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "valor: Equipo\nreferencia: Sensor\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "valor: Equipo\nreferencia: Sensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/dynamic-cast",
    "remember": "Si el destino es un puntero, comprueba si el resultado es nulo. Si el destino es una referencia y la conversión falla, se lanza `std::bad_cast`.",
    "examples": [
      {
        "id": "cpp/polimorfismo/dynamic-cast/comprobar-conversion",
        "title": "Observa éxito y fallo de la conversión",
        "language": "cpp",
        "code": "#include <initializer_list>\n#include <iostream>\n#include <typeinfo>\n\nstruct Equipo { virtual ~Equipo() = default; };\nstruct Sensor : Equipo { int valor = 19; };\nstruct Actuador : Equipo {};\n\nint main() {\n    const Sensor sensor;\n    const Actuador actuador;\n    for (const Equipo* equipo : {static_cast<const Equipo*>(&sensor), static_cast<const Equipo*>(&actuador)}) {\n        if (const auto* medicion = dynamic_cast<const Sensor*>(equipo)) {\n            std::cout << \"Sensor: \" << medicion->valor << '\\n';\n        } else {\n            std::cout << \"Sin sensor\\n\";\n        }\n    }\n    const Equipo& dispositivo = actuador;\n    try {\n        (void)dynamic_cast<const Sensor&>(dispositivo);\n    } catch (const std::bad_cast&) {\n        std::cout << \"Referencia incompatible\\n\";\n    }\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Intenta recuperar el sensor desde dos dispositivos. Comprueba el resultado nulo del puntero y el fallo para la referencia.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor: 19\nSin sensor\nReferencia incompatible\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor: 19\nSin sensor\nReferencia incompatible\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/rtti",
    "remember": "Compara los resultados de `typeid` directamente. `name()` puede variar entre compiladores.",
    "examples": [
      {
        "id": "cpp/polimorfismo/rtti/identificar-tipo-dinamico",
        "title": "Distingue el tipo del puntero y el del objeto",
        "language": "cpp",
        "code": "#include <iostream>\n#include <typeinfo>\n\nstruct Equipo { virtual ~Equipo() = default; };\nstruct Sensor : Equipo {};\n\nint main() {\n    const Sensor sensor;\n    const Equipo* equipo = &sensor;\n    std::cout << std::boolalpha << (typeid(equipo) == typeid(const Equipo*)) << ' '\n              << (typeid(*equipo) == typeid(Sensor)) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Consulta el puntero y el objeto apuntado. Cada expresión tiene reglas de tipo distintas.",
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
    "id": "lenguajes/cpp/polimorfismo/despacho-construccion",
    "remember": "Prepara la parte derivada en su constructor. Si necesitas la operación más derivada, llámala cuando la instancia completa ya exista.",
    "examples": [
      {
        "id": "cpp/polimorfismo/despacho-construccion/trazar-despacho-por-etapa",
        "title": "Traza el despacho en las distintas etapas",
        "language": "cpp",
        "code": "#include <iostream>\n#include <string_view>\n\nstruct Equipo {\n    Equipo() { std::cout << \"Construye \" << tipo() << '\\n'; }\n    virtual std::string_view tipo() const { return \"Equipo\"; }\n    virtual ~Equipo() { std::cout << \"Destruye \" << tipo() << '\\n'; }\n};\n\nstruct Sensor : Equipo {\n    Sensor() { std::cout << \"Construye \" << tipo() << '\\n'; }\n    std::string_view tipo() const override { return \"Sensor\"; }\n    ~Sensor() override { std::cout << \"Destruye \" << tipo() << '\\n'; }\n};\n\nint main() {\n    const Sensor sala;\n    const Equipo& equipo = sala;\n    std::cout << \"Activo \" << equipo.tipo() << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compara el método que se ejecuta desde la base, desde la derivada y cuando el objeto ya está completo.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Construye Equipo\nConstruye Sensor\nActivo Sensor\nDestruye Sensor\nDestruye Equipo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Construye Equipo\nConstruye Sensor\nActivo Sensor\nDestruye Sensor\nDestruye Equipo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/polimorfismo/clone",
    "remember": "Devuelve `unique_ptr<Base>` en la interfaz y en la redefinición. La covarianza de retornos virtuales no convierte tipos distintos de `unique_ptr` en firmas equivalentes.",
    "examples": [
      {
        "id": "cpp/polimorfismo/clone/clonar-sensor",
        "title": "Clona el objeto completo y modifica solo la copia",
        "language": "cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <utility>\n#include <vector>\n\nstruct Equipo {\n    virtual std::unique_ptr<Equipo> clone() const = 0;\n    virtual void ajustar(int valor) = 0;\n    virtual void mostrar() const = 0;\n    virtual ~Equipo() = default;\n};\n\nclass Sensor : public Equipo {\n    int grados;\npublic:\n    explicit Sensor(int n) : grados(n) {}\n    std::unique_ptr<Equipo> clone() const override { return std::make_unique<Sensor>(*this); }\n    void ajustar(int valor) override { grados = valor; }\n    void mostrar() const override { std::cout << \"Sensor: \" << grados << '\\n'; }\n};\n\nint main() {\n    std::vector<std::unique_ptr<Equipo>> equipos;\n    equipos.push_back(std::make_unique<Sensor>(21));\n    auto copia = equipos.front()->clone();\n    copia->ajustar(24);\n    equipos.push_back(std::move(copia));\n    for (const auto& equipo : equipos) equipo->mostrar();\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Agrega el clon a la misma colección. Actualiza un valor del clon y comprueba que el original sigue intacto.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sensor: 21\nSensor: 24\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sensor: 21\nSensor: 24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
