// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/estructuras-datos/definicion",
    "remember": "Define qué condición debe mantenerse tras cada operación, por ejemplo que la cantidad de elementos nunca supere la capacidad.",
    "related": [
      "lenguajes/c/algoritmos/definicion",
      "lenguajes/c/estructuras-datos/vector-dinamico"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/definicion/recorrer-buffer-ocupado",
        "title": "Leer los datos ocupados de un buffer",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstruct Buffer {\n    int datos[4];\n    size_t longitud;\n};\n\nint main(void) {\n    const struct Buffer buffer = {{0, 7}, 2};\n    const size_t capacidad = sizeof buffer.datos / sizeof buffer.datos[0];\n    printf(\"Ocupación: %zu/%zu\\n\", buffer.longitud, capacidad);\n    printf(\"Valores:\");\n    for (size_t i = 0; i < buffer.longitud; ++i) {\n        printf(\" %d\", buffer.datos[i]);\n    }\n    putchar('\\n');\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa longitud y capacidad para recorrer solo los valores guardados, incluso si uno de ellos es cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ocupación: 2/4\nValores: 0 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Ocupación: 2/4\nValores: 0 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/vector-dinamico",
    "remember": "Crecer geométricamente da inserciones al final de coste amortizado O(1). Una reserva nueva puede invalidar punteros a los elementos.",
    "related": [
      "lenguajes/c/memoria-dinamica/realloc",
      "lenguajes/c/estructuras-datos/definicion"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/vector-dinamico/ampliar-vector",
        "title": "Ampliar un vector al insertar",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdint.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nstruct Vector {\n    int *datos;\n    size_t longitud;\n    size_t capacidad;\n};\n\nstatic bool anexar(struct Vector *vector, int valor) {\n    if (vector->longitud == vector->capacidad) {\n        const size_t maximo = SIZE_MAX / sizeof *vector->datos;\n        if (vector->capacidad > maximo / 2) {\n            return false;\n        }\n        const size_t nueva = vector->capacidad == 0 ? 1 : vector->capacidad * 2;\n        int *ampliado = realloc(vector->datos, nueva * sizeof *ampliado);\n        if (ampliado == NULL) {\n            return false;\n        }\n        vector->datos = ampliado;\n        vector->capacidad = nueva;\n    }\n    vector->datos[vector->longitud++] = valor;\n    return true;\n}\n\nint main(void) {\n    struct Vector vector = {0};\n    if (!anexar(&vector, 2) || !anexar(&vector, 4) || !anexar(&vector, 9)) {\n        free(vector.datos);\n        return 1;\n    }\n    printf(\"Longitud=%zu capacidad=%zu último=%d\\n\",\n           vector.longitud, vector.capacidad, vector.datos[vector.longitud - 1]);\n    free(vector.datos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Parte de un vector vacío, añade tres valores y comprueba la capacidad después de crecer.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Longitud=3 capacidad=4 último=9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Longitud=3 capacidad=4 último=9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/lista-simple",
    "remember": "Para quitar la cabeza, guarda el siguiente antes de liberar el nodo. Al destruir la lista, deja la cabeza en NULL.",
    "related": [
      "lenguajes/c/estructuras-datos/lista-doble",
      "lenguajes/c/memoria-dinamica/propiedad"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/lista-simple/insertar-y-liberar-nodos",
        "title": "Insertar, extraer y liberar nodos",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nstruct Nodo {\n    int valor;\n    struct Nodo *siguiente;\n};\n\nstatic bool insertar(struct Nodo **cabeza, int valor) {\n    struct Nodo *nodo = malloc(sizeof *nodo);\n    if (nodo == NULL) {\n        return false;\n    }\n    *nodo = (struct Nodo){valor, *cabeza};\n    *cabeza = nodo;\n    return true;\n}\n\nstatic bool extraer(struct Nodo **cabeza, int *valor) {\n    struct Nodo *nodo = *cabeza;\n    if (nodo == NULL) {\n        return false;\n    }\n    *valor = nodo->valor;\n    *cabeza = nodo->siguiente;\n    free(nodo);\n    return true;\n}\n\nstatic void vaciar(struct Nodo **cabeza) {\n    int descartado;\n    while (extraer(cabeza, &descartado)) {\n    }\n}\n\nint main(void) {\n    struct Nodo *cabeza = NULL;\n    int valor;\n    if (!insertar(&cabeza, 4) || !insertar(&cabeza, 9) || !extraer(&cabeza, &valor)) {\n        vaciar(&cabeza);\n        return 1;\n    }\n    printf(\"Extraído: %d\\n\", valor);\n    vaciar(&cabeza);\n    puts(extraer(&cabeza, &valor) ? \"Quedan nodos\" : \"Lista vacía\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Inserta dos nodos al inicio, extrae el primero, libera el restante y comprueba que la lista queda vacía.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Extraído: 9\nLista vacía\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Extraído: 9\nLista vacía\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/lista-doble",
    "remember": "Al quitar un nodo, actualiza a los dos vecinos y, si corresponde, los extremos de la lista. Desenlazar un nodo y liberar su espacio son operaciones distintas.",
    "related": [
      "lenguajes/c/estructuras-datos/lista-simple",
      "lenguajes/c/estructuras-datos/cola"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/lista-doble/desenlazar-nodo",
        "title": "Desenlazar el nodo intermedio",
        "language": "c",
        "code": "#include <assert.h>\n#include <stdio.h>\n\nstruct Nodo {\n    int valor;\n    struct Nodo *anterior;\n    struct Nodo *siguiente;\n};\n\nstruct Lista {\n    struct Nodo *primero;\n    struct Nodo *ultimo;\n};\n\nstatic void quitar(struct Lista *lista, struct Nodo *nodo) {\n    if (nodo->anterior != NULL) {\n        nodo->anterior->siguiente = nodo->siguiente;\n    } else {\n        lista->primero = nodo->siguiente;\n    }\n    if (nodo->siguiente != NULL) {\n        nodo->siguiente->anterior = nodo->anterior;\n    } else {\n        lista->ultimo = nodo->anterior;\n    }\n    nodo->anterior = NULL;\n    nodo->siguiente = NULL;\n}\n\nint main(void) {\n    struct Nodo a = {.valor = 4};\n    struct Nodo b = {.valor = 6, .anterior = &a};\n    struct Nodo c = {.valor = 9, .anterior = &b};\n    a.siguiente = &b;\n    b.siguiente = &c;\n    struct Lista lista = {&a, &c};\n    quitar(&lista, &b);\n    printf(\"Ida: %d %d\\n\", lista.primero->valor, lista.primero->siguiente->valor);\n    printf(\"Vuelta: %d %d\\n\", lista.ultimo->valor, lista.ultimo->anterior->valor);\n    quitar(&lista, &a);\n    quitar(&lista, &c);\n    assert(lista.primero == NULL && lista.ultimo == NULL);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Quita el nodo central, recorre en ambos sentidos y comprueba que quitar el último limpia ambos extremos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ida: 4 9\nVuelta: 9 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Ida: 4 9\nVuelta: 9 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/pila",
    "remember": "Con un array acotado, verifica la capacidad antes de añadir y comprueba la longitud antes de retirar.",
    "related": [
      "lenguajes/c/estructuras-datos/cola",
      "lenguajes/c/funciones/pila-llamadas"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/pila/extraer-lifo",
        "title": "Retirar del tope de una pila",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdio.h>\n\nenum {CAPACIDAD = 2};\n\nstruct Pila {\n    int datos[CAPACIDAD];\n    size_t usados;\n};\n\nstatic bool insertar(struct Pila *pila, int valor) {\n    if (pila->usados == CAPACIDAD) {\n        return false;\n    }\n    pila->datos[pila->usados++] = valor;\n    return true;\n}\n\nstatic bool extraer(struct Pila *pila, int *valor) {\n    if (pila->usados == 0) {\n        return false;\n    }\n    *valor = pila->datos[--pila->usados];\n    return true;\n}\n\nint main(void) {\n    struct Pila pila = {0};\n    int primero;\n    int segundo;\n    if (!insertar(&pila, 4) || !insertar(&pila, 7) || insertar(&pila, 9)\n        || !extraer(&pila, &primero) || !extraer(&pila, &segundo)) {\n        return 1;\n    }\n    printf(\"LIFO: %d %d\\n\", primero, segundo);\n    puts(extraer(&pila, &primero) ? \"Quedan valores\" : \"Pila vacía\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Llena una pila de dos elementos, rechaza un tercero y comprueba el orden de extracción y el vacío.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "LIFO: 7 4\nPila vacía\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "LIFO: 7 4\nPila vacía\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/cola",
    "remember": "Registra el índice del frente y el número de elementos. El índice de inserción se calcula módulo la capacidad.",
    "related": [
      "lenguajes/c/estructuras-datos/pila",
      "lenguajes/c/estructuras-datos/definicion"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/cola/extraer-fifo",
        "title": "Reusar el inicio de una cola circular",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdio.h>\n\nenum {CAPACIDAD = 3};\n\nstruct Cola {\n    int datos[CAPACIDAD];\n    size_t frente;\n    size_t usados;\n};\n\nstatic bool encolar(struct Cola *cola, int valor) {\n    if (cola->usados == CAPACIDAD) {\n        return false;\n    }\n    const size_t final = (cola->frente + cola->usados) % CAPACIDAD;\n    cola->datos[final] = valor;\n    ++cola->usados;\n    return true;\n}\n\nstatic bool desencolar(struct Cola *cola, int *valor) {\n    if (cola->usados == 0) {\n        return false;\n    }\n    *valor = cola->datos[cola->frente];\n    cola->frente = (cola->frente + 1) % CAPACIDAD;\n    --cola->usados;\n    return true;\n}\n\nint main(void) {\n    struct Cola cola = {0};\n    int primero;\n    int segundo;\n    int tercero;\n    int cuarto;\n    if (!encolar(&cola, 4) || !encolar(&cola, 7) || !encolar(&cola, 9)\n        || encolar(&cola, 12) || !desencolar(&cola, &primero) || !encolar(&cola, 12)\n        || !desencolar(&cola, &segundo) || !desencolar(&cola, &tercero)\n        || !desencolar(&cola, &cuarto)) {\n        return 1;\n    }\n    printf(\"FIFO: %d %d %d %d\\n\", primero, segundo, tercero, cuarto);\n    puts(desencolar(&cola, &primero) ? \"Quedan valores\" : \"Cola vacía\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Llena una cola de tres posiciones, saca un valor y vuelve a insertar para comprobar el giro del índice.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "FIFO: 4 7 9 12\nCola vacía\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "FIFO: 4 7 9 12\nCola vacía\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/arbol-binario",
    "remember": "Preorden visita la raíz antes que sus hijos. Inorden la visita entre ambos. Postorden la visita al final y permite liberar primero a los hijos.",
    "related": [
      "lenguajes/c/estructuras-datos/arbol-busqueda",
      "lenguajes/c/funciones/recursion"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/arbol-binario/recorrer-arbol",
        "title": "Visitar los mismos nodos en tres órdenes",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Nodo {\n    int valor;\n    const struct Nodo *izquierda;\n    const struct Nodo *derecha;\n};\n\nenum Orden {PREORDEN, INORDEN, POSTORDEN};\n\nstatic void recorrer(const struct Nodo *nodo, enum Orden orden) {\n    if (nodo == NULL) {\n        return;\n    }\n    if (orden == PREORDEN) {\n        printf(\" %d\", nodo->valor);\n    }\n    recorrer(nodo->izquierda, orden);\n    if (orden == INORDEN) {\n        printf(\" %d\", nodo->valor);\n    }\n    recorrer(nodo->derecha, orden);\n    if (orden == POSTORDEN) {\n        printf(\" %d\", nodo->valor);\n    }\n}\n\nint main(void) {\n    const struct Nodo izquierda = {2, NULL, NULL};\n    const struct Nodo derecha = {7, NULL, NULL};\n    const struct Nodo raiz = {4, &izquierda, &derecha};\n    recorrer(NULL, INORDEN);\n    printf(\"Preorden:\");\n    recorrer(&raiz, PREORDEN);\n    printf(\"\\nInorden:\");\n    recorrer(&raiz, INORDEN);\n    printf(\"\\nPostorden:\");\n    recorrer(&raiz, POSTORDEN);\n    putchar('\\n');\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compara preorden, inorden y postorden en el mismo árbol y comprueba que el vacío no imprime nodos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Preorden: 4 2 7\nInorden: 2 4 7\nPostorden: 2 7 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Preorden: 4 2 7\nInorden: 2 4 7\nPostorden: 2 7 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/arbol-busqueda",
    "remember": "Encontrar o insertar una clave cuesta O(h), donde h es la altura. Sin equilibrio, una secuencia creciente puede producir una cadena de n nodos.",
    "related": [
      "lenguajes/c/estructuras-datos/arbol-binario",
      "lenguajes/c/algoritmos/busqueda-binaria"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/arbol-busqueda/buscar-y-liberar-arbol",
        "title": "Buscar claves y liberar el árbol",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nstruct Nodo {\n    int clave;\n    struct Nodo *izquierda;\n    struct Nodo *derecha;\n};\n\nstatic bool insertar(struct Nodo **enlace, int clave) {\n    while (*enlace != NULL) {\n        if (clave == (*enlace)->clave) {\n            return true;\n        }\n        enlace = clave < (*enlace)->clave ? &(*enlace)->izquierda : &(*enlace)->derecha;\n    }\n    struct Nodo *nuevo = malloc(sizeof *nuevo);\n    if (nuevo == NULL) {\n        return false;\n    }\n    *nuevo = (struct Nodo){clave, NULL, NULL};\n    *enlace = nuevo;\n    return true;\n}\n\nstatic bool contiene(const struct Nodo *nodo, int clave) {\n    while (nodo != NULL) {\n        if (clave == nodo->clave) {\n            return true;\n        }\n        nodo = clave < nodo->clave ? nodo->izquierda : nodo->derecha;\n    }\n    return false;\n}\n\nstatic void liberar(struct Nodo *nodo) {\n    if (nodo != NULL) {\n        liberar(nodo->izquierda);\n        liberar(nodo->derecha);\n        free(nodo);\n    }\n}\n\nint main(void) {\n    struct Nodo *raiz = NULL;\n    if (!insertar(&raiz, 4) || !insertar(&raiz, 2)\n        || !insertar(&raiz, 6) || !insertar(&raiz, 6)) {\n        liberar(raiz);\n        return 1;\n    }\n    if (raiz->derecha->izquierda != NULL || raiz->derecha->derecha != NULL) {\n        liberar(raiz);\n        return 1;\n    }\n    printf(\"6: %s\\n\", contiene(raiz, 6) ? \"presente\" : \"ausente\");\n    printf(\"3: %s\\n\", contiene(raiz, 3) ? \"presente\" : \"ausente\");\n    liberar(raiz);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Inserta cuatro claves, incluida una repetida, comprueba una búsqueda ausente y libera cada nodo en postorden.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6: presente\n3: ausente\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6: presente\n3: ausente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/tabla-hash",
    "remember": "El acceso esperado es O(1) con buena dispersión y suficiente espacio libre. Detén el sondeo tras examinar toda la capacidad. Esta versión no borra claves. Si añades borrado, usa marcas o reinserta los elementos afectados para conservar la cadena de búsqueda.",
    "related": [
      "lenguajes/c/estructuras-datos/mapas",
      "lenguajes/c/algoritmos/complejidad"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/tabla-hash/resolver-colisiones",
        "title": "Resolver colisiones y detectar una tabla llena",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdio.h>\n\nenum {CAPACIDAD = 5};\n\nstruct Entrada {\n    unsigned clave;\n    int valor;\n    bool ocupada;\n};\n\nstatic size_t posicion(const struct Entrada *tabla, unsigned clave) {\n    for (size_t paso = 0; paso < CAPACIDAD; ++paso) {\n        const size_t i = (clave % CAPACIDAD + paso) % CAPACIDAD;\n        if (!tabla[i].ocupada || tabla[i].clave == clave) {\n            return i;\n        }\n    }\n    return CAPACIDAD;\n}\n\nstatic bool guardar(struct Entrada *tabla, unsigned clave, int valor) {\n    const size_t i = posicion(tabla, clave);\n    if (i == CAPACIDAD) {\n        return false;\n    }\n    tabla[i] = (struct Entrada){clave, valor, true};\n    return true;\n}\n\nstatic bool buscar(const struct Entrada *tabla, unsigned clave, int *valor) {\n    const size_t i = posicion(tabla, clave);\n    if (i == CAPACIDAD || !tabla[i].ocupada) {\n        return false;\n    }\n    *valor = tabla[i].valor;\n    return true;\n}\n\nint main(void) {\n    struct Entrada tabla[CAPACIDAD] = {0};\n    int valor;\n    if (!guardar(tabla, 1, 4) || !guardar(tabla, 6, 7)\n        || !guardar(tabla, 11, 9) || !guardar(tabla, 6, 12)\n        || !buscar(tabla, 6, &valor)) {\n        return 1;\n    }\n    printf(\"6: %d\\n\", valor);\n    const bool ausente = !buscar(tabla, 16, &valor);\n    if (!guardar(tabla, 16, 2) || !guardar(tabla, 21, 3)) {\n        return 1;\n    }\n    printf(\"Ausente: %s\\n\", ausente ? \"sí\" : \"no\");\n    printf(\"Llena: %s\\n\", !guardar(tabla, 26, 5) ? \"sí\" : \"no\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Inserta claves que caen en la misma casilla inicial, actualiza una y comprueba una búsqueda ausente y una inserción sin espacio.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6: 12\nAusente: sí\nLlena: sí\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6: 12\nAusente: sí\nLlena: sí\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/conjuntos",
    "remember": "Si las claves son enteros de un rango pequeño, un array de contadores permite consultar presencia y frecuencia en tiempo constante.",
    "related": [
      "lenguajes/c/estructuras-datos/mapas",
      "lenguajes/c/estructuras-datos/agrupacion"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/conjuntos/contar-repeticiones",
        "title": "Distinguir presencia y frecuencia",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nenum {CLAVES = 4};\n\nint main(void) {\n    const unsigned datos[] = {2, 0, 2, 1, 2};\n    size_t frecuencia[CLAVES] = {0};\n    for (size_t i = 0; i < sizeof datos / sizeof datos[0]; ++i) {\n        const unsigned clave = datos[i];\n        if (clave >= CLAVES) {\n            return 1;\n        }\n        ++frecuencia[clave];\n    }\n    for (unsigned clave = 2; clave < CLAVES; ++clave) {\n        printf(\"%u: presente=%d frecuencia=%zu\\n\",\n               clave, frecuencia[clave] != 0, frecuencia[clave]);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cuenta las apariciones de cada clave en un rango de 0 a 3 y compara un valor repetido con uno ausente.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2: presente=1 frecuencia=3\n3: presente=0 frecuencia=0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2: presente=1 frecuencia=3\n3: presente=0 frecuencia=0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/mapas",
    "remember": "Fija la política de las claves repetidas. Este mapa usa el último valor y su multimapa conserva todas las apariciones.",
    "related": [
      "lenguajes/c/estructuras-datos/tabla-hash",
      "lenguajes/c/estructuras-datos/agrupacion"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/mapas/comparar-mapa-y-multimapa",
        "title": "Consultar el último valor y todos los asociados",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstruct Par {\n    unsigned clave;\n    int valor;\n};\n\nstatic const struct Par *buscar_ultimo(const struct Par *pares, size_t cantidad, unsigned clave) {\n    while (cantidad > 0) {\n        --cantidad;\n        if (pares[cantidad].clave == clave) {\n            return &pares[cantidad];\n        }\n    }\n    return NULL;\n}\n\nint main(void) {\n    const struct Par pares[] = {{1, 4}, {2, 7}, {1, 9}};\n    const struct Par *ultimo = buscar_ultimo(pares, 3, 1);\n    if (ultimo == NULL || buscar_ultimo(pares, 3, 3) != NULL) {\n        return 1;\n    }\n    printf(\"Mapa: %d\\nMultimapa:\", ultimo->valor);\n    for (size_t i = 0; i < 3; ++i) {\n        if (pares[i].clave == 1) {\n            printf(\" %d\", pares[i].valor);\n        }\n    }\n    putchar('\\n');\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Recorre tres pares y compara el último valor de la clave con todos sus valores, en orden de inserción.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Mapa: 9\nMultimapa: 4 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Mapa: 9\nMultimapa: 4 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/iteradores-acumuladores",
    "remember": "Separa el fin del recorrido del valor devuelto. Así puedes procesar ceros y negativos sin confundirlos con un marcador de fin.",
    "related": [
      "lenguajes/c/estructuras-datos/agrupacion",
      "lenguajes/c/arrays/indices-recorrido"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/iteradores-acumuladores/recorrer-y-acumular",
        "title": "Acumular valores sin usar sentinelas",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdio.h>\n\nstruct Iterador {\n    const int *datos;\n    size_t cantidad;\n    size_t cursor;\n};\n\nstatic bool siguiente(struct Iterador *iterador, int *valor) {\n    if (iterador->cursor == iterador->cantidad) {\n        return false;\n    }\n    *valor = iterador->datos[iterador->cursor++];\n    return true;\n}\n\nint main(void) {\n    const int datos[] = {0, 4, -1};\n    struct Iterador iterador = {datos, 3, 0};\n    int total = 0;\n    int actual;\n    while (siguiente(&iterador, &actual)) {\n        total += actual;\n    }\n    printf(\"Elementos: %zu\\nTotal: %d\\n\", iterador.cursor, total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Visita tres valores con un cursor explícito y comprueba que el cero cuenta como un elemento.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Elementos: 3\nTotal: 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Elementos: 3\nTotal: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/agrupacion",
    "remember": "Un grupo que acumula cero puede contener filas. Lleva un contador independiente para distinguirlo de un grupo vacío.",
    "related": [
      "lenguajes/c/estructuras-datos/iteradores-acumuladores",
      "lenguajes/c/tipos-agregados/arrays-struct"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/agrupacion/sumar-por-categoria",
        "title": "Sumar unidades por categoría",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nenum Categoria {A, B, C, CATEGORIAS};\n\nstruct Movimiento {\n    enum Categoria categoria;\n    int unidades;\n};\n\nstruct Resumen {\n    size_t filas;\n    int unidades;\n};\n\nint main(void) {\n    const struct Movimiento datos[] = {{A, 3}, {B, 5}, {A, -3}, {B, 3}};\n    const char *const nombres[] = {\"A\", \"B\", \"C\"};\n    struct Resumen grupos[CATEGORIAS] = {0};\n    for (size_t i = 0; i < sizeof datos / sizeof datos[0]; ++i) {\n        struct Resumen *grupo = &grupos[datos[i].categoria];\n        ++grupo->filas;\n        grupo->unidades += datos[i].unidades;\n    }\n    for (size_t i = 0; i < CATEGORIAS; ++i) {\n        printf(\"%s: %zu filas, %d unidades\\n\", nombres[i], grupos[i].filas, grupos[i].unidades);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Agrupa cuatro movimientos y distingue una suma de cero de una categoría sin filas.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "A: 2 filas, 0 unidades\nB: 2 filas, 8 unidades\nC: 0 filas, 0 unidades\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "A: 2 filas, 0 unidades\nB: 2 filas, 8 unidades\nC: 0 filas, 0 unidades\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/estructuras-datos/tipos-genericos",
    "remember": "Para avanzar por bytes, convierte la dirección a unsigned char *. El callback interpreta el elemento con el tipo que corresponde al array original.",
    "related": [
      "lenguajes/c/punteros/void-pointer",
      "lenguajes/c/punteros/punteros-funciones"
    ],
    "examples": [
      {
        "id": "c/estructuras-datos/tipos-genericos/recorrer-con-callback",
        "title": "Contar con un predicado genérico",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdio.h>\n\ntypedef bool (*Predicado)(const void *elemento);\n\nstatic size_t contar(const void *array, size_t cantidad, size_t ancho, Predicado cumple) {\n    const unsigned char *bytes = array;\n    size_t total = 0;\n    for (size_t i = 0; i < cantidad; ++i) {\n        if (cumple(bytes + i * ancho)) {\n            ++total;\n        }\n    }\n    return total;\n}\n\nstruct Pedido {\n    unsigned id;\n    int saldo;\n};\n\nstatic bool positivo(const void *elemento) {\n    const int *valor = elemento;\n    return *valor > 0;\n}\n\nstatic bool con_saldo(const void *elemento) {\n    const struct Pedido *pedido = elemento;\n    return pedido->saldo != 0;\n}\n\nint main(void) {\n    const int enteros[] = {-1, 7, 0, 3};\n    const struct Pedido pedidos[] = {{103, 0}, {101, 8}};\n    printf(\"Enteros positivos: %zu\\n\", contar(enteros, 4, sizeof enteros[0], positivo));\n    printf(\"Pedidos con saldo: %zu\\n\", contar(pedidos, 2, sizeof pedidos[0], con_saldo));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Pasa un array de enteros y otro de registros a la misma función, cada uno con su tamaño y su predicado.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Enteros positivos: 2\nPedidos con saldo: 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Enteros positivos: 2\nPedidos con saldo: 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
