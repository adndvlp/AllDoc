// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/cadenas/definicion",
    "remember": "Reserva un byte para el terminador y pásale a las funciones de cadena un buffer que lo contenga.",
    "related": [
      "lenguajes/c/cadenas/terminador-capacidad"
    ],
    "examples": [
      {
        "id": "c/cadenas/definicion/mostrar-cadena",
        "title": "Escribir una cadena con terminación nula",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char palabra[] = {'s', 'o', 'l', '\\0'};\n    puts(palabra);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Declara el texto en un array y permite que puts lo recorra hasta el terminador.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sol\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sol\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/terminador-capacidad",
    "remember": "Una capacidad de ocho permite hasta siete bytes de texto más el terminador. El contenido puede ser más corto que todo el array.",
    "related": [
      "lenguajes/c/cadenas/strlen"
    ],
    "examples": [
      {
        "id": "c/cadenas/terminador-capacidad/medir-espacio-y-texto",
        "title": "Medir longitud y capacidad por separado",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[8] = {'s', 'i', '\\0', 'x'};\n    printf(\"%zu %zu\\n\", strlen(texto), sizeof texto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El array incluye un terminador en la tercera posición y bytes que quedan fuera de la cadena.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/literales-arrays",
    "remember": "Usa `const` `char` * para leer un literal mediante un puntero y `char`[] para hacer una copia que se pueda editar.",
    "examples": [
      {
        "id": "c/cadenas/literales-arrays/editar-copia",
        "title": "Editar la copia de un literal",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char copia[] = \"luna\";\n    const char *literal = \"luna\";\n    copia[0] = 'L';\n    printf(\"%s %s\\n\", copia, literal);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Cambia la letra inicial de la copia y muestra ambas cadenas.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Luna luna\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Luna luna\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strlen",
    "remember": "`strlen` necesita una cadena terminada. En UTF-8 cuenta bytes, así que una letra acentuada puede ocupar más de uno.",
    "examples": [
      {
        "id": "c/cadenas/strlen/contar-bytes-utf8",
        "title": "Contar los bytes de un texto UTF-8",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    const char texto[] = \"\\xC3\\xA9\";\n    printf(\"%zu %zu\\n\", strlen(texto), sizeof texto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El literal contiene los bytes C3 A9 del carácter é y un terminador agregado por C.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strcpy-strncpy",
    "remember": "Para `strncpy`, escribe un terminador explícito si el origen puede llenar todo el rango de copia. Comprueba la capacidad del destino antes de copiar.",
    "related": [
      "lenguajes/c/cadenas/terminador-capacidad"
    ],
    "examples": [
      {
        "id": "c/cadenas/strcpy-strncpy/copiar-con-limite",
        "title": "Copiar una cadena y construir un prefijo terminado",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char completo[12];\n    char prefijo[5];\n    const char origen[] = \"luna luce\";\n    strcpy(completo, origen);\n    strncpy(prefijo, origen, sizeof prefijo - 1);\n    prefijo[sizeof prefijo - 1] = '\\0';\n    printf(\"%s %s\\n\", completo, prefijo);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Copia la cadena conocida a un buffer de tamaño suficiente y limita la segunda copia a cuatro bytes útiles.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "luna luce luna\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "luna luce luna\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strcat-strncat",
    "remember": "La cuenta de `strncat` se refiere al origen. Calcula los bytes libres después del texto existente y reserva uno para el terminador.",
    "related": [
      "lenguajes/c/cadenas/terminador-capacidad"
    ],
    "examples": [
      {
        "id": "c/cadenas/strcat-strncat/anexar-con-capacidad",
        "title": "Anexar texto hasta el espacio disponible",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[8] = \"sol \";\n    size_t libres = sizeof texto - strlen(texto) - 1;\n    strncat(texto, \"y luna\", libres);\n    puts(texto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El destino ya contiene cuatro bytes. Calcula cuánto falta para usar su capacidad y concatena solo los bytes que caben.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sol y l\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sol y l\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strcmp-strncmp",
    "remember": "Usa el signo del valor devuelto y el cero para igualdad. La magnitud exacta del resultado depende de la biblioteca.",
    "examples": [
      {
        "id": "c/cadenas/strcmp-strncmp/comparar-prefijo",
        "title": "Comparar igualdad completa y un prefijo",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    printf(\"%d %d\\n\", strcmp(\"solar\", \"sol\") != 0, strncmp(\"solar\", \"sol\", 3) == 0);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba que solar comparte tres bytes con sol, aunque la cadena completa sea distinta.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strchr-strrchr",
    "remember": "Comprueba ambas referencias antes de restarlas del inicio. El terminador también se puede buscar.",
    "examples": [
      {
        "id": "c/cadenas/strchr-strrchr/encontrar-posiciones",
        "title": "Encontrar la primera y la última letra repetida",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    const char texto[] = \"banana\";\n    const char *primera = strchr(texto, 'a');\n    const char *ultima = strrchr(texto, 'a');\n    if (primera && ultima) {\n        printf(\"%td %td\\n\", primera - texto, ultima - texto);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Busca el carácter a en banana y muestra sus posiciones desde cero.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 5\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strstr",
    "remember": "Comprueba el resultado antes de usarlo. Una subcadena vacía coincide al principio.",
    "examples": [
      {
        "id": "c/cadenas/strstr/buscar-ciudad",
        "title": "Buscar una palabra y tratar la ausencia",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    const char texto[] = \"zona sur\";\n    const char *hallazgo = strstr(texto, \"sur\");\n    if (hallazgo) {\n        printf(\"%td\\n\", hallazgo - texto);\n    }\n    if (!strstr(texto, \"norte\")) {\n        puts(\"no encontrada\");\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Localiza sur en el texto y luego comprueba que norte no aparece.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\nno encontrada\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5\nno encontrada\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/strtok",
    "remember": "Pasa el buffer en la primera llamada y `NULL` en las siguientes. Los delimitadores consecutivos se saltan, por lo que no producen campos vacíos.",
    "examples": [
      {
        "id": "c/cadenas/strtok/separar-palabras",
        "title": "Separar tres palabras de un buffer",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[] = \"sol,,luna,mar\";\n    for (char *parte = strtok(texto, \",\"); parte; parte = strtok(NULL, \",\")) {\n        puts(parte);\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Observa que dos comas seguidas se tratan como separadores y solo salen tres tokens.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sol\nluna\nmar\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sol\nluna\nmar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/snprintf-sprintf",
    "remember": "Comprueba primero si la función devolvió un valor negativo. Si el resultado es mayor o igual a la capacidad, hubo truncamiento.",
    "examples": [
      {
        "id": "c/cadenas/snprintf-sprintf/comprobar-truncamiento",
        "title": "Comprobar formato limitado por la capacidad",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(int argc, char *argv[]) {\n    if (argc != 2) {\n        return 1;\n    }\n    char buffer[5];\n    int escritos = snprintf(buffer, sizeof buffer, \"%s\", argv[1]);\n    if (escritos < 0) {\n        return 1;\n    }\n    printf(\"%s · %d · %s\\n\", buffer, escritos,\n           (size_t)escritos >= sizeof buffer ? \"truncado\" : \"completo\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa 'Sol: 123'",
        "instructions": "Pasa Sol: 123 como un solo argumento. Sus ocho bytes requieren nueve con el terminador. Observa el prefijo guardado y prueba después con Sol.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sol: · 8 · truncado\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "Sol: 123"
        ],
        "textOutput": "Sol: · 8 · truncado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/memcpy",
    "remember": "Para copiar una cadena completa como bloque, incluye su terminador. En regiones superpuestas usa `memmove`.",
    "related": [
      "lenguajes/c/cadenas/memmove"
    ],
    "examples": [
      {
        "id": "c/cadenas/memcpy/copiar-bloque",
        "title": "Copiar una cadena con su terminador",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    const char origen[] = \"raíz\";\n    char copia[sizeof origen];\n    memcpy(copia, origen, sizeof origen);\n    puts(copia);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Usa el tamaño del array de origen para copiar exactamente todo el bloque.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "raíz\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "raíz\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/memmove",
    "remember": "Calcula los rangos antes de copiar, incluido el terminador si trasladas una cadena.",
    "examples": [
      {
        "id": "c/cadenas/memmove/mover-dentro-del-buffer",
        "title": "Eliminar el primer byte desplazando la cadena",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[] = \"sol\";\n    memmove(texto, texto + 1, sizeof texto - 1);\n    puts(texto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Mueve el resto de la cadena hacia su inicio e incluye el terminador en la copia.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ol\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "ol\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/memset",
    "remember": "Usa la longitud real de la región. Rellenar todos los bytes con un valor distinto de cero no equivale a asignar ese número a cada entero.",
    "examples": [
      {
        "id": "c/cadenas/memset/rellenar-prefijo",
        "title": "Rellenar cuatro caracteres y conservar el terminador",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    char texto[5] = {0};\n    memset(texto, '*', sizeof texto - 1);\n    puts(texto);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Rellena el array salvo el último byte, que queda nulo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "****\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "****\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/memcmp",
    "remember": "Usa una cuenta que sea válida para las dos regiones. Para igualdad comprueba si el resultado es cero.",
    "related": [
      "lenguajes/c/cadenas/strcmp-strncmp"
    ],
    "examples": [
      {
        "id": "c/cadenas/memcmp/comparar-despues-de-nul",
        "title": "Comparar bloques que tienen un byte nulo en medio",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <string.h>\n\nint main(void) {\n    const unsigned char a[] = {1, 0, 4};\n    const unsigned char b[] = {1, 0, 5};\n    printf(\"%d %d\\n\", memcmp(a, b, 2) == 0, memcmp(a, b, sizeof a) < 0);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Los dos primeros bytes coinciden. La comparación de los tres encuentra un byte distinto.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/cadenas/ctype",
    "remember": "Convierte `char` a `unsigned char` antes de llamar. Una clasificación verdadera se reconoce por un resultado distinto de cero.",
    "examples": [
      {
        "id": "c/cadenas/ctype/clasificar-y-convertir",
        "title": "Clasificar un dígito y convertir una letra",
        "language": "c",
        "code": "#include <stdio.h>\n\n#include <ctype.h>\n\nint main(void) {\n    char digito = '7';\n    char letra = 'a';\n    printf(\"%d %c\\n\", isdigit((unsigned char)digito) != 0, toupper((unsigned char)letra));\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Las entradas son caracteres básicos y el programa usa la configuración C inicial.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 A\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "1 A\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
