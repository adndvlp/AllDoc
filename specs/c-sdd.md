# AllDoc — SDD de C

**Estado:** propuesta de diseño para revisión · **Fecha:** 29 de noviembre de 2026 · **Fuente de contenido prevista:** `specs/c.md`.

Este documento define el alcance y los puntos de implementación; no implica que el catálogo, el editor o el compilador de navegador estén ya integrados. Los puntos se implementarán individualmente cuando se soliciten.

## 1. Punto de partida y alcance

### Objetivo y perfil de referencia

Incorporar C a **Lenguajes → C → Grupo → Ficha** como referencia rápida en español, desde el primer programa hasta la gestión explícita de memoria, la biblioteca estándar y la construcción de proyectos. Cada ficha debe ser consultable de forma independiente y enlazar sus prerrequisitos. La progresión se apoya principalmente en los cinco libros adjuntos; las especificaciones y la documentación de herramientas resuelven diferencias de versión y portabilidad.

**Decisión propuesta:** usar **ISO C17 (ISO/IEC 9899:2018)** como base de los ejemplos, con anotaciones C89/C90, C99 y C11 donde cambie el significado, y fichas complementarias de **C23 (ISO/IEC 9899:2024)**. C23 es una edición publicada, no una propuesta futura; C2y sigue en desarrollo según [WG14, estado de los proyectos][N1][N1]. C17 permite reutilizar la mayor parte del material y fijar un modo explícito común a GCC y Clang, sin depender de su modo por defecto [N2][N2], [N3][N3]. No se promete cobertura exhaustiva de toda la biblioteca estándar ni de las extensiones opcionales.

| Componente | Alcance propuesto |
| --- | --- |
| Lenguaje | ISO C17, programa alojado (`hosted`); notas por edición. |
| Compiladores de referencia locales | GCC y Clang; `-std=c17 -Wall -Wextra -Wpedantic -pedantic-errors`; registrar versiones reales. Para C23 usar `-std=c23` si se admite y comprobar cada función de biblioteca. |
| Biblioteca | Biblioteca ISO C del destino; no confundir cabeceras, implementación de libc y funciones del lenguaje. |
| Entorno navegador candidato | Clang/LLD compilados a WebAssembly, sysroot WASI y host WASI Preview 1 en Worker; pendiente de prueba técnica. |
| Construcción local | Ficheros `.c`, `.h`, objetos, enlazado, Make y depuración; Linux/macOS con shell POSIX como entorno de referencia; Windows mediante WSL o GCC/Clang nativos con comandos adaptados. |
| Otros entornos | POSIX, Win32, SDL, `curses`, GLib, sistemas embebidos y concurrencia: límites y variantes, no equivalentes automáticos al C ISO. |

No se requieren conocimientos previos de otro lenguaje. Para los ejemplos locales: editor de texto, terminal y compilador C con biblioteca de desarrollo. Más adelante se incorporan Make y depurador. Para los ejemplos integrados no se exigirá instalar el compilador. Distinguir desde el principio preprocesador, compilación, ensamblado, enlace y ejecución. En entornos freestanding la entrada y biblioteca pueden diferir de un programa hosted [N4 §5.1][N4].

### Inventario de las fuentes y transformación editorial

| ID | Material inicial y edición | Aporte y destino |
| --- | --- | --- |
| F1 | Andrés Marzal e Isabel Gracia, *Introducción a la programación con C*, UJI, Sapientia 29, ISBN 978-84-693-0143-2; enfoque C99 (cap. 1). | Eje principal de la progresión: cap. 1, fundamentos; cap. 2, arrays, cadenas y registros; cap. 3, funciones, recursión, módulos; cap. 4, memoria dinámica y listas; cap. 5, archivos; apéndices A–B, tipos y entrada. Conservar la profundidad en memoria y ficheros, dividir funciones de biblioteca en fichas. |
| F2 | Gorka Urrutia, *Programación en C para principiantes*, copia de 133 páginas, sin edición ISO identificada en portada. | Caps. 1–10: iniciación, tipos, operadores, entrada/salida, control, funciones, punteros y arrays. Conservar accesibilidad para principiantes; sustituir dependencias de consola antiguas por ejemplos portables y separar el diagnóstico del desbordamiento según tipo. |
| F3 | J. García de Jalón y otros, *Aprenda lenguaje ANSI C como si estuviera en Primero*, Universidad de Navarra, febrero de 1998, anterior a C99. | Caps. 1–5: léxico, tipos, constantes y control; caps. 6–8: punteros, agregados, funciones y E/S; caps. 9–11: preprocesador, `typedef`, memoria y bibliotecas. Usar como referencia de C90 y para organizar fichas, sin trasladar supuestos de plataformas de los noventa. |
| F4 | Nacho Cabanes, *Fundamentos de programación en C*, revisión 0.95. | Caps. 0–5: práctica temprana, control y datos; cap. 6: ficheros; caps. 7–9: funciones, depuración, memoria, listas y árboles; caps. 10–11: bibliotecas dependientes del sistema, bits, módulos y Make. Separar bibliotecas externas y técnicas nativas del núcleo ISO. |
| F5 | Miguel Toro Bonilla, *Algoritmos y tipos de datos en C*, Editorial Universidad de Sevilla, 2023, DOI 10.12795/9788447225088. | Págs. 11–33: repaso del lenguaje; 34–57: diseño de tipos y precondiciones; 58–79: listas, ordenación, hash, conjuntos y multimapas; 80–119: iteradores, acumuladores y agrupaciones; 120–150: árboles, matrices y casos integradores. Base de la ampliación de algoritmos, no confundir sus tipos propios con APIs ISO C. |
| F6 | Adjunto `https-es.wikibooks.org-wiki-Programaci%C3%B3n_en_C.txt`: contiene solamente una indicación de consultar la web. | Se consultó el [índice público de Wikilibros][W1], revisión 435968; complemento para cobertura de compilación, errores, matrices dinámicas y temas externos (sockets, GLib, paralelismo). No se realizó un rastreo exhaustivo de todas las subpáginas. |

Los ejemplos y las definiciones se redactarán desde cero. No se trasladarán fragmentos extensos, figuras ni código de los libros; sus condiciones de licencia son distintas (en particular, F1 y F5 tienen restricciones no comerciales; F5 también sin derivadas). El índice y capítulos indicados son el mapa de cobertura, no la estructura literal que se publicará.

### Correcciones y complementos necesarios

| Tema | Diferencia en el material | Tratamiento en AllDoc |
| --- | --- | --- |
| `main` | F2 cap. 1 admite `void main()` como variante; F5 p. 12 lo muestra. | `int main(void)` o `int main(int argc, char *argv[])` para hosted. Retorno explícito por claridad; llegar al final de `main` equivale a devolver cero desde C99 [N4 §5.1.2.2][N4]. |
| Declaraciones | F5 p. 15 exige el inicio de bloque; F1 cap. 1 distingue C99. | Declarar cerca del primer uso en C17; marcar la restricción histórica C90. |
| `bool` | F5 p. 13 lo presenta entre los tipos básicos. | En C17, `_Bool` y macros de `<stdbool.h>`; en C23 `bool`, `true` y `false` pasan a ser palabras clave; `true` y `false` son constantes predefinidas. |
| Cadenas | F1 apéndice B y F4 cap. 5 incluyen `gets`; F5 p. 15 atribuye a `strlen` retorno `int`. | `gets` eliminado en C11, no se ofrece como práctica. `fgets` y validación; `strlen` retorna `size_t`, se imprime con `%zu` [N4 §7.24.6.3][N4]. |
| Tamaños y overflow | F2 cap. 3, F3 cap. 2, F4 cap. 2 presentan representación y rangos. | No fijar tamaños universales; usar `CHAR_BIT`, `sizeof`, límites y tipos de ancho exacto cuando existan. Separar aritmética unsigned modular de overflow signed indefinido [N4 §§5.2.4.2, 6.2.5, 6.5][N4]. |
| Parámetros | F1 cap. 3 y F3 cap. 7 hablan de paso por referencia. | C pasa argumentos por valor, también punteros; las modificaciones indirectas permiten obtener el efecto de referencia. Distinguir arrays de parámetros ajustados a puntero [N4 §§6.5.2.2, 6.7.6.3][N4]. |
| Consola y sistema | F2 caps. 1–2 y F4 cap. 10 contienen `conio.h`, `system("PAUSE")`, `gotoxy`, `clrscr`, SDL. | No enseñarlos como C estándar. Explicar alternativas portables y reservar instrucciones externas específicas. |
| Reglas y herramientas modernas | Cobertura desigual en las cinco fuentes. | Añadir alineación, duración/enlace, UB, orden de evaluación, `restrict`, `_Generic`, inicializadores designados, sanitizadores, comprobación de errores y notas C23. |

Las afirmaciones C17 se contrastarán con [N4][N4] (borrador público C11 para cláusulas compartidas), [N1][N1] y las correcciones WG14. Para C23, contrastar con el borrador próximo N3096 [N5][N5], las diferencias de implementación [N2][N2], [N3][N3] y pruebas de libc; no presentar borradores como la edición ISO definitiva.

### Bloques de publicación

- **A — Inicio:** estructura, tipos, expresiones, salida, control. Primera publicación de contenido, tras validar el contrato.
- **B — Datos y funciones:** modularidad, punteros, arrays, texto y entrada validada.
- **C — Memoria y persistencia:** tipos agregados, memoria dinámica, archivos y biblioteca estándar.
- **D — Proyecto y calidad:** preprocesador, construcción, depuración, límites y portabilidad.
- **E — Algoritmos aplicados:** estructuras de datos y ejercicio integrador.
- **F — Ampliaciones:** C23, concurrencia y plataformas, con requisitos declarados.

## 2. Temario y dependencias

Cada fila es un grupo bajo C. En «Fichas ordenadas», el formato `Título (clave)` fija el árbol y el orden de navegación; las claves son locales al grupo. Toda fila comienza con **Definición (`definicion`)**. El ID canónico global se forma con `c/<grupo>/<ficha>`. Los prerrequisitos son claves de grupo; se admiten enlaces a fichas concretas de un grupo posterior para aclaraciones, sin requerirlas para ejecutar el ejemplo actual. Las letras corresponden a los bloques de publicación anteriores.

| Grupo (`clave`) | Bloque · prerrequisitos | Fichas ordenadas |
| --- | --- | --- |
| Introducción (`introduccion`) | A · ninguno | Definición (`definicion`); Historia y estándares (`estandares`); Programa mínimo (`programa-minimo`); `main` (`main`); Compilar y ejecutar (`compilar-ejecutar`); Identificadores y palabras clave (`identificadores`); Comentarios (`comentarios`); Bloques y sentencias (`bloques-sentencias`); Cabeceras y biblioteca estándar (`cabeceras-biblioteca`). |
| Tipos de datos (`tipos-datos`) | A · introduccion | Definición (`definicion`); `char` (`char`); Enteros `short`, `int`, `long`, `long long` (`enteros`); `signed` y `unsigned` (`signed-unsigned`); `float`, `double`, `long double` (`flotantes`); `_Bool` y `bool` (`bool`); `void` (`void`); Literales y sufijos (`literales`); Bases decimal, octal y hexadecimal (`bases-numericas`); Bits y bytes (`bits-bytes`); `sizeof` (`sizeof`); `<limits.h>` y `<float.h>` (`limites`); `<stdint.h>` y `<inttypes.h>` (`enteros-ancho-fijo`); Conversiones implícitas y promociones (`conversiones-implicitas`); Conversión explícita / cast (`cast`); Desbordamiento y precisión (`desbordamiento-precision`). |
| Variables y constantes (`variables-constantes`) | A · tipos-datos | Definición (`definicion`); Declaración y definición (`declaracion-definicion`); Inicialización (`inicializacion`); Asignación (`asignacion`); `const` (`const`); Constantes simbólicas (`constantes-simbolicas`); Ámbito local y global (`ambito`); Duración de almacenamiento (`duracion`); `auto` y `register` (`auto-register`); `static` (`static`); `extern` y enlace (`extern-enlace`); `volatile` (`volatile`). |
| Operadores y expresiones (`operadores`) | A · variables-constantes | Definición (`definicion`); Aritméticos (`aritmeticos`); División entera y resto (`division-resto`); Incremento y decremento (`incremento-decremento`); Asignación compuesta (`asignacion-compuesta`); Comparación (`comparacion`); Lógicos y cortocircuito (`logicos`); Operador condicional `?:` (`condicional`); Operadores bit a bit (`bit-a-bit`); Desplazamientos (`desplazamientos`); Operador coma (`coma`); Precedencia y asociatividad (`precedencia`); Orden de evaluación y secuenciación (`orden-evaluacion`). |
| Salida estándar (`salida-estandar`) | A · tipos-datos, operadores | Definición (`definicion`); `printf` (`printf`); Especificadores de formato (`formatos`); Secuencias de escape (`escapes`); `puts` (`puts`); `putchar` (`putchar`); `stdout` y `stderr` (`flujos-salida`); `fprintf` a `stderr` (`fprintf-stderr`). |
| Control de flujo (`control-flujo`) | A · operadores, salida-estandar | Definición (`definicion`); `if` y `else` (`if-else`); `switch`, `case`, `default` (`switch`); `while` (`while`); `do...while` (`do-while`); `for` (`for`); `break` (`break`); `continue` (`continue`); Bucles anidados (`bucles-anidados`); `goto` y etiquetas (`goto`). |
| Funciones (`funciones`) | B · control-flujo | Definición (`definicion`); Prototipos (`prototipos`); Definición y llamada (`definicion-llamada`); Parámetros por valor (`parametros-valor`); `return` y `void` (`return`); Recursión (`recursion`); `inline` (`inline`); `main` con argumentos (`argc-argv`, retomar con arrays/punteros); Pila de llamadas (`pila-llamadas`). |
| Punteros (`punteros`) | B · funciones, variables-constantes | Definición (`definicion`); Dirección `&` (`direccion`); Indirección `*` (`indireccion`); `NULL` (`null`); `void *` (`void-pointer`); Punteros y `const` (`punteros-const`); Punteros como argumentos (`parametros-puntero`); Punteros como retorno (`retorno-puntero`); Punteros a punteros (`doble-puntero`); Punteros a funciones (`punteros-funciones`); `restrict` (`restrict`); Validez y vida del objeto apuntado (`validez-puntero`). |
| Arrays (`arrays`) | B · control-flujo, punteros | Definición (`definicion`); Declaración e inicialización (`declaracion-inicializacion`); Índices y recorrido (`indices-recorrido`); Longitud y `sizeof` (`longitud`); Arrays y punteros (`arrays-punteros`); Aritmética y comparación de punteros (`aritmetica-punteros`); Arrays como parámetros (`parametros-array`); Arrays multidimensionales (`multidimensionales`); Arrays de punteros (`arrays-punteros-elementos`); VLA (`vla`, soporte opcional en C17); Inicializadores designados (`inicializadores-designados`). |
| Cadenas de caracteres (`cadenas`) | B · arrays | Definición (`definicion`); Terminador `\0` y capacidad (`terminador-capacidad`); Literales y arrays de `char` (`literales-arrays`); `strlen` (`strlen`); `strcpy` y `strncpy` (`strcpy-strncpy`); `strcat` y `strncat` (`strcat-strncat`); `strcmp` y `strncmp` (`strcmp-strncmp`); `strchr` y `strrchr` (`strchr-strrchr`); `strstr` (`strstr`); `strtok` (`strtok`); `snprintf` y `sprintf` (`snprintf-sprintf`); `memcpy` (`memcpy`); `memmove` (`memmove`); `memset` (`memset`); `memcmp` (`memcmp`); `<ctype.h>` (`ctype`). |
| Entrada y validación (`entrada-estandar`) | B · cadenas, punteros | Definición (`definicion`); `stdin` y `EOF` (`stdin-eof`); `scanf` (`scanf`); `getchar` (`getchar`); `fgets` (`fgets`); `sscanf` (`sscanf`); `strtol` y `strtoul` (`strtol-strtoul`); `strtod` (`strtod`); `atoi` y limitaciones (`atoi`); Validar rangos y errores de lectura (`validacion`); Entrada truncada y limpieza de línea (`entrada-truncada`); `gets` (histórico, no ejecutar) (`gets-historico`). |
| Tipos agregados (`tipos-agregados`) | C · arrays, cadenas, punteros | Definición (`definicion`); `struct` (`struct`); Acceso `.` y `->` (`acceso-miembros`); Arrays de estructuras (`arrays-struct`); Estructuras anidadas (`struct-anidadas`); Copia y paso de estructuras (`copia-struct`); `enum` (`enum`); `union` (`union`); `typedef` (`typedef`); Campos de bits (`campos-bits`); Alineación y padding (`alineacion-padding`); `offsetof` y `_Alignof` (`offsetof-alignof`); Tipos incompletos y miembros flexibles (`tipos-incompletos`). |
| Memoria dinámica (`memoria-dinamica`) | C · tipos-agregados, punteros | Definición (`definicion`); Almacenamiento automático, estático y asignado (`almacenamiento`); `malloc` (`malloc`); `calloc` (`calloc`); `realloc` (`realloc`); `free` (`free`); Propiedad y responsabilidad de liberar (`propiedad`); Fallos de reserva y cálculo de tamaño (`fallo-reserva`); Arrays y cadenas dinámicos (`arrays-dinamicos`); Matrices dinámicas (`matrices-dinamicas`); Fugas, doble liberación y punteros colgantes (`errores-memoria`). |
| Archivos (`archivos`) | C · entrada-estandar, tipos-agregados, memoria-dinamica | Definición (`definicion`); `FILE *` (`file`); `fopen` y modos (`fopen`); `fclose` (`fclose`); `fgetc` y `fputc` (`fgetc-fputc`); `fgets` y `fputs` en archivos (`texto-lineas`); `fprintf` y `fscanf` (`archivo-formato`); `fread` y `fwrite` (`fread-fwrite`); `feof`, `ferror`, `clearerr` (`estado-flujo`); `fseek`, `ftell`, `rewind` (`posicionamiento`); `fflush` (`fflush`); `remove` y `rename` (`remove-rename`); Texto, binario y serialización portable (`serializacion`). |
| Biblioteca estándar (`biblioteca-estandar`) | C · funciones, entrada-estandar, memoria-dinamica | Definición (`definicion`); `<math.h>` y `sqrt`, `pow`, `floor`, `ceil` (`math`); `abs`, `labs`, `fabs` (`valor-absoluto`); `rand` y `srand` (`rand-srand`); `<time.h>` (`time`); `errno` y `perror` (`errno-perror`); `assert` (`assert`); `exit`, `EXIT_SUCCESS`, `EXIT_FAILURE`, `atexit` (`exit`); `qsort` (`qsort`); `bsearch` (`bsearch`); `<stdarg.h>` y funciones variádicas (`stdarg`); `<complex.h>` y `<tgmath.h>` (`complex-tgmath`, según soporte); `<locale.h>`, `<wchar.h>`, `<uchar.h>` (`texto-localizacion`); Índice de cabeceras (`indice-cabeceras`, enlaces canónicos, sin duplicar fichas). |
| Preprocesador (`preprocesador`) | D · funciones, tipos-agregados | Definición (`definicion`); `#include` (`include`); `#define` (`define`); Macros con argumentos (`macros-argumentos`); Macros variádicas (`macros-variadicas`); `#` y `##` (`stringify-concat`); `#undef` (`undef`); `#if`, `#ifdef`, `#ifndef`, `#elif`, `#else`, `#endif` (`condicional`); Guardas de inclusión (`include-guards`); Macros predefinidas (`macros-predefinidas`); `#error`, `#line`, `#pragma` (`otras-directivas`). |
| Compilación y proyectos (`compilacion-proyectos`) | D · preprocesador | Definición (`definicion`); Fases de traducción (`fases-traduccion`); Unidades de traducción (`unidades-traduccion`); Archivos `.h` y `.c` (`headers-fuentes`); Compilación separada y enlazado (`compilacion-separada`); Bibliotecas estáticas (`bibliotecas-estaticas`); Bibliotecas dinámicas (`bibliotecas-dinamicas`, nativo); Make y Makefile (`make`); API pública y tipos opacos (`tipos-opacos`); Integración con C++ (`interop-cpp`, nativo). |
| Errores y depuración (`depuracion`) | D · compilacion-proyectos, memoria-dinamica | Definición (`definicion`); Errores de sintaxis y restricciones (`errores-compilacion`); Errores de enlace (`errores-enlace`); Advertencias (`advertencias`); Códigos de salida (`codigos-salida`); Comportamiento indefinido (`ub`); Comportamiento no especificado y definido por implementación (`comportamientos`); GDB y LLDB (`depuradores`); AddressSanitizer y UndefinedBehaviorSanitizer (`sanitizers`); Pruebas con `assert` (`pruebas-assert`); Portabilidad y ABI (`portabilidad-abi`). |
| Algoritmos (`algoritmos`) | E · arrays, funciones, biblioteca-estandar, depuracion | Definición (`definicion`); Búsqueda lineal (`busqueda-lineal`); Búsqueda binaria (`busqueda-binaria`); Ordenación por selección (`seleccion`); Ordenación por inserción (`insercion`); Burbuja (`burbuja`); Mergesort (`mergesort`); Quicksort (`quicksort`); Complejidad y casos de prueba (`complejidad`); Operaciones de matrices (`operaciones-matrices`). |
| Estructuras de datos (`estructuras-datos`) | E · algoritmos, memoria-dinamica, compilacion-proyectos | Definición (`definicion`); Vector redimensionable (`vector-dinamico`); Lista simplemente enlazada (`lista-simple`); Lista doblemente enlazada (`lista-doble`); Pila (`pila`); Cola (`cola`); Árbol binario y recorridos (`arbol-binario`); Árbol binario de búsqueda (`arbol-busqueda`); Tabla hash (`tabla-hash`); Conjuntos y multiconjuntos (`conjuntos`); Mapas y multimapas (`mapas`); Iteradores y acumuladores (`iteradores-acumuladores`); Agrupación (`agrupacion`); Tipos genéricos mediante `void *` y callbacks (`tipos-genericos`). |
| C moderno (`c-moderno`) | F · tipos-agregados, biblioteca-estandar, preprocesador | Definición (`definicion`); Cambios de C99 (`c99`); Selección genérica `_Generic` (`generic`); `_Static_assert` (`static-assert`); `_Alignas` y almacenamiento alineado (`alignas`); C23: `bool`, `nullptr` (`c23-bool-nullptr`); C23: `typeof`, `typeof_unqual`, `auto` (`c23-inferencia`); C23: `constexpr` y `static_assert` (`c23-constantes`); C23: literales binarios y separadores de dígitos (`c23-literales`); C23: atributos y `#embed` (`c23-atributos-embed`); C23: cambios en biblioteca (`c23-biblioteca`); Compatibilidad y detección de versión (`version-deteccion`). |
| Concurrencia y plataformas (`concurrencia-plataformas`) | F · c-moderno, depuracion | Definición (`definicion`); `<stdatomic.h>` (`atomicos`); `<threads.h>` (`threads`); Duración `_Thread_local` (`thread-local`); Señales y `<setjmp.h>` (`senales-saltos`); POSIX y sockets (`posix-sockets`); Windows y consola (`windows-consola`); `curses`, SDL y GLib (`bibliotecas-externas`); Freestanding y embebidos (`freestanding`); Interoperabilidad WebAssembly (`webassembly`). |
| Proyectos prácticos (`proyectos-practicos`) | E · archivos, estructuras-datos, depuracion | Definición (`definicion`); Estadísticas de inventario (`estadisticas-inventario`); Inventario persistente modular (`inventario-persistente`); Frecuencias de palabras (`frecuencias-palabras`, ampliación opcional). |

**Ajustes de secuencia:** la dirección `&` y el formato `%d` se anticipan al presentar el programa mínimo cuando haga falta, pero la práctica de entrada completa se reserva a B. `argc/argv` solo tiene un ejemplo con acceso a elementos tras arrays; en la primera ficha de funciones se explica la firma sin acceder al vector. Los casos de depuración básicos se enseñan desde A; el grupo D concentra las herramientas especializadas. Los ejemplos de algoritmos se implementan con código propio; mapas, listas, iteradores y clases de contenedores no son tipos integrados de C. F1 caps. 2–5, F4 caps. 5–11 y F5 pp. 34–150 sustentan esta separación.

**Límites del alcance F:** las características modernas son selección editorial, no una cobertura completa de C23. Las APIs POSIX/Win32 y bibliotecas de terceros se ofrecen como orientación y un ejemplo local representativo cuando se acredite la instalación; no se reproducen manuales completos. Los proyectos prácticos se incorporan progresivamente: la ficha final no debe exigir al usuario contenidos aún no publicados.

## 3. Contrato editorial y navegación

Fuente versionada `specs/c.md`: `# C`, `## <grupo>`, `### <ficha>`, `#### <ejemplo>`. Cada grupo tendrá clave declarada conforme al parser real; cada ficha incluye **Clave**, **Definición**, **Búsqueda**, **Para recordar**, **Nota** cuando proceda. El modelo de ejemplo debe declarar objetivo, requisitos, código/pasos, resultado esperado y entorno. Los metadatos de práctica (perfil, nombre de archivo, stdin, args, fixtures, resultado verificable y capacidad acreditada) se adaptarán al contrato existente, no se introduce una sintaxis nueva sin comprobar el parser de AllDoc.

### Ficha de muestra

Fragmento propuesto de `specs/c.md`; el ejemplo es original. Se incluye aquí como código Markdown para no confundirlo con los grupos del SDD.

~~~~markdown
## Punteros

**Clave:** `punteros`

### Definición

**Clave:** `definicion`

**Definición:** Un puntero es un valor que puede designar un objeto o una función, o ser nulo. Su tipo determina cómo se interpreta la indirección.

**Búsqueda:** puntero, apuntador, pointer, dirección de memoria, `NULL`

**Para recordar:** El puntero y el objeto apuntado son entidades distintas. No desreferencies un puntero nulo ni un objeto fuera de su vida útil.

### Indirección `*`

**Clave:** `indireccion`

**Definición:** El operador unario `*` permite acceder al objeto designado por un puntero válido. También puede aparecer en un declarador, donde indica un tipo puntero.

**Búsqueda:** `*`, indirección, desreferencia, dereference, puntero, modificación indirecta

**Para recordar:** `*p = valor` modifica el objeto apuntado, no la dirección almacenada en `p`.

**Nota:** C pasa el valor del puntero a una función; eso no convierte el paso de argumentos en paso por referencia del lenguaje.

#### Modificar un entero a través de un puntero

**Objetivo:** comprobar que una asignación indirecta cambia el objeto original.

**Requisitos:** C17 hosted, `main.c`, `<stdio.h>`, sin entrada ni archivos adicionales. Ejecutar en tu entorno hasta acreditar el perfil de navegador.

```c
#include <stdio.h>

int main(void) {
    int cantidad = 4;
    int *p = &cantidad;
    *p += 3;
    printf("%d\n", cantidad);
    return 0;
}
```

```sh
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa
./programa
```

**Resultado esperado:** stdout `7\n`, stderr vacío y salida 0. Cambiar `3` a `5` debe producir `9\n` tras recompilar y ejecutar.
~~~~

Base semántica de la ficha: F1 §3.5, F2 cap. 9, F3 §6.1 y [N4 §§6.5.2.2, 6.5.3.2][N4]. La salida de referencia se verifica localmente en §8; no es evidencia de ejecución dentro de AllDoc.

### Reglas de ejemplos y resultados

- Todo código ejecutable debe ser un programa completo o un proyecto con todos sus archivos. Un fragmento ilustrativo se etiqueta y no abre el editor como programa ejecutable.
- La compilación y el enlace preceden a la ejecución. Si falla cualquiera, no se ejecuta un binario anterior. Advertencias reales no se convierten automáticamente en errores salvo política explícita.
- Para errores intencionales, diferenciar violación diagnosticable, fallo de enlace, error controlado en ejecución, trap del motor y UB sin salida garantizada. Ejemplo de diagnóstico: `int main(void) { return no_declarada; }`; se espera compilación fallida, ubicación del identificador y mensaje de identificador no declarado. Corrección: `return 0;`. No enseñar una salida supuestamente universal para UB; usar explicación o sanitizador local.
- Fijar entradas y entorno. Para punteros se verifica igualdad/relación dentro del objeto permitido, no una dirección concreta. Para `rand`, verificar rango, no secuencia portable entre libc. Para flotantes usar tolerancias o formatos definidos; no asumir que `int`, `long` o el puntero tienen el mismo tamaño nativo y WASM. Para tiempos usar propiedades, no valores exactos. Para cadenas asumir UTF-8 de entrada y diferenciar bytes de caracteres humanos; las pruebas de `ctype` usan ASCII y `unsigned char` convertido a `int` o `EOF`.
- Conservar los nombres originales de funciones y tipos; texto en español, sangría de cuatro espacios, código C con fence `c`. Usar los encabezados correctos y verificar retornos de E/S y reservas. En `scanf`, limitar conversiones de cadenas y revisar el número de asignaciones; para entradas numéricas arbitrarias preferir `fgets` + `strtol`/`strtod` con comprobación de rango, `endptr` y `errno`.

### Navegación e identidad

Ruta base propuesta: `/apuntes/lenguajes/c/`. Grupo: `/apuntes/lenguajes/c/punteros/` (lleva a su definición); ficha: `/apuntes/lenguajes/c/punteros/indireccion/`. Identidad `c/punteros/indireccion`; ejemplo `c/punteros/indireccion/modificar-entero`. Ajustar la forma exacta al generador real en P1 sin duplicar IDs. Las definiciones tienen su propio ID aunque el grupo las use como entrada. Primera carga de la página raíz: grupos contraídos. En enlace directo: expandir C y el grupo correcto, seleccionar ficha; no expandir los demás arbitrariamente. Menú, favoritos, recientes y resultados de búsqueda usan identidad canónica, no el título traducido ni la ruta de un área duplicada.

Búsqueda: indexar títulos, claves, sinónimos en español/inglés, sintaxis (`*`, `&`, `->`, `#include`, `?:`, `%zu`), cabeceras y términos de diagnóstico (`undeclared`, `undefined reference`, `use-after-free`). Probar que signos no desaparecen por tokenización y que búsquedas ambiguas (`*` multiplicación/indirección) devuelven ambos conceptos diferenciados. Cambiar título no altera la clave; cambios de ruta requieren redirección o migración. Los accesos desde una futura área de algoritmos referencian la misma ficha y ejemplo, no copias.

## 4. Datos, archivos y proyectos

### Datos reproducibles

**Decisión:** no crear un dataset global al estilo SQL. Los ejemplos de C son programas independientes; cada ejecución debe empezar con memoria y flujos nuevos. Para las fichas de arrays, estructuras, funciones, archivos y algoritmos reutilizar un pequeño dominio de inventario con inicializadores autocontenidos o fixtures explícitos, no una sesión mutable común a todas las fichas.

Semilla propuesta (códigos y etiquetas ASCII; cantidades enteras no negativas; precios en centavos para evitar redondeo monetario):

```c
#include <stddef.h>

typedef struct {
    int id;
    char nombre[32];
    int unidades;
    long precio_centavos;
} Producto;

static const Producto semilla[] = {
    {103, "Lapiz",      12,  500},
    {101, "Cuaderno",    4, 2500},
    {105, "Goma",        0,  300},
    {102, "Regla",       7, 1200},
    {104, "Lapiz color", 12,  800}
};
```

Entidad Producto: `id` único y positivo; nombre terminado en nulo (hasta 31 bytes); unidades 0–10000 y precio 0–100000 centavos en el proyecto. No hay relaciones persistentes obligatorias. Para sumar importes con límites de dominio, usar `long long` y multiplicar tras promover al menos un operando, con validación adicional si se amplían límites. Casos base: cinco registros, orden inicial no clasificado, empate de existencias, producto agotado, búsqueda ausente y colección vacía (representada por longitud cero, no por un array de longitud cero). Casos inválidos: id duplicado, cantidad negativa, precio fuera de rango, nombre largo o delimitador inesperado.

Operaciones y oráculos: total de unidades **35**; valor total **34000 centavos**; agotados **1**; búsqueda id 102 → Regla; id 999 → no encontrado; orden por id 101, 102, 103, 104, 105; orden por unidades con desempate por id 105, 101, 102, 103, 104. El ejercicio de hash puede usar los cinco ids con una capacidad inicial de 4 para forzar colisiones. Para cadenas, usar otro fixture `palabras.txt` con texto `c memoria c\narray memoria\n` y frecuencias `array=1`, `c=2`, `memoria=2`; salida ordenada para no depender del hash.

El archivo de intercambio `datos/inventario.txt` (UTF-8/ASCII, LF, formato de campos separados por `;`, sin cabecera) se inicializa así:

```text
103;Lapiz;12;500
101;Cuaderno;4;2500
105;Goma;0;300
102;Regla;7;1200
104;Lapiz color;12;800
```

Los ejemplos de archivo binario definen explícitamente sus bytes y comprueban la longitud/lectura, sin usar el volcado crudo de una `struct` como formato portable. Para el ejemplo de entrada: panel **Entrada estándar** con texto completo y EOF al terminar; no se necesita terminal interactiva en la primera versión. Para argumentos, lista explícita de valores (no interpretar shell). En los ejemplos de archivos, **Datos** muestra los fixtures, los resultados de escritura y su contenido cuando corresponda.

### Estado y reinicio

| Elemento | Al cambiar de ficha | Al ejecutar / reiniciar |
| --- | --- | --- |
| Código editado y stdin/args | Borrador por ID de ejemplo (y versión de semilla), recuperable al volver. | Ejecutar usa snapshot; reiniciar entorno no borra borradores. Restaurar ejemplo es acción distinta y explícita. |
| Compilador, sysroot y assets | Caché reutilizable de recursos inmutables; sin fugas del espacio de trabajo. | Reinicio descarta estado del Worker, no necesariamente la caché verificada. |
| Variables y heap del programa | No se comparten. | Nueva instancia Wasm y memoria en cada ejecución. |
| Archivos de práctica | Semilla propia del ejemplo; no cruzar sesiones. | Copia limpia por ejecución; mostrar cambios al terminar. Persistencia de archivo entre ejecuciones queda fuera de la primera versión. |
| Resultado | Asociado al ejemplo, runId y revisión de código. | Mostrar resultado nuevo o cancelación; nunca hacer pasar un resultado antiguo por el actual. |

### Ejercicio integrador: inventario persistente modular

Objetivo: leer registros, validar entradas, almacenar dinámicamente, buscar por id, ordenar, obtener totales, guardar un archivo y liberar recursos; combinar funciones, punteros, arrays, estructuras, cadenas, E/S, preprocesador y compilación separada. Versión inicial después de B: programa de estadísticas autocontenido con cantidades en la ficha de recorrido de arrays; versión completa después de E. En navegador la versión completa permanece local hasta comprobar soporte multiarchivo y VFS.

Estructura de referencia (se entregará íntegra cuando se implemente P14; los nombres son relativos a la carpeta `inventario/`):

| Archivo | Finalidad / contrato |
| --- | --- |
| `include/inventario.h` | Guarda de inclusión, `Producto`, `Inventario` (puntero, longitud, capacidad), prototipos `inventario_cargar`, `inventario_buscar`, `inventario_ordenar`, `inventario_total`, `inventario_guardar`, `inventario_liberar`. |
| `src/inventario.c` | Reserva y crecimiento seguro, validación de registros y duplicados, orden y búsqueda, errores propagados, liberación idempotente para inventario inicializado. |
| `src/main.c` | Lee `argv`, carga, imprime informe, guarda resultado, libera y retorna código de salida. |
| `tests/test_inventario.c` | `assert` para semilla, vacío, inválido, duplicado, empate, crecimiento y simulación controlada de reserva fallida. Su propio `main`. |
| `datos/inventario.txt` | Semilla reproducible anterior. |
| `datos/invalido.txt` | Registro `101;Cuaderno;-1;2500` con LF; debe rechazarse sin dejar memoria asignada. |
| `Makefile` | Objetivos `all`, `test`, `clean`, dependencias de cabeceras, compilación con C17; ejecuta pruebas desde la raíz. |

Requisitos: GCC o Clang, libc hosted, shell POSIX y Make opcional. Desde `inventario/` (sin Make):

```sh
mkdir -p build
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude \
  src/main.c src/inventario.c -o build/inventario
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude \
  tests/test_inventario.c src/inventario.c -o build/test_inventario
./build/test_inventario
./build/inventario datos/inventario.txt build/resultado.txt
```

Resultado de aceptación (todavía no observado para el proyecto): tests con código 0; informe `productos=5`, `unidades=35`, `total_centavos=34000`, `agotados=1`, cada uno en una línea; `build/resultado.txt` contiene los cinco registros ordenados por id, con LF. Archivo inválido devuelve `EXIT_FAILURE` (no asumir valor numérico en toda implementación), stderr útil y no crea/sobrescribe el resultado. Las pruebas de carga y guardado se ejecutan en un directorio temporal para no dañar archivos. Las pruebas sanitizadas usan `-g -fsanitize=address,undefined -fno-omit-frame-pointer` cuando el compilador local disponga de los runtimes.

## 5. Ejecución y alternativas de navegador

### Criterio de elección

La ejecución integrada debe compilar el **texto C actual** y ejecutar el resultado en el navegador sin enviar código a un servidor. Un `.wasm` generado de antemano sirve para una demostración fija, pero no acredita el editor. Separar el compilador que corre dentro del navegador (host Wasm), su destino de compilación (programa Wasm/WASI) y el host de syscalls que ejecuta el programa.

| Alternativa | Capacidad documentada y versión | Límites, dependencias y decisión |
| --- | --- | --- |
| **browsercc** [B1][B1] + `@bjorn3/browser_wasi_shim` [B2][B2] | Compilación de fuentes en navegador; el `package.json` de la rama consultada declara 0.1.1 MIT. Su `build.sh` fija LLVM/Clang 20.1.2, LLD y WASI SDK 25.0; usa target histórico `wasm32-unknown-wasi` (Preview 1). Compiladores alojados mediante Emscripten. | Candidato principal por proximidad a Clang nativo y al perfil Rust. API de fuente, nombre, flags y archivos auxiliares; comprobar modo C, enlace, libc, stdout/stderr, stdin, args, VFS y diagnósticos. No asumir soporte completo de C23 ni de proyectos con varios `.c`. El SDK empaqueta libc WASI y builtins; fijar versión del shim y licencias transitivas. |
| **Clang/LLD propio + WASI SDK/sysroot** [B3][B3], [B4][B4] | SDK provee la toolchain de destino y libc WASI; requiere construir o adaptar explícitamente los binarios del compilador para host Wasm. Demo histórica `wasm-clang` demuestra enfoque. | Segunda vía si browsercc necesita demasiadas adaptaciones; permite recortar C++, fijar LLVM y controlar partición/hosting. SDK nativo por sí solo no compila dentro del navegador. Esfuerzo de build y mantenimiento mayor; versión candidata alineada con P3. |
| **XCC / wcc** [B5][B5] | Compilador con libc propia y destino Wasm/WASI, demo web, MIT. | Alternativa experimental de alcance reducido; el propio autor declara restricción de `goto`. Fijar commit y medir tamaño, conformidad, cabeceras, APIs, archivos y diagnósticos antes de considerar cualquier perfil. No sustituir Clang para enseñar todo C17. |
| **Emception** [B6][B6] | Porta Emscripten al navegador, con LLVM y herramientas empaquetadas; repositorio con licencias MIT/Apache. | Alternativa para perfiles Web específicos; no asumir que su emulación de procesos, Python, sistema de archivos o JS generado encaja en la seguridad de AllDoc. Medir tamaño, memoria y versión de todas las dependencias. No habilitar ejecución de JS arbitrario generado en el origen de la app. |
| **Emscripten/SDK WASI nativos** [B3][B3], [B7][B7] | Compilan C desde terminal a Wasm; Emscripten genera glue JS, WASI usa un runtime compatible. | Documentar como entorno de lector o build previo, no como compilador integrado de código editado. Un SDK instalado en CI no cumple el criterio de práctica. |
| **Compiler Explorer / playground con backend** [B8][B8] | Permite inspeccionar compilación y, según configuración, ejecutar en infraestructura externa. | Opción externa voluntaria; no enviar código desde AllDoc ni introducir una dependencia de red para practicar. |

### Restricción de distribución que condiciona el motor

El README de browsercc declara tamaños **sin comprimir** de aproximadamente 43 MB (`clang.wasm`), 23 MB (`lld.wasm`) y 29 MB (`sysroot.tar`), más glue y un PCH de C++ opcional de 19 MB. El script de build configura heap inicial de 128 MiB por módulo de compilador/enlazador, con crecimiento permitido. Son datos del proveedor, **no mediciones de AllDoc**, y no equivalen al pico total de memoria ni a los bytes transferidos. [B1][B1]

Cloudflare Workers Static Assets limita cada archivo a **25 MiB** [H1][H1]. Por tanto no es viable publicar sin cambios `clang.wasm` ni `sysroot.tar` tal como se describen. No confiar en la compresión HTTP para superar el límite de archivo. La propuesta prioriza:

1. Construcción reproducible C-only: eliminar headers y librerías de C++ y PCH, conservar licencias y todos los builtins/cabeceras C utilizados; no eliminar capacidades sin pruebas.
2. Si aún supera el límite, generar fragmentos binarios de hasta 16 MiB en CI, con manifiesto versionado (rutas relativas, orden, tamaño y SHA-256 de cada parte y del artefacto reconstruido). Cargar bajo demanda, verificar integridad y reconstruir mediante `Uint8Array` dentro del runtime. Adaptar el loader Emscripten (`wasmBinary` o hook equivalente, a verificar en el glue real) y extracción del sysroot. Comprobar que no crea copias innecesarias ni duplica el heap durante enlace.
3. Si el coste resulta inviable, evaluar build propio o XCC para un subconjunto explícito. No cambiar silenciosamente a una compilación de servidor. Mantener los pasos locales disponibles.

Licencias: inventariar el wrapper MIT, LLVM/Clang/LLD Apache-2.0 con LLVM exception, libc WASI y sus componentes, Emscripten y shim (licencias MIT/Apache en sus repositorios); generar listado de componentes, avisos, hashes y fuentes/build recipes cuando corresponda. Las licencias de los libros no autorizan automáticamente redistribuir su código.

### Matriz inicial por familia de ejemplo

**Ninguna familia tiene todavía ejecución integrada acreditada.** La siguiente matriz identifica candidatas y excepciones, no un estado de soporte confirmado. El cambio a **Probar este ejemplo** se hará por ID/capacidad tras el punto de pruebas correspondiente; mientras tanto se muestra **Ejecutar en tu entorno**.

| Familia o ejemplo | Requisitos | Evidencia navegador actual | Acción inicial | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| Hola mundo, literales, tipos, operadores, control, funciones | Clang/LLD C17, libc `stdio`, programa `main.c` | Documentación B1; AllDoc pendiente | Entorno local | P3/P5: edición, salida, diagnóstico y EOF de stdout. |
| Punteros válidos, arrays, estructuras, cadenas | Memoria lineal, ABI wasm32, `string.h` | Candidato | Entorno local | P7: puntero válido, capacidad, `%zu`, matrices, diagnóstico de tipos. |
| `printf`, `puts`, `fprintf(stderr,...)`, códigos de salida | Flujos separados y host WASI | Candidato | Entorno local | P3/P5: stdout/stderr, exit 0/no cero y UTF-8. |
| `scanf`, `fgets`, `getchar`, `strtol`, `argc/argv` | stdin finito y args explícitos, sin terminal viva | Candidato | Entorno local | P7: EOF, entrada inválida, multibyte, sin bloqueo. |
| `malloc`, `calloc`, `realloc`, `free` | Allocator WASI, límites de memoria | Candidato | Entorno local | P9: reserva normal, crecimiento y fallo inyectado controlado. |
| `math.h`, `qsort`, `bsearch`, `stdarg.h`, tiempo/aleatoriedad | libc y math del destino, capacidades WASI para reloj/azar si se autorizan | Candidato, no todas las cabeceras verificadas | Entorno local | P9: enlace, callback, tolerancias y propiedades; clock/azar solo si se prueban. |
| Archivos de texto y binario, `fseek`, `rename` | VFS WASI con preopen de carpeta aislada | Candidato | Entorno local | P10: fixtures, lectura/escritura, seek, errores, reset, restricciones de rutas. |
| Preprocesador, `#include` local, macros | VFS del compilador y sysroot | Candidato | Entorno local | P12: header auxiliar, macros, guardas; no acceso a sistema host. |
| Varios `.c`, biblioteca estática, tipos opacos | Compilar y enlazar todas las unidades; toolchain compatible | API de archivos auxiliares no acredita enlace múltiple | Entorno local | P12: proyecto real, símbolo ausente y duplicado; `ar` solo si se integra. |
| Depuradores, ASan/UBSan, UB, errores de memoria | Runtime e instrumentación compatibles | No acreditado | Entorno local / explicación | P11: diagnósticos reales nativos; no deducir seguridad de un trap Wasm. |
| Algoritmos y estructuras autocontenidas | Funciones, heap limitado, datos reproducibles | Candidato | Entorno local | P13: casos borde, liberación, resultados; P14 proyecto. |
| C23 | Frontend, libc y flags por característica | No acreditado | Entorno local | P15: sintaxis y enlazado por ficha. |
| Threads, atomics concurrentes, señales, sockets, `system`, bibliotecas dinámicas, SDL/GLib/Win32, depurador, Make | Plataforma, herramientas o capacidades externas | No forman parte del perfil inicial | Entorno local | P15: pasos por sistema; no prometer equivalencia con navegador. |

Los ejemplos de `goto` válidos se probarán con Clang; XCC no puede acreditarlos genéricamente. VLA, complejos y otras características opcionales se prueban por separado; `fflush(stdin)`, `gets`, modificación de literales y accesos fuera de límites no son ejemplos portables ejecutables con salida garantizada. Un trap de Wasm no detecta toda violación de memoria C, ya que el acceso puede seguir dentro de la memoria lineal.

### P3: prueba técnica acotada (gate)

El artefacto de prueba se sirve del origen de práctica, nunca de un CDN de terceros en tiempo de ejecución. Fijar versión/commit, hash del paquete, sysroot, shim y scripts. Usar una página/iframe de prueba y Worker similares al despliegue real, no una demo que compile en backend.

Caso mínimo con `main.c`:

```c
#include <stdio.h>
int main(void) {
    printf("C: %d\n", 6 * 7);
    return 0;
}
```

Compilar con modo C17 y flags de diagnóstico, enlazar y ejecutar en WASI; oráculo `C: 42\n`. Editar `7` a `8` → `C: 48\n`. Introducir `no_declarada` → diagnóstico real con archivo y ubicación, sin ejecutar; corregir y volver a ejecutar. Confirmar que el compilador acepta `-std=c17` y reportar `__STDC_VERSION__` esperado `201710L`. Probar `stderr`, salida no cero y enlace fallido con declaración de función sin definición. Bloquear toda petición de red tras la preparación (interceptación de red en el navegador), modificar el programa de nuevo y obtener un resultado nuevo; verificar cero peticiones necesarias para compilar/enlazar/ejecutar. Probar también un bucle infinito de usuario y cancelar el Worker. Registrar ambas fases con trazas; un resultado pregrabado no pasa.

Medir en Chrome/Chromium, Firefox y Safari/WebKit, incluyendo un móvil real representativo cuando sea posible: versión del navegador y SO, CPU/dispositivo/RAM, tipo de conexión, bytes publicados y transferidos por archivo/fragmento, total, tiempo de descarga/preparación fría y caliente, compilación, enlace y ejecución (mediana y máximo de 5 repeticiones), pico de memoria o métrica aproximada identificada, límites alcanzados y comportamiento tras cancelación. Comprobar SIMD/bulk-memory del build, política CSP efectiva, `Content-Type: application/wasm` donde corresponda y CORS.

Presupuestos iniciales propuestos para decidir si se publica: ningún asset >25 MiB (fragmentos ≤16 MiB); preferir ≤50 MiB transferidos en preparación fría de C-only; preparación ≤20 s en escritorio de referencia (con red de 50 Mbps y caché vacía), recompilación mínima caliente ≤3 s; no provocar cierres por memoria; objetivo ≤512 MiB de pico para el conjunto del compilador cuando sea medible. Son umbrales de evaluación, no resultados ni garantías en todo dispositivo. Si no se cumplen, documentar el cuello de botella, aplicar mejoras o restringir dispositivos/familias; el contenido local puede seguir avanzando.

La [evidencia del punto 3](verification/c-point-3/README.md) registra el candidato preparado, las pruebas ejecutadas y los criterios pendientes de comprobar antes de P5.

## 6. Integración con el editor de AllDoc

### Arquitectura y experiencia de usuario

Reutilizar el panel contextual React/TypeScript de práctica, sin montar un playground independiente. Docusaurus/MDX renderiza las fichas; CodeMirror se carga bajo demanda. El perfil C se registra junto a SQL y Rust, con sus capacidades propias (sin asumir dataset persistente ni ejecución de selección). Los detalles de tipos, eventos y almacenamiento se adaptan al contrato existente en P1/P5.

```text
AllDoc (Cloudflare Pages)
  ficha MDX → panel contextual → CodeMirror / revisión del borrador
                  ↕ mensajes validados
  entorno aislado (origen separado de práctica)
      controlador → Worker de compilación → módulo Wasm del usuario
                  → Worker de ejecución WASI → resultado
      assets estáticos versionados (Cloudflare Workers Static Assets)
```

Separar compilación y ejecución cuando permita recuperar/cancelar una ejecución sin recargar todo el compilador; si el perfil real necesita un Worker único, terminarlo y reconstruirlo tras timeout. El host WASI se crea por ejecución y no comparte descriptores entre programas.

- **Probar este ejemplo** (solo acreditados) abre el panel, recupera el borrador si existe o carga el ejemplo original; no ejecuta automáticamente. Al cambiar de ficha, guardar código y entrada por ID y cambiar el contexto; no sobreescribir una edición previa. **Ejecutar en tu entorno** muestra código, requisitos, comandos y resultados sin descargar motor.
- **Datos**, cuando haya fixtures, muestra semilla y archivos virtuales; **Entrada estándar** y **Argumentos** solo cuando corresponda o en modo libre. **Editor**: `main.c` completo como unidad; no ejecutar selección ni línea suelta. Para proyectos acreditados, pestañas de archivos y unidad de ejecución = todas las fuentes declaradas. Botón Ejecutar y atajo (propuesta `Ctrl+Enter` / `Cmd+Enter`, respetar el existente si difiere) usan exactamente el mismo snapshot.
- **Resultado**: motor, versión, estándar, target, estado de preparación/compilación/enlace/ejecución, stdout y stderr separados, diagnósticos (archivo, línea, columna y severidad si el compilador los emite), código de salida o trap, límite alcanzado, tiempo y revisión. Sin simular errores ni salidas. Si el código cambia después de ejecutar, indicar resultado de una revisión anterior; errores de compilación no borran el borrador ni se confunden con stderr del programa.
- **Restaurar ejemplo** solicita confirmación si sobrescribe edición; **Reiniciar entorno** termina Workers y repone VFS/memoria sin tocar el borrador. **Cancelar** funciona durante preparación, compilación y ejecución; no depende de que el programa ceda control.

### Sugerencias y diagnósticos

Propuesta de base: usar soporte C/C++ de CodeMirror (`@codemirror/lang-cpp`, comprobar gramática y extensión en el repositorio), filtrado de sugerencias para C17: palabras clave, tipos, directivas, cabeceras y funciones de la biblioteca **acreditada**. El editor no ofrecerá `class`, `namespace`, `std::` ni plantillas C++ como sugerencias C. Catálogo de funciones por cabecera (`printf` en `<stdio.h>`, `malloc` en `<stdlib.h>`, `strlen` en `<string.h>`); inserción de palabra/fragmento en el rango correcto; mostrar firma y requisito sin insertar cabeceras silenciosamente. Distinguir sugerencia de catálogo y símbolo declarado.

Símbolos locales por análisis sintáctico solo cuando pueda respetarse el ámbito; no afirmar inferencia semántica completa ni disponer de clangd sin integrarlo. Diagnósticos provienen del compilador real después de ejecutar; mapear UTF-8/columnas del compilador a posiciones CodeMirror, probar caracteres multibyte, tabs y edición posterior. No ubicar un error de enlace en una línea inventada. Para cualquier sugerencia de C23, comprobar el modo elegido y la biblioteca. Si falta análisis fiable, conservar únicamente catálogo sintáctico.

### Aislamiento, despliegue y límites

Propuesta sujeta al contrato de práctica real: iframe de origen separado, `sandbox` con permisos mínimos (sin top navigation, popups ni formularios); si se necesita `allow-same-origin` para cargar recursos y Worker, verificar separación efectiva respecto al origen de AllDoc. No combinar ese permiso con acceso al origen principal. No usar el Worker como única frontera de seguridad. `postMessage`/`MessageChannel`: comprobar origen y ventana esperados durante handshake, esquema de mensaje, sesión, runId, revisión, tipo y tamaños; enviar al origen explícito, no `*` salvo caso de origen opaco que requiera un canal autenticado por diseño y prueba. Rechazar mensajes viejos o de otro perfil.

El código C no debe poder invocar `fetch`, DOM, credenciales, almacenamiento de la aplicación ni archivos locales del dispositivo. Host WASI con imports de lista permitida; sin red, procesos, montaje host, variables sensibles ni acceso a directorios ajenos. Preopen solamente la VFS por ejecución; normalizar rutas, rechazar traversal y nombres fuera del workspace; comprobar también la VFS del compilador, no solo la del programa. Flags fijos o allowlist por ejemplo; impedir plugins, cargas remotas y opciones que alteren rutas fuera de la unidad autorizada. No ejecutar JS derivado del texto del usuario. Probar con entradas adversas y con fallos de carga sin afectar otras fichas.

CSP del sitio principal y del entorno de práctica se verifican por separado [H2][H2]. Usar `frame-src` para el origen de práctica; `frame-ancestors` limitado a AllDoc en el iframe; `worker-src` y `connect-src` restringidos a los orígenes/rutas necesarios; `script-src` sin `unsafe-eval` general, habilitar `wasm-unsafe-eval` solo donde se requiera. El script Worker recibe su propia CSP; `connect-src 'none'` para el Worker de ejecución si recibe el módulo/bytes ya preparados. CORS de assets mediante `_headers` [H3][H3], sin credenciales, orígenes autorizados; MIME correcto, caché inmutable para nombres con hash y versión coherente en manifiesto. No habilitar SharedArrayBuffer/COOP/COEP salvo necesidad acreditada, por impacto en otros perfiles. Verificar que se respetan los límites del alojamiento [H1][H1].

| Recurso | Límite de diseño inicial (por validar en P3/P5) |
| --- | --- |
| Texto C | 64 KiB por archivo y 256 KiB total por proyecto inicial. |
| Stdin | 32 KiB; entrada finita. |
| Args / fixtures | Hasta 32 args y 8 KiB total de args; 1 MiB total VFS de usuario, máximo 32 archivos. |
| Compilación/enlace | 15 s calientes desde recursos listos; preparación 60 s con cancelación y error recuperable. Ajustar tras medir. |
| Ejecución | 2 s de pared; presupuesto explícito ampliable solo para ejemplos verificados. |
| Salida | 64 KiB combinados de stdout/stderr y diagnóstico por separado acotado a 64 KiB; marcar truncamiento y cancelar ante inundación sostenida. |
| Memoria programa | Objetivo inicial 64 MiB máximo (1024 páginas Wasm); inspeccionar/importar memoria con límite declarado según toolchain y validar antes de ejecutar. No confundir con el heap del compilador. |

El watchdog vive fuera del Worker que ejecuta código; terminar Worker al exceder el límite, descartar respuestas tardías y mantener borrador. Si el compilador requiere memoria no acotable con el build elegido, no publicar hasta definir límite y recuperación aceptables. Decodificar salida en streaming (preservar UTF-8 partido entre chunks), escapar como texto, nunca HTML. Cuotas VFS y salida se aplican a nivel host, no dependen de buena conducta del programa. Prueba de aislamiento incluye un bucle infinito, exceso de memoria, salida masiva y acceso fuera de VFS.

### UI y accesibilidad

Estados: cerrado, cargando assets, listo, compilando, ejecutando, éxito, error de compilación/enlace/ejecución, cancelado y error de infraestructura. Foco al abrir, retorno a la ficha al cerrar, navegación por teclado y lector de pantalla, atajos que no interfieran con CodeMirror, botones deshabilitados de forma coherente, resultado seleccionable y copiable, sin saltos de scroll inesperados. Comprobar 360 px, 768 px y escritorio, rotación móvil, panel sin desbordar, entradas accesibles y contraste. Al abandonar C no descargar ni alterar estado de SQL/Rust; las rutas directas y el menú siguen funcionando sin motor cargado.

## 7. Secuencia de entregas y TDD

Los puntos son entregas pequeñas y revisables; no se ejecutan automáticamente al aprobar el SDD. P3 es un gate técnico y **no bloquea el contenido local** de P4, P6, P8, P11, P13–P15. Cuando un gate no pasa, conservar el contenido y su acción local; no declarar integrado el motor. Los IDs Pn permiten revisar e implementar una entrega a la vez.

| Punto | Entregable y alcance | Dependencias | Prueba roja | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol, contrato editorial y ficha mínima. Inspeccionar SDD SQL/Rust, guías y catálogo reales. | Este SDD y acceso al repo. | Fixture de ficha C ausente o generador no produce ID/ruta/Definición y ejemplo. | Parser/generador acepta el fixture; árbol, claves, enlaces y estructura coinciden. Registrar validación y diferencias respecto a propuesta. |
| 2 | Registrar C en navegación, búsqueda, favoritos y recientes. | 1 | Abrir ruta C devuelve 404 o no selecciona grupo; `*` no devuelve la ficha correcta; identidad duplicada al acceder por otra área. | Rutas directas, grupos contraídos por defecto, expansión contextual, búsqueda por sintaxis/sinónimo y persistencia canónica. Prueba de regresión SQL/Rust. |
| 3 | Spike de compilación browsercc/WASI y despliegue estático (sin integración editorial todavía). | 1; acceso a entorno de práctica | No existe compilación de `main.c` editado offline ni diagnóstico real; asset excede límite o falla CSP. | Ejecutar suite §5 con red bloqueada, edición, error, enlace y cancelación; registrar manifiesto, versiones, bytes, memoria, tiempos, navegador/SO y aceptación de deploy. Si falla, registrar bloqueo o candidato alternativo. |
| 4 | Bloque A: introducción, tipos, variables, operadores, salida, control. | 1, 2 (no 3) | Falta ficha de grupo o ejemplo C17 no compila/da salida esperada distinta. | Publicar seis grupos; probar código local y diagnósticos intencionales; indexar `sizeof`, `%d`, `switch`, `for`, signos de operador. |
| 5 | Perfil C y panel contextual; acreditar subconjunto de A. | 2, 3 superado, 4 | Edición no afecta salida, selección ejecutada en vez del archivo, resultado antiguo tras fallo, borrador perdido o código llega a origen no autorizado. | Editor/resultado con motor real, estado, stdout/stderr, salida, diagnósticos, red offline, cancelación y límites. Carga diferida y regresión SQL/Rust. Solo activar IDs que pasen. |
| 6 | Bloque B: funciones, punteros, arrays, cadenas, entrada. | 4 | Pruebas locales ausentes o incorrectas para modificación indirecta, límites, cadena nula y entrada inválida. | Cinco grupos publicados con ejemplos C17 y resultados, verificación de entrada/EOF y sin `gets` ejecutable. |
| 7 | Ampliar práctica a B y sugerencias verificables. | 5, 6 | `%zu` o cadenas no funcionan, stdin no termina, args se pierden, diagnóstico no coincide con rango o sugerencia se inserta fuera del token. | Suite real de funciones, punteros, arrays, cadenas, stdin/args, advertencias y búsqueda; habilitación selectiva y pruebas teclado/UTF-8. |
| 8 | Bloque C: tipos agregados, memoria dinámica, archivos y biblioteca estándar. | 6 | Reserva/redimensionamiento o lectura no controlan fallo; ejemplo de archivo sin fixture/resultado; `qsort` no cumple orden esperado. | Cuatro grupos, fixtures y casos de borde locales; comprobación de cabeceras y retornos; pruebas sanitizadas cuando estén disponibles. |
| 9 | Acreditar estructuras, heap y funciones de biblioteca en navegador. | 7, 8 | Fallan `realloc`, callbacks, `math.h` o límite de heap; falta manejo de error de asignación. | Resultados reales, pruebas de cuotas, asignación y fallo controlado, capacidades por cabecera/ejemplo; tiempos registrados. |
| 10 | Acreditar archivos y panel Datos. | 7, 8, 9 si ejemplo usa heap | No se puede leer/escribir fixture, ejecución siguiente hereda archivo previo, se admite ruta fuera de VFS. | Tests con lectura, escritura, EOF, posicionamiento y reset; ninguna fuga entre sesiones; resultado de archivo visible y reinicio sin pérdida del borrador. |
| 11 | Bloque D: preprocesador, compilación/proyectos, depuración. | 8 | Proyecto local con header o enlace incompleto, diagnóstico incorrecto o tests sin flags/versiones. | Tres grupos, comandos locales, prueba roja/verde de símbolo ausente, Make, sanitizadores y portabilidad. |
| 12 | Ampliar práctica a headers y multiarchivo (si viable). | 5, 11 | Header auxiliar no se resuelve o dos `.c` no enlazan, errores se atribuyen al archivo equivocado. | Compilar unidades reales, comprobar enlace fallido, edición en segundo archivo altera salida, VFS acotada; si no hay soporte, mantener multiarchivo local y acreditar únicamente headers. |
| 13 | Bloque E: algoritmos y estructuras de datos. | 8, 11 | Orden, búsqueda ausente, vacío o colisión producen error; fuga de nodos. | Tests con datasets pequeños, casos de borde y sanitizadores locales; si 9 está verde, acreditar familias autocontenidas compatibles con el motor. |
| 14 | Proyectos prácticos, incluido inventario modular. | 6 para el ejemplo anticipado; 13 para el grupo; 10/12 opcionales para navegador | Semilla da totales erróneos, orden de archivo incorrecto o datos inválidos sobrescriben salida. | Proyecto completo con archivos, Make y tests; comandos reproducibles, informe y archivo §4. Publicar local incluso sin 10/12; habilitar navegador solo si el proyecto íntegro pasa. |
| 15 | Bloque F: C moderno, concurrencia y plataformas. | 11, 13 cuando aplique | Ejemplo C23 se etiqueta C17, API no disponible no se distingue o programa nativo se ofrece como integrado. | Compilación por edición/cabecera, documentación de entornos y restricciones; casos locales específicos; solo promocionar capacidades verificadas. |
| 16 | Revisión integral y despliegue. | Puntos editoriales completos y gates aprobados para capacidades que se publiquen | Navegación directa, build, aislamiento, persistencia o UI presenta regresión; manifiesto no corresponde a versión. | Build/typecheck/tests existentes, pruebas reales de contenido y práctica, despliegue estático y navegación en dispositivos objetivo; inventario de cobertura y evidencia publicada. |

### Estrategia transversal de pruebas

- **Contenido:** comprobar unicidad de clave por grupo e ID global, primera ficha Definición, referencias válidas, ejemplos con requisitos y resultado, flags/versiones y etiquetas de entorno; generar catálogo y verificar rutas, título y menú.
- **Código C nativo:** compilar ejemplos positivos con `gcc` y `clang` cuando estén disponibles, modo C17 estricto, registro de stdout/stderr/exit; para fallos intencionales comparar fase, severidad y fragmento estable (no cadenas completas de diagnóstico); para UB, pruebas instrumentadas separadas sin afirmar que detectan todo. Ejecutar en directorios temporales. Probar también `-O0` y `-O2` para código sensible a UB.
- **Motor real:** compilar texto editado (no mocks de salida), distinguir enlace, ejecución y trap, recompilar tras error, separar revisiones y stdout/stderr, cortar bucle, exceso de salida y memoria, VFS con paths host denegados, red bloqueada. Los mocks sirven únicamente para estados UI/protocolo, no acreditan motor.
- **Persistencia/UI:** abrir ficha, editar, navegar a otra, volver y recuperar; restaurar y reiniciar con semántica distinta; cambiar perfil C/SQL/Rust durante ejecución; foco, atajo, botones, accesibilidad y tamaños de §6; navegar directamente a un concepto sin descargar runtime. Comprobar mensajes cruzados y respuestas tardías.
- **Build y entrega:** usar scripts reales descubiertos en P1 (no inventar nombres npm de AllDoc), ejecutar typecheck, tests unitarios e integración, build Docusaurus, pruebas E2E y comprobación de assets estáticos. Validar hashes, límites, MIME, CORS/CSP y avisos de licencia; confirmar que C se carga solo al solicitar práctica.

En cada punto: 1) escribir prueba funcional que falla antes de cambiar; 2) registrar el fallo y causa; 3) implementar mínimo; 4) ejecutar la misma prueba en verde y regresiones; 5) registrar comandos exactos, entorno, versión, resultado y archivos de evidencia. Un fallo de infraestructura no sustituye una prueba roja funcional. Si el repo no permite ejecutar un comando, registrar bloqueo y no marcar verde. Ubicación propuesta `verification/c-point-<n>.md`, compatible con la evidencia Rust que menciona la guía. El SDD no afirma que estas pruebas de integración ya se realizaron.

## 8. Decisiones pendientes y referencias

### Decisiones pendientes

| Decisión | Evidencia que la resuelve | Impacto |
| --- | --- | --- |
| Confirmar C17 base y extensión selectiva C23. | Revisión del alcance, pruebas de compilador/libc por versión. | P1, P4, P15. |
| Confirmar representación exacta de Markdown, rutas, IDs, metadatos y protocolo. | Acceso a los SDD y código real de AllDoc; fixture que pasa el parser. | P1–P2, P5. |
| Selección definitiva del motor y pin de versiones. | Spike browsercc/WASI; si no pasa, medir build propio o XCC para subconjunto. | P3, bloquea P5 y promoción integrada. |
| Hosting de WASM/sysroot y coste de carga/memoria. | Build C-only, manifiesto fragmentado, despliegue real, medidas móviles y offline. | P3/P5, posibilidad de recortar cobertura. |
| Compatibilidad de libc, stdin/args, VFS, multiarchivo y sugerencias. | Pruebas P7/P9/P10/P12; registrar capacidad por ejemplo. | P7–P14; no bloquea documentación local. |
| Límites finales y política de persistencia de archivos. | Medidas, revisión de seguridad/UX y pruebas de recuperación. | P5, P10; mantener reset por ejecución inicialmente. |
| Compatibilidad C23, plataformas, dependencias externas y licencias. | Versiones de compiladores y bibliotecas, avisos, pruebas locales. | P15/P16. |

**Limitaciones de elaboración:** el repositorio y los documentos AllDoc enlazados en la guía (`sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`, evidencia Rust) no estaban entre los archivos accesibles de este encargo. Se respetó la descripción de la guía, sin afirmar que se inspeccionaron sus implementaciones. El esquema de IDs, límites, archivos y bloque de C23 son propuestas revisables. No se instaló ni probó browsercc en navegador; los datos de tamaño/versión son documentación del proveedor. No se realizaron pruebas del sitio, Cloudflare ni del proyecto de inventario completo. Los libros se consultaron para su organización y puntos semánticos concretos, no como una auditoría exhaustiva de cada ejemplo.

### Evidencia local de este SDD

Se realizaron comprobaciones nativas en Linux x86_64, GCC 14.2.0 (Debian 14.2.0-19) y Clang 17.0.0, en directorios temporales. Comando de compilación: `gcc` o `clang -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa` (usar los mismos flags con ambos); después `./programa` solo si compila. El texto de diagnóstico se conserva en el idioma del compilador.

| Compilador | Caso | Resultado observado |
| --- | --- | --- |
| gcc | Indirección | `7` + LF; stderr vacío; exit 0 |
| gcc | Indirección editada | `9` + LF; stderr vacío; exit 0 |
| gcc | Spike mínimo | `C: 42` + LF; stderr vacío; exit 0 |
| gcc | Spike editado | `C: 48` + LF; stderr vacío; exit 0 |
| gcc | Versión C17 | `201710` + LF; stderr vacío; exit 0 |
| gcc | Error intencional | compilación 1; `main.c:1:25: error: ‘no_declarada’ undeclared (first use in this function)`; no binario |
| clang | Indirección | `7` + LF; stderr vacío; exit 0 |
| clang | Indirección editada | `9` + LF; stderr vacío; exit 0 |
| clang | Spike mínimo | `C: 42` + LF; stderr vacío; exit 0 |
| clang | Spike editado | `C: 48` + LF; stderr vacío; exit 0 |
| clang | Versión C17 | `201710` + LF; stderr vacío; exit 0 |
| clang | Error intencional | compilación 1; `main.c:1:25: error: use of undeclared identifier 'no_declarada'`; no binario |

También se comprobaron aritméticamente los totales de la semilla: 35 unidades, 34000 centavos y 1 agotado. Estos resultados son **locales**, no acreditan un runtime WASI o AllDoc, y no sustituyen la secuencia TDD de implementación.

### Referencias y trazabilidad

**Material principal adjunto** (IDs F1–F6, con ubicación por capítulo/página en §1 y §2):

- F1 — Marzal, A.; Gracia, I. *Introducción a la programación con C*. Universitat Jaume I, colección Sapientia 29, ISBN 978-84-693-0143-2. Archivo `c-introduccion-programacion (1).pdf`.
- F2 — Urrutia, G. *Programación en C para principiantes*. Archivo `programacion-en-c-para-principiantes (1).pdf`.
- F3 — García de Jalón, J., et al. *Aprenda lenguaje ANSI C como si estuviera en Primero*. Universidad de Navarra, febrero de 1998. Archivo `aprenda-lenguaje-ansi-c-como-si-estuviera-en-primero (1).pdf`.
- F4 — Cabanes, N. *Fundamentos de programación en C*, revisión 0.95. Archivo `fundamentos-de-programacion-en-c-nacho-cabanes (1).pdf`.
- F5 — Toro Bonilla, M. *Algoritmos y tipos de datos en C*. Editorial Universidad de Sevilla, 2023. [DOI](https://doi.org/10.12795/9788447225088). Archivo `algoritmos-y-tipos-de-datos-en-c (1).pdf`.
- F6/W1 — [Programación en C, Wikilibros][W1], índice público de la revisión indicada; complemento de cobertura y temas externos, no referencia normativa.
- Guía de encargo: `guia-sdd-lenguajes(1).md`, ocho secciones, arquitectura y aceptación TDD.

**Documentación normativa y de herramientas** (consultada el 29-11-2026; los borradores son referencias públicas, no copias de las ediciones ISO finales):

- N1 — [WG14: estado y revisiones de ISO/IEC 9899][N1][N1]. Versiones, fechas y registros de correcciones.
- N2 — [GCC: opciones de dialecto](https://gcc.gnu.org/onlinedocs/gcc/C-Dialect-Options.html) y [estado del soporte C][N2][N2]. Selección explícita de edición y soporte por característica.
- N3 — [Clang: C Programming Language Status][N3][N3]. Modos y cobertura de compilador.
- N4 — [WG14 N1570, borrador C11 de abril de 2011][N4][N4]. §5 entorno; §6 lenguaje; §7 biblioteca; anexo J portabilidad. Referencia de cláusulas compartidas con C17, a contrastar con las correcciones de WG14 cuando aplique.
- N5 — [WG14 N3096, borrador C23][N5][N5]. Referencia complementaria para verificar en P15 las diferencias de sintaxis y biblioteca (no auditada en detalle durante este diseño).

**Compilación y ejecución en navegador:**

- B1 — [browsercc][B1][B1], README, [package.json](https://raw.githubusercontent.com/BertalanD/browsercc/main/package.json) y [build.sh](https://raw.githubusercontent.com/BertalanD/browsercc/main/build.sh). API, modo de compilación, versión declarada 0.1.1, LLVM 20.1.2, SDK 25.0, tamaños y heap. Pin final del artefacto por resolver en P3.
- B2 — [browser_wasi_shim][B2][B2]. Adaptación WASI al navegador, descriptores y preopen; versión y capacidades efectivas pendientes.
- B3 — [WASI SDK][B3][B3]. Clang, sysroot y biblioteca WASI; toolchain de destino, no prueba de host Wasm.
- B4 — [wasm-clang][B4][B4]. Demo de Clang/LLD ejecutados como Wasm; antecedente técnico para build propio.
- B5 — [XCC/wcc][B5][B5]. Compilador, libc, demo y limitaciones; alternativa de subconjunto.
- B6 — [Emception][B6][B6]. Toolchain Emscripten en navegador y proceso de build.
- B7 — [Emscripten, tutorial][B7][B7]. Diferenciar compilación nativa a Wasm de compilación dentro del navegador.
- B8 — [Compiler Explorer][B8][B8]. Alternativa externa, no perfil integrado.

**Hosting y seguridad:**

- H1 — [Cloudflare Workers: límites][H1][H1]. Límite por asset estático, impacto en artefactos de compilador.
- H2 — [MDN: Content-Security-Policy][H2][H2]. Política de scripts/Wasm, workers y conexiones; restricciones por origen.
- H3 — [Cloudflare: Static Assets headers][H3][H3]. Configuración de cabeceras de assets y CORS.

[N1]: https://www.open-std.org/jtc1/sc22/wg14/www/projects.html
[N2]: https://gcc.gnu.org/projects/c-status.html
[N3]: https://clang.llvm.org/c_status.html
[N4]: https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf
[N5]: https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf
[W1]: https://es.wikibooks.org/w/index.php?title=Programaci%C3%B3n_en_C&oldid=435968
[B1]: https://github.com/BertalanD/browsercc
[B2]: https://github.com/bjorn3/browser_wasi_shim
[B3]: https://github.com/WebAssembly/wasi-sdk
[B4]: https://github.com/binji/wasm-clang
[B5]: https://github.com/tyfkda/xcc
[B6]: https://github.com/jprendes/emception
[B7]: https://emscripten.org/docs/getting_started/Tutorial.html
[B8]: https://github.com/compiler-explorer/compiler-explorer
[H1]: https://developers.cloudflare.com/workers/platform/limits/#static-assets
[H2]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy
[H3]: https://developers.cloudflare.com/workers/static-assets/headers/
