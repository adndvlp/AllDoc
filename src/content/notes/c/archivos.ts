// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/archivos/definicion",
    "remember": "Abre el archivo en el modo adecuado, procesa los datos mientras la lectura tenga éxito y comprueba el cierre.",
    "related": [
      "lenguajes/c/archivos/fopen",
      "lenguajes/c/archivos/estado-flujo"
    ],
    "examples": [
      {
        "id": "c/archivos/definicion/contar-lineas-de-archivo",
        "title": "Contar los saltos de línea de un archivo",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = fopen(\"datos/palabras.txt\", \"r\");\n    if (!archivo) {\n        fputs(\"No se pudo abrir palabras.txt\\n\", stderr);\n        return 1;\n    }\n    size_t saltos = 0;\n    int byte;\n    while ((byte = fgetc(archivo)) != EOF) {\n        saltos += byte == '\\n';\n    }\n    int correcto = !ferror(archivo);\n    if (fclose(archivo) != 0 || !correcto) {\n        fputs(\"Lectura o cierre fallido\\n\", stderr);\n        return 1;\n    }\n    printf(\"Saltos: %zu\\n\", saltos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El archivo de palabras tiene dos líneas acabadas en LF.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Saltos: 2\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/palabras.txt"
        ],
        "textOutput": "Saltos: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/file",
    "remember": "Pasa el puntero a funciones que trabajan sobre el mismo flujo. Después de cerrarlo, deja de usarlo.",
    "related": [
      "lenguajes/c/archivos/fopen",
      "lenguajes/c/archivos/fclose"
    ],
    "examples": [
      {
        "id": "c/archivos/file/leer-con-flujo",
        "title": "Pasar un flujo abierto a una función",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic int mostrar_primera(FILE *archivo) {\n    char linea[64];\n    return fgets(linea, sizeof linea, archivo) != NULL && fputs(linea, stdout) != EOF;\n}\n\nint main(void) {\n    FILE *archivo = fopen(\"datos/inventario.txt\", \"r\");\n    if (!archivo) {\n        fputs(\"Inventario inaccesible\\n\", stderr);\n        return 1;\n    }\n    int correcto = mostrar_primera(archivo);\n    if (fclose(archivo) != 0 || !correcto) {\n        fputs(\"Lectura o cierre fallido\\n\", stderr);\n        return 1;\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La función toma prestado el flujo y main lo cierra.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "103;Lapiz;12;500\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/inventario.txt"
        ],
        "textOutput": "103;Lapiz;12;500\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/fopen",
    "remember": "Desde C11, el sufijo `x` sobre un modo de escritura pide creación exclusiva. Para conservar un archivo existente evita abrirlo con `w`.",
    "related": [
      "lenguajes/c/archivos/definicion",
      "lenguajes/c/archivos/serializacion"
    ],
    "examples": [
      {
        "id": "c/archivos/fopen/crear-sin-sobrescribir",
        "title": "Crear un archivo exclusivamente",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = fopen(\"nuevo.txt\", \"wx\");\n    if (!archivo) {\n        fputs(\"No se pudo crear nuevo.txt\\n\", stderr);\n        return 1;\n    }\n    int correcto = fputs(\"inventario\\n\", archivo) != EOF;\n    if (fclose(archivo) != 0 || !correcto) {\n        fputs(\"Escritura o cierre fallido\\n\", stderr);\n        return 1;\n    }\n    puts(\"Archivo creado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Ejecuta dos veces en la misma carpeta para comprobar que la segunda conserva el archivo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Archivo creado\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "nuevo.txt": "inventario\n"
        },
        "textOutput": "Archivo creado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/fclose",
    "remember": "Comprueba el cierre incluso después de una escritura exitosa. La llamada termina el uso del flujo, también si informa un error.",
    "related": [
      "lenguajes/c/archivos/fflush",
      "lenguajes/c/archivos/file"
    ],
    "examples": [
      {
        "id": "c/archivos/fclose/comprobar-cierre",
        "title": "Confirmar escritura y cierre",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = fopen(\"registro.txt\", \"wx\");\n    if (!archivo) {\n        fputs(\"Registro inaccesible\\n\", stderr);\n        return 1;\n    }\n    int escrito = fprintf(archivo, \"ID %d\\n\", 102);\n    int cerrado = fclose(archivo);\n    if (escrito < 0 || cerrado != 0) {\n        fputs(\"Registro incompleto\\n\", stderr);\n        return 1;\n    }\n    puts(\"Registro cerrado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El archivo contiene un registro y el mensaje aparece después de comprobar ambos retornos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Registro cerrado\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "registro.txt": "ID 102\n"
        },
        "textOutput": "Registro cerrado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/fgetc-fputc",
    "remember": "Conserva el retorno de `fgetc` en un `int` y distingue fin de archivo de error con `ferror`.",
    "related": [
      "lenguajes/c/entrada-estandar/stdin-eof",
      "lenguajes/c/archivos/estado-flujo"
    ],
    "examples": [
      {
        "id": "c/archivos/fgetc-fputc/copiar-caracteres",
        "title": "Copiar caracteres sin perder EOF",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *entrada = fopen(\"datos/palabras.txt\", \"rb\");\n    if (!entrada) {\n        fputs(\"Entrada inaccesible\\n\", stderr);\n        return 1;\n    }\n    FILE *salida = fopen(\"copia.txt\", \"wbx\");\n    int correcto = salida != NULL;\n    if (salida) {\n        int c;\n        while ((c = fgetc(entrada)) != EOF) {\n            if (fputc(c, salida) == EOF) {\n                correcto = 0;\n                break;\n            }\n        }\n        correcto = correcto && !ferror(entrada);\n        if (fclose(salida) != 0) correcto = 0;\n    }\n    if (fclose(entrada) != 0 || !correcto) {\n        fputs(\"Copia incompleta\\n\", stderr);\n        return 1;\n    }\n    puts(\"Copia completa\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "El resultado es un archivo idéntico al de entrada.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Copia completa\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/palabras.txt"
        ],
        "expectedFiles": {
          "copia.txt": "c memoria c\narray memoria\n"
        },
        "textOutput": "Copia completa\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/texto-lineas",
    "remember": "Si la línea supera el buffer, sigue leyendo el fragmento siguiente o detecta el truncamiento cuando tu formato exija una línea completa.",
    "related": [
      "lenguajes/c/entrada-estandar/fgets",
      "lenguajes/c/entrada-estandar/entrada-truncada"
    ],
    "examples": [
      {
        "id": "c/archivos/texto-lineas/copiar-fragmentos-de-texto",
        "title": "Copiar texto en fragmentos pequeños",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *entrada = fopen(\"datos/palabras.txt\", \"r\");\n    if (!entrada) {\n        fputs(\"Entrada inaccesible\\n\", stderr);\n        return 1;\n    }\n    char fragmento[8];\n    int correcto = 1;\n    while (fgets(fragmento, sizeof fragmento, entrada)) {\n        if (fputs(fragmento, stdout) == EOF) {\n            correcto = 0;\n            break;\n        }\n    }\n    correcto = correcto && !ferror(entrada);\n    if (fclose(entrada) != 0 || !correcto) {\n        fputs(\"Lectura o escritura fallida\\n\", stderr);\n        return 1;\n    }\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Un buffer de ocho bytes divide las líneas y conserva su contenido al reunir los fragmentos.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "c memoria c\narray memoria\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/palabras.txt"
        ],
        "textOutput": "c memoria c\narray memoria\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/archivo-formato",
    "remember": "Limita la anchura de los campos de texto y comprueba todas las conversiones. Para enteros de entrada arbitraria conviene una cadena acotada y `strtol` con validación.",
    "related": [
      "lenguajes/c/entrada-estandar/validacion",
      "lenguajes/c/archivos/posicionamiento"
    ],
    "examples": [
      {
        "id": "c/archivos/archivo-formato/leer-registro-de-texto",
        "title": "Escribir y leer un registro en un flujo temporal",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = tmpfile();\n    if (!archivo) {\n        fputs(\"Temporal inaccesible\\n\", stderr);\n        return 1;\n    }\n    char nombre[16];\n    char unidades[6];\n    int correcto = fprintf(archivo, \"%s %d\\n\", \"Regla\", 7) >= 0\n        && fseek(archivo, 0, SEEK_SET) == 0\n        && fscanf(archivo, \"%15s %5[0-9]\", nombre, unidades) == 2;\n    if (fclose(archivo) != 0 || !correcto) {\n        fputs(\"Registro inválido\\n\", stderr);\n        return 1;\n    }\n    printf(\"%s %s\\n\", nombre, unidades);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La lectura usa límites coherentes con cada buffer.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Regla 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Regla 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/fread-fwrite",
    "remember": "Usa elementos de un byte cuando quieras contar bytes. Una lectura corta requiere tratar el fin o error antes de interpretar los datos.",
    "related": [
      "lenguajes/c/archivos/estado-flujo",
      "lenguajes/c/archivos/serializacion"
    ],
    "examples": [
      {
        "id": "c/archivos/fread-fwrite/copiar-medidas",
        "title": "Copiar un registro binario de cuatro bytes",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *entrada = fopen(\"datos/medidas.bin\", \"rb\");\n    if (!entrada) {\n        fputs(\"Medidas inaccesibles\\n\", stderr);\n        return 1;\n    }\n    unsigned char bytes[4];\n    size_t leidos = fread(bytes, 1, sizeof bytes, entrada);\n    int correcto = leidos == sizeof bytes && fgetc(entrada) == EOF && !ferror(entrada);\n    if (fclose(entrada) != 0 || !correcto) {\n        fputs(\"Se requieren cuatro bytes\\n\", stderr);\n        return 1;\n    }\n    FILE *salida = fopen(\"copia.bin\", \"wbx\");\n    if (!salida) {\n        fputs(\"Destino inaccesible\\n\", stderr);\n        return 1;\n    }\n    size_t escritos = fwrite(bytes, 1, leidos, salida);\n    if (fclose(salida) != 0 || escritos != leidos) {\n        fputs(\"Copia binaria incompleta\\n\", stderr);\n        return 1;\n    }\n    printf(\"Copiados: %zu\\n\", escritos);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Se acepta el archivo de cuatro bytes exactos. Un archivo corto jamás abre el destino.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Copiados: 4\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/medidas.bin"
        ],
        "expectedFiles": {
          "copia.bin": [
            0,
            15,
            1,
            44
          ]
        },
        "textOutput": "Copiados: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/estado-flujo",
    "remember": "Prueba el retorno de la lectura primero. Borrar los indicadores mantiene la posición y la siguiente lectura puede volver a marcar el fin.",
    "related": [
      "lenguajes/c/archivos/fgetc-fputc",
      "lenguajes/c/entrada-estandar/validacion"
    ],
    "examples": [
      {
        "id": "c/archivos/estado-flujo/consultar-indicadores-de-flujo",
        "title": "Observar EOF y limpiar los indicadores",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = tmpfile();\n    if (!archivo) {\n        fputs(\"Temporal inaccesible\\n\", stderr);\n        return 1;\n    }\n    int lectura = fgetc(archivo);\n    int fin = feof(archivo) != 0;\n    int error = ferror(archivo) != 0;\n    clearerr(archivo);\n    int limpio = !feof(archivo) && !ferror(archivo);\n    if (fclose(archivo) != 0 || lectura != EOF || error) {\n        fputs(\"Lectura o cierre fallido\\n\", stderr);\n        return 1;\n    }\n    printf(\"EOF=%d error=%d limpio=%d\\n\", fin, error, limpio);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Lee un archivo temporal vacío y observa cuándo se enciende EOF.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "EOF=1 error=0 limpio=1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "EOF=1 error=0 limpio=1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/posicionamiento",
    "remember": "En texto usa desplazamiento cero o la posición devuelta por `ftell` con `SEEK_SET`. Para saltos de bytes explícitos abre un flujo binario.",
    "related": [
      "lenguajes/c/archivos/fopen",
      "lenguajes/c/archivos/estado-flujo"
    ],
    "examples": [
      {
        "id": "c/archivos/posicionamiento/mover-posicion-binaria",
        "title": "Saltar al tercer byte y volver al inicio",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = fopen(\"datos/medidas.bin\", \"rb\");\n    if (!archivo) {\n        fputs(\"Medidas inaccesibles\\n\", stderr);\n        return 1;\n    }\n    int tercero = fseek(archivo, 2, SEEK_SET) == 0 ? fgetc(archivo) : EOF;\n    long posicion = ftell(archivo);\n    rewind(archivo);\n    long inicio = ftell(archivo);\n    int primero = fgetc(archivo);\n    if (fclose(archivo) != 0 || tercero == EOF || primero == EOF || posicion < 0 || inicio != 0) {\n        fputs(\"Posición o lectura inválida\\n\", stderr);\n        return 1;\n    }\n    printf(\"Tercero: %d, posición: %ld, primero: %d\\n\", tercero, posicion, primero);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Comprueba la posición del flujo antes y después de volver al comienzo.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tercero: 1, posición: 3, primero: 0\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/medidas.bin"
        ],
        "textOutput": "Tercero: 1, posición: 3, primero: 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/fflush",
    "remember": "Distingue vaciar el buffer de C de sincronizar un disco. En C17 usa `fflush` para flujos de salida o de actualización cuya última operación fue de salida.",
    "related": [
      "lenguajes/c/archivos/fclose",
      "lenguajes/c/salida-estandar/flujos-salida"
    ],
    "examples": [
      {
        "id": "c/archivos/fflush/vaciar-buffer",
        "title": "Vaciar el buffer tras escribir una línea",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = fopen(\"avance.txt\", \"wx\");\n    if (!archivo) {\n        fputs(\"Avance inaccesible\\n\", stderr);\n        return 1;\n    }\n    int escrito = fputs(\"listo\\n\", archivo);\n    int vaciado = fflush(archivo);\n    int cerrado = fclose(archivo);\n    if (escrito == EOF || vaciado != 0 || cerrado != 0) {\n        fputs(\"Avance incompleto\\n\", stderr);\n        return 1;\n    }\n    puts(\"Buffer vaciado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Se comprueban escritura, vaciado y cierre.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Buffer vaciado\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "avance.txt": "listo\n"
        },
        "textOutput": "Buffer vaciado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/remove-rename",
    "remember": "Trabaja en una carpeta de prueba y comprueba los retornos. Cierra el flujo antes de cambiar el nombre.",
    "related": [
      "lenguajes/c/archivos/fclose",
      "lenguajes/c/biblioteca-estandar/errno-perror"
    ],
    "examples": [
      {
        "id": "c/archivos/remove-rename/renombrar-y-limpiar",
        "title": "Renombrar y eliminar un archivo de prueba",
        "language": "c",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *archivo = fopen(\"c-temporal.txt\", \"wx\");\n    if (!archivo) {\n        fputs(\"Temporal inaccesible\\n\", stderr);\n        return 1;\n    }\n    int cerrado = fclose(archivo);\n    if (cerrado != 0) {\n        fputs(\"Cierre fallido\\n\", stderr);\n        return 1;\n    }\n    FILE *destino = fopen(\"c-renombrado.txt\", \"wx\");\n    if (!destino) {\n        if (remove(\"c-temporal.txt\") != 0) {\n            fputs(\"Limpieza fallida\\n\", stderr);\n            return 1;\n        }\n        fputs(\"Destino inaccesible\\n\", stderr);\n        return 1;\n    }\n    if (fclose(destino) != 0 || rename(\"c-temporal.txt\", \"c-renombrado.txt\") != 0) {\n        fputs(\"Cambio de nombre fallido\\n\", stderr);\n        return 1;\n    }\n    if (remove(\"c-renombrado.txt\") != 0) {\n        fputs(\"Limpieza fallida\\n\", stderr);\n        return 1;\n    }\n    puts(\"Temporal eliminado\");\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "En POSIX, reserva ambos nombres con modo exclusivo antes de renombrar. Un nombre ocupado se conserva.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Temporal eliminado\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "c-temporal.txt": null,
          "c-renombrado.txt": null
        },
        "textOutput": "Temporal eliminado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/archivos/serializacion",
    "remember": "Codifica campo por campo. Un volcado de una estructura puede incluir padding y el orden de bytes de la máquina.",
    "related": [
      "lenguajes/c/archivos/fread-fwrite",
      "lenguajes/c/tipos-agregados/alineacion-padding"
    ],
    "examples": [
      {
        "id": "c/archivos/serializacion/codificar-dos-medidas",
        "title": "Escribir dos enteros como bytes big endian",
        "language": "c",
        "code": "#include <limits.h>\n#include <stdio.h>\n\n_Static_assert(CHAR_BIT == 8, \"La receta requiere octetos\");\n\nstatic void codificar(unsigned int valor, unsigned char bytes[2]) {\n    bytes[0] = (unsigned char)(valor / 256u);\n    bytes[1] = (unsigned char)(valor % 256u);\n}\n\nint main(void) {\n    unsigned char bytes[4];\n    codificar(15, bytes);\n    codificar(300, bytes + 2);\n    FILE *archivo = fopen(\"medidas-codificadas.bin\", \"wbx\");\n    if (!archivo) {\n        fputs(\"Salida inaccesible\\n\", stderr);\n        return 1;\n    }\n    size_t escritos = fwrite(bytes, 1, sizeof bytes, archivo);\n    if (fclose(archivo) != 0 || escritos != sizeof bytes) {\n        fputs(\"Salida binaria incompleta\\n\", stderr);\n        return 1;\n    }\n    printf(\"Medidas: %zu\\n\", escritos / 2);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "La salida guarda primero el byte alto de cada entero de 16 bits.",
        "requirements": "Compilador con soporte C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Medidas: 2\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "medidas-codificadas.bin": [
            0,
            15,
            1,
            44
          ]
        },
        "textOutput": "Medidas: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
