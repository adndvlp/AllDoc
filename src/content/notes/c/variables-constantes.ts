// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/variables-constantes/definicion",
    "remember": "El estado de un objeto modificable puede cambiar durante la ejecución. Usa nombres que expliquen qué representa cada valor.",
    "examples": [
      {
        "id": "c/variables-constantes/definicion/calcular-cantidad",
        "title": "Actualizar una cantidad y conservar un factor",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    enum { piezas_por_caja = 6 };\n    int cajas = 2;\n    cajas += 1;\n    printf(\"%d\\n\", cajas * piezas_por_caja);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa la cantidad actualizada y una constante de enumeración para calcular las piezas.",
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
    "id": "lenguajes/c/variables-constantes/declaracion-definicion",
    "remember": "Una declaración `extern` sin inicializador puede referirse a una definición situada más adelante o en otra unidad de traducción.",
    "examples": [
      {
        "id": "c/variables-constantes/declaracion-definicion/declarar-y-definir",
        "title": "Declarar y definir el mismo objeto",
        "language": "c",
        "code": "#include <stdio.h>\n\nextern int paquetes;\n\nint main(void) {\n    printf(\"%d\\n\", paquetes);\n    return 0;\n}\n\nint paquetes = 3;",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa una declaración para hacer visible el objeto en main y defínelo después en el mismo archivo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/inicializacion",
    "remember": "Inicializa las variables automáticas antes de leerlas. Los objetos con duración estática reciben cero por defecto si carecen de inicializador.",
    "examples": [
      {
        "id": "c/variables-constantes/inicializacion/inicializar-y-usar",
        "title": "Calcular con valores iniciales",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int inicial = 8;\n    int adicional = inicial + 3;\n    printf(\"%d\\n\", adicional);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Define dos variables con inicializadores y usa sus valores en un cálculo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/asignacion",
    "remember": "Usa = para guardar y == para comparar. La asignación también produce el valor almacenado.",
    "examples": [
      {
        "id": "c/variables-constantes/asignacion/reasignar-cantidad",
        "title": "Reemplazar una cantidad",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int cantidad = 5;\n    printf(\"%d \", cantidad);\n    cantidad = 9;\n    printf(\"%d\\n\", cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Muestra el valor inicial y el valor que queda después de la asignación.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/const",
    "remember": "En C17, `const` `int` no convierte por sí solo el nombre en una expresión constante entera. Para un caso de `switch` entero fijo, usa `enum` cuando corresponda.",
    "related": [
      "lenguajes/c/variables-constantes/constantes-simbolicas",
      "lenguajes/c/control-flujo/switch"
    ],
    "examples": [
      {
        "id": "c/variables-constantes/const/leer-constante",
        "title": "Leer el valor de un objeto const",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int limite = 10;\n    printf(\"%d\\n\", 2 * limite);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa el valor inicial de un objeto calificado con const para calcular un total.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "20\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "20\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "c/variables-constantes/const/rechazar-asignacion-a-const",
        "title": "Rechazar una asignación a const",
        "language": "c",
        "code": "int main(void) {\n    const int limite = 10;\n    limite = 20;\n    return limite;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c",
        "instructions": "Compila el programa y localiza la asignación a limite. Quita esa asignación para volver a obtener un programa válido.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 3,
          "fragment": "limite"
        },
        "textOutput": "limite",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/constantes-simbolicas",
    "remember": "Las constantes de enumeración sirven para enteros que caben en `int`. Una macro permite sustituir expresiones. Si contiene operadores, enciérrala entre paréntesis.",
    "examples": [
      {
        "id": "c/variables-constantes/constantes-simbolicas/combinar-constantes",
        "title": "Aplicar una macro y un enumerador",
        "language": "c",
        "code": "#include <stdio.h>\n\n#define COSTE (3 + 4)\nenum { unidades = 4 };\n\nint main(void) {\n    printf(\"%d\\n\", COSTE * unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula el total con un coste fijo definido como macro y un número de unidades definido con enum.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "28\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "28\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/ambito",
    "remember": "Un nombre interior puede ocultar otro igual de un bloque exterior. Usar nombres distintos hace más explícito el acceso.",
    "related": [
      "lenguajes/c/variables-constantes/duracion"
    ],
    "examples": [
      {
        "id": "c/variables-constantes/ambito/mostrar-nombres-por-ambito",
        "title": "Observar el nombre visible en cada bloque",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int cantidad = 10;\n\nint main(void) {\n    printf(\"%d \", cantidad);\n    {\n        int cantidad = 3;\n        printf(\"%d \", cantidad);\n    }\n    printf(\"%d\\n\", cantidad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Imprime los valores del objeto de archivo y del objeto que lo oculta dentro del bloque interior.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10 3 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "10 3 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/duracion",
    "remember": "La visibilidad del nombre y la duración del objeto son propiedades distintas. Una variable estática local solo es visible dentro de su ámbito.",
    "examples": [
      {
        "id": "c/variables-constantes/duracion/comparar-duraciones",
        "title": "Comparar un valor automático y uno estático",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic void contar(void) {\n    int local = 0;\n    static int acumulado;\n    ++local;\n    ++acumulado;\n    printf(\"%d %d\\n\", local, acumulado);\n}\n\nint main(void) {\n    contar();\n    contar();\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Invoca la función dos veces. El valor automático parte de cero en cada llamada y el estático conserva su valor.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1\n1 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1\n1 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/auto-register",
    "remember": "`register` no garantiza un registro de hardware. En C17, no puedes usar el operador de dirección & sobre ese objeto.",
    "examples": [
      {
        "id": "c/variables-constantes/auto-register/declarar-automaticas",
        "title": "Declarar dos variables automáticas",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    auto int inicial = 4;\n    register int incremento = 5;\n    printf(\"%d\\n\", inicial + incremento);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Lee ambos valores directamente y suma las cantidades.",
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
    "id": "lenguajes/c/variables-constantes/static",
    "remember": "Una variable local estática se inicializa una sola vez y conserva su valor entre llamadas.",
    "examples": [
      {
        "id": "c/variables-constantes/static/incrementar-contador",
        "title": "Conservar el estado entre llamadas",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int siguiente(void) {\n    static int contador;\n    return ++contador;\n}\n\nint main(void) {\n    int a = siguiente();\n    int b = siguiente();\n    int c = siguiente();\n    printf(\"%d %d %d\\n\", a, b, c);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Incrementa el contador en tres llamadas separadas y observa la secuencia.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/variables-constantes/extern-enlace",
    "remember": "Una declaración `extern` sin inicializador normalmente no aporta almacenamiento. Si hay una declaración visible previa, su enlace puede conservarse.",
    "related": [
      "lenguajes/c/variables-constantes/declaracion-definicion"
    ],
    "examples": [
      {
        "id": "c/variables-constantes/extern-enlace/leer-definicion",
        "title": "Acceder a una definición de archivo",
        "language": "c",
        "code": "#include <stdio.h>\n\nint inventario = 12;\n\nint main(void) {\n    extern int inventario;\n    printf(\"%d\\n\", inventario);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Declara la variable dentro de la función con extern y accede a la definición de archivo.",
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
    "id": "lenguajes/c/variables-constantes/volatile",
    "remember": "Las lecturas y escrituras de un objeto `volatile` son observables según la implementación. Para comunicar hilos se requieren mecanismos de sincronización.",
    "examples": [
      {
        "id": "c/variables-constantes/volatile/realizar-accesos",
        "title": "Escribir y leer un objeto volatile",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    volatile int bandera = 0;\n    bandera = 7;\n    int observada = bandera;\n    printf(\"%d\\n\", observada);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Asigna un valor al objeto calificado y luego cópialo a una variable ordinaria.",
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
  }
];
