// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/concurrencia-plataformas/definicion",
    "remember": "Define qué entrada lee cada tarea, quién es dueño de sus datos y cómo comunica el resultado. El ejemplo prepara una tarea y la llama directamente.",
    "related": [
      "lenguajes/c/concurrencia-plataformas/threads",
      "lenguajes/c/depuracion/portabilidad-abi"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/definicion/preparar-tarea",
        "title": "Separar el trabajo de la presentación",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Trabajo {\n    int unidades;\n    int cajas;\n};\n\nstatic int ejecutar(const struct Trabajo *trabajo) {\n    return trabajo->unidades * trabajo->cajas;\n}\n\nint main(void) {\n    const struct Trabajo trabajo = {2, 3};\n    printf(\"Trabajo completado: %d\\n\", ejecutar(&trabajo));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta una tarea de cálculo de manera secuencial con entrada explícita.",
        "requirements": "Compilador y biblioteca estándar con soporte C17.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Trabajo completado: 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Trabajo completado: 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/atomicos",
    "remember": "memory_order_relaxed mantiene la atomicidad de la operación. Por sí solo no publica otros datos. La receta usa un solo hilo para mostrar el valor anterior.",
    "related": [
      "lenguajes/c/concurrencia-plataformas/threads",
      "lenguajes/c/operadores/incremento-decremento"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/atomicos/actualizar-atomico",
        "title": "Sumar y obtener el valor anterior",
        "language": "c",
        "code": "#include <stdatomic.h>\n#include <stdio.h>\n\nint main(void) {\n    atomic_int contador = 7;\n    const int anterior = atomic_fetch_add_explicit(&contador, 3, memory_order_relaxed);\n    const int actual = atomic_load_explicit(&contador, memory_order_relaxed);\n    printf(\"Anterior: %d, actual: %d\\n\", anterior, actual);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Actualiza un contador atómico de 7 a 10 y muestra ambos valores.",
        "requirements": "Compilador y biblioteca estándar con soporte C11.",
        "profile": "c11-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Anterior: 7, actual: 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Anterior: 7, actual: 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/threads",
    "remember": "Mantén vigente el argumento del hilo mientras pueda usarlo. thrd_join espera su terminación y permite recuperar el resultado entero.",
    "related": [
      "lenguajes/c/concurrencia-plataformas/atomicos",
      "lenguajes/c/concurrencia-plataformas/thread-local"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/threads/esperar-hilo",
        "title": "Recuperar el resultado de un hilo",
        "language": "c",
        "code": "#include <stdio.h>\n#include <threads.h>\n\nstatic int calcular(void *entrada) {\n    const int *valor = entrada;\n    return 2 * *valor;\n}\n\nint main(void) {\n    int base = 6;\n    thrd_t hilo;\n    if (thrd_create(&hilo, calcular, &base) != thrd_success) {\n        fputs(\"No se pudo crear el hilo\\n\", stderr);\n        return 1;\n    }\n    int resultado;\n    if (thrd_join(hilo, &resultado) != thrd_success) {\n        fputs(\"No se pudo esperar el hilo\\n\", stderr);\n        return 1;\n    }\n    printf(\"Resultado del hilo: %d\\n\", resultado);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.c -o programa &&\n    ./programa",
        "instructions": "Pasa un argumento a un hilo y recupera el doble como resultado al unirlo.",
        "requirements": "Un entorno como Linux con una biblioteca que ofrezca threads.h de C11 y soporte de hilos al enlazar con -pthread.",
        "profile": "c11-threads",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Resultado del hilo: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Resultado del hilo: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/thread-local",
    "remember": "Modificar una instancia local al hilo no modifica la de otro hilo. Si necesitas compartir un valor, pásalo explícitamente y sincroniza el acceso cuando corresponda.",
    "related": [
      "lenguajes/c/concurrencia-plataformas/threads",
      "lenguajes/c/variables-constantes/duracion"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/thread-local/contador-por-hilo",
        "title": "Comparar dos instancias de un contador",
        "language": "c",
        "code": "#include <stdio.h>\n#include <threads.h>\n\nstatic _Thread_local int contador = 2;\n\nstatic int incrementar(void *argumento) {\n    (void)argumento;\n    return ++contador;\n}\n\nint main(void) {\n    contador = 11;\n    thrd_t hilo;\n    if (thrd_create(&hilo, incrementar, NULL) != thrd_success) {\n        fputs(\"No se pudo crear el hilo\\n\", stderr);\n        return 1;\n    }\n    int resultado;\n    if (thrd_join(hilo, &resultado) != thrd_success) {\n        fputs(\"No se pudo esperar el hilo\\n\", stderr);\n        return 1;\n    }\n    printf(\"Principal: %d, trabajador: %d\\n\", contador, resultado);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.c -o programa &&\n    ./programa",
        "instructions": "Modifica el contador del hilo principal y comprueba que el hilo de trabajo empieza con su propia copia.",
        "requirements": "Un entorno como Linux con una biblioteca que ofrezca threads.h de C11 y soporte de hilos al enlazar con -pthread.",
        "profile": "c11-threads",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Principal: 11, trabajador: 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Principal: 11, trabajador: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/senales-saltos",
    "remember": "En el manejador solo registra el evento con un objeto volatile sig_atomic_t. El ejemplo realiza el salto desde código normal y comprueba la señal fuera del manejador.",
    "related": [
      "lenguajes/c/depuracion/codigos-salida",
      "lenguajes/c/funciones/pila-llamadas"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/senales-saltos/senalar-y-volver",
        "title": "Registrar una señal y ensayar un salto separado",
        "language": "c",
        "code": "#include <setjmp.h>\n#include <signal.h>\n#include <stdio.h>\n\nstatic volatile sig_atomic_t recibido;\nstatic jmp_buf regreso;\n\nstatic void registrar(int numero) {\n    (void)numero;\n    recibido = 1;\n}\n\nstatic void volver(void) {\n    longjmp(regreso, 1);\n}\n\nint main(void) {\n    if (signal(SIGINT, registrar) == SIG_ERR || raise(SIGINT) != 0 || recibido == 0) {\n        fputs(\"No se pudo registrar la señal\\n\", stderr);\n        return 1;\n    }\n    puts(\"Señal registrada\");\n    if (setjmp(regreso) == 0) {\n        volver();\n    }\n    puts(\"Salto recuperado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Envía SIGINT al propio proceso, registra la señal y comprueba un salto no local por separado.",
        "requirements": "Sistema POSIX como Linux o macOS, con compilador C17.",
        "profile": "c17-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Señal registrada\nSalto recuperado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Señal registrada\nSalto recuperado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/posix-sockets",
    "remember": "Un socket de flujo transporta bytes. Un protocolo de varios bytes debe gestionar lecturas y escrituras parciales y definir dónde termina cada mensaje.",
    "related": [
      "lenguajes/c/archivos/file",
      "lenguajes/c/concurrencia-plataformas/windows-consola"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/posix-sockets/usar-socketpair",
        "title": "Enviar un byte por un par de sockets",
        "language": "c",
        "code": "#define _POSIX_C_SOURCE 200809L\n\n#include <stdio.h>\n#include <sys/socket.h>\n#include <unistd.h>\n\nint main(void) {\n    int extremos[2];\n    if (socketpair(AF_UNIX, SOCK_STREAM, 0, extremos) != 0) {\n        perror(\"socketpair\");\n        return 1;\n    }\n    const char envio = 'C';\n    char recibido;\n    const int copiado = write(extremos[0], &envio, 1) == 1\n        && read(extremos[1], &recibido, 1) == 1;\n    const int cerrado_primero = close(extremos[0]);\n    const int cerrado_segundo = close(extremos[1]);\n    if (!copiado || cerrado_primero != 0 || cerrado_segundo != 0) {\n        fputs(\"No se pudo completar el intercambio\\n\", stderr);\n        return 1;\n    }\n    printf(\"Recibido: %c\\n\", recibido);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Crea un par de sockets locales, escribe un byte, recíbelo y cierra ambos descriptores.",
        "requirements": "Sistema POSIX como Linux o macOS, con compilador C17.",
        "profile": "c17-posix",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Recibido: C\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Recibido: C\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/windows-consola",
    "remember": "Comprueba el handle y la cantidad escrita. WriteFile permite enviar bytes a la salida estándar aunque esté redirigida. Para texto Unicode en una consola real existe WriteConsoleW.",
    "related": [
      "lenguajes/c/salida-estandar/flujos-salida",
      "lenguajes/c/concurrencia-plataformas/posix-sockets"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/windows-consola/escribir-con-win32",
        "title": "Escribir en la salida estándar de Win32",
        "language": "c",
        "code": "#define WIN32_LEAN_AND_MEAN\n#include <windows.h>\n\nint main(void) {\n    const HANDLE salida = GetStdHandle(STD_OUTPUT_HANDLE);\n    if (salida == NULL || salida == INVALID_HANDLE_VALUE) {\n        return 1;\n    }\n    const char mensaje[] = \"Consola Win32\\r\\n\";\n    const DWORD longitud = (DWORD)(sizeof mensaje - 1);\n    DWORD escritos = 0;\n    if (!WriteFile(salida, mensaje, longitud, &escritos, NULL) || escritos != longitud) {\n        return 1;\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cl /nologo /std:c17 /W4 /WX main.c /Fe:programa.exe && programa.exe",
        "instructions": "Usa la API Win32 para escribir un mensaje ASCII en el handle de salida estándar.",
        "requirements": "Windows con MSVC y Windows SDK. Ejecuta los comandos desde el Developer Command Prompt para x64.",
        "profile": "c17-win32",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Consola Win32\r\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Consola Win32\r\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/bibliotecas-externas",
    "remember": "Consulta las opciones de compilación y enlace de la biblioteca instalada. Este ejemplo usa GLib y funciona sin una ventana ni una terminal interactiva.",
    "related": [
      "lenguajes/c/compilacion-proyectos/compilacion-separada",
      "lenguajes/c/estructuras-datos/vector-dinamico"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/bibliotecas-externas/sumar-con-glib",
        "title": "Sumar valores de un array GLib",
        "language": "c",
        "code": "#include <glib.h>\n\nint main(void) {\n    const gint valores[] = {2, 3, 5};\n    GArray *datos = g_array_new(FALSE, FALSE, sizeof(gint));\n    g_array_append_vals(datos, valores, G_N_ELEMENTS(valores));\n\n    gint total = 0;\n    for (guint i = 0; i < datos->len; ++i) {\n        total += g_array_index(datos, gint, i);\n    }\n    g_array_unref(datos);\n    g_print(\"Total GLib: %d\\n\", total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra $(pkg-config --cflags glib-2.0) main.c \\\n    $(pkg-config --libs glib-2.0) -o programa &&\n    ./programa",
        "instructions": "Añade tres valores a un GArray, recórrelos y libera la referencia.",
        "requirements": "Linux o macOS con compilador C17, cabeceras y biblioteca GLib 2.0 y pkg-config.",
        "profile": "c17-glib",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total GLib: 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Total GLib: 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/freestanding",
    "remember": "Una compilación con -c comprueba la unidad y genera un objeto. Para usarlo en una placa todavía necesitas su toolchain, las reglas de enlace y el arranque del destino.",
    "related": [
      "lenguajes/c/compilacion-proyectos/fases-traduccion",
      "lenguajes/c/concurrencia-plataformas/webassembly"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/freestanding/compilar-freestanding",
        "title": "Compilar una función sin depender de un sistema operativo",
        "language": "c",
        "code": "#if __STDC_HOSTED__\n#error Este archivo exige compilacion freestanding\n#endif\n\nunsigned checksum(const unsigned char *datos, unsigned longitud) {\n    unsigned resultado = 0;\n    for (unsigned i = 0; i < longitud; ++i) {\n        resultado ^= datos[i];\n    }\n    return resultado;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -ffreestanding -c main.c -o modulo.o &&\n    test -s modulo.o && printf '%s\\n' 'Objeto generado'",
        "instructions": "Compila el código en modo freestanding y comprueba que se produjo el archivo objeto.",
        "requirements": "GCC o Clang con soporte C17 y la opción -ffreestanding. Solo se genera un objeto para el destino elegido por el compilador.",
        "profile": "c17-freestanding",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Objeto generado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Objeto generado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/concurrencia-plataformas/webassembly",
    "remember": "El módulo usa solo enteros y se enlaza sin biblioteca ni entrada main. El enlace JavaScript llama a la exportación. WASI se necesita para programas que usan los servicios de esa interfaz.",
    "related": [
      "lenguajes/c/concurrencia-plataformas/freestanding",
      "lenguajes/c/depuracion/portabilidad-abi"
    ],
    "examples": [
      {
        "id": "c/concurrencia-plataformas/webassembly/exportar-doble",
        "title": "Llamar a una función C desde JavaScript",
        "language": "c",
        "code": "unsigned doble(unsigned valor) {\n    return valor * 2u;\n}",
        "filename": "main.c",
        "commands": "\"${WASM_CC:-clang}\" --target=wasm32 -std=c17 -Wall -Wextra -pedantic-errors \\\n    -ffreestanding -nostdlib -Wl,--no-entry -Wl,--export=doble main.c -o modulo.wasm &&\n    node -e 'const fs = require(\"node:fs\"); const mod = new WebAssembly.Module(fs.readFileSync(\"modulo.wasm\")); const instancia = new WebAssembly.Instance(mod); console.log(\"Doble:\", instancia.exports.doble(6));'",
        "instructions": "Genera un módulo Wasm que exporta doble y llámalo localmente desde Node.js.",
        "requirements": "Clang y wasm-ld para wasm32 y Node.js para instanciar el módulo. Puedes indicar el ejecutable de Clang de un WASI SDK con WASM_CC.",
        "profile": "c17-wasm32",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Doble: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Doble: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
