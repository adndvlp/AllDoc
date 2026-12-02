// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/arrays/definicion",
    "remember": "Empieza en el índice 0 y conserva la longitud para recorrer el array con un límite explícito.",
    "examples": [
      {
        "id": "c/arrays/definicion/leer-extremos",
        "title": "Leer el primero y el último elemento",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int valores[] = {4, 7, 9};\n    size_t cantidad = sizeof valores / sizeof valores[0];\n    printf(\"%d %d\\n\", valores[0], valores[cantidad - 1]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Lee el primer elemento y calcula el índice del último a partir de la cantidad declarada.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/declaracion-inicializacion",
    "remember": "Puedes omitir la longitud cuando se infiere de la lista inicial. Para una longitud mayor, los elementos que queden sin inicializador explícito se inicializan a cero.",
    "examples": [
      {
        "id": "c/arrays/declaracion-inicializacion/inicializar-parcialmente",
        "title": "Inicializar dos elementos de cuatro",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int datos[4] = {6, 8};\n    printf(\"%d %d %d %d\\n\", datos[0], datos[1], datos[2], datos[3]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Muestra la longitud declarada y los dos ceros finales.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6 8 0 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6 8 0 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/indices-recorrido",
    "remember": "Usa i < longitud antes de leer. C deja a cargo del programa la verificación de los límites.",
    "related": [
      "lenguajes/c/arrays/longitud",
      "lenguajes/c/punteros/validez-puntero"
    ],
    "examples": [
      {
        "id": "c/arrays/indices-recorrido/limitar-indice",
        "title": "Leer los elementos y detectar un índice fuera del array",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int datos[] = {3, 5, 7};\n    size_t longitud = sizeof datos / sizeof datos[0];\n    for (size_t i = 0; i < longitud; ++i) {\n        printf(\"%d%c\", datos[i], i + 1 == longitud ? '\\n' : ' ');\n    }\n    size_t intento = 3;\n    if (intento < longitud) {\n        printf(\"%d\\n\", datos[intento]);\n    } else {\n        puts(\"índice fuera de rango\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Recorre tres elementos y comprueba el índice 3 antes de intentar leerlo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 5 7\níndice fuera de rango\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 5 7\níndice fuera de rango\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/longitud",
    "remember": "La fórmula depende de que el operando sea un array. Un parámetro escrito como array se ajusta a puntero.",
    "related": [
      "lenguajes/c/tipos-datos/sizeof",
      "lenguajes/c/arrays/parametros-array"
    ],
    "examples": [
      {
        "id": "c/arrays/longitud/contar-con-sizeof",
        "title": "Contar elementos de un array local",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int datos[] = {8, 4, 7, 2};\n    size_t longitud = sizeof datos / sizeof datos[0];\n    printf(\"%zu\\n\", longitud);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba la cantidad sin depender del tamaño de int en tu plataforma.",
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
    "id": "lenguajes/c/arrays/arrays-punteros",
    "remember": "Una vez convertido a puntero, el valor ya no contiene la longitud. Conserva la longitud si necesitas recorrerlo.",
    "related": [
      "lenguajes/c/arrays/aritmetica-punteros"
    ],
    "examples": [
      {
        "id": "c/arrays/arrays-punteros/comparar-primer-elemento",
        "title": "Comprobar la conversión a puntero",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int datos[] = {3, 6};\n    int *p = datos;\n    printf(\"%d %d\\n\", p == &datos[0], p[1]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Verifica que el puntero inicial designa el primer elemento y lee el segundo por índice.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/aritmetica-punteros",
    "remember": "Resta punteros al mismo array si la diferencia cabe en `ptrdiff_t`. Las comparaciones de orden del ejemplo se hacen dentro de ese mismo array.",
    "examples": [
      {
        "id": "c/arrays/aritmetica-punteros/distancia-en-array",
        "title": "Calcular la distancia entre posiciones del array",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <stddef.h>\n\nint main(void) {\n    int valores[] = {2, 4, 6, 8};\n    int *segundo = &valores[1];\n    int *fin = valores + 4;\n    ptrdiff_t distancia = fin - segundo;\n    printf(\"%td %d\\n\", distancia, segundo < fin);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula la distancia desde el segundo elemento al límite y compara ambas posiciones.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/parametros-array",
    "remember": "Pasa longitud y datos juntos. El valor cero permite representar un recorrido vacío.",
    "examples": [
      {
        "id": "c/arrays/parametros-array/sumar-con-longitud",
        "title": "Sumar un array y un rango vacío",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int sumar(const int datos[], size_t cantidad) {\n    int total = 0;\n    for (size_t i = 0; i < cantidad; ++i) {\n        total += datos[i];\n    }\n    return total;\n}\n\nint main(void) {\n    int datos[] = {4, 5, 7};\n    size_t cantidad = sizeof datos / sizeof datos[0];\n    printf(\"%d %d\\n\", sumar(datos, cantidad), sumar(datos, 0));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Pasa la cantidad desde el llamador. Ejecuta una segunda llamada con longitud cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "16 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/multidimensionales",
    "remember": "Usa un límite por dimensión. En un parámetro de matriz con segunda dimensión fija, indica ese ancho para recorrer correctamente las filas.",
    "examples": [
      {
        "id": "c/arrays/multidimensionales/sumar-filas",
        "title": "Sumar dos filas de tres columnas",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int datos[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    for (size_t fila = 0; fila < 2; ++fila) {\n        int total = 0;\n        for (size_t columna = 0; columna < 3; ++columna) {\n            total += datos[fila][columna];\n        }\n        printf(\"%d%c\", total, fila == 1 ? '\\n' : ' ');\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Recorre filas y columnas con índices independientes.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6 15\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6 15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/arrays-punteros-elementos",
    "remember": "En `const` `char` *nombres[], cada elemento designa el comienzo de una cadena. El tamaño de la cadena puede variar entre elementos.",
    "related": [
      "lenguajes/c/funciones/argc-argv"
    ],
    "examples": [
      {
        "id": "c/arrays/arrays-punteros-elementos/recorrer-nombres",
        "title": "Recorrer tres cadenas de longitudes distintas",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const char *nombres[] = {\"sol\", \"luna\", \"estrella\"};\n    size_t cantidad = sizeof nombres / sizeof nombres[0];\n    for (size_t i = 0; i < cantidad; ++i) {\n        puts(nombres[i]);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa un array de punteros y la longitud del array para mostrar sus nombres.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sol\nluna\nestrella\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sol\nluna\nestrella\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/vla",
    "remember": "Valida una longitud positiva y acotada. Comprueba `__STDC_NO_VLA__` para ofrecer un camino alternativo en compiladores que declaran carecer de soporte.",
    "examples": [
      {
        "id": "c/arrays/vla/crear-buffer-acotado",
        "title": "Crear un array acotado y sumar sus valores",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    size_t n = 3;\n    if (n == 0 || n > 8) {\n        return 1;\n    }\n#if defined(__STDC_NO_VLA__) && __STDC_NO_VLA__\n    int datos[8];\n#else\n    int datos[n];\n#endif\n    int total = 0;\n    for (size_t i = 0; i < n; ++i) {\n        datos[i] = (int)i + 1;\n        total += datos[i];\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El compilador con VLA reserva la longitud calculada. La rama alternativa usa un array fijo con la misma capacidad máxima.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/arrays/inicializadores-designados",
    "remember": "Los índices designados deben ser expresiones constantes enteras. Las posiciones omitidas se inicializan a cero.",
    "examples": [
      {
        "id": "c/arrays/inicializadores-designados/inicializar-posiciones",
        "title": "Inicializar dos posiciones de un array",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int datos[4] = {[1] = 9, [3] = 4};\n    printf(\"%d %d %d %d\\n\", datos[0], datos[1], datos[2], datos[3]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Coloca valores en los índices 1 y 3 y comprueba los huecos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 9 0 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 9 0 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
