// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/funciones/definicion",
    "remember": "Nombra la función por lo que hace. Mantén los resultados y efectos visibles en su contrato.",
    "related": [
      "lenguajes/c/funciones/prototipos",
      "lenguajes/c/funciones/definicion-llamada"
    ],
    "examples": [
      {
        "id": "c/funciones/definicion/calcular-subtotales",
        "title": "Reutilizar el cálculo de un subtotal",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int subtotal(int cantidad, int precio) {\n    return cantidad * precio;\n}\n\nint main(void) {\n    printf(\"%d %d\\n\", subtotal(3, 5), subtotal(2, 7));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Llama dos veces a la misma función con cantidades y precios distintos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "15 14\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "15 14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/funciones/prototipos",
    "remember": "Escribe f(`void`) cuando la función no recibe argumentos. En C17, una declaración f() no especifica los tipos ni la cantidad de argumentos.",
    "examples": [
      {
        "id": "c/funciones/prototipos/llamar-antes-de-definir",
        "title": "Llamar mediante una declaración previa",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int triplicar(int valor);\n\nint main(void) {\n    printf(\"%d\\n\", triplicar(6));\n    return 0;\n}\n\nstatic int triplicar(int valor) {\n    return valor * 3;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Declara la función antes de main y conserva su definición después del punto de llamada.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/funciones/definicion-llamada",
    "remember": "Coloca una declaración compatible antes de la primera llamada. El orden de evaluación de los argumentos no está fijado.",
    "examples": [
      {
        "id": "c/funciones/definicion-llamada/llamar-y-usar-resultado",
        "title": "Usar el resultado de una llamada en otra",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int cobrar(int unidades, int precio) {\n    return unidades * precio;\n}\n\nstatic int descontar(int total, int descuento) {\n    return total - descuento;\n}\n\nint main(void) {\n    int bruto = cobrar(3, 5);\n    printf(\"%d\\n\", descontar(bruto, 3));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula el precio final con dos llamadas y guarda cada paso.",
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
    "id": "lenguajes/c/funciones/parametros-valor",
    "remember": "Devuelve el valor calculado cuando el llamador deba guardarlo. Para modificar su objeto con un puntero, pasa su dirección.",
    "related": [
      "lenguajes/c/punteros/parametros-puntero"
    ],
    "examples": [
      {
        "id": "c/funciones/parametros-valor/conservar-argumento",
        "title": "Comparar un parámetro con el argumento original",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int sumar_uno(int valor) {\n    ++valor;\n    return valor;\n}\n\nint main(void) {\n    int original = 5;\n    int actualizado = sumar_uno(original);\n    printf(\"%d %d\\n\", original, actualizado);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Llama a sumar_uno e imprime el argumento junto con el valor devuelto.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 6\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/funciones/return",
    "remember": "Usa el retorno temprano para manejar un caso sencillo antes del cálculo principal.",
    "examples": [
      {
        "id": "c/funciones/return/retorno-temprano",
        "title": "Salir de una función void antes de imprimir",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic void mostrar_positivo(int valor) {\n    if (valor <= 0) {\n        return;\n    }\n    printf(\"%d\\n\", valor);\n}\n\nint main(void) {\n    mostrar_positivo(-3);\n    mostrar_positivo(4);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Haz una llamada que no emite texto y otra que muestra un número positivo.",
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
    "id": "lenguajes/c/funciones/recursion",
    "remember": "Define un caso base y comprueba que cada llamada se acerque a él. Usa entradas acotadas para controlar profundidad y rango.",
    "related": [
      "lenguajes/c/funciones/pila-llamadas"
    ],
    "examples": [
      {
        "id": "c/funciones/recursion/sumar-descendiendo",
        "title": "Sumar recursivamente del 1 al 4",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic unsigned sumar_hasta(unsigned n) {\n    if (n == 0) {\n        return 0;\n    }\n    return n + sumar_hasta(n - 1);\n}\n\nint main(void) {\n    printf(\"%u\\n\", sumar_hasta(4));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La entrada es 4 y el caso base es 0. Cambia el argumento a 0 para probar el caso base.",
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
  },
  {
    "id": "lenguajes/c/funciones/inline",
    "remember": "Para una función auxiliar pequeña en un archivo usa `static` `inline` si corresponde. La salida del ejemplo es independiente de la decisión del compilador.",
    "examples": [
      {
        "id": "c/funciones/inline/usar-auxiliar-inline",
        "title": "Calcular con una función static inline",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic inline int cuadrado(int valor) {\n    return valor * valor;\n}\n\nint main(void) {\n    printf(\"%d\\n\", cuadrado(6));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba el contrato de la función con el valor 6.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "36\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "36\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/funciones/argc-argv",
    "remember": "Comprueba `argc` antes de leer `argv`[1]. Las comillas de la terminal conservan espacios dentro de un argumento.",
    "related": [
      "lenguajes/c/arrays/arrays-punteros-elementos",
      "lenguajes/c/entrada-estandar/strtol-strtoul"
    ],
    "examples": [
      {
        "id": "c/funciones/argc-argv/leer-argumento",
        "title": "Leer un nombre de la terminal",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(int argc, char *argv[]) {\n    if (argc != 2) {\n        fputs(\"Uso: programa NOMBRE\\n\", stderr);\n        return 1;\n    }\n    printf(\"Nombre: %s\\n\", argv[1]);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa cuaderno",
        "instructions": "Pasa un nombre como argumento. Al omitirlo, el programa muestra la forma de uso y termina con estado 1.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Nombre: cuaderno\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "cuaderno"
        ],
        "textOutput": "Nombre: cuaderno\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/funciones/pila-llamadas",
    "remember": "Sigue las llamadas al entrar y deshaz el recorrido en orden inverso al retornar. La implementación puede optimizar la representación.",
    "examples": [
      {
        "id": "c/funciones/pila-llamadas/seguir-llamadas",
        "title": "Seguir el orden de llamada y retorno",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic void interior(void) {\n    puts(\"interior\");\n}\n\nstatic void exterior(void) {\n    puts(\"exterior entra\");\n    interior();\n    puts(\"exterior sale\");\n}\n\nint main(void) {\n    exterior();\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Observa cómo se alternan las marcas al entrar y salir de dos funciones.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "exterior entra\ninterior\nexterior sale\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "exterior entra\ninterior\nexterior sale\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
