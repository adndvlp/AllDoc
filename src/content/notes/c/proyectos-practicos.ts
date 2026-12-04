// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/c/proyectos-practicos/definicion",
    "remember": "Empieza por una función que reciba datos y devuelva un resultado. Decide después cómo leer los datos y mostrar ese resultado.",
    "related": [
      "lenguajes/c/proyectos-practicos/estadisticas-inventario",
      "lenguajes/c/compilacion-proyectos/definicion"
    ],
    "examples": [
      {
        "id": "c/proyectos-practicos/definicion/separar-calculo-y-salida",
        "title": "Calcular un importe antes de mostrarlo",
        "language": "c",
        "code": "#include <stdio.h>\n\nstatic long importe(int unidades, long precio_centavos) {\n    return unidades * precio_centavos;\n}\n\nint main(void) {\n    const long subtotal = importe(3, 250);\n    printf(\"Subtotal: %ld centavos\\n\", subtotal);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Calcula el importe de tres unidades en una función y muestra el resultado desde main.",
        "requirements": "Compilador C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Subtotal: 750 centavos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Subtotal: 750 centavos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/proyectos-practicos/estadisticas-inventario",
    "remember": "Multiplica las unidades por el precio en centavos. Convierte un operando a `long long` antes de multiplicar y usa un acumulador del mismo tipo.",
    "related": [
      "lenguajes/c/tipos-agregados/arrays-struct",
      "lenguajes/c/proyectos-practicos/inventario-persistente"
    ],
    "examples": [
      {
        "id": "c/proyectos-practicos/estadisticas-inventario/resumir-semilla",
        "title": "Resumir el inventario de cinco productos",
        "language": "c",
        "code": "#include <stddef.h>\n#include <stdio.h>\n\nstruct Producto {\n    int unidades;\n    long precio_centavos;\n};\n\nint main(void) {\n    const struct Producto datos[] = {{12, 500}, {4, 2500}, {0, 300}, {7, 1200}, {12, 800}};\n    const size_t cantidad = sizeof datos / sizeof datos[0];\n    long long unidades = 0;\n    long long total_centavos = 0;\n    size_t agotados = 0;\n\n    for (size_t i = 0; i < cantidad; ++i) {\n        unidades += datos[i].unidades;\n        total_centavos += (long long)datos[i].unidades * datos[i].precio_centavos;\n        agotados += datos[i].unidades == 0;\n    }\n    printf(\"productos=%zu\\nunidades=%lld\\ntotal_centavos=%lld\\nagotados=%zu\\n\",\n           cantidad, unidades, total_centavos, agotados);\n    return 0;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Obtén el total de unidades, el valor en centavos y el número de productos sin existencias a partir de cinco registros autocontenidos.",
        "requirements": "Compilador C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/proyectos-practicos/inventario-persistente",
    "remember": "Cada fila contiene ID positivo y único, nombre de 1 a 31 bytes, unidades entre 0 y 10 000 y precio entre 0 y 100 000 centavos. Los campos se separan con punto y coma. Ante un dato inválido, el programa conserva el archivo de destino. Para actualizarlo escribe primero un temporal hermano y luego lo renombra.",
    "related": [
      "lenguajes/c/proyectos-practicos/estadisticas-inventario",
      "lenguajes/c/compilacion-proyectos/make",
      "lenguajes/c/depuracion/pruebas-assert"
    ],
    "examples": [
      {
        "id": "c/proyectos-practicos/inventario-persistente/inventario",
        "title": "Cargar, validar y guardar un inventario",
        "language": "c",
        "code": "#include \"inventario.h\"\n\n#include <stdio.h>\n#include <stdlib.h>\n\nstatic const char *diagnostico(EstadoInventario estado) {\n    switch (estado) {\n        case INVENTARIO_IO: return \"error de lectura\";\n        case INVENTARIO_FORMATO: return \"registro inválido\";\n        case INVENTARIO_DUPLICADO: return \"ID duplicado\";\n        case INVENTARIO_MEMORIA: return \"memoria insuficiente\";\n        case INVENTARIO_OK: return \"sin error\";\n    }\n    return \"error desconocido\";\n}\n\nint main(int argc, char **argv) {\n    if (argc != 3) {\n        fputs(\"Uso: inventario ENTRADA SALIDA\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n\n    Inventario inventario = {0};\n    size_t linea;\n    const EstadoInventario estado = inventario_cargar(&inventario, argv[1], &linea);\n    if (estado != INVENTARIO_OK) {\n        fprintf(stderr, \"%s:%zu: %s\\n\", argv[1], linea, diagnostico(estado));\n        return EXIT_FAILURE;\n    }\n\n    Totales totales;\n    inventario_ordenar(&inventario, false);\n    if (!inventario_total(&inventario, &totales) || !inventario_guardar(&inventario, argv[2])) {\n        fprintf(stderr, \"%s: no se pudo guardar el inventario\\n\", argv[2]);\n        inventario_liberar(&inventario);\n        return EXIT_FAILURE;\n    }\n    printf(\"productos=%zu\\nunidades=%lld\\ntotal_centavos=%lld\\nagotados=%zu\\n\",\n           inventario.longitud, totales.unidades, totales.total_centavos, totales.agotados);\n    inventario_liberar(&inventario);\n    return EXIT_SUCCESS;\n}",
        "filename": "src/main.c",
        "commands": "if command -v make >/dev/null; then\n    make -s all test\nelse\n    mkdir -p build &&\n        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude \\\n            src/main.c src/inventario.c -o build/inventario &&\n        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude -DINVENTARIO_PRUEBA \\\n            tests/test_inventario.c src/inventario.c -o build/test_inventario &&\n        prueba=$(mktemp -d build/prueba.XXXXXX) &&\n        (trap 'rm -rf -- \"$prueba\"' 0; ./build/test_inventario \"$prueba\")\nfi &&\n    ./build/inventario datos/inventario.txt build/resultado.txt",
        "instructions": "Ejecuta las pruebas de carga, duplicados, orden, fallo de reserva y guardado. Después genera build/resultado.txt. Para comprobar el diagnóstico, cambia el argumento de entrada a datos/invalido.txt.",
        "requirements": "GCC o Clang con C17, biblioteca estándar y una terminal POSIX con mktemp. El comando usa Make cuando está disponible.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "include/inventario.h",
            "language": "c",
            "code": "#ifndef INVENTARIO_H\n#define INVENTARIO_H\n\n#include <stdbool.h>\n#include <stddef.h>\n\ntypedef struct {\n    int id;\n    char nombre[32];\n    int unidades;\n    long precio_centavos;\n} Producto;\n\ntypedef struct {\n    Producto *productos;\n    size_t longitud;\n    size_t capacidad;\n} Inventario;\n\ntypedef struct {\n    long long unidades;\n    long long total_centavos;\n    size_t agotados;\n} Totales;\n\ntypedef enum {\n    INVENTARIO_OK,\n    INVENTARIO_IO,\n    INVENTARIO_FORMATO,\n    INVENTARIO_DUPLICADO,\n    INVENTARIO_MEMORIA\n} EstadoInventario;\n\n/* Inicializa Inventario con {0}. Una carga fallida conserva el contenido actual. */\nEstadoInventario inventario_cargar(Inventario *inventario, const char *ruta, size_t *linea);\nconst Producto *inventario_buscar(const Inventario *inventario, int id);\nvoid inventario_ordenar(Inventario *inventario, bool por_unidades);\nbool inventario_total(const Inventario *inventario, Totales *totales);\nbool inventario_guardar(const Inventario *inventario, const char *ruta);\nvoid inventario_liberar(Inventario *inventario);\n\n#ifdef INVENTARIO_PRUEBA\nvoid inventario_limitar_reservas(size_t permitidas);\n#endif\n\n#endif"
          },
          {
            "path": "src/inventario.c",
            "language": "c",
            "code": "#include \"inventario.h\"\n\n#include <limits.h>\n#include <stdint.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n#ifdef INVENTARIO_PRUEBA\nstatic size_t reservas_permitidas = SIZE_MAX;\n\nvoid inventario_limitar_reservas(size_t permitidas) {\n    reservas_permitidas = permitidas;\n}\n#endif\n\nvoid inventario_liberar(Inventario *inventario) {\n    free(inventario->productos);\n    *inventario = (Inventario){0};\n}\n\nconst Producto *inventario_buscar(const Inventario *inventario, int id) {\n    for (size_t i = 0; i < inventario->longitud; ++i) {\n        if (inventario->productos[i].id == id) {\n            return &inventario->productos[i];\n        }\n    }\n    return NULL;\n}\n\nstatic bool asegurar_espacio(Inventario *inventario) {\n    if (inventario->longitud < inventario->capacidad) {\n        return true;\n    }\n    const size_t limite = SIZE_MAX / sizeof *inventario->productos;\n    if (inventario->capacidad > limite / 2) {\n        return false;\n    }\n    const size_t capacidad = inventario->capacidad == 0 ? 4 : inventario->capacidad * 2;\n    if (capacidad > limite) {\n        return false;\n    }\n#ifdef INVENTARIO_PRUEBA\n    if (reservas_permitidas == 0) {\n        return false;\n    }\n    if (reservas_permitidas != SIZE_MAX) {\n        --reservas_permitidas;\n    }\n#endif\n    Producto *ampliado = realloc(inventario->productos, capacidad * sizeof *ampliado);\n    if (ampliado == NULL) {\n        return false;\n    }\n    inventario->productos = ampliado;\n    inventario->capacidad = capacidad;\n    return true;\n}\n\nstatic bool decimal(const char *texto, long maximo, long *resultado) {\n    if (*texto == '\\0') {\n        return false;\n    }\n    long valor = 0;\n    for (; *texto != '\\0'; ++texto) {\n        const int digito = *texto - '0';\n        if (digito < 0 || digito > 9 || valor > (maximo - digito) / 10) {\n            return false;\n        }\n        valor = valor * 10 + digito;\n    }\n    *resultado = valor;\n    return true;\n}\n\nstatic bool leer_producto(char *texto, Producto *producto) {\n    char *campos[4] = {texto};\n    for (size_t i = 1; i < 4; ++i) {\n        char *separador = strchr(campos[i - 1], ';');\n        if (separador == NULL) {\n            return false;\n        }\n        *separador = '\\0';\n        campos[i] = separador + 1;\n    }\n    long id;\n    long unidades;\n    long precio;\n    const size_t longitud = strlen(campos[1]);\n    if (!decimal(campos[0], INT_MAX, &id) || id == 0 || longitud == 0\n        || longitud >= sizeof producto->nombre || !decimal(campos[2], 10000, &unidades)\n        || !decimal(campos[3], 100000, &precio)) {\n        return false;\n    }\n    for (size_t i = 0; i < longitud; ++i) {\n        const unsigned char letra = (unsigned char)campos[1][i];\n        if (letra < 32 || letra == 127) {\n            return false;\n        }\n    }\n    *producto = (Producto){.id = (int)id, .unidades = (int)unidades, .precio_centavos = precio};\n    memcpy(producto->nombre, campos[1], longitud + 1);\n    return true;\n}\n\nstatic EstadoInventario leer_linea(FILE *archivo, char *texto, size_t capacidad, bool *hay_linea) {\n    size_t longitud = 0;\n    int caracter;\n    while ((caracter = fgetc(archivo)) != EOF && caracter != '\\n') {\n        if (caracter == '\\0' || longitud + 1 == capacidad) {\n            return INVENTARIO_FORMATO;\n        }\n        texto[longitud++] = (char)caracter;\n    }\n    if (ferror(archivo)) {\n        return INVENTARIO_IO;\n    }\n    texto[longitud] = '\\0';\n    *hay_linea = longitud > 0 || caracter == '\\n';\n    return INVENTARIO_OK;\n}\n\nEstadoInventario inventario_cargar(Inventario *inventario, const char *ruta, size_t *linea) {\n    *linea = 0;\n    FILE *archivo = fopen(ruta, \"rb\");\n    if (archivo == NULL) {\n        return INVENTARIO_IO;\n    }\n    Inventario nuevo = {0};\n    EstadoInventario estado;\n    for (size_t numero = 1; ; ++numero) {\n        char texto[sizeof(int) * CHAR_BIT + 48];\n        bool hay_linea;\n        estado = leer_linea(archivo, texto, sizeof texto, &hay_linea);\n        if (estado == INVENTARIO_OK && !hay_linea) {\n            break;\n        }\n        *linea = numero;\n        if (estado != INVENTARIO_OK) {\n            break;\n        }\n        Producto producto;\n        if (!leer_producto(texto, &producto)) {\n            estado = INVENTARIO_FORMATO;\n            break;\n        }\n        if (inventario_buscar(&nuevo, producto.id) != NULL) {\n            estado = INVENTARIO_DUPLICADO;\n            break;\n        }\n        if (!asegurar_espacio(&nuevo)) {\n            estado = INVENTARIO_MEMORIA;\n            break;\n        }\n        nuevo.productos[nuevo.longitud++] = producto;\n    }\n    if (fclose(archivo) != 0 && estado == INVENTARIO_OK) {\n        estado = INVENTARIO_IO;\n    }\n    if (estado == INVENTARIO_OK) {\n        inventario_liberar(inventario);\n        *inventario = nuevo;\n    } else {\n        inventario_liberar(&nuevo);\n    }\n    return estado;\n}\n\nstatic int por_id(const void *a, const void *b) {\n    const Producto *izq = a;\n    const Producto *der = b;\n    return (izq->id > der->id) - (izq->id < der->id);\n}\n\nstatic int por_existencias(const void *a, const void *b) {\n    const Producto *izq = a;\n    const Producto *der = b;\n    if (izq->unidades == der->unidades) {\n        return por_id(a, b);\n    }\n    return (izq->unidades > der->unidades) - (izq->unidades < der->unidades);\n}\n\nvoid inventario_ordenar(Inventario *inventario, bool por_unidades) {\n    if (inventario->longitud > 1) {\n        qsort(inventario->productos, inventario->longitud, sizeof *inventario->productos,\n              por_unidades ? por_existencias : por_id);\n    }\n}\n\nbool inventario_total(const Inventario *inventario, Totales *totales) {\n    Totales suma = {0};\n    for (size_t i = 0; i < inventario->longitud; ++i) {\n        const Producto *producto = &inventario->productos[i];\n        const long long importe = (long long)producto->unidades * producto->precio_centavos;\n        if (suma.total_centavos > LLONG_MAX - importe || suma.unidades > LLONG_MAX - producto->unidades) {\n            return false;\n        }\n        suma.total_centavos += importe;\n        suma.unidades += producto->unidades;\n        suma.agotados += producto->unidades == 0;\n    }\n    *totales = suma;\n    return true;\n}\n\nbool inventario_guardar(const Inventario *inventario, const char *ruta) {\n    const size_t longitud = strlen(ruta);\n    const char sufijo[] = \".tmp\";\n    if (longitud > SIZE_MAX - sizeof sufijo) {\n        return false;\n    }\n    char *temporal = malloc(longitud + sizeof sufijo);\n    if (temporal == NULL) {\n        return false;\n    }\n    memcpy(temporal, ruta, longitud);\n    memcpy(temporal + longitud, sufijo, sizeof sufijo);\n\n    FILE *archivo = fopen(temporal, \"wbx\");\n    if (archivo == NULL) {\n        free(temporal);\n        return false;\n    }\n    bool escrito = true;\n    for (size_t i = 0; i < inventario->longitud; ++i) {\n        const Producto *p = &inventario->productos[i];\n        if (fprintf(archivo, \"%d;%s;%d;%ld\\n\", p->id, p->nombre, p->unidades, p->precio_centavos) < 0) {\n            escrito = false;\n            break;\n        }\n    }\n    if (fclose(archivo) != 0) {\n        escrito = false;\n    }\n    const bool guardado = escrito && rename(temporal, ruta) == 0;\n    if (!guardado) {\n        remove(temporal);\n    }\n    free(temporal);\n    return guardado;\n}"
          },
          {
            "path": "tests/test_inventario.c",
            "language": "c",
            "code": "#include \"inventario.h\"\n\n#include <assert.h>\n#include <stdint.h>\n#include <stdio.h>\n#include <string.h>\n\nstatic void ruta_en(char *ruta, size_t capacidad, const char *directorio, const char *nombre) {\n    const int longitud = snprintf(ruta, capacidad, \"%s/%s\", directorio, nombre);\n    assert(longitud >= 0 && (size_t)longitud < capacidad);\n}\n\nstatic void escribir(const char *ruta, const void *contenido, size_t bytes) {\n    FILE *archivo = fopen(ruta, \"wbx\");\n    assert(archivo != NULL);\n    assert(fwrite(contenido, 1, bytes, archivo) == bytes);\n    assert(fclose(archivo) == 0);\n}\n\nstatic void comprobar_semilla(Inventario *inventario) {\n    Totales total;\n    assert(inventario->longitud == 5 && inventario->capacidad >= 5);\n    assert(inventario_total(inventario, &total));\n    assert(total.unidades == 35 && total.total_centavos == 34000 && total.agotados == 1);\n\n    const Producto *regla = inventario_buscar(inventario, 102);\n    assert(regla != NULL && strcmp(regla->nombre, \"Regla\") == 0);\n    assert(inventario_buscar(inventario, 999) == NULL);\n    inventario_ordenar(inventario, true);\n    const int orden_unidades[] = {105, 101, 102, 103, 104};\n    for (size_t i = 0; i < inventario->longitud; ++i) {\n        assert(inventario->productos[i].id == orden_unidades[i]);\n    }\n    inventario_ordenar(inventario, false);\n    for (size_t i = 0; i < inventario->longitud; ++i) {\n        assert(inventario->productos[i].id == 101 + (int)i);\n    }\n}\n\nstatic void comprobar_formatos(const char *directorio, Inventario *inventario) {\n    char ruta[512];\n    size_t linea;\n    const struct {\n        const char *texto;\n        EstadoInventario estado;\n    } casos[] = {\n        {\"9;Ok;1;2\\n9;Duplicado;2;3\\n\", INVENTARIO_DUPLICADO},\n        {\"9;Ok;1;2\\n0;Id cero;1;2\\n\", INVENTARIO_FORMATO},\n        {\"9;Ok;1;2\\n3;Excede;10001;4\\n\", INVENTARIO_FORMATO},\n        {\"9;Ok;1;2\\n3;Excede;1;100001\\n\", INVENTARIO_FORMATO},\n        {\"9;Ok;1;2\\n3;Nombre demasiado largo para el campo;1;4\\n\", INVENTARIO_FORMATO},\n        {\"9;Ok;1;2\\n3;Otro;1;2;5\\n\", INVENTARIO_FORMATO},\n    };\n    for (size_t i = 0; i < sizeof casos / sizeof casos[0]; ++i) {\n        char nombre[32];\n        snprintf(nombre, sizeof nombre, \"entrada-%zu.txt\", i);\n        ruta_en(ruta, sizeof ruta, directorio, nombre);\n        escribir(ruta, casos[i].texto, strlen(casos[i].texto));\n        assert(inventario_cargar(inventario, ruta, &linea) == casos[i].estado && linea == 2);\n        assert(inventario->longitud == 5);\n    }\n\n    const char binario[] = \"1;A\\0B;2;3\\n\";\n    ruta_en(ruta, sizeof ruta, directorio, \"binario.txt\");\n    escribir(ruta, binario, sizeof binario - 1);\n    assert(inventario_cargar(inventario, ruta, &linea) == INVENTARIO_FORMATO && linea == 1);\n\n    assert(inventario_cargar(inventario, \"datos/invalido.txt\", &linea) == INVENTARIO_FORMATO && linea == 1);\n    inventario_limitar_reservas(1);\n    assert(inventario_cargar(inventario, \"datos/inventario.txt\", &linea) == INVENTARIO_MEMORIA && linea == 5);\n    inventario_limitar_reservas(SIZE_MAX);\n    comprobar_semilla(inventario);\n}\n\nstatic void comprobar_guardado(const char *directorio, const Inventario *inventario) {\n    char salida[512];\n    char temporal[512];\n    ruta_en(salida, sizeof salida, directorio, \"resultado.txt\");\n    ruta_en(temporal, sizeof temporal, directorio, \"resultado.txt.tmp\");\n    escribir(salida, \"anterior\\n\", 9);\n    escribir(temporal, \"ocupado\\n\", 8);\n    assert(!inventario_guardar(inventario, salida));\n\n    char contenido[10];\n    FILE *archivo = fopen(salida, \"rb\");\n    assert(archivo != NULL);\n    assert(fread(contenido, 1, sizeof contenido, archivo) == 9);\n    assert(memcmp(contenido, \"anterior\\n\", 9) == 0);\n    assert(fclose(archivo) == 0);\n\n    assert(remove(temporal) == 0);\n    assert(inventario_guardar(inventario, salida));\n    assert(fopen(temporal, \"rb\") == NULL);\n}\n\nint main(int argc, char **argv) {\n    assert(argc == 2);\n    Inventario inventario = {0};\n    size_t linea;\n    assert(inventario_cargar(&inventario, \"datos/inventario.txt\", &linea) == INVENTARIO_OK);\n    comprobar_semilla(&inventario);\n    comprobar_formatos(argv[1], &inventario);\n    comprobar_guardado(argv[1], &inventario);\n\n    char ruta[512];\n    ruta_en(ruta, sizeof ruta, argv[1], \"sin-salto.txt\");\n    const char fila[] = \"1;Limite;10000;100000\";\n    escribir(ruta, fila, sizeof fila - 1);\n    assert(inventario_cargar(&inventario, ruta, &linea) == INVENTARIO_OK);\n    Totales total;\n    assert(inventario_total(&inventario, &total) && total.total_centavos == 1000000000LL);\n\n    ruta_en(ruta, sizeof ruta, argv[1], \"vacio.txt\");\n    escribir(ruta, \"\", 0);\n    assert(inventario_cargar(&inventario, ruta, &linea) == INVENTARIO_OK);\n    assert(inventario.longitud == 0 && inventario_buscar(&inventario, 1) == NULL);\n    assert(inventario_total(&inventario, &total) && total.unidades == 0\n           && total.total_centavos == 0 && total.agotados == 0);\n    inventario_ordenar(&inventario, true);\n    inventario_liberar(&inventario);\n    inventario_liberar(&inventario);\n    assert(inventario.productos == NULL && inventario.capacidad == 0);\n    return 0;\n}"
          },
          {
            "path": "Makefile",
            "language": "makefile",
            "code": "CC ?= cc\nBUILD ?= build\nESTRICTO = -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude\n\n.PHONY: all test clean\nall: $(BUILD)/inventario\n\n$(BUILD):\n\tmkdir -p $@\n\n$(BUILD)/main.o: src/main.c include/inventario.h | $(BUILD)\n\t$(CC) $(CPPFLAGS) $(CFLAGS) $(ESTRICTO) -c $< -o $@\n\n$(BUILD)/inventario.o: src/inventario.c include/inventario.h | $(BUILD)\n\t$(CC) $(CPPFLAGS) $(CFLAGS) $(ESTRICTO) -c $< -o $@\n\n$(BUILD)/inventario: $(BUILD)/main.o $(BUILD)/inventario.o\n\t$(CC) $(CFLAGS) $(LDFLAGS) $^ -o $@\n\n$(BUILD)/test_inventario: tests/test_inventario.c src/inventario.c include/inventario.h | $(BUILD)\n\t$(CC) $(CPPFLAGS) $(CFLAGS) $(ESTRICTO) -UNDEBUG -DINVENTARIO_PRUEBA tests/test_inventario.c src/inventario.c $(LDFLAGS) -o $@\n\ntest: $(BUILD)/test_inventario\n\t@prueba=$$(mktemp -d \"$(BUILD)/prueba.XXXXXX\") || exit 1; \\\n\t    trap 'rm -rf -- \"$$prueba\"' 0; \\\n\t    $(BUILD)/test_inventario \"$$prueba\"\n\nclean:\n\trm -f -- \"$(BUILD)/inventario\" \"$(BUILD)/test_inventario\" \"$(BUILD)/main.o\" \"$(BUILD)/inventario.o\""
          }
        ],
        "archive": "proyectos/proyectos-practicos/inventario-persistente/inventario.zip",
        "inputFiles": [
          "datos/inventario.txt",
          "datos/invalido.txt"
        ],
        "expectedFiles": {
          "build/resultado.txt": "101;Cuaderno;4;2500\n102;Regla;7;1200\n103;Lapiz;12;500\n104;Lapiz color;12;800\n105;Goma;0;300\n"
        },
        "textOutput": "productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/c/proyectos-practicos/frecuencias-palabras",
    "remember": "Esta versión separa por espacios en blanco, conserva mayúsculas y puntuación y ordena por bytes. Admite hasta 32 palabras distintas de 31 bytes cada una.",
    "related": [
      "lenguajes/c/estructuras-datos/conjuntos",
      "lenguajes/c/archivos/texto-lineas"
    ],
    "examples": [
      {
        "id": "c/proyectos-practicos/frecuencias-palabras/contar-palabras",
        "title": "Contar palabras de un archivo",
        "language": "c",
        "code": "#include <ctype.h>\n#include <stdbool.h>\n#include <stdint.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nenum {CAPACIDAD = 32, TEXTO = 32};\n\nstruct Frecuencia {\n    char palabra[TEXTO];\n    size_t veces;\n};\n\nstatic int siguiente(FILE *entrada, char palabra[TEXTO]) {\n    int c;\n    do {\n        c = fgetc(entrada);\n    } while (c != EOF && isspace((unsigned char)c));\n    if (c == EOF) {\n        return ferror(entrada) ? -1 : 0;\n    }\n\n    size_t longitud = 0;\n    do {\n        if (c == '\\0' || longitud == TEXTO - 1) {\n            return -1;\n        }\n        palabra[longitud++] = (char)c;\n        c = fgetc(entrada);\n    } while (c != EOF && !isspace((unsigned char)c));\n    palabra[longitud] = '\\0';\n    return ferror(entrada) ? -1 : 1;\n}\n\nstatic bool registrar(struct Frecuencia *datos, size_t *usados, const char *palabra) {\n    size_t i = 0;\n    while (i < *usados && strcmp(datos[i].palabra, palabra) != 0) {\n        ++i;\n    }\n    if (i == *usados) {\n        if (*usados == CAPACIDAD) {\n            return false;\n        }\n        memcpy(datos[i].palabra, palabra, strlen(palabra) + 1);\n        datos[i].veces = 0;\n        ++*usados;\n    }\n    if (datos[i].veces == SIZE_MAX) {\n        return false;\n    }\n    ++datos[i].veces;\n    return true;\n}\n\nstatic int por_palabra(const void *a, const void *b) {\n    const struct Frecuencia *izq = a;\n    const struct Frecuencia *der = b;\n    return strcmp(izq->palabra, der->palabra);\n}\n\nint main(void) {\n    FILE *entrada = fopen(\"datos/palabras.txt\", \"rb\");\n    if (entrada == NULL) {\n        fputs(\"No se pudo abrir datos/palabras.txt\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n    struct Frecuencia datos[CAPACIDAD];\n    size_t usados = 0;\n    char palabra[TEXTO];\n    int estado;\n    while ((estado = siguiente(entrada, palabra)) > 0) {\n        if (!registrar(datos, &usados, palabra)) {\n            estado = -1;\n            break;\n        }\n    }\n    if (fclose(entrada) != 0 || estado < 0) {\n        fputs(\"No se pudieron contar las palabras\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n    qsort(datos, usados, sizeof datos[0], por_palabra);\n    for (size_t i = 0; i < usados; ++i) {\n        printf(\"%s=%zu\\n\", datos[i].palabra, datos[i].veces);\n    }\n    return EXIT_SUCCESS;\n}",
        "filename": "main.c",
        "commands": "cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&\n    ./programa",
        "instructions": "Lee los datos de práctica y muestra cada palabra y su frecuencia en orden lexicográfico.",
        "requirements": "Compilador C17, biblioteca estándar y una terminal POSIX.",
        "profile": "c17-hosted",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "array=1\nc=2\nmemoria=2\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/palabras.txt"
        ],
        "textOutput": "array=1\nc=2\nmemoria=2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
