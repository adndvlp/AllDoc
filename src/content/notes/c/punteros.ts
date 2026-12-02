// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/punteros/definicion",
    "remember": "Usa `&` para obtener la dirección de un objeto y conserva su vida útil mientras necesites acceder a él mediante el puntero.",
    "related": [
      "lenguajes/c/punteros/indireccion"
    ],
    "examples": [
      {
        "id": "c/punteros/definicion/leer-entero",
        "title": "Leer un entero por su dirección",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 4;\n    int *referencia = &cantidad;\n    printf(\"%d\\n\", *referencia);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Obtener la dirección de un entero y leer su valor mediante un puntero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/direccion",
    "remember": "Compara punteros para verificar identidad. Al imprimir una dirección de objeto con %p, conviértela a `void` * y espera una representación propia del entorno.",
    "related": [
      "lenguajes/c/punteros/indireccion"
    ],
    "examples": [
      {
        "id": "c/punteros/direccion/comparar-direcciones",
        "title": "Identificar el mismo objeto",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int primero = 5;\n    int segundo = 5;\n    int *referencia = &primero;\n    printf(\"%d %d\\n\", referencia == &primero, referencia == &segundo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba que dos expresiones de dirección designan el mismo entero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/indireccion",
    "remember": "Una asignación a `*p` cambia el objeto designado. Una asignación a `p` cambia la dirección que guarda el puntero.",
    "note": "Si pasas un puntero como argumento, la función recibe una copia de ese puntero y puede alcanzar el mismo objeto.",
    "related": [
      "lenguajes/c/punteros/definicion"
    ],
    "examples": [
      {
        "id": "c/punteros/indireccion/modificar-entero",
        "title": "Modificar un entero a través de un puntero",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 4;\n    int *p = &cantidad;\n    *p += 3;\n    printf(\"%d\\n\", cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprobar que la asignación indirecta cambia el entero original. Cambia `3` a `5` y vuelve a compilar para obtener `9`.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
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
    "id": "lenguajes/c/punteros/null",
    "remember": "Comprueba que el puntero designa un objeto antes de usar *. La prueba != `NULL` cubre el caso nulo y la validez depende también de la vida del objeto.",
    "related": [
      "lenguajes/c/punteros/validez-puntero"
    ],
    "examples": [
      {
        "id": "c/punteros/null/comprobar-referencia",
        "title": "Comprobar antes de leer",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int *referencia = NULL;\n    if (referencia == NULL) {\n        puts(\"sin dato\");\n    }\n    int dato = 8;\n    referencia = &dato;\n    printf(\"%d\\n\", *referencia);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La referencia empieza nula. Después apunta a un entero vivo y se puede desreferenciar.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sin dato\n8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sin dato\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/void-pointer",
    "remember": "Recupera el tipo del objeto antes de leerlo. En C17, `void` * no ofrece un tamaño de elemento para hacer aritmética.",
    "examples": [
      {
        "id": "c/punteros/void-pointer/recuperar-tipo",
        "title": "Transportar una dirección genérica",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int dato = 19;\n    void *generico = &dato;\n    int *recuperado = generico;\n    printf(\"%d\\n\", *recuperado);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Pasa la dirección de un int por un puntero genérico y recupera su tipo antes de acceder.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "19\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "19\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/punteros-const",
    "remember": "Lee el declarador alrededor del nombre. `int` `const` * y `const` `int` * expresan lo mismo.",
    "examples": [
      {
        "id": "c/punteros/punteros-const/distinguir-proteccion",
        "title": "Distinguir el objeto y la dirección",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 3;\n    int b = 8;\n    const int *lectura = &a;\n    int *const fija = &a;\n    lectura = &b;\n    *fija = 5;\n    printf(\"%d %d\\n\", a, *lectura);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Reasigna la referencia de lectura y usa la dirección fija para actualizar el primer entero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/parametros-puntero",
    "remember": "Usa un puntero a `const` si la función solo lee el objeto. Documenta cuándo admite `NULL`.",
    "related": [
      "lenguajes/c/funciones/parametros-valor",
      "lenguajes/c/punteros/doble-puntero"
    ],
    "examples": [
      {
        "id": "c/punteros/parametros-puntero/intercambiar-enteros",
        "title": "Intercambiar dos valores del llamador",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic void intercambiar(int *a, int *b) {\n    int temporal = *a;\n    *a = *b;\n    *b = temporal;\n}\n\nint main(void) {\n    int primero = 2;\n    int segundo = 9;\n    intercambiar(&primero, &segundo);\n    printf(\"%d %d\\n\", primero, segundo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Pasa ambas direcciones a una función y verifica que los objetos originales cambian de valor.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/retorno-puntero",
    "remember": "Devuelve una dirección recibida del llamador cuando su vida útil sea suficiente. Un objeto automático de la función deja de existir al finalizar la llamada.",
    "related": [
      "lenguajes/c/punteros/validez-puntero"
    ],
    "examples": [
      {
        "id": "c/punteros/retorno-puntero/elegir-referencia",
        "title": "Devolver una de dos direcciones vigentes",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int *elegir_mayor(int *a, int *b) {\n    return *a >= *b ? a : b;\n}\n\nint main(void) {\n    int primero = 4;\n    int segundo = 7;\n    int *elegido = elegir_mayor(&primero, &segundo);\n    ++*elegido;\n    printf(\"%d %d\\n\", primero, segundo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Elige el entero mayor y usa la dirección devuelta para modificar únicamente ese objeto.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/doble-puntero",
    "remember": "Pasa &p a una función si esta debe cambiar la dirección guardada en p.",
    "examples": [
      {
        "id": "c/punteros/doble-puntero/redireccionar-puntero",
        "title": "Cambiar la dirección almacenada",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic void redirigir(int **destino, int *nuevo) {\n    *destino = nuevo;\n}\n\nint main(void) {\n    int primero = 3;\n    int segundo = 12;\n    int *seleccion = &primero;\n    redirigir(&seleccion, &segundo);\n    printf(\"%d\\n\", *seleccion);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Redirige el puntero original y lee el valor de su nuevo objeto.",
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
  },
  {
    "id": "lenguajes/c/punteros/punteros-funciones",
    "remember": "En `int` (*op)(`int`, `int`), los paréntesis agrupan *op como puntero a función. Llama con op(a, b).",
    "examples": [
      {
        "id": "c/punteros/punteros-funciones/elegir-operacion",
        "title": "Invocar una función elegida por su firma",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int sumar(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    int (*operacion)(int, int) = sumar;\n    printf(\"%d\\n\", operacion(4, 5));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Selecciona una función de suma y úsala a través de un puntero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/restrict",
    "remember": "Para esta función, utiliza una salida que no se superponga a los dos orígenes. El compilador puede aprovechar ese compromiso al optimizar.",
    "examples": [
      {
        "id": "c/punteros/restrict/sumar-buffers",
        "title": "Sumar dos arrays en un destino separado",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <stddef.h>\n\nstatic void sumar(size_t n, int *restrict salida, const int *a, const int *b) {\n    for (size_t i = 0; i < n; ++i) {\n        salida[i] = a[i] + b[i];\n    }\n}\n\nint main(void) {\n    const int a[] = {1, 2, 3};\n    const int b[] = {4, 5, 6};\n    int salida[3];\n    sumar(3, salida, a, b);\n    printf(\"%d %d %d\\n\", salida[0], salida[1], salida[2]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Las entradas y la salida son arrays distintos. Comprueba los tres resultados.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 7 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 7 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/punteros/validez-puntero",
    "remember": "Usa el puntero antes de que termine la vida del objeto. Compara con el límite del array antes de desreferenciar.",
    "examples": [
      {
        "id": "c/punteros/validez-puntero/recorrer-hasta-limite",
        "title": "Recorrer hasta el límite sin leerlo",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int valores[] = {4, 6};\n    int total = 0;\n    for (int *p = valores; p != valores + 2; ++p) {\n        total += *p;\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Reúne las dos lecturas válidas. El puntero de final se usa solo en la comparación.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
