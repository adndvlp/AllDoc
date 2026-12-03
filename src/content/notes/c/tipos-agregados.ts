// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/tipos-agregados/definicion",
    "remember": "Una estructura puede contener un array. Define un registro por producto y usa un array de registros cuando tengas varios productos.",
    "related": [
      "lenguajes/c/tipos-agregados/struct",
      "lenguajes/c/tipos-agregados/arrays-struct"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/definicion/sumar-existencias",
        "title": "Sumar las unidades de dos registros",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Producto {\n    int id;\n    int unidades;\n};\n\nint main(void) {\n    struct Producto inventario[] = {{103, 12}, {101, 4}};\n    printf(\"Unidades: %d\\n\", inventario[0].unidades + inventario[1].unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cada registro conserva su ID y cantidad.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Unidades: 16\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Unidades: 16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/struct",
    "remember": "Los inicializadores designados permiten indicar cada miembro por nombre. Los miembros omitidos reciben la inicialización a cero correspondiente a su tipo.",
    "related": [
      "lenguajes/c/tipos-agregados/acceso-miembros",
      "lenguajes/c/arrays/inicializadores-designados"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/struct/crear-producto",
        "title": "Crear un producto con inicialización designada",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Producto {\n    int id;\n    char nombre[32];\n    int unidades;\n};\n\nint main(void) {\n    struct Producto producto = {.nombre = \"Goma\", .id = 105};\n    printf(\"%d %s %d\\n\", producto.id, producto.nombre, producto.unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Omite las unidades en el inicializador y observa su valor.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "105 Goma 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "105 Goma 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/acceso-miembros",
    "remember": "`p->unidades` equivale a `(*p).unidades`. Escribir en el miembro a través del puntero modifica el objeto original.",
    "related": [
      "lenguajes/c/tipos-agregados/struct",
      "lenguajes/c/punteros/indireccion"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/acceso-miembros/actualizar-unidades",
        "title": "Actualizar el registro original",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Producto { int id; int unidades; };\n\nstatic void agregar(struct Producto *producto) {\n    producto->unidades += 3;\n}\n\nint main(void) {\n    struct Producto producto = {102, 7};\n    agregar(&producto);\n    printf(\"%d: %d\\n\", producto.id, producto.unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La función recibe la dirección del producto y cambia sus unidades.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "102: 10\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "102: 10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/arrays-struct",
    "remember": "Calcula la longitud donde el array está declarado y pásala junto con el puntero si delegas el recorrido.",
    "related": [
      "lenguajes/c/arrays/longitud",
      "lenguajes/c/tipos-agregados/struct"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/arrays-struct/resumir-inventario",
        "title": "Resumir el inventario de cinco productos",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Producto { int id; int unidades; long precio_centavos; };\n\nint main(void) {\n    const struct Producto productos[] = {\n        {103, 12, 500}, {101, 4, 2500}, {105, 0, 300},\n        {102, 7, 1200}, {104, 12, 800}\n    };\n    int unidades = 0;\n    long long total = 0;\n    size_t agotados = 0;\n    for (size_t i = 0; i < sizeof productos / sizeof productos[0]; ++i) {\n        unidades += productos[i].unidades;\n        total += (long long)productos[i].unidades * productos[i].precio_centavos;\n        agotados += productos[i].unidades == 0;\n    }\n    printf(\"unidades=%d\\ntotal_centavos=%lld\\nagotados=%zu\\n\", unidades, total, agotados);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cuenta unidades, valor en centavos y registros agotados.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "unidades=35\ntotal_centavos=34000\nagotados=1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "unidades=35\ntotal_centavos=34000\nagotados=1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/struct-anidadas",
    "remember": "Encadena los accesos de izquierda a derecha. `producto.ubicacion.fila` selecciona primero la ubicación y después su fila.",
    "related": [
      "lenguajes/c/tipos-agregados/acceso-miembros"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/struct-anidadas/ubicar-producto",
        "title": "Consultar una ubicación anidada",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Ubicacion { int fila; int estante; };\nstruct Producto { int id; struct Ubicacion ubicacion; };\n\nint main(void) {\n    struct Producto producto = {.id = 101, .ubicacion = {.fila = 2, .estante = 4}};\n    printf(\"Ubicación: %d-%d\\n\", producto.ubicacion.fila, producto.ubicacion.estante);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El campo de ubicación guarda fila y estante.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ubicación: 2-4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Ubicación: 2-4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/copia-struct",
    "remember": "Un miembro puntero copia la dirección. Si dos copias apuntan al mismo objeto, ambas siguen compartiendo ese objeto.",
    "related": [
      "lenguajes/c/funciones/parametros-valor",
      "lenguajes/c/memoria-dinamica/propiedad"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/copia-struct/editar-copia",
        "title": "Cambiar una copia del registro",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Producto { char nombre[8]; int unidades; };\n\nstatic struct Producto reservar_una(struct Producto copia) {\n    --copia.unidades;\n    copia.nombre[0] = 'B';\n    return copia;\n}\n\nint main(void) {\n    struct Producto original = {\"Lote\", 4};\n    struct Producto copia = reservar_una(original);\n    printf(\"%s %d / %s %d\\n\", original.nombre, original.unidades, copia.nombre, copia.unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La función devuelve otro registro y conserva el original.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lote 4 / Bote 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Lote 4 / Bote 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/enum",
    "remember": "Usa `switch` para definir una acción por estado y trata los valores inesperados al leer datos externos.",
    "related": [
      "lenguajes/c/control-flujo/switch"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/enum/describir-estado",
        "title": "Interpretar el estado del inventario",
        "language": "c",
        "code": "#include <stdio.h>\n\nenum Estado { AGOTADO, DISPONIBLE, EN_REPOSICION };\n\nstatic const char *nombre(enum Estado estado) {\n    switch (estado) {\n        case AGOTADO: return \"agotado\";\n        case DISPONIBLE: return \"disponible\";\n        case EN_REPOSICION: return \"en reposición\";\n    }\n    return \"estado desconocido\";\n}\n\nint main(void) {\n    puts(nombre(EN_REPOSICION));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Elige un texto a partir de un enumerador.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "en reposición\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "en reposición\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/union",
    "remember": "Actualiza la etiqueta junto con el dato. Interpretar el mismo almacenamiento como otro tipo depende de su representación y puede producir valores inválidos.",
    "related": [
      "lenguajes/c/tipos-agregados/enum",
      "lenguajes/c/tipos-agregados/struct"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/union/representar-medida",
        "title": "Leer una unión según su etiqueta",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Medida {\n    enum { UNIDADES, PESO } tipo;\n    union { int unidades; double kg; } dato;\n};\n\nstatic void mostrar(struct Medida medida) {\n    if (medida.tipo == UNIDADES) {\n        printf(\"%d unidades\\n\", medida.dato.unidades);\n    } else {\n        printf(\"%.2f kg\\n\", medida.dato.kg);\n    }\n}\n\nint main(void) {\n    mostrar((struct Medida){.tipo = UNIDADES, .dato.unidades = 7});\n    mostrar((struct Medida){.tipo = PESO, .dato.kg = 1.25});\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El registro identifica si guarda un entero o un valor real.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 unidades\n1.25 kg\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 unidades\n1.25 kg\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/typedef",
    "remember": "Un alias mantiene las reglas y el comportamiento del tipo original. Conviene nombrar el concepto que representa.",
    "related": [
      "lenguajes/c/tipos-agregados/struct"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/typedef/nombrar-registro",
        "title": "Nombrar el tipo de un registro",
        "language": "c",
        "code": "#include <stdio.h>\n\ntypedef struct Producto { int id; int unidades; } Producto;\n\nint main(void) {\n    Producto producto = {103, 12};\n    printf(\"ID %d\\n\", producto.id);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa Producto como alias de struct Producto.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ID 103\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "ID 103\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/campos-bits",
    "remember": "Usa un tipo explícito como `unsigned int`. Para guardar el valor en un archivo define un formato de bytes aparte.",
    "related": [
      "lenguajes/c/operadores/bit-a-bit",
      "lenguajes/c/archivos/serializacion"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/campos-bits/guardar-indicadores",
        "title": "Guardar indicadores y una prioridad",
        "language": "c",
        "code": "#include <stdio.h>\n\nstruct Estado {\n    unsigned int activo : 1;\n    unsigned int prioridad : 2;\n};\n\nint main(void) {\n    struct Estado estado = {.activo = 1, .prioridad = 3};\n    printf(\"%u %u\\n\", (unsigned int)estado.activo, (unsigned int)estado.prioridad);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Reserva un bit para activo y dos para prioridad.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/alineacion-padding",
    "remember": "Usa `sizeof` para reservar el registro completo. Compara valores miembro a miembro y define un formato portable al guardar.",
    "related": [
      "lenguajes/c/tipos-agregados/offsetof-alignof",
      "lenguajes/c/archivos/serializacion"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/alineacion-padding/comprobar-disposicion",
        "title": "Comprobar la disposición sin fijar tamaños",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstruct Registro { char etiqueta; long valor; };\n\nint main(void) {\n    size_t inicio = offsetof(struct Registro, valor);\n    int cabe = inicio + sizeof(long) <= sizeof(struct Registro);\n    int alineado = inicio % _Alignof(long) == 0;\n    puts(cabe && alineado ? \"disposición válida\" : \"disposición inesperada\");\n    return !(cabe && alineado);\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Verifica que el miembro está alineado y cabe dentro de la estructura.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "disposición válida\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "disposición válida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/offsetof-alignof",
    "remember": "Ambos resultados tienen tipo `size_t`. Con `offsetof` elige un miembro direccionable y evita asumir un desplazamiento concreto entre plataformas.",
    "related": [
      "lenguajes/c/tipos-agregados/alineacion-padding",
      "lenguajes/c/tipos-datos/sizeof"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/offsetof-alignof/medir-desplazamiento",
        "title": "Verificar el primer miembro y la alineación",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstruct Medida { char unidad; double valor; };\n\nint main(void) {\n    printf(\"primero=%zu\\n\", offsetof(struct Medida, unidad));\n    puts(_Alignof(struct Medida) >= _Alignof(double) ? \"alineación suficiente\" : \"error\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba dos propiedades portables del registro.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "primero=0\nalineación suficiente\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "primero=0\nalineación suficiente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/tipos-agregados/tipos-incompletos",
    "remember": "El tamaño de la estructura cubre su parte fija. Suma la capacidad adicional con un cálculo verificado y libera con el puntero que devolvió la reserva.",
    "related": [
      "lenguajes/c/memoria-dinamica/fallo-reserva",
      "lenguajes/c/tipos-agregados/struct"
    ],
    "examples": [
      {
        "id": "c/tipos-agregados/tipos-incompletos/reservar-lote-flexible",
        "title": "Reservar un lote con capacidad variable",
        "language": "c",
        "code": "#include <stdint.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nstruct Lote;\nstatic struct Lote *crear(size_t cantidad);\n\nstruct Lote {\n    size_t cantidad;\n    int datos[];\n};\n\nstatic struct Lote *crear(size_t cantidad) {\n    if (cantidad > (SIZE_MAX - sizeof(struct Lote)) / sizeof(int)) {\n        return NULL;\n    }\n    struct Lote *lote = malloc(sizeof *lote + cantidad * sizeof lote->datos[0]);\n    if (lote) {\n        lote->cantidad = cantidad;\n    }\n    return lote;\n}\n\nint main(void) {\n    struct Lote *lote = crear(3);\n    if (!lote) {\n        fputs(\"Reserva fallida\\n\", stderr);\n        return 1;\n    }\n    for (size_t i = 0; i < lote->cantidad; ++i) {\n        lote->datos[i] = (int)i + 1;\n    }\n    printf(\"%zu elementos, último %d\\n\", lote->cantidad, lote->datos[2]);\n    free(lote);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La reserva combina la parte fija y tres enteros.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 elementos, último 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "3 elementos, último 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
