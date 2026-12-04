// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/algoritmos/definicion",
    "remember": "Fija el resultado para una entrada vacía antes de implementar el recorrido.",
    "related": [
      "lenguajes/c/algoritmos/busqueda-lineal",
      "lenguajes/c/algoritmos/complejidad"
    ],
    "examples": [
      {
        "id": "c/algoritmos/definicion/contar-cantidades-positivas",
        "title": "Contar cantidades positivas",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstatic size_t contar_positivas(const int *datos, size_t cantidad) {\n    size_t total = 0;\n    for (size_t i = 0; i < cantidad; ++i) {\n        if (datos[i] > 0) {\n            ++total;\n        }\n    }\n    return total;\n}\n\nint main(void) {\n    const int cantidades[] = {4, 0, 7, -1};\n    printf(\"Positivas: %zu\\n\", contar_positivas(cantidades, 4));\n    printf(\"Vacío: %zu\\n\", contar_positivas(NULL, 0));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cuenta las cantidades positivas sin cambiar los datos y prueba el caso vacío.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Positivas: 2\nVacío: 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Positivas: 2\nVacío: 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/busqueda-lineal",
    "remember": "En este contrato la función devuelve la longitud si no encuentra el valor. Comprueba el resultado antes de usarlo como índice.",
    "related": [
      "lenguajes/c/algoritmos/busqueda-binaria",
      "lenguajes/c/arrays/indices-recorrido"
    ],
    "examples": [
      {
        "id": "c/algoritmos/busqueda-lineal/buscar-primera-coincidencia",
        "title": "Buscar la primera coincidencia",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n#include <string.h>\n\nstatic size_t buscar(const int *datos, size_t cantidad, int objetivo) {\n    size_t i = 0;\n    while (i < cantidad && datos[i] != objetivo) {\n        ++i;\n    }\n    return i;\n}\n\nint main(int argc, char **argv) {\n    const int datos[] = {8, 3, 8, 5};\n    const size_t cantidad = argc > 1 && strcmp(argv[1], \"vacio\") == 0 ? 0 : 4;\n    const int objetivo = argc > 1 && strcmp(argv[1], \"ausente\") == 0 ? 6 : 8;\n    const size_t indice = buscar(datos, cantidad, objetivo);\n\n    if (indice == cantidad) {\n        puts(\"Sin coincidencias\");\n    } else {\n        printf(\"Índice: %zu\\n\", indice);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa buscar",
        "instructions": "Busca el primer 8 de un array con repetidos. Prueba también una búsqueda ausente y una entrada vacía. Usa `ausente` o `vacio` como argumento para cambiar de caso.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Índice: 0\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "buscar"
        ],
        "textOutput": "Índice: 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/busqueda-binaria",
    "remember": "Usa un intervalo semiabierto [inicio, fin). El límite inferior es la primera posición cuyo valor es mayor o igual al objetivo. Puede ser el final.",
    "related": [
      "lenguajes/c/algoritmos/busqueda-lineal",
      "lenguajes/c/biblioteca-estandar/bsearch"
    ],
    "examples": [
      {
        "id": "c/algoritmos/busqueda-binaria/buscar-primer-duplicado",
        "title": "Buscar el primer duplicado",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n#include <string.h>\n\nstatic size_t limite_inferior(const int *datos, size_t cantidad, int objetivo) {\n    size_t inicio = 0;\n    size_t fin = cantidad;\n    while (inicio < fin) {\n        const size_t medio = inicio + (fin - inicio) / 2;\n        if (datos[medio] < objetivo) {\n            inicio = medio + 1;\n        } else {\n            fin = medio;\n        }\n    }\n    return inicio;\n}\n\nint main(int argc, char **argv) {\n    const int datos[] = {2, 4, 4, 9, 12};\n    const size_t cantidad = argc > 1 && strcmp(argv[1], \"vacio\") == 0 ? 0 : 5;\n    const int objetivo = argc > 1 && strcmp(argv[1], \"ausente\") == 0 ? 7 : 4;\n    const size_t indice = limite_inferior(datos, cantidad, objetivo);\n\n    if (indice < cantidad && datos[indice] == objetivo) {\n        printf(\"Índice: %zu\\n\", indice);\n    } else {\n        puts(\"Sin coincidencias\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa buscar",
        "instructions": "Acota la búsqueda hasta el primer 4, aunque haya dos. Comprueba una búsqueda ausente y el intervalo vacío. Usa `ausente` o `vacio` como argumento para cambiar de caso.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Índice: 1\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "buscar"
        ],
        "textOutput": "Índice: 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/seleccion",
    "remember": "Hace O(n²) comparaciones incluso si los datos ya están ordenados. El intercambio puede cambiar el orden relativo de elementos iguales.",
    "related": [
      "lenguajes/c/algoritmos/insercion",
      "lenguajes/c/algoritmos/complejidad"
    ],
    "examples": [
      {
        "id": "c/algoritmos/seleccion/colocar-minimos",
        "title": "Colocar un mínimo por pasada",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstatic void ordenar(int *datos, size_t cantidad) {\n    for (size_t i = 0; i < cantidad; ++i) {\n        size_t minimo = i;\n        for (size_t j = i + 1; j < cantidad; ++j) {\n            if (datos[j] < datos[minimo]) {\n                minimo = j;\n            }\n        }\n        const int temporal = datos[i];\n        datos[i] = datos[minimo];\n        datos[minimo] = temporal;\n    }\n}\n\nint main(void) {\n    int cantidades[] = {5, 1, 3};\n    ordenar(NULL, 0);\n    ordenar(cantidades, 3);\n    printf(\"%d %d %d\\n\", cantidades[0], cantidades[1], cantidades[2]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ordena tres cantidades y comprueba que la función admite un array vacío.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 3 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 3 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/insercion",
    "remember": "Si solo desplazas claves mayores, los elementos de igual clave conservan su orden relativo. El peor caso es O(n²).",
    "related": [
      "lenguajes/c/algoritmos/seleccion",
      "lenguajes/c/algoritmos/mergesort"
    ],
    "examples": [
      {
        "id": "c/algoritmos/insercion/insertar-sin-romper-empates",
        "title": "Conservar el orden de los empates",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstruct Registro {\n    const char *nombre;\n    int unidades;\n};\n\nstatic void ordenar(struct Registro *datos, size_t cantidad) {\n    for (size_t i = 1; i < cantidad; ++i) {\n        const struct Registro actual = datos[i];\n        size_t j = i;\n        while (j > 0 && datos[j - 1].unidades > actual.unidades) {\n            datos[j] = datos[j - 1];\n            --j;\n        }\n        datos[j] = actual;\n    }\n}\n\nint main(void) {\n    struct Registro datos[] = {{\"Ana\", 2}, {\"Leo\", 2}, {\"Sol\", 1}};\n    ordenar(datos, 3);\n    for (size_t i = 0; i < 3; ++i) {\n        printf(\"%s: %d\\n\", datos[i].nombre, datos[i].unidades);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ordena registros por unidades y comprueba que Ana se mantiene antes de Leo en el empate.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sol: 1\nAna: 2\nLeo: 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Sol: 1\nAna: 2\nLeo: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/burbuja",
    "remember": "Una pasada completa sin intercambios prueba que el array ya está en orden. Así, el mejor caso de esta variante es O(n).",
    "related": [
      "lenguajes/c/algoritmos/seleccion",
      "lenguajes/c/algoritmos/insercion"
    ],
    "examples": [
      {
        "id": "c/algoritmos/burbuja/contar-pasadas",
        "title": "Detenerse cuando ya está ordenado",
        "language": "c",
        "code": "#include <stdbool.h>\n#include <stddef.h>\n#include <stdio.h>\n\nstatic size_t ordenar(int *datos, size_t cantidad) {\n    size_t pasadas = 0;\n    for (size_t fin = cantidad; fin > 1; --fin) {\n        bool cambio = false;\n        for (size_t i = 1; i < fin; ++i) {\n            if (datos[i - 1] > datos[i]) {\n                const int anterior = datos[i - 1];\n                datos[i - 1] = datos[i];\n                datos[i] = anterior;\n                cambio = true;\n            }\n        }\n        ++pasadas;\n        if (!cambio) {\n            break;\n        }\n    }\n    return pasadas;\n}\n\nint main(void) {\n    int ordenado[] = {1, 2, 3};\n    int invertido[] = {3, 2, 1};\n    printf(\"Ordenado: %zu\\n\", ordenar(ordenado, 3));\n    printf(\"Invertido: %zu\\n\", ordenar(invertido, 3));\n    printf(\"Resultado: %d %d %d\\n\", invertido[0], invertido[1], invertido[2]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cuenta cuántas pasadas necesita un array ordenado y uno invertido de tres elementos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ordenado: 1\nInvertido: 2\nResultado: 1 2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Ordenado: 1\nInvertido: 2\nResultado: 1 2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/mergesort",
    "remember": "El caso base tiene cero o un elemento. El tiempo es O(n log n). Esta versión usa un búfer auxiliar de longitud n y toma el lado izquierdo en los empates.",
    "related": [
      "lenguajes/c/algoritmos/insercion",
      "lenguajes/c/algoritmos/quicksort"
    ],
    "examples": [
      {
        "id": "c/algoritmos/mergesort/mezclar-mitades",
        "title": "Mezclar mitades ordenadas",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstatic void ordenar(int *datos, int *aux, size_t inicio, size_t fin) {\n    if (fin - inicio < 2) {\n        return;\n    }\n    const size_t medio = inicio + (fin - inicio) / 2;\n    ordenar(datos, aux, inicio, medio);\n    ordenar(datos, aux, medio, fin);\n\n    size_t izquierda = inicio;\n    size_t derecha = medio;\n    for (size_t i = inicio; i < fin; ++i) {\n        if (derecha == fin || (izquierda < medio && datos[izquierda] <= datos[derecha])) {\n            aux[i] = datos[izquierda++];\n        } else {\n            aux[i] = datos[derecha++];\n        }\n    }\n    for (size_t i = inicio; i < fin; ++i) {\n        datos[i] = aux[i];\n    }\n}\n\nint main(void) {\n    int datos[] = {5, 2, 5, -1, 3};\n    int auxiliar[5];\n    ordenar(NULL, NULL, 0, 0);\n    ordenar(datos, auxiliar, 0, 5);\n    for (size_t i = 0; i < 5; ++i) {\n        printf(\"%s%d\", i == 0 ? \"\" : \" \", datos[i]);\n    }\n    putchar('\\n');\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ordena cinco cantidades con un negativo y un repetido. Comprueba también un tramo vacío.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-1 2 3 5 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-1 2 3 5 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/quicksort",
    "remember": "Con particiones equilibradas, el tiempo es O(n log n). Una mala elección repetida del pivote puede costar O(n²). El tramo de iguales queda fuera de la recursión.",
    "related": [
      "lenguajes/c/algoritmos/mergesort",
      "lenguajes/c/biblioteca-estandar/qsort"
    ],
    "examples": [
      {
        "id": "c/algoritmos/quicksort/particionar-y-ordenar",
        "title": "Particionar alrededor del pivote",
        "language": "c",
        "code": "#include <assert.h>\n#include <stddef.h>\n#include <stdio.h>\n\nstatic void intercambiar(int *a, int *b) {\n    const int temporal = *a;\n    *a = *b;\n    *b = temporal;\n}\n\nstatic void ordenar(int *datos, size_t inicio, size_t fin) {\n    if (fin - inicio < 2) {\n        return;\n    }\n    const int pivote = datos[inicio + (fin - inicio) / 2];\n    size_t menores = inicio;\n    size_t cursor = inicio;\n    size_t mayores = fin;\n    while (cursor < mayores) {\n        if (datos[cursor] < pivote) {\n            intercambiar(&datos[cursor], &datos[menores]);\n            ++menores;\n            ++cursor;\n        } else if (datos[cursor] > pivote) {\n            --mayores;\n            intercambiar(&datos[cursor], &datos[mayores]);\n        } else {\n            ++cursor;\n        }\n    }\n    ordenar(datos, inicio, menores);\n    ordenar(datos, mayores, fin);\n}\n\nint main(void) {\n    int datos[] = {3, 8, 3, 0, -2, 3};\n    int iguales[] = {7, 7, 7};\n    ordenar(NULL, 0, 0);\n    ordenar(iguales, 0, 3);\n    assert(iguales[0] == 7 && iguales[1] == 7 && iguales[2] == 7);\n    ordenar(datos, 0, 6);\n    for (size_t i = 0; i < 6; ++i) {\n        printf(\"%s%d\", i == 0 ? \"\" : \" \", datos[i]);\n    }\n    putchar('\\n');\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ordena un array con tres copias del pivote y comprueba los tramos vacío y totalmente repetido.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-2 0 3 3 3 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "-2 0 3 3 3 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/complejidad",
    "remember": "Una medición de tiempo depende también del equipo. Un contador de comparaciones deja visible cuánto trabajo hizo el algoritmo para un caso concreto.",
    "related": [
      "lenguajes/c/algoritmos/definicion",
      "lenguajes/c/depuracion/pruebas-assert"
    ],
    "examples": [
      {
        "id": "c/algoritmos/complejidad/comparar-crecimiento",
        "title": "Medir comparaciones en una búsqueda ausente",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstatic size_t pasos_lineales(const int *datos, size_t n, int objetivo) {\n    size_t pasos = 0;\n    while (pasos < n) {\n        if (datos[pasos++] >= objetivo) {\n            break;\n        }\n    }\n    return pasos;\n}\n\nstatic size_t pasos_binarios(const int *datos, size_t n, int objetivo) {\n    size_t inicio = 0;\n    size_t fin = n;\n    size_t pasos = 0;\n    while (inicio < fin) {\n        const size_t medio = inicio + (fin - inicio) / 2;\n        ++pasos;\n        if (datos[medio] < objetivo) {\n            inicio = medio + 1;\n        } else {\n            fin = medio;\n        }\n    }\n    return pasos;\n}\n\nint main(void) {\n    const int datos[] = {1, 2, 3, 4, 5, 6, 7, 8};\n    for (size_t n = 4; n <= 8; n *= 2) {\n        printf(\"%zu: lineal=%zu binaria=%zu\\n\",\n               n, pasos_lineales(datos, n, 9), pasos_binarios(datos, n, 9));\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Compara búsqueda lineal y binaria con un objetivo por encima del máximo para 4 y 8 elementos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4: lineal=4 binaria=2\n8: lineal=8 binaria=3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4: lineal=4 binaria=2\n8: lineal=8 binaria=3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/algoritmos/operaciones-matrices",
    "remember": "Suma celda a celda. Al trasponer, intercambia los índices de fila y columna. Para multiplicar, combina una fila de la primera matriz con una columna de la segunda.",
    "related": [
      "lenguajes/c/arrays/multidimensionales",
      "lenguajes/c/memoria-dinamica/matrices-dinamicas"
    ],
    "examples": [
      {
        "id": "c/algoritmos/operaciones-matrices/multiplicar-fila-y-matriz",
        "title": "Multiplicar una fila por una matriz",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nenum {FILAS = 1, INTERIOR = 3, COLUMNAS = 2};\n\nstatic void multiplicar(const int a[FILAS][INTERIOR],\n                         const int b[INTERIOR][COLUMNAS],\n                         int resultado[FILAS][COLUMNAS]) {\n    for (size_t i = 0; i < FILAS; ++i) {\n        for (size_t j = 0; j < COLUMNAS; ++j) {\n            int suma = 0;\n            for (size_t k = 0; k < INTERIOR; ++k) {\n                suma += a[i][k] * b[k][j];\n            }\n            resultado[i][j] = suma;\n        }\n    }\n}\n\nint main(void) {\n    const int a[FILAS][INTERIOR] = {{1, 2, 3}};\n    const int b[INTERIOR][COLUMNAS] = {{1, 2}, {0, 3}, {5, 5}};\n    int resultado[FILAS][COLUMNAS];\n    multiplicar(a, b, resultado);\n    printf(\"Producto 1×2: %d %d\\n\", resultado[0][0], resultado[0][1]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Multiplica una matriz de 1×3 por otra de 3×2 y muestra los dos valores del resultado.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Producto 1×2: 16 23\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Producto 1×2: 16 23\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
