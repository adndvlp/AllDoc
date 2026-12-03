// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/memoria-dinamica/definicion",
    "remember": "Comprueba la reserva antes de usarla. Identifica quién debe liberar el bloque y qué referencias dejarán de ser válidas.",
    "related": [
      "lenguajes/c/memoria-dinamica/malloc",
      "lenguajes/c/memoria-dinamica/propiedad"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/definicion/reservar-segun-tamano",
        "title": "Reservar una cantidad elegida al ejecutar",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic int mostrar(size_t cantidad) {\n    int *datos = calloc(cantidad, sizeof *datos);\n    if (!datos) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    datos[cantidad - 1] = 12;\n    printf(\"Último: %d\\n\", datos[cantidad - 1]);\n    free(datos);\n    return 0;\n}\n\nint main(void) {\n    return mostrar(3);\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Se guardan tres valores en el bloque reservado.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Último: 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Último: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/almacenamiento",
    "remember": "Una variable local puede guardar el puntero a un bloque que sigue vivo tras salir de la función. Pasar ese puntero transfiere o presta el acceso según el contrato.",
    "related": [
      "lenguajes/c/variables-constantes/duracion",
      "lenguajes/c/punteros/retorno-puntero"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/almacenamiento/contrastar-duraciones",
        "title": "Observar las tres duraciones",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic void actualizar(int *asignado) {\n    int automatico = 1;\n    static int acumulado;\n    printf(\"%d %d %d\\n\", automatico, ++acumulado, ++*asignado);\n}\n\nint main(void) {\n    int *asignado = malloc(sizeof *asignado);\n    if (!asignado) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    *asignado = 5;\n    actualizar(asignado);\n    actualizar(asignado);\n    free(asignado);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La variable local se reinicia mientras el contador y el bloque conservan su valor.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1 6\n1 2 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1 6\n1 2 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/malloc",
    "remember": "Expresa el tamaño con `sizeof *puntero`, escribe los miembros o elementos antes de leerlos y libera cuando termine su uso.",
    "related": [
      "lenguajes/c/memoria-dinamica/free",
      "lenguajes/c/memoria-dinamica/fallo-reserva"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/malloc/reservar-registro",
        "title": "Inicializar un registro reservado",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Producto { int id; int unidades; };\n\nint main(void) {\n    struct Producto *producto = malloc(sizeof *producto);\n    if (producto == NULL) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    *producto = (struct Producto){102, 7};\n    printf(\"%d %d\\n\", producto->id, producto->unidades);\n    free(producto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Asigna el registro completo antes de consultarlo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "102 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "102 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/calloc",
    "remember": "Ese patrón de bits representa cero para los enteros. Las representaciones de punteros y números en coma flotante merecen su propia inicialización de tipo.",
    "related": [
      "lenguajes/c/memoria-dinamica/malloc",
      "lenguajes/c/memoria-dinamica/fallo-reserva"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/calloc/contar-por-categoria",
        "title": "Crear tres contadores desde cero",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    unsigned int *conteos = calloc(3, sizeof *conteos);\n    if (conteos == NULL) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    ++conteos[1];\n    ++conteos[1];\n    printf(\"%u %u %u\\n\", conteos[0], conteos[1], conteos[2]);\n    free(conteos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Dos incrementos en la misma posición dejan los otros contadores en cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 2 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 2 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/realloc",
    "remember": "Guarda el retorno en un puntero temporal. Tras el éxito usa el nuevo puntero, aunque la dirección coincida, e inicializa los elementos añadidos. Libera explícitamente para reducir a cero.",
    "related": [
      "lenguajes/c/memoria-dinamica/fallo-reserva",
      "lenguajes/c/memoria-dinamica/propiedad"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/realloc/crecer-con-puntero-temporal",
        "title": "Ampliar un bloque y conservarlo ante un fallo",
        "language": "c",
        "code": "#include <stdint.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nstatic void *rechazar(void *anterior, size_t bytes) {\n    (void)anterior;\n    (void)bytes;\n    return NULL;\n}\n\nstatic int ampliar(int **datos, size_t capacidad, void *(*reserva)(void *, size_t)) {\n    if (!capacidad || capacidad > SIZE_MAX / sizeof **datos) {\n        return 0;\n    }\n    int *nuevo = reserva(*datos, capacidad * sizeof **datos);\n    if (!nuevo) {\n        return 0;\n    }\n    *datos = nuevo;\n    return 1;\n}\n\nint main(int argc, char **argv) {\n    int *datos = malloc(sizeof *datos);\n    if (!datos) {\n        fputs(\"Reserva inicial fallida\\n\", stderr);\n        return 1;\n    }\n    datos[0] = 7;\n    void *(*reserva)(void *, size_t) = argc == 2 && strcmp(argv[1], \"fallo\") == 0 ? rechazar : realloc;\n    if (!ampliar(&datos, 2, reserva)) {\n        fprintf(stderr, \"Se conserva %d\\n\", datos[0]);\n        free(datos);\n        return 1;\n    }\n    datos[1] = 12;\n    printf(\"%d %d\\n\", datos[0], datos[1]);\n    free(datos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta con el argumento fallo para probar la recuperación sin agotar la memoria.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 12\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/free",
    "remember": "Al vaciar un propietario reutilizable puedes dejar su puntero en `NULL`. Las copias de la dirección requieren su propio control de vida.",
    "related": [
      "lenguajes/c/memoria-dinamica/propiedad",
      "lenguajes/c/memoria-dinamica/errores-memoria"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/free/vaciar-propietario",
        "title": "Vaciar dos veces un propietario",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic void vaciar(int **datos) {\n    free(*datos);\n    *datos = NULL;\n}\n\nint main(void) {\n    int *datos = malloc(sizeof *datos);\n    if (!datos) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    vaciar(&datos);\n    vaciar(&datos);\n    puts(datos == NULL ? \"vacío\" : \"ocupado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La segunda llamada recibe el puntero nulo que dejó la primera.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "vacío\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "vacío\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/propiedad",
    "remember": "Declara en la interfaz si el retorno entrega la propiedad. Un puntero prestado debe dejar de usarse antes de que su dueño libere o redimensione el bloque.",
    "related": [
      "lenguajes/c/punteros/retorno-puntero",
      "lenguajes/c/memoria-dinamica/free"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/propiedad/transferir-propiedad",
        "title": "Recibir, prestar y liberar un entero",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic int *crear(int valor) {\n    int *dato = malloc(sizeof *dato);\n    if (dato) {\n        *dato = valor;\n    }\n    return dato;\n}\n\nstatic void mostrar(const int *prestado) {\n    printf(\"Valor: %d\\n\", *prestado);\n}\n\nint main(void) {\n    int *dueno = crear(101);\n    if (!dueno) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    mostrar(dueno);\n    free(dueno);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "crear devuelve la propiedad a main y mostrar recibe un préstamo de solo lectura.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Valor: 101\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Valor: 101\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/fallo-reserva",
    "remember": "Comprueba `cantidad <= SIZE_MAX / tamaño` con tamaño positivo y valida después el retorno de la reserva.",
    "related": [
      "lenguajes/c/memoria-dinamica/malloc",
      "lenguajes/c/memoria-dinamica/realloc"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/fallo-reserva/rechazar-desbordamiento",
        "title": "Detectar un tamaño excesivo antes de reservar",
        "language": "c",
        "code": "#include <stdint.h>\n#include <stdio.h>\n\nstatic int bytes_necesarios(size_t cantidad, size_t tamano, size_t *bytes) {\n    if (!tamano || cantidad > SIZE_MAX / tamano) {\n        return 0;\n    }\n    *bytes = cantidad * tamano;\n    return 1;\n}\n\nint main(void) {\n    size_t bytes;\n    if (bytes_necesarios(3, 2, &bytes)) {\n        printf(\"Válido: %zu\\n\", bytes);\n    }\n    if (!bytes_necesarios(SIZE_MAX, 2, &bytes)) {\n        puts(\"Tamaño rechazado\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La segunda llamada usa un tamaño que desbordaría sin el control.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Válido: 6\nTamaño rechazado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Válido: 6\nTamaño rechazado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/arrays-dinamicos",
    "remember": "Mantén la longitud y la capacidad separadas. Si copias una cadena C completa con `memcpy`, incluye su terminador.",
    "related": [
      "lenguajes/c/cadenas/terminador-capacidad",
      "lenguajes/c/cadenas/memcpy"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/arrays-dinamicos/copiar-texto-dinamico",
        "title": "Copiar el texto de un argumento",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(int argc, char **argv) {\n    if (argc != 2) {\n        fputs(\"Falta un texto\\n\", stderr);\n        return 1;\n    }\n    size_t bytes = strlen(argv[1]) + 1;\n    char *copia = malloc(bytes);\n    if (!copia) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    memcpy(copia, argv[1], bytes);\n    printf(\"[%s] %zu bytes\\n\", copia, bytes);\n    free(copia);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa 'dos cajas'",
        "instructions": "La copia mantiene los espacios y funciona con un argumento vacío.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[dos cajas] 10 bytes\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "dos cajas"
        ],
        "textOutput": "[dos cajas] 10 bytes\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/matrices-dinamicas",
    "remember": "Valida el producto antes de usarlo para reservar. Comprueba ambos índices antes de acceder y libera el bloque una vez.",
    "related": [
      "lenguajes/c/arrays/multidimensionales",
      "lenguajes/c/memoria-dinamica/fallo-reserva"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/matrices-dinamicas/sumar-matriz-contigua",
        "title": "Recorrer una matriz contigua por filas",
        "language": "c",
        "code": "#include <stdint.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nstatic int mostrar(size_t filas, size_t columnas) {\n    if (!columnas || !filas || filas > SIZE_MAX / sizeof(int) / columnas) {\n        fputs(\"Dimensiones inválidas\\n\", stderr);\n        return 1;\n    }\n    size_t cantidad = filas * columnas;\n    int *datos = calloc(cantidad, sizeof *datos);\n    if (!datos) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    for (size_t i = 0; i < cantidad; ++i) {\n        datos[i] = (int)(i % 10) + 1;\n    }\n    for (size_t fila = 0; fila < filas; ++fila) {\n        unsigned long long suma = 0;\n        for (size_t columna = 0; columna < columnas; ++columna) {\n            suma += (unsigned int)datos[fila * columnas + columna];\n        }\n        printf(\"Fila %zu: %llu\\n\", fila, suma);\n    }\n    free(datos);\n    return 0;\n}\n\nint main(void) {\n    return mostrar(2, 3);\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La memoria contiene primero las tres celdas de la primera fila y luego las de la segunda.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Fila 0: 6\nFila 1: 15\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Fila 0: 6\nFila 1: 15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/memoria-dinamica/errores-memoria",
    "remember": "Organiza una sola ruta de limpieza y comprueba el ejemplo con sanitizadores cuando el compilador los ofrezca.",
    "related": [
      "lenguajes/c/memoria-dinamica/free",
      "lenguajes/c/punteros/validez-puntero"
    ],
    "examples": [
      {
        "id": "c/memoria-dinamica/errores-memoria/limpiar-tras-validar",
        "title": "Liberar el bloque también cuando se rechaza un valor",
        "language": "c",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nstatic int procesar(int valor) {\n    int *dato = malloc(sizeof *dato);\n    if (!dato) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    int estado = 0;\n    if (valor < 0) {\n        fputs(\"Valor inválido\\n\", stderr);\n        estado = 1;\n    } else {\n        *dato = valor;\n        printf(\"%d\\n\", *dato);\n    }\n    free(dato);\n    return estado;\n}\n\nint main(int argc, char **argv) {\n    return procesar(argc == 2 && strcmp(argv[1], \"error\") == 0 ? -1 : 12);\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Prueba el argumento error para activar la ruta de limpieza tras el rechazo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
  }
];
