// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/cpp/concurrencia/definicion",
    "remember": "Reparte la propiedad de los datos y reúne los resultados en un punto de sincronización.",
    "related": [
      "lenguajes/cpp/callables/lambdas",
      "lenguajes/cpp/copia-movimiento/raii"
    ],
    "examples": [
      {
        "id": "cpp/concurrencia/definicion/reunir-resultados",
        "title": "Reúne resultados de dos tareas independientes",
        "language": "cpp",
        "code": "#include <array>\n#include <iostream>\n#include <thread>\n\nint main() {\n    std::array resultados{0, 0};\n    std::thread primero([&] { resultados[0] = 18; });\n    std::thread segundo([&] { resultados[1] = 21; });\n    primero.join();\n    segundo.join();\n    std::cout << resultados[0] + resultados[1] << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Haz que cada hilo escriba en una posición propia. Suma los resultados en el hilo principal después de join.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "39\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "39\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/concurrencia/thread",
    "remember": "Asegúrate de unir el hilo antes de destruir un objeto `std::thread` que todavía es joinable. Las referencias capturadas deben seguir vivas mientras el hilo las usa.",
    "examples": [
      {
        "id": "cpp/concurrencia/thread/esperar-lectura",
        "title": "Lee el resultado después de unir el hilo",
        "language": "cpp",
        "code": "#include <iostream>\n#include <thread>\n\nint main() {\n    int lectura = 0;\n    std::thread lector([&] { lectura = 12 + 8; });\n    lector.join();\n    std::cout << lectura << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Calcula una lectura en un hilo y muéstrala después de que join termine.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "20\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "20\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/concurrencia/jthread",
    "remember": "Escoge un punto donde la tarea compruebe la parada o una espera que acepte el token. La petición depende de la cooperación de la tarea.",
    "examples": [
      {
        "id": "cpp/concurrencia/jthread/cancelar-espera",
        "title": "Despierta una espera al solicitar la parada",
        "language": "cpp",
        "code": "#include <condition_variable>\n#include <future>\n#include <iostream>\n#include <mutex>\n#include <stop_token>\n#include <thread>\n\nint main() {\n    std::mutex mutex;\n    std::condition_variable_any espera;\n    std::promise<void> inicio;\n    auto listo = inicio.get_future();\n    bool cancelado = false;\n\n    std::jthread tarea([&](std::stop_token token) {\n        std::unique_lock lock{mutex};\n        inicio.set_value();\n        const bool termino = espera.wait(lock, token, [] { return false; });\n        cancelado = !termino && token.stop_requested();\n    });\n\n    listo.wait();\n    tarea.request_stop();\n    tarea.join();\n    std::cout << std::boolalpha << cancelado << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Coordina el inicio con una promesa, solicita la parada y comprueba la respuesta antes de leer el estado.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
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
    "id": "lenguajes/cpp/concurrencia/data-race",
    "remember": "Protege la ubicación con el mismo mutex, usa un tipo atómico donde corresponda o reparte la propiedad de los datos.",
    "related": [
      "lenguajes/cpp/memoria/ub",
      "lenguajes/cpp/concurrencia/mutex"
    ],
    "examples": [
      {
        "id": "cpp/concurrencia/data-race/evitar-carrera",
        "title": "Protege todas las actualizaciones del contador",
        "language": "cpp",
        "code": "#include <iostream>\n#include <mutex>\n#include <thread>\n\nint main() {\n    std::mutex acceso;\n    int cuenta = 0;\n    const auto turno = [&] {\n        for (int i = 0; i < 100; ++i) {\n            const std::lock_guard lock{acceso};\n            ++cuenta;\n        }\n    };\n    std::thread a(turno);\n    std::thread b(turno);\n    a.join();\n    b.join();\n    std::cout << cuenta << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Dos hilos actualizan un contador con la misma exclusión mutua. El principal lee el total después de unirlos.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "200\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "200\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/concurrencia/mutex",
    "remember": "Mantén la región crítica pequeña. Cuando una operación necesita varios mutex, adquiere el conjunto completo en el mismo punto.",
    "examples": [
      {
        "id": "cpp/concurrencia/mutex/transferir-con-bloqueos",
        "title": "Transfiere unidades en ambos sentidos y conserva el total",
        "language": "cpp",
        "code": "#include <iostream>\n#include <mutex>\n#include <thread>\n\nint main() {\n    int norte = 10;\n    int sur = 15;\n    int operaciones = 0;\n    std::mutex acceso_norte, acceso_sur, acceso_operaciones;\n    const auto transferir = [&](int& origen, int& destino, int unidades) {\n        {\n            const std::scoped_lock saldos{acceso_norte, acceso_sur};\n            origen -= unidades;\n            destino += unidades;\n        }\n        const std::lock_guard contador{acceso_operaciones};\n        ++operaciones;\n    };\n    std::thread a([&] { transferir(norte, sur, 4); });\n    std::thread b([&] { transferir(sur, norte, 3); });\n    a.join();\n    b.join();\n    std::cout << norte << ' ' << sur << ' ' << norte + sur << '\\n';\n    std::cout << operaciones << \" operaciones\\n\";\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Protege el par de saldos durante cada transferencia y cuenta las operaciones con un mutex independiente.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9 16 25\n2 operaciones\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9 16 25\n2 operaciones\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/concurrencia/condition-variable",
    "remember": "Actualiza los datos y la condición con el mismo mutex. La notificación avisa del cambio y el predicado decide cuándo continuar.",
    "examples": [
      {
        "id": "cpp/concurrencia/condition-variable/esperar-con-predicado",
        "title": "Entrega una lectura a un consumidor",
        "language": "cpp",
        "code": "#include <condition_variable>\n#include <iostream>\n#include <mutex>\n#include <thread>\n\nint main() {\n    std::mutex acceso;\n    std::condition_variable disponible;\n    int lectura = 0;\n    bool lista = false;\n\n    std::thread productor([&] {\n        {\n            const std::lock_guard lock{acceso};\n            lectura = 24;\n            lista = true;\n        }\n        disponible.notify_one();\n    });\n\n    int copia;\n    {\n        std::unique_lock lock{acceso};\n        disponible.wait(lock, [&] { return lista; });\n        copia = lectura;\n    }\n    productor.join();\n    std::cout << copia << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Publica una lectura e informa al consumidor con notify_one. El predicado también permite seguir si la publicación llegó primero.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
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
    "id": "lenguajes/cpp/concurrencia/atomic",
    "remember": "El orden relajado sirve para un contador independiente. Si necesitas publicar otros datos entre hilos, establece una sincronización apropiada.",
    "related": [
      "lenguajes/cpp/concurrencia/data-race"
    ],
    "examples": [
      {
        "id": "cpp/concurrencia/atomic/contar-operaciones",
        "title": "Cuenta operaciones concurrentes sin perder incrementos",
        "language": "cpp",
        "code": "#include <atomic>\n#include <iostream>\n#include <thread>\n\nint main() {\n    std::atomic<int> cuenta{0};\n    const auto contar = [&] {\n        for (int i = 0; i < 1000; ++i) {\n            cuenta.fetch_add(1, std::memory_order_relaxed);\n        }\n    };\n    std::thread a(contar);\n    std::thread b(contar);\n    a.join();\n    b.join();\n    std::cout << cuenta.load(std::memory_order_relaxed) << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Ejecuta mil incrementos en cada trabajador. Comprueba el total después de unir los dos hilos.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2000\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/cpp/concurrencia/future-async",
    "remember": "Usa `get()` para recuperar el resultado y propagar posibles excepciones. Elige `std::launch::async` si necesitas solicitar ejecución asíncrona explícita.",
    "examples": [
      {
        "id": "cpp/concurrencia/future-async/combinar-resultados",
        "title": "Recibe un valor prometido y otro asíncrono",
        "language": "cpp",
        "code": "#include <future>\n#include <iostream>\n#include <thread>\n#include <utility>\n\nint main() {\n    std::promise<int> promesa;\n    auto primera = promesa.get_future();\n    auto segunda = std::async(std::launch::async, [] { return 21; });\n    std::jthread tarea([p = std::move(promesa)]() mutable { p.set_value(18); });\n    const int total = primera.get() + segunda.get();\n    std::cout << total << '\\n';\n}",
        "filename": "main.cpp",
        "commands": "c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&\n    ./ejemplo",
        "instructions": "Entrega la primera lectura con promise y la segunda con async. Muestra el total una vez disponibles ambos valores.",
        "requirements": "GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.",
        "profile": "cpp20-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "39\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "39\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
