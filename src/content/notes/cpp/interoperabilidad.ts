// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/interoperabilidad/definicion",
    "remember": "Elige tipos que ambos lados entiendan y documenta quién asigna, usa y libera cada recurso.",
    "related": [
      "lenguajes/cpp/preprocesador/traduccion-enlazado",
      "lenguajes/cpp/interoperabilidad/extern-c"
    ],
    "examples": [
      {
        "id": "cpp/interoperabilidad/definicion/adaptar-puntero-y-longitud",
        "title": "Adapta a un contenedor C++ una función con puntero y longitud",
        "language": "cpp",
        "code": "#include <array>\n#include <cstddef>\n#include <iostream>\n\nint total(const int* lecturas, std::size_t cantidad) {\n    int resultado = 0;\n    for (std::size_t i = 0; i < cantidad; ++i) resultado += lecturas[i];\n    return resultado;\n}\n\nint main() {\n    const std::array lecturas{2, 7, 3};\n    std::cout << total(lecturas.data(), lecturas.size()) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Pasa un búfer y su longitud explícita a una interfaz con la forma habitual de C.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/interoperabilidad/c-vs-cpp",
    "remember": "Usa un encabezado compatible en la frontera entre lenguajes. Mantén las plantillas y los tipos de la STL del lado de C++.",
    "related": [
      "lenguajes/cpp/interoperabilidad/extern-c"
    ],
    "examples": [
      {
        "id": "cpp/interoperabilidad/c-vs-cpp/imprimir-desde-cstdio",
        "title": "Muestra un resultado C++ con una función de la biblioteca de C",
        "language": "cpp",
        "code": "#include <array>\n#include <cstdio>\n\nint main() {\n    const std::array valores{18, 21, 24};\n    std::printf(\"Lecturas: %zu\\n\", valores.size());\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Usa std::array y std::size_t del lado C++, y pasa el tamaño con el formato de std::printf.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lecturas: 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Lecturas: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/interoperabilidad/extern-c",
    "remember": "Compila los archivos C con el driver de C y enlaza el resultado con el driver de C++.",
    "related": [
      "lenguajes/cpp/preprocesador/linkage-odr"
    ],
    "examples": [
      {
        "id": "cpp/interoperabilidad/extern-c/enlazar-objeto-c",
        "title": "Enlaza una función C desde C++",
        "language": "cpp",
        "code": "#include \"medicion.h\"\n#include <iostream>\n\nint main() {\n    std::cout << \"Canales activos: \" << contar_canales(3u) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "cc -std=c17 -Wall -Wextra -pedantic-errors -c medicion.c -o medicion.o &&\n    c++ -std=c++20 -Wall -Wextra -pedantic-errors main.cpp medicion.o -o ejemplo &&\n    ./ejemplo",
        "instructions": "Compila la implementación C y enlázala con el importador C++ que incluye el mismo encabezado.",
        "requirements": "Compiladores compatibles de C17 y C++20, y una terminal POSIX.",
        "profile": "cpp20-mixed",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Canales activos: 2\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "medicion.h",
            "language": "c",
            "code": "#ifndef ALLDOC_MEDICION_H\n#define ALLDOC_MEDICION_H\n\n#ifdef __cplusplus\nextern \"C\" {\n#endif\n\nunsigned contar_canales(unsigned mascara);\n\n#ifdef __cplusplus\n}\n#endif\n\n#endif"
          },
          {
            "path": "medicion.c",
            "language": "c",
            "code": "#include \"medicion.h\"\n\nunsigned contar_canales(unsigned mascara) {\n    return (mascara & 1u) + ((mascara >> 1u) & 1u);\n}"
          }
        ],
        "archive": "proyectos/interoperabilidad/extern-c/enlazar-objeto-c.zip",
        "textOutput": "Canales activos: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/interoperabilidad/malloc-free",
    "remember": "Empareja `malloc` con `free` y `new` con `delete`. Para conservar RAII al recibir memoria de C, usa un propietario con el liberador apropiado.",
    "related": [
      "lenguajes/cpp/copia-movimiento/unique-ptr",
      "lenguajes/cpp/memoria/new-delete"
    ],
    "examples": [
      {
        "id": "cpp/interoperabilidad/malloc-free/adoptar-bloque-c",
        "title": "Libera automáticamente un bloque obtenido con malloc",
        "language": "cpp",
        "code": "#include <cstdlib>\n#include <iostream>\n#include <memory>\n\nint main() {\n    std::unique_ptr<int, decltype(&std::free)> lectura{\n        static_cast<int*>(std::malloc(sizeof(int))), &std::free\n    };\n    if (!lectura) return 1;\n    *lectura = 24;\n    std::cout << *lectura << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba la reserva y administra el bloque con unique_ptr y un liberador std::free.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/interoperabilidad/casts-avanzados",
    "remember": "Solo escribe después de quitar `const` si el objeto original es mutable. Una conversión de puntero por sí sola no autoriza desreferenciarlo como cualquier tipo.",
    "related": [
      "lenguajes/cpp/tipos-variables/static-cast",
      "lenguajes/cpp/memoria/ub"
    ],
    "examples": [
      {
        "id": "cpp/interoperabilidad/casts-avanzados/convertir-con-precondiciones",
        "title": "Recupera la mutabilidad y lee un byte de la representación",
        "language": "cpp",
        "code": "#include <iostream>\n\nint main() {\n    int lectura = 18;\n    const int& vista = lectura;\n    const_cast<int&>(vista) = 21;\n\n    const char codigo = 'S';\n    const auto* byte = reinterpret_cast<const unsigned char*>(&codigo);\n    std::cout << lectura << ' ' << std::boolalpha\n              << (*byte == static_cast<unsigned char>(codigo)) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Recupera una referencia al objeto mutable original. Lee la representación de un char a través de unsigned char.",
        "requirements": "GCC o Clang con C++20 y la biblioteca estándar de C++.",
        "profile": "cpp20-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "21 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "21 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/interoperabilidad/abi",
    "remember": "Verifica una ABI concreta al intercambiar binarios. Para un fichero o protocolo usa campos serializados con una representación explícita.",
    "related": [
      "lenguajes/cpp/archivos/binario"
    ],
    "examples": [
      {
        "id": "cpp/interoperabilidad/abi/comprobar-disposicion",
        "title": "Comprueba propiedades de alineación sin fijar desplazamientos",
        "language": "cpp",
        "code": "#include <cstddef>\n#include <iostream>\n#include <type_traits>\n\nstruct Medida {\n    char canal;\n    int valor;\n};\n\nint main() {\n    static_assert(std::is_standard_layout_v<Medida>);\n    static_assert(offsetof(Medida, canal) == 0);\n    std::cout << std::boolalpha\n              << (offsetof(Medida, valor) % alignof(int) == 0) << ' '\n              << (sizeof(Medida) % alignof(Medida) == 0) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Comprueba las restricciones para un tipo de disposición estándar sin depender del tamaño concreto de sus campos.",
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
    "id": "lenguajes/cpp/interoperabilidad/sockets",
    "remember": "Comprueba los códigos de retorno y cierra los recursos con la API de su plataforma. Las dos recetas usan recursos locales al proceso.",
    "examples": [
      {
        "id": "cpp/interoperabilidad/sockets/intercambiar-byte-posix",
        "title": "Intercambia un byte con un par de sockets POSIX",
        "language": "cpp",
        "code": "#include <iostream>\n#include <sys/socket.h>\n#include <unistd.h>\n\nint main() {\n    int extremos[2];\n    if (socketpair(AF_UNIX, SOCK_STREAM, 0, extremos) == -1) return 1;\n\n    const char enviado = 'S';\n    char recibido = '\\0';\n    const auto envio = send(extremos[0], &enviado, 1, 0);\n    const auto recepcion = envio == 1 ? recv(extremos[1], &recibido, 1, 0) : -1;\n    const int cerrar_envio = close(extremos[0]);\n    const int cerrar_recepcion = close(extremos[1]);\n    if (recepcion != 1 || cerrar_envio != 0 || cerrar_recepcion != 0) return 2;\n\n    std::cout << \"Recibido: \" << recibido << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Crea un par local conectado, envía un byte, comprueba que se recibe y cierra ambos descriptores.",
        "requirements": "Linux o macOS con GCC o Clang en C++20 y socketpair de POSIX.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Recibido: S\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Recibido: S\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "cpp/interoperabilidad/sockets/iniciar-winsock",
        "title": "Inicializa y cierra un socket Winsock",
        "language": "cpp",
        "code": "#include <winsock2.h>\n#include <iostream>\n\nint main() {\n    WSADATA datos{};\n    if (WSAStartup(MAKEWORD(2, 2), &datos) != 0) return 1;\n\n    const SOCKET canal = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);\n    if (canal == INVALID_SOCKET) {\n        WSACleanup();\n        return 2;\n    }\n\n    const int cierre = closesocket(canal);\n    const int limpieza = WSACleanup();\n    if (cierre == SOCKET_ERROR || limpieza == SOCKET_ERROR) return 3;\n    std::cout << \"Winsock listo\\n\";\n}",
        "filename": "main.cpp",
        "commands": "cl /nologo /std:c++20 /EHsc /W4 main.cpp /Fe:ejemplo.exe /link Ws2_32.lib &&\n    ejemplo.exe",
        "instructions": "Inicializa Winsock 2.2, crea un socket IPv4, ciérralo y libera Winsock.",
        "requirements": "Windows, MSVC con C++20 y el SDK de Windows. Ejecuta los comandos en Developer Command Prompt.",
        "profile": "cpp20-win32",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Winsock listo\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Winsock listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
