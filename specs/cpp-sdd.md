# AllDoc — SDD de C++

**Estado:** propuesta para revisión, no implementación. **Identificador:** `cpp`. **Fuente prevista:** `specs/cpp.md`. **Referencia editorial:** C++20, con variantes históricas y extensiones C++23 identificadas por ejemplo. **Fecha:** 2026-11-29.

En este documento, **Fuente** identifica información respaldada por material consultado, **Decisión** identifica una propuesta de AllDoc y **Pendiente** indica algo que debe verificarse antes de publicar o activar una capacidad. Los resultados esperados no equivalen a ejecuciones observadas; la evidencia local disponible se recoge al final.

## 1. Punto de partida y alcance

### Objetivo y versión

C++ es un lenguaje compilado de propósito general, con programación procedural, abstracción de datos, orientación a objetos y programación genérica. AllDoc será una referencia rápida en español que permita localizar una construcción, conocer sus condiciones de uso, comparar alternativas y practicar mediante ejemplos pequeños modificables. No se exige conocer C previamente: la progresión inicial sigue los fundamentos de UMA y UJA, y después desarrolla la POO con UPM y Tecnun.

**Decisión:** usar `-std=c++20` explícitamente para los ejemplos ordinarios; introducir primero construcciones simples y reutilizables que también estén disponibles en C++11/14/17. C++23 se documenta como ampliación identificada, no como promesa de compatibilidad integral. La edición C++23 está publicada según [N1]; C++20 no se elige por ser la edición más nueva, sino como base pedagógica común. La disponibilidad depende por separado del compilador y de su biblioteca [N2, N3]. No se incorpora C++26 al contrato de ejecución de esta entrega.

| Capa | Contrato propuesto |
| --- | --- |
| Lenguaje | ISO C++20; etiquetas de versión mínima por construcción cuando difiera; C++23 en las fichas correspondientes. |
| Compiladores locales | GCC (`g++`) y Clang (`clang++`), con versión registrada; MSVC como variante Windows (`/std:c++20 /EHsc /W4`). |
| Biblioteca | Biblioteca estándar ISO: libstdc++, libc++ o MSVC STL según instalación; no confundir el soporte de una con el del frontend. |
| Destino local | Ejecutable nativo de consola, hosted; ejemplos POSIX/Windows y dependencias de terceros marcados por plataforma. |
| Destino candidato web | `wasm32-wasip1`, compilador y enlazador ejecutados también como Wasm, sysroot compatible y anfitrión WASI Preview 1 aislado. |
| Herramientas | CMake, Make, depuradores, sanitizadores y gestores de paquetes son herramientas, no sintaxis de C++. |

**Requisitos del lector:** saber crear y editar archivos; para ejecución local, instalar un compilador y usar una terminal. Para el navegador basta un navegador compatible cuando se acredite el motor; no se presupone terminal ni instalación en esa modalidad. Los ejemplos tendrán comandos de consola aunque exista práctica integrada.

### Inventario y tratamiento de fuentes adjuntas

Las referencias `[A1]`–`[A9]` de este SDD corresponden al registro final. Se usan como fuentes pedagógicas principales, no como especificaciones normativas actuales. Los nombres de archivo que contienen `c-basico` y `c-avanzado` corresponden en sus portadas a **C++**, no a C.

| Fuente y edición | Material que se conserva como estructura conceptual | Destino / ajuste |
| --- | --- | --- |
| A1. UPM, Miguel Hernando, 2020, *C++ estándar*, caps. 1–8 (pp. impresas 13–246) | Referencias, reserva dinámica, espacios de nombres, clases, encapsulamiento, operadores, herencia, polimorfismo, plantillas, excepciones y UML. | `funciones`, `punteros`, `memoria`, `clases`, `copia-movimiento`, `herencia`, `polimorfismo`, `sobrecarga-operadores`, `plantillas`, `excepciones`, `ejercicios`. Completar RAII, movimiento, punteros inteligentes, STL moderna. Caps. 9–11: SO, redes y sockets son contexto/plataforma, no biblioteca estándar de C++. |
| A2. UMA, Benjumea y Roldán, 23-10-2017, caps. 1–8 y 9–14 | Secuencia inicial sin prerrequisito de C; tipos, I/O, control, funciones, `string`, arrays, estructuras, búsqueda/ordenación, ficheros, compilación separada, TAD, memoria, listas enlazadas, POO y STL (vector/deque/stack/queue). | Eje de B1 y B2; separar algoritmos manuales de los de `<algorithm>`, módulos clásicos de `import`, y listas enlazadas educativas de contenedores estándar. |
| A3. Tecnun, *Aprenda C++ Básico*, febrero 2004, caps. 1–10 | Léxico, almacenamiento, conversiones, operadores, control, punteros, matrices, funciones, preprocesador, biblioteca. | B1/B2 y `preprocesador`; modernizar sintaxis y evitar supuestos MS-DOS/compiladores antiguos. |
| A4. Tecnun, *Aprenda C++ Avanzado*, febrero 2004, caps. 1–6 | Clases, constructores y destructores, `friend`, `this`, operadores, composición, miembros estáticos, herencia, virtualidad, flujos, plantillas y excepciones. | B2/B3; distinguir copia de asignación y añadir movimiento. Sustituir cabeceras anteriores a ISO. |
| A5. UJA, Francisco Martínez del Río, 2019, temas 1–10 | Ejercicios básicos, validación de entrada, secuencias, vectores/matrices, `getline`, funciones, referencias, punteros, memoria, recursividad y flujos. Declara C++98 con algunas características C++11; excluye POO. | B1/B2; mantener patrones de validación, usar `std::vector` y `std::array` junto al array nativo, separar alcance de duración. |
| A6. UA, Cachero y Ponce de León, colección de ejercicios con convocatorias de 2003–2007 (sin fecha editorial confirmada) | Diagramas de clases, despacho, copia profunda, visibilidad y operadores. Ej. 1 p. 2: composición y jerarquía; ej. 3 pp. 3–4: llamadas a través de base; ej. 8 pp. 9–10: copia de una estructura de objetos relacionados. | B3/B5: ejercicios originales sobre inventario, composición, copia y polimorfismo, con resultados y requisitos propios. |
| A7. Con Clase, cuarta revisión sin fecha fijada en portada web | Introducción, ejemplos y práctica de consola; menciona MinGW y entornos Windows. | Complemento B1–B3; no asumir que todas las recetas antiguas son ISO C++20. |
| A8. UCM, *Ejercicios de programación creativos y recreativos en C++*, 2002 | Índice de seis bloques: introducción, control, subprogramas, tipos, uniones/orden superior y memoria dinámica. | Inspiración para retos autocontenidos B1/B2/B5, sin reproducir enunciados. |
| A9. Bruce Eckel, *Pensar en C++*, vol. 1, original 2000, revisión de traducción 2010-04-03 | Índice de abstracción, ocultación, inicialización y limpieza, sobrecarga, constantes, compilación separada y objetos. | B2/B3, distinción interfaz/implementación y gestión de recursos; contrastar reglas con versiones modernas. |

Las tres URL del archivo `fuentes-para-hacer-crawl-y-scrap.txt` se consultaron en sus páginas de entrada/índices. No se realizó un crawl exhaustivo ni se copiaron cursos. Las licencias de los apuntes incluyen restricciones no comerciales, sin derivadas o de uso personal; se redactarán explicaciones y ejemplos independientes, con atribución bibliográfica, sin importar texto, ilustraciones o soluciones. Verificar licencia antes de reutilizar cualquier elemento protegido.

### Correcciones y ampliaciones explícitas

| Punto de partida | Tratamiento AllDoc (decisión editorial) |
| --- | --- |
| A3 §1.2.2 presenta `void main(void)`; A2 cap. 1 usa `int main()`. | Usar `int main()` o `int main(int argc, char* argv[])` en programas hosted; alcanzar el final de `main` equivale a devolver 0 [N4: `basic.start.main`]. |
| A4 §1.2 contiene `<iostream.h>` y guardas con doble guion bajo. | Usar `<iostream>`, `std::cout`, guardas `ALLDOC_CPP_..._HPP`; evitar identificadores reservados [N4: `lex.name`]. |
| A2 cap. 1 emplea `-ansi` y `using namespace std;`. | Usar estándar explícito, nombres `std::` y advertencias; enseñar `using` como variante, no en cabeceras. |
| A3 cap. 2 describe tamaños vinculados a implementaciones históricas. | No fijar universalmente `sizeof(int)`, `sizeof(long)` ni signedness de `char`; explicar mínimos, `<limits>`, `<cstdint>` y ABI [N4: `basic.fundamental`]. |
| A1/A3/A5 enseñan `new`/`delete` y punteros crudos. | Conservar semántica y ejercicios acotados; enseñar vida útil, RAII y propiedad explícita; preferir contenedores y `unique_ptr` al poseer memoria [N5]. |
| A2 cap. 10 habla de módulos antes de C++20. | Distinguir unidades de traducción/cabeceras y módulos C++20 `export module`/`import`; estos últimos requieren herramientas específicas. |
| A6 ej. 2 usa `c[3,5]` y `c(3,5)`. | No interpretar coma en subíndice como dos índices de C++20. Comparar `c[i][j]`, `c(i,j)` y `operator[]` multidimensional C++23 con prueba separada [N2, N4: `over.sub`]. |
| A6 ej. 7 contiene funciones no `void` sin retorno y ejemplos con `new`. | Diseñar casos originales sin UB incidental; aislar errores de compilación de comportamiento indefinido. |
| Material antiguo de plantillas y biblioteca. | Añadir `auto`, lambdas, move, `constexpr`, `enum class`, `optional`, `variant`, `span`, `string_view`, ranges y concepts; concurrencia, filesystem, utilidades y herramientas como ampliaciones verificadas [N2–N5]. |

### Bloques de publicación

B1: fundamentos y programas de consola, desde cero. B2: tipos compuestos, memoria, clases, recursos, errores y archivos/proyectos. B3: POO avanzada, plantillas y biblioteca estándar. B4: C++ moderno avanzado, concurrencia, interoperabilidad y herramientas. B5: retos integradores. El contenido puede publicarse con **Ejecutar en tu entorno** sin esperar a la acreditación web. No se pretende una enciclopedia de toda la biblioteca ISO; quedan fuera de la primera versión GUI, gráficos, motores de juegos, firmware y frameworks particulares. Sockets, módulos y concurrencia se incluyen con límites de plataforma explícitos.

## 2. Temario y dependencias

Cada fila representa un grupo (nivel 3 de Lenguajes → C++ → Grupo → Ficha). La columna final es el árbol ordenado de fichas: `Título [clave]`; la primera ficha es siempre **Definición** (`definicion`). Las claves de ficha son únicas dentro de su grupo; la identidad completa es `cpp/<grupo>/<ficha>`. Los códigos B1–B5 solo ordenan entregas y no aparecen en el menú. Las referencias junto a cada grupo indican su origen pedagógico o ampliación moderna.

| Grupo [clave] | Bloque | Prerrequisitos (claves) | Fichas en orden |
| --- | --- | --- | --- |
| Introducción [`introduccion`] | B1 | Ninguno | Definición [`definicion`]; Primer programa y `main` [`main`]; Comentarios [`comentarios`]; Identificadores y palabras reservadas [`identificadores`]; Compilar y ejecutar [`compilar-ejecutar`]; Errores y advertencias [`diagnosticos`]; Argumentos `argc` y `argv` [`argumentos-main`] (A2–A5). |
| Tipos y variables [`tipos-variables`] | B1 | `introduccion` | Definición [`definicion`]; Declaración, definición e inicialización [`inicializacion`]; Enteros y signo [`enteros`]; `float`, `double`, `long double` [`flotantes`]; `bool` [`bool`]; `char` y codificación [`char`]; `void` [`void`]; Literales y sufijos [`literales`]; `const` [`const`]; `constexpr` [`constexpr`]; `auto` y `decltype` [`deduccion-tipos`]; `sizeof` y límites [`sizeof-limites`]; Conversiones implícitas [`conversion-implicita`]; `static_cast` [`static-cast`]; Alias `using` y `typedef` [`alias-tipos`] (A2/A3/A5; N2–N4). |
| Operadores y expresiones [`operadores`] | B1 | `tipos-variables` | Definición [`definicion`]; Aritméticos [`aritmeticos`]; División y módulo [`division-modulo`]; Asignación y compuestos [`asignacion`]; Incremento y decremento [`incremento`]; Comparación [`comparacion`]; Lógicos y cortocircuito [`logicos`]; Bit a bit y desplazamientos [`bits`]; Operador condicional `?:` [`ternario`]; Precedencia y asociatividad [`precedencia`]; Orden de evaluación [`evaluacion`] (A2/A3/A5, N4). |
| Entrada y salida [`entrada-salida`] | B1 | `tipos-variables`, `operadores` | Definición [`definicion`]; `std::cout` y `<<` [`cout`]; `std::cin` y `>>` [`cin`]; `std::cerr` y `std::clog` [`cerr-clog`]; `std::endl`, `\n` y flush [`endl-flush`]; `std::getline` [`getline`]; `std::ws` e `ignore` [`ws-ignore`]; Estados `good`, `fail`, `bad`, `eof` [`estado-flujo`]; Formato `fixed`, `setprecision`, `setw` [`formato`] (A1/A2/A4/A5). |
| Control de flujo [`control-flujo`] | B1 | `operadores`, `entrada-salida` | Definición [`definicion`]; Bloques y sentencias [`bloques`]; `if`, `else if`, `else` [`if-else`]; `switch`, `case`, `default` [`switch`]; `while` [`while`]; `do while` [`do-while`]; `for` [`for`]; `break` y `continue` [`break-continue`]; `goto` y etiquetas [`goto`]; Bucles anidados [`bucles-anidados`]; Validación, centinelas y acumuladores [`patrones-secuencias`] (A2/A3/A5). |
| Funciones [`funciones`] | B1 | `control-flujo` | Definición [`definicion`]; Prototipo, definición y llamada [`declaracion-llamada`]; `return` y `void` [`return`]; Parámetros por valor [`por-valor`]; Referencias `T&` [`referencias`]; Parámetros `const T&` [`referencia-const`]; Sobrecarga [`sobrecarga`]; Argumentos por defecto [`argumentos-defecto`]; Ámbito local/global [`ambito`]; Duración automática, estática, dinámica y de hilo [`duracion`]; `inline` [`inline`]; Recursividad [`recursividad`]; Precondiciones y postcondiciones [`contrato-funcion`] (A1–A3/A5). |
| Arrays y registros [`tipos-compuestos`] | B2 | `funciones` | Definición [`definicion`]; Arrays nativos [`arrays`]; Índices y límites [`indices`]; Arrays multidimensionales [`matrices`]; `std::array` [`std-array`]; Range-based `for` [`range-for`]; `struct` y agregados [`struct`]; `enum` y `enum class` [`enum`]; `union` [`union`]; Descomposición estructurada [`structured-bindings`] (A2/A3/A5; N2). |
| Cadenas de caracteres [`cadenas`] | B2 | `tipos-compuestos`, `entrada-salida` | Definición [`definicion`]; `std::string` [`string`]; `size`, `empty`, `at` [`size-empty-at`]; Concatenación y comparación [`concatenacion-comparacion`]; `find`, `npos` [`find-npos`]; `substr` [`substr`]; `insert`, `erase`, `replace` [`modificacion`]; Conversión `stoi`, `to_string` [`conversion`]; Cadenas C y terminador nulo [`c-strings`]; `std::string_view` y vida útil [`string-view`]; UTF-8 y unidades de código [`utf8`] (A2/A3/A5; N2–N4). |
| Colecciones iniciales y algoritmos manuales [`colecciones-basicas`] | B2 | `tipos-compuestos`, `cadenas` | Definición [`definicion`]; `std::vector` [`vector`]; `size`, `capacity`, `reserve` [`size-capacity-reserve`]; `push_back`, `pop_back`, `resize` [`modificar-vector`]; `at` y `operator[]` [`acceso-vector`]; Búsqueda lineal [`busqueda-lineal`]; Búsqueda binaria [`busqueda-binaria`]; Selección, burbuja e inserción [`ordenacion-manual`]; Complejidad básica [`complejidad`] (A2 caps. 6, 7, 14; A5 tema 5). |
| Punteros [`punteros`] | B2 | `funciones`, `tipos-compuestos` | Definición [`definicion`]; Dirección `&` y desreferencia `*` [`direccion-indireccion`]; `nullptr` [`nullptr`]; Punteros a `const` y punteros constantes [`const-punteros`]; Punteros y referencias [`puntero-referencia`]; Arrays y decaimiento a puntero [`array-decay`]; Aritmética y diferencia de punteros [`aritmetica-punteros`]; Punteros a estructuras y `->` [`puntero-struct`]; Parámetros y retornos de puntero [`parametros-retorno`]; Punteros a funciones [`punteros-funciones`]; Punteros colgantes [`dangling`] (A1–A3/A5). |
| Memoria y vida útil [`memoria`] | B2 | `punteros`, `colecciones-basicas` | Definición [`definicion`]; Almacenamiento y vida útil [`vida-util`]; `new` y `delete` [`new-delete`]; `new[]` y `delete[]` [`new-delete-array`]; Fugas, doble liberación y use-after-free [`errores-memoria`]; Comportamiento indefinido [`ub`]; Copia superficial y profunda (caso de registros) [`copia-registros`]; Listas enlazadas educativas [`listas-enlazadas`]; Contenedores frente a asignación manual [`contenedores-memoria`] (A1/A2/A3/A5). |
| Clases y objetos [`clases`] | B2 | `funciones`, `tipos-compuestos`, `memoria` | Definición [`definicion`]; `class` y `struct` [`class-struct`]; Atributos y métodos [`miembros`]; `public`, `private`, `protected` [`acceso`]; Encapsulamiento e invariantes [`encapsulamiento`]; Constructor y lista de inicialización [`constructor`]; Constructor por defecto y `explicit` [`constructores-variantes`]; Destructor [`destructor`]; Métodos `const` [`metodos-const`]; `this` [`this`]; Miembros `static` [`static`]; `friend` [`friend`]; Composición y agregación [`composicion`] (A1 cap. 3; A2 cap. 11; A4 cap. 1). |
| Copia, movimiento y RAII [`copia-movimiento`] | B2 | `clases`, `memoria` | Definición [`definicion`]; Constructor de copia [`constructor-copia`]; Asignación de copia [`asignacion-copia`]; Referencias rvalue `T&&` [`rvalue`]; `std::move` y estado movido [`move`]; Constructor y asignación de movimiento [`operaciones-movimiento`]; `= default` y `= delete` [`default-delete`]; Regla de cero, tres y cinco [`reglas-especiales`]; RAII [`raii`]; `unique_ptr` y `make_unique` [`unique-ptr`]; `shared_ptr` y `make_shared` [`shared-ptr`]; `weak_ptr` [`weak-ptr`]; Propiedad y préstamos [`propiedad`] (A1/A4, ampliación N5). |
| Excepciones y errores [`excepciones`] | B2 | `clases`, `copia-movimiento` | Definición [`definicion`]; `try` y `catch` [`try-catch`]; `throw` y relanzamiento [`throw`]; Excepciones estándar [`exception`]; Desenrollado y RAII [`stack-unwinding`]; `noexcept` [`noexcept`]; Garantías de excepción [`garantias`]; Códigos de error y `std::error_code` [`error-code`]; `assert` y `static_assert` [`assert`] (A1 cap. 7; A4 cap. 5; N4/N5). |
| Archivos y flujos [`archivos`] | B2 | `cadenas`, `entrada-salida`, `excepciones` | Definición [`definicion`]; `istringstream` y `ostringstream` [`stringstream`]; `ifstream` [`ifstream`]; `ofstream` [`ofstream`]; `fstream` y modos de apertura [`fstream`]; Lectura por líneas y EOF [`lectura-lineas`]; `seekg`, `seekp`, `tellg`, `tellp` [`posicion`]; Lectura y escritura binaria [`binario`]; `std::filesystem` (C++17) [`filesystem`] (A2 cap. 9; A4 cap. 4; A5 tema 10; N2). |
| Preprocesador y compilación separada [`preprocesador`] | B2 | `funciones`, `clases` | Definición [`definicion`]; `#include` y cabeceras [`include`]; Guardas de inclusión [`include-guards`]; `#define` y macros [`define`]; `#if`, `#ifdef`, `#elif`, `#endif`, `#undef` [`compilacion-condicional`]; Unidad de traducción y enlazado [`traduccion-enlazado`]; `namespace` y `std::` [`namespace`]; `extern`, linkage y ODR [`linkage-odr`]; Bibliotecas estáticas y dinámicas [`bibliotecas`] (A1/A2/A3/A9). |
| Herencia [`herencia`] | B3 | `clases`, `copia-movimiento` | Definición [`definicion`]; Clase base y derivada [`base-derivada`]; Herencia `public`, `protected`, `private` [`acceso-herencia`]; Construcción y destrucción en jerarquías [`orden-construccion`]; Ocultación de nombres y `using` [`ocultacion`]; Herencia múltiple [`herencia-multiple`]; Bases virtuales y diamante [`herencia-virtual`]; Composición frente a herencia [`composicion-herencia`] (A1 cap. 4; A4 cap. 2; A6). |
| Polimorfismo [`polimorfismo`] | B3 | `herencia`, `punteros`, `copia-movimiento` | Definición [`definicion`]; Tipo estático y dinámico [`tipos-estatico-dinamico`]; `virtual` [`virtual`]; `override` y `final` [`override-final`]; Funciones virtuales puras [`virtual-pura`]; Clases abstractas [`abstractas`]; Destructor virtual [`destructor-virtual`]; Object slicing [`slicing`]; `dynamic_cast` [`dynamic-cast`]; RTTI y `typeid` [`rtti`]; Despacho en construcción/destrucción [`despacho-construccion`]; Colecciones polimórficas y `clone` [`clone`] (A1 cap. 5; A2 cap. 13; A4 cap. 3; A6). |
| Sobrecarga de operadores [`sobrecarga-operadores`] | B3 | `clases`, `copia-movimiento`, `operadores` | Definición [`definicion`]; Reglas y restricciones [`reglas`]; Operadores unarios [`unarios`]; Operadores binarios [`binarios`]; Prefijo y sufijo [`incremento-decremento`]; Comparaciones y `<=>` (C++20) [`comparaciones`]; `operator[]` y `operator()` [`acceso-llamada`]; `operator<<` y `operator>>` [`streams`]; Operadores de conversión [`conversion`] (A1/A4/A6; N2). |
| Plantillas [`plantillas`] | B3 | `funciones`, `clases`, `sobrecarga-operadores` | Definición [`definicion`]; Plantillas de función [`funcion-template`]; Plantillas de clase [`clase-template`]; Parámetros de tipo, valor y plantilla [`parametros`]; Deducción de argumentos y CTAD [`deduccion`]; Especialización [`especializacion`]; Instanciación y visibilidad de definiciones [`instanciacion`]; Alias y plantillas de variable [`alias-variable`]; Plantillas variádicas [`variadicas`]; Fold expressions [`fold`] (A1 cap. 6; A4 cap. 5; N2). |
| Contenedores de la STL [`contenedores`] | B3 | `colecciones-basicas`, `plantillas` | Definición [`definicion`]; `std::deque` [`deque`]; `std::list` y `forward_list` [`list`]; `std::stack` [`stack`]; `std::queue` [`queue`]; `std::priority_queue` [`priority-queue`]; `std::map` y `multimap` [`map`]; `std::set` y `multiset` [`set`]; `std::unordered_map` [`unordered-map`]; `std::unordered_set` [`unordered-set`]; `std::span` [`span`]; Selección de contenedores [`seleccion-contenedor`] (A2 cap. 14; N2/N4). `vector` y `array` enlazan a su ficha original. |
| Iteradores [`iteradores`] | B3 | `contenedores`, `punteros` | Definición [`definicion`]; `begin`, `end`, `cbegin`, `cend` [`begin-end`]; Categorías y conceptos de iterador [`categorias`]; `advance`, `next`, `distance` [`advance-distance`]; Iteradores inversos [`reverse-iterator`]; Adaptadores de inserción [`insercion`]; Invalidación por operaciones de contenedor [`invalidacion`] (ampliación N2/N4). |
| Callables y lambdas [`callables`] | B3 | `funciones`, `plantillas`, `clases` | Definición [`definicion`]; Objetos función [`functors`]; Lambdas y capturas [`lambdas`]; Lambdas genéricas y `mutable` [`lambdas-variantes`]; `std::function` [`function`]; `std::invoke` [`invoke`]; Predicados y comparadores [`predicados`] (N2/N4; A8 orden superior). |
| Algoritmos estándar [`algoritmos-stl`] | B3 | `iteradores`, `callables` | Definición [`definicion`]; `find` y `find_if` [`find`]; `count` y `count_if` [`count`]; `all_of`, `any_of`, `none_of` [`predicados-rango`]; `sort`, `stable_sort` [`sort`]; `lower_bound`, `upper_bound`, `binary_search` [`busqueda-ordenada`]; `min_element`, `max_element` [`min-max`]; `transform` [`transform`]; `copy`, `copy_if` [`copy`]; `remove`, `remove_if` y erase [`erase-remove`]; `unique` [`unique`]; `for_each` [`for-each`]; `accumulate` [`accumulate`]; `reverse`, `rotate` [`reverse-rotate`] (A2 cap. 7 como contraste; N2/N4). |
| Utilidades de biblioteca [`utilidades`] | B3 | `plantillas`, `algoritmos-stl`, `excepciones` | Definición [`definicion`]; `pair` y `tuple` [`pair-tuple`]; `optional` [`optional`]; `variant` y `visit` [`variant`]; `any` [`any`]; `<cmath>` [`cmath`]; `<numeric>` [`numeric`]; `<random>` [`random`]; `<chrono>` [`chrono`]; `<regex>` [`regex`]; `std::format` (C++20) [`format`] (A2 cap. 8, A5 tema 5; ampliación N2). |
| C++ moderno avanzado [`cpp-moderno`] | B4 | `plantillas`, `copia-movimiento`, `algoritmos-stl`, `utilidades`, `preprocesador` | Definición [`definicion`]; `if constexpr` [`if-constexpr`]; `consteval`, `constinit` [`consteval-constinit`]; Type traits [`type-traits`]; Perfect forwarding y `std::forward` [`forward`]; Concepts y `requires` [`concepts`]; Ranges [`ranges`]; Views y evaluación perezosa [`views`]; Módulos C++20 [`modules`]; Coroutines: `co_await`, `co_yield`, `co_return` [`coroutines`]; C++23: `std::expected` [`expected`]; C++23: `std::print`, `std::println` [`print`] (ampliación N2/N3). |
| Concurrencia [`concurrencia`] | B4 | `copia-movimiento`, `callables`, `utilidades` | Definición [`definicion`]; `std::thread` y `join` [`thread`]; `std::jthread` y cancelación cooperativa [`jthread`]; Data races y modelo de memoria [`data-race`]; `mutex`, `lock_guard`, `scoped_lock` [`mutex`]; `condition_variable` [`condition-variable`]; `atomic` [`atomic`]; `future`, `promise`, `async` [`future-async`] (ampliación N2/N4; local inicialmente). |
| Interoperabilidad y plataforma [`interoperabilidad`] | B4 | `preprocesador`, `punteros`, `cpp-moderno` | Definición [`definicion`]; C frente a C++ [`c-vs-cpp`]; `extern "C"` [`extern-c`]; `malloc` y `free` (no mezclar con `new`/`delete`) [`malloc-free`]; `const_cast` y `reinterpret_cast` [`casts-avanzados`]; Portabilidad, ABI y alineación [`abi`]; Sockets POSIX y Winsock [`sockets`] (A1 caps. 9–11, A3; plataforma no ISO). |
| Herramientas de proyecto [`herramientas`] | B4 | `preprocesador`, `excepciones` | Definición [`definicion`]; GCC, Clang y MSVC [`compiladores`]; Make y CMake [`build`]; Dependencias y paquetes [`paquetes`]; Depuración [`debug`]; Sanitizadores ASan y UBSan [`sanitizers`]; Pruebas unitarias [`pruebas`]; Optimización y medición [`optimizacion`] (A2/A9; ampliación N6). |
| Ejercicios integradores [`ejercicios`] | B5 | B1–B4, según reto | Definición [`definicion`]; Resumen de mediciones [`resumen-mediciones`]; Inventario en memoria [`inventario`]; Inventario persistente [`inventario-archivos`]; Equipos polimórficos [`equipos-polimorficos`]; Biblioteca genérica [`biblioteca-generica`]; Proyecto modular con CMake [`proyecto-cmake`] (A2/A5/A6/A8; ejercicios originales). |

**Reglas de dependencias:** cada grupo depende de grupos anteriores; dentro de un grupo se sigue el orden de la fila, no la ordenación alfabética. En B1, `getline` puede usar un `std::string` declarado y explicado como tipo de biblioteca sin exigir todavía sus operaciones; al presentar argumentos de `main`, solo mostrar lectura elemental de `argv` y diferir la aritmética de punteros. En B2, mostrar STL básica como uso de una biblioteca antes de implementar plantillas. En B3, introducir predicados en algoritmos solo después de callables. Las fichas de `vector`, `array`, `std::move`, referencias y flujos se enlazan, no se duplican. Las fichas sobre UB enseñan a evitarlo: no prometen salidas de una ejecución indefinida.

### Retos y resultados de aceptación

| Reto | Conceptos y requisitos | Resultado observable |
| --- | --- | --- |
| Resumen de mediciones (publicable tras B1) | `cin`, bucles, funciones, validación; un `main.cpp`, stdin `4 12 0 12 4`. | Cuenta 4, suma 28, máximo 12, media 7; entrada inválida se rechaza. |
| Inventario en memoria (B2) | `struct`/clases, cadenas, `vector`, funciones, búsqueda; datos §4. | Valor total 35500 centavos; un identificador inexistente se informa sin desreferenciar un puntero nulo. |
| Inventario persistente (B2) | Flujos de archivo, validación, RAII, cabeceras; ejecución local o VFS verificado. | Leer, validar y escribir un CSV simple; ida y vuelta sin pérdida de registros; archivo inexistente y línea malformada se informan. |
| Equipos polimórficos (B3) | Clase abstracta `Equipo`, `Sensor`/`Actuador`, destructor virtual, `vector<unique_ptr<Equipo>>`; monofichero. | Despacho de dos tipos concretos, orden de salida predefinido y destrucción correcta; extensión con un tercer tipo sin modificar el recorrido. |
| Biblioteca genérica (B3) | Plantillas, `optional`, STL, lambdas, comparadores. | Filtrar dos productos disponibles y ordenar por precio con desempate por id; búsqueda ausente produce `nullopt`. |
| Proyecto modular (B4/B5) | Proyecto de §4, CMake/CTest; compilación local. | Build limpio, prueba del valor total y prueba negativa con entrada inválida; fallo de enlace explicado y corregido. |

## 3. Contrato editorial y navegación

**Decisión:** `specs/cpp.md` es la fuente versionada de fichas, no este SDD. H1 de lenguaje, H2 de grupo, H3 de ficha, H4 de ejemplo. El generador existente de AllDoc debe consumir los campos **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** cuando proceda. Cada grupo empieza con H3 Definición. El campo Clave del grupo y las claves de ficha siguen `^[a-z0-9]+(?:-[a-z0-9]+)*$`. No introducir un parser paralelo; confirmar el formato exacto de metadatos con la guía editorial del repositorio en punto 1.

Cada ejemplo requiere clave estable dentro de la ficha (propuesta: campo `Clave de ejemplo`), objetivo, código o pasos, requisitos (`estándar`, entorno, archivos, stdin/argv si aplica), acción y resultado esperado. Un registro de capacidades separado o el mecanismo de práctica existente decidirá la acción por ejemplo, nunca por un supuesto de grupo. Los fragmentos no completos son ilustrativos; si se prueban, se suministra la unidad completa visible, sin wrappers ocultos. La salida es texto o una propiedad comprobable; errores intencionales indican fase, diagnóstico de referencia y corrección. No depender de direcciones de memoria, orden de contenedores hash, `typeid().name()`, cifras de `sizeof`, hora o textos exactos de diagnósticos entre compiladores. Fijar semilla cuando proceda y comprobar propiedades cuando distribuciones no sean reproducibles entre implementaciones.

### Muestra de `specs/cpp.md` (extracto autónomo)

````markdown
## Funciones

**Clave:** funciones

### Definición

**Clave:** definicion

**Definición:** Una función agrupa operaciones y puede recibir argumentos y devolver un valor.

**Búsqueda:** función, function, subprograma, procedimiento, parámetro

**Para recordar:** Una declaración permite conocer la interfaz; la definición contiene el cuerpo.

### Referencias (`T&`)

**Clave:** referencias

**Definición:** Una referencia permite acceder al objeto al que está vinculada mediante otro nombre.

**Búsqueda:** referencia, reference, T&, &, paso por referencia, alias

**Para recordar:** Una referencia lvalue no constante puede modificar el objeto original.

**Nota:** Una referencia debe estar vinculada a un objeto válido antes de usarla; no es un puntero que pueda reasignarse a otro objeto. [N4: dcl.ref]

#### Modificar el valor original

**Clave de ejemplo:** modificar-valor

**Objetivo:** distinguir paso por referencia de paso por valor.

**Requisitos:** C++20; main.cpp; sin archivos adicionales ni stdin.

**Acción inicial:** Ejecutar en tu entorno.

```cpp
#include <iostream>

void incrementar(int& valor) {
    ++valor;
}

int main() {
    int cantidad{4};
    incrementar(cantidad);
    std::cout << cantidad << '\n';
}
```

```sh
g++ -std=c++20 -Wall -Wextra -pedantic main.cpp -o ejemplo
./ejemplo
```

**Resultado esperado:** stdout `5\n`, stderr vacío, código de salida 0.

**Prueba de edición:** sustituir `4` por `9`; esperar `10\n`.
````

La muestra es deliberadamente un extracto, no el temario completo. Un ejemplo negativo relacionado puede usar `incrementar(4)`: debe fallar en compilación al intentar vincular la referencia no const a un valor temporal; no se ejecuta. Corregir declarando una variable `int cantidad{4}` y pasándola a la función. El texto concreto del diagnóstico dependerá del compilador. La prueba local del ejemplo se registra en §8.

### Navegación y búsqueda

- Raíz `/apuntes/lenguajes/cpp/`, grupo `/apuntes/lenguajes/cpp/funciones/`, ficha `/apuntes/lenguajes/cpp/funciones/referencias/`; raíz del grupo abre su Definición o redirige a `/definicion/` según el generador actual. Resolver ese detalle en punto 1 sin crear dos identidades.
- Menú inicialmente contraído, apertura de ancestros al llegar por URL directa, búsqueda o favorito; conservar selección de ficha. Títulos sin números, claves estables; si se cambia título no se modifica identidad. Si una clave cambia, migrar favoritos/recientes y mantener redirección.
- Indexar títulos, términos español/inglés, tokens exactos (`T&`, `std::vector`, `operator[]`, `#include`, `::`, `<=>`) y diagnósticos relevantes (`undefined reference`, `no matching function`, `cannot bind`). Probar símbolos y normalización de acentos sin perder puntuación relevante. No indexar cada ejemplo como una ficha duplicada.
- Si una ficha aparece en Lenguajes y otra categoría (p. ej. CMake o POO), referenciar la identidad canónica de contenido/práctica; diferenciar conceptos de C cuando la semántica difiera.

## 4. Datos, archivos y proyectos

No se requiere dataset global como en SQL. Los ejemplos C++ son programas que inicializan su propio estado; una sesión de edición no equivale a un proceso que conserva variables tras finalizar. Para stdin, un campo editable de texto se prepara antes de ejecutar; EOF al consumirlo. Para argumentos, una lista de cadenas explícita, sin ejecutar shell. Una primera entrega de práctica no necesita terminal interactiva.

### Semilla reproducible (inventario)

Opcional para fichas de `vector`, búsqueda, ordenación, `map`, `optional`, algoritmos, clases y archivos. Cada ejemplo contiene el pequeño conjunto que utiliza, o incluye el archivo de semilla visible. Modelo `struct Producto { int id; std::string nombre; int precio_centavos; int unidades; };`. Id positivo y único, nombre no vacío, precio/unidades no negativos, enteros en centavos para evitar comparaciones de importes en coma flotante. Una categoría posterior `Categoria { int id; std::string nombre; }` y una clave de categoría opcional permiten agrupar varios productos por categoría; solo se añade en la ficha que la necesite.

| id | nombre | precio_centavos | unidades |
| --- | --- | --- | --- |
| 1 | Sensor | 12500 | 2 |
| 2 | Cable USB | 3500 | 3 |
| 3 | Adaptador | 12500 | 0 |

Total `25000 + 10500 = 35500`. Disponibles: ids 1 y 2; por precio ascendente/id ascendente: 2, 1, 3. Buscar 99 devuelve ausencia. Semilla de bordes: colección vacía; una sola fila; repetición de precio; cero unidades; duplicado de id; cantidad negativa; nombre con espacio. Validar antes de agregar; no usar direcciones ni orden no garantizado para comparar resultados. En archivos, CSV simple con delimitador coma y campos sin comillas/comas ni saltos; si se requieren CSV completos, documentar parser específico y dependencia.

### Estado y reinicio

| Estado | Al navegar | Reiniciar |
| --- | --- | --- |
| Código fuente, stdin, argv, archivos de entrada editables | Guardar borrador por identidad completa de ejemplo, según política de persistencia existente. | Reiniciar entorno no borra borrador; acción separada **Restaurar ejemplo** confirma y restaura plantilla/semilla. |
| Variables, heap, globals, objetos, stdout/stderr | No persistir proceso; conservar último resultado asociado a revisión como histórico visual. | Cada ejecución crea instancia y memoria nuevas; limpiar salida actual. |
| Archivos creados por el programa | Solo en VFS por ejecución; mostrar cambios/descarga si se acredita, nunca escribir host real. | Recrear VFS desde archivos de entrada del borrador; descartar archivos generados. |
| Compilador/sysroot | Reutilizar recursos estáticos y Worker si seguro; no datos del usuario en caché de artefactos. | Tras cancelación recrear Worker y VFS; recargar recursos de caché verificada cuando disponibles. |

### Proyecto local de referencia

Directorio `inventario/`, sin bibliotecas externas. C++20, CMake >= 3.20 como requisito propuesto para el ejemplo. POSIX shell en comandos; en Windows, usar generador y configuración de CMake apropiados, o Visual Studio Developer PowerShell.

```text
inventario/
  CMakeLists.txt
  include/inventario.hpp     # Producto y declaración de valor_total
  src/inventario.cpp         # implementación y validación
  src/main.cpp               # semilla en memoria y salida
  tests/inventario_test.cpp  # casos de valor, vacío y rechazo de cantidad negativa
  datos/productos.csv        # semilla, para la variante de archivos
```

`include/inventario.hpp`: guarda `ALLDOC_CPP_INVENTARIO_HPP`, incluye `<string>`, `<vector>`, `<cstdint>`, declara `Producto` como arriba y `std::int64_t valor_total(const std::vector<Producto>& productos);`. `src/inventario.cpp`: valida id/nombre, precio/unidades no negativos y unicidad; lanza `std::invalid_argument` al incumplir; multiplica ampliando a `int64_t` antes de operar y comprueba overflow acumulado (o limita explícitamente la entrada antes de sumar). `src/main.cpp`: construye semilla e imprime valor. `tests/inventario_test.cpp`: devuelve 1 si no obtiene 35500, 0 para colección vacía o excepción en dato inválido (el test global retorna 0 solo si pasan todos); evitar `assert` desactivable por `NDEBUG`. `datos/productos.csv`: cabecera `id,nombre,precio_centavos,unidades` y tres filas de la tabla, UTF-8. La variante persistente amplía la API, no se presupone en el proyecto mínimo.

```cmake
cmake_minimum_required(VERSION 3.20)
project(inventario LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
add_library(inventario src/inventario.cpp)
target_include_directories(inventario PUBLIC include)
add_executable(app src/main.cpp)
target_link_libraries(app PRIVATE inventario)
enable_testing()
add_executable(inventario_test tests/inventario_test.cpp)
target_link_libraries(inventario_test PRIVATE inventario)
add_test(NAME inventario_test COMMAND inventario_test)
```

Desde `inventario/`:

```sh
g++ -std=c++20 -Wall -Wextra -pedantic -Iinclude src/main.cpp src/inventario.cpp -o app
./app
cmake -S . -B build
cmake --build build
ctest --test-dir build --output-on-failure
```

Con generadores multiconfiguración: `cmake --build build --config Debug`, `ctest --test-dir build -C Debug --output-on-failure`. Variante archivos: ejecutar desde la raíz del proyecto para que `datos/productos.csv` resuelva; documentar ubicación del archivo de salida. Estos son requisitos de implementación del ejemplo, no un proyecto entregado ni probado en este SDD. Bibliotecas externas deben fijar nombre, versión, licencia, instalación y comando; no auto-descargar desde el navegador.

## 5. Ejecución y alternativas de navegador

### Arquitectura candidata

Compilar y ejecutar son dos fases diferentes. WebAssembly por sí solo no entiende texto C++; el navegador debe ejecutar un compilador real y un enlazador para producir el módulo del usuario. **Decisión:** investigar primero una toolchain Clang/LLD compilada a Wasm, con sysroot C/C++ compatible, que produce un ejecutable WASI Preview 1. Reutilizar, si el contrato y los imports coinciden, el anfitrión WASI ya empleado por Rust; no asumir compatibilidad por compartir destino. Un adaptador distinto de compilación, un registro de capacidades y una instancia limpia de ejecución permiten compartir infraestructura sin acoplar perfiles.

```text
Ficha → CodeMirror → snapshot de main.cpp + stdin/argv
  → panel aislado → Worker de compilación (Clang Wasm + LLD Wasm)
  → VFS de compilación (sysroot de solo lectura + directorio temporal)
  → módulo Wasm recién generado + diagnósticos
  → Worker de ejecución / anfitrión WASI Preview 1 con VFS restringido
  → stdout, stderr, exit code o trap → Resultado asociado a snapshot
```

No se envían textos del usuario a servidor. La distribución de assets y su verificación se realiza antes de la práctica; Cloudflare sirve archivos, no compila. Para producir la toolchain durante la preparación del despliegue sí se puede usar infraestructura de CI/build. No confundir un Web Worker del navegador con un Cloudflare Worker.

### Alternativas investigadas (evidencia documental, no pruebas de AllDoc)

| Opción | Compilador, destino y biblioteca | Coste, licencia y alcance | Decisión |
| --- | --- | --- | --- |
| `browsercc` [W1] + `browser_wasi_shim` [W2] | Clang/LLD compilados con Emscripten, salida WASI; sysroot de cabeceras y bibliotecas C/C++; API `compile` recibe código, flags y archivos extra, devuelve módulo y diagnóstico. Ejemplo del proveedor usa C++20 y stdin. Versión concreta de LLVM/libc++ o biblioteca alternativa a comprobar en el paquete. | README indica aproximadamente 43 MB compilador, 23 MB linker, 29 MB sysroot sin comprimir, y PCH opcional 19 MB. Wrapper MIT, shim MIT/Apache-2.0; auditar componentes. No presumir excepciones ni hilos. | **Primer candidato de PoC** por API pequeña y evidencia de compilación de texto editable. Fijar versión/commit y probar empaquetado en partes. |
| `cppstudio-io/wasm-clang-runtime` [W3] | Proveedor declara Clang/LLD 22.1.8, sysroot wasi-sdk 33, VFS y builds con/sin EH Wasm. | Proveedor reporta 74 MB de recursos y aprox. 20 MB con compresión; no son medidas propias. Apache-2.0 y LLVM Exceptions; comprobar licencia de sysroot y binarios. Proyecto con poca historia pública en la consulta, requiere auditoría. | Segundo candidato, especialmente para EH; no activar `try`/`catch` por el mero hecho de que el compilador soporte EH. Verificar que el programa generado y su biblioteca también lo soportan. |
| `@yowasp/clang` [W4] | `runClang` ofrece frontend + linker y archivos virtuales; ejemplo C++ hosted y salida WASI Preview 1. Driver adaptado, no idéntico al nativo. | Apache-2.0, versión LLVM codificada en paquete; bytes, memoria, biblioteca y flags deben medirse. Repositorio archivado el 11-03-2026 según GitHub. | Referencia técnica y alternativa si se puede mantener un fork; no dependencia preferida sin estrategia de parches. |
| `binji/wasm-clang` [W5] | Demo CppCon 2019, Clang y LLD Wasm con sysroot C++, VFS y Worker. | Autor la describe como prototipo; fijar licencia/versión/artefactos si se reutiliza. | Referencia arquitectónica, no base para cobertura moderna sin actualizar. |
| `emception` [W6] | Emscripten dentro del navegador, compila y enlaza texto C/C++ hacia Wasm + JS; necesita herramientas y sysroot Emscripten. | Más componentes que WASI; fijar versión de LLVM/SDK, licencias de cada dependencia, carga y memoria. Examinar JS generado, requisitos CSP y APIs DOM. | Alternativa si WASI no cubre requisitos justificados. No ejecutar JS generado con permisos del sitio principal. |
| wasi-sdk / Emscripten nativos [W7, W8] | SDK de compilación cruzada habitual instalado en host; genera Wasm con sus respectivas ABI. | No demuestra compilación de código editado dentro del navegador. wasi-sdk incorpora Clang/LLVM, libc y bibliotecas; EH depende de versión y sysroot. Emscripten posee su toolchain y runtime propios. | Útiles para preparar artefactos, verificar destino o demo fija; no bastan para habilitar práctica. |
| Compiler Explorer [W9] | Compilación en infraestructura externa; diferentes compiladores y versiones. | Depende de red y de servicio; el texto se envía a ese servicio al usarlo. | Enlace opcional externo, nunca dependencia de ejecución integrada ni fallback automático. |

Los proyectos no oficiales no son prueba de fiabilidad ni de seguridad. Antes de integrar cualquiera: inventario SBOM, licencia y notices por componente, fuente/commit reproducible, pin de SHA-256, vulnerabilidades conocidas, distribución permitida y estrategia de actualización. No mezclar un sysroot de una versión arbitraria con Clang/LLD incompatibles. Registrar `clang++ --version`, macros `__cplusplus`, `_LIBCPP_VERSION`/`__GLIBCXX__` si existen, target efectivo, imports y flags de EH/RTTI; utilizar pruebas de características y de enlace en lugar de la publicidad de soporte completo [N2, N3, W7].

### Matriz inicial por ejemplo

**Estado común:** ninguna ejecución de AllDoc acreditada al redactar este SDD. `Local` significa **Ejecutar en tu entorno**; `Web candidato` sigue mostrando esa acción hasta el punto de promoción correspondiente, después añade **Probar este ejemplo** sin eliminar las instrucciones locales.

| Familia | Requisitos reales | Evidencia web actual / acción inicial | Comprobación que autoriza web |
| --- | --- | --- | --- |
| Programa simple, tipos, operadores, flujo, funciones, referencias, recursión acotada | C++20, `main.cpp`, `iostream` | Proveedores documentan compilación; web candidato / Local | Editar valores, compilar y ejecutar, diagnóstico real y modo offline caliente. |
| `cin`, `getline`, estados de flujo, `argc`/`argv` | stdin/EOF y argumentos en host WASI | Candidato / Local | Lectura con espacios, EOF, entrada inválida, argv preservado, stdout y stderr separados. |
| Arrays, `string`, `vector`, clases, plantillas, STL, polimorfismo sin EH explícito | Biblioteca compatible, memoria, RTTI cuando proceda | Candidato / Local | Compilación y link por familia; despacho correcto, `dynamic_cast`, comparador, destructor y movimiento. |
| Errores intencionales de sintaxis, tipos o link | Compilador/LLD reales | Candidato / Local | Fase y mensaje original; ubicación si existe; no ejecutar un módulo previo ante error. |
| `try/catch`, `throw`, `bad_alloc`, `at` fuera de rango | EH Wasm, biblioteca enlazada con EH y navegador compatible | Condicional / Local | Captura real, excepción cruzando función, destructor durante unwind, salida de proceso; no simular. |
| `fstream`, archivos binarios, `filesystem` | VFS con preopen restringido, archivos y operaciones soportadas | Condicional / Local | Leer/escribir archivo virtual, EOF, ausencia, escape denegado, reinicio; `filesystem` ficha por ficha. |
| `#include` propio y proyectos varios `.cpp` | VFS, headers, varias unidades de traducción y link | Condicional / Local | Header extra no implica multifuente; compilar cada `.cpp`, enlazar y corregir símbolo indefinido. Mantener proyecto completo local. |
| `std::format`, ranges, concepts, `expected`, `print`, coroutines | Frontend y biblioteca compatibles con la versión mínima, ABI/runtime requerido | Condicional / Local | Prueba independiente por característica; C++23 usa `-std=c++23` solo tras validación. |
| `std::thread`, sincronización, atomics con hilos, async concurrente | Hilos nativos o Wasm threads + memoria compartida + host apropiado | Local; no prometer hilos por compilar | Futuro alcance independiente: soporte real, COOP/COEP, carreras, cancelación y regresiones. |
| CMake, Make, paquetes, módulos C++20, bibliotecas dinámicas, depuración, sanitizadores, SO/sockets, GUI | Toolchain nativa, herramientas y plataforma específica | Local | Reproducir comandos y resultados por plataforma; no ampliar implícitamente navegador. |
| UB, fugas, punteros colgantes, data races | Análisis o sanitizador local adecuado | Local / ilustrativo | Explicar por qué no existe salida garantizada; diagnóstico observado solo con herramienta/version fijadas. |

### PoC técnica: puerta de aceptación del punto 3

Preparar un fixture estático aislado (sin modificar editor ni fichas públicas) con el mismo esquema de orígenes y CSP de producción; usar inicialmente Chromium y Firefox de escritorio y Safari real en macOS/iOS, Chrome Android para memoria móvil. Registrar versión exacta, SO, dispositivo/RAM cuando disponible; WebKit automatizado no equivale a Safari real. Anotar fallos y degradar a local si un navegador no supera el mínimo. El candidato debe superar las primeras seis pruebas, más hosting y aislamiento, para entrar al punto 5.

1. Carga fría: descargar y validar cada recurso, registrar bytes por archivo, transferencia real, tiempo de preparación y `clang`/LLD/sysroot/target; comprobar que nada se descarga al visitar una ficha sin abrir práctica.
2. Compilar `main.cpp` con `#include <iostream>` y `#include <vector>`, `int main(){ std::vector<int> v{2,3}; std::cout << v[0]+v[1] << '\n'; }` con C++20. Salida `5\n`, exit 0. Cambiar `3` por `8` y ejecutar otra vez: `10\n`. Verificar que Wasm producido/revisión de fuente cambia.
3. Error real: cambiar `v[0]` por `desconocido`; compilación falla con diagnóstico de identificador no declarado, línea y columna si disponibles; no hay stdout de un binario anterior. Restaurar y recuperar `10\n`.
4. Error de enlace: declarar `int falta();` y llamarlo sin definición. Distinguir enlace frente a compilación; incluir definición y recuperar ejecución.
5. Con recursos ya cargados, bloquear red desde el navegador (incluidos hosts de assets) y repetir edición → compilación → ejecución y error real. Capturar red, probar en misma sesión; reinicio offline de la pestaña solo se acredita si caché persistente lo soporta y se prueba por separado. No basta ejecutar módulo cacheado.
6. Ejecutar input `2 4\n` en ejemplo que lee dos enteros e imprime suma 6; probar EOF, stderr explícito y `return 7`. Comprobar `argv` y no confundir trap con exit code.
7. Robustez: bucle infinito y compilación deliberadamente larga; cancelar desde UI, timeout independiente, saturación de stdout y asignación grande controlada; comprobar recuperación con programa sano sin perder código. Limitar capacidades de WASI, comprobar imports inesperados, denegar acceso fuera del directorio virtual y bloquear mensajes ajenos.
8. Ampliación: `std::unique_ptr`, copia/movimiento, polimorfismo, STL, EH con destructor, archivo VFS y multifichero, uno por prueba. Cada capacidad se etiqueta por entorno; fallo de una opcional no invalida fundamentos. Comparar salida con compilador nativo compatible cuando tenga sentido.

**Métricas y umbrales provisionales (decisiones, no mediciones):** cada archivo desplegado <=25 MiB, objetivo de transferencia fría <=30 MiB (si se supera, justificar experiencia y revisar candidato), medir p50/p95 de cinco cargas frías/calientes y diez compilaciones pequeñas, objetivo p95 caliente <=5 s escritorio / <=10 s móvil de referencia. Medir bytes descomprimidos, pico observable de memoria del Worker/proceso y memoria lineal, distinguir heap JS de Wasm; si no puede medirse, documentarlo. Proponer límite inicial de memoria lineal de programa 64 MiB, compilador 512 MiB si artefacto permite imponerlo, ajustables tras PoC; no garantizar límite de memoria total del navegador a partir de ellos. Umbrales de cancelación: UI responde, Worker termina, no queda resultado obsoleto. Si limitaciones de dispositivo impiden práctica segura, mostrar local sin bloquear lectura. Evidencia: `verification/cpp-point-3.md`, versión/hash, tabla con tiempos/bytes, trazas, salidas, logs de error y decisión go/no-go.

### Hosting y seguridad

Cloudflare Workers Static Assets limita cada archivo a 25 MiB [W10]. `browsercc` declara dos recursos sin comprimir que excederían ese límite; no confiar en compresión HTTP automática para resolver la subida. Construir artefactos comprimidos explícitamente o dividir en fragmentos de, por ejemplo, 8 MiB; manifest versionado con tamaños, SHA-256 y orden. Verificar integridad, reensamblar y descomprimir según formato antes de instanciar Wasm; medir copias en memoria y evitar picos innecesarios. Si se sirve `.wasm` directo, usar `application/wasm` y streaming cuando posible. No anunciar streaming de compilación si se requiere reensamblado. Servir desde origen de assets ya separado, sin CDN de terceros en ejecución, con caché inmutable para archivos versionados y manifest coherente; mantener despliegues previos disponibles durante transición.

Ajustar `_headers`/configuración del origen [W11]: CORS limitado al origen del runner cuando exista petición cross-origin, sin credenciales; MIME correcto, HTTPS y CSP de runner con `default-src 'none'`, `script-src 'self' 'wasm-unsafe-eval'` solo si necesario, `worker-src 'self'`, `connect-src` al origen exacto de assets durante preparación y sin conexiones en Worker de ejecución; estilos según UI. Son directivas propuestas que se deben reconciliar con política existente, no un header final. Probar encabezados del Worker propio y recursos cross-origin; no añadir `unsafe-eval`, no habilitar red a Wasm por defecto, no exponer cookies/tokens, DOM, filesystem local, sockets ni API privilegiada. Si el runner usa iframe, mantener origen separado y sandbox existente; verificar `frame-ancestors`, `frame-src`, origen y `source` al recibir mensajes. Si es origen opaco, autenticar canal con `MessageChannel`/nonce y no confiar en `event.origin === 'null'`. COOP/COEP únicamente si se prueba necesidad (por ejemplo hilos) y compatibilidad de recursos; no alterar globalmente Docusaurus para PoC.

## 6. Integración con el editor de AllDoc

### Experiencia y estados

Reutilizar panel contextual y CodeMirror con modo C++ (verificar extensión instalada). En la ficha se muestra el código, el resultado esperado y los requisitos; **Probar este ejemplo** aparece solo para combinación acreditada de motor, entorno y ejemplo. Abre panel y carga plantilla o borrador recuperable; no ejecuta automáticamente. Al navegar a otra ficha, mismo concepto conserva identidad; al cambiar a Rust/SQL u otra herramienta, cambiar perfil sin perder borradores de C++. No compartir variables de ejecución entre perfiles.

- **Editor:** `main.cpp` completo, resaltado, edición, recuperar borrador, botón Ejecutar y atajo existente con idéntica regla: compilar TODO el archivo (la selección no se ejecuta por separado). Multifichero solo tras acreditación: selector de archivos y compilación de todas las unidades declaradas. Campo **Entrada (stdin)** y opcional **Argumentos**. No hay panel global Datos; cuando una semilla se usa, mostrar **Datos** antes del editor con semilla/archivos y restricciones. No confundir stdin con terminal interactiva.
- **Resultado:** etiqueta de motor (Clang/LLD, versión, estándar, target), revisión ejecutada, tiempos de compilación y ejecución, stdout y stderr separados, diagnóstico de frontend/enlace, código de salida o trap/timeout/cancelación. Mostrar ubicación original de archivo, línea y columna cuando se reciba; advertencias no impiden ejecutar por sí solas. Si el usuario edita durante una ejecución, marcar resultado de revisión anterior. Mantener contenido de salida como texto escapado, sin HTML ni ejecución de secuencias de terminal.
- Estados: no preparado → preparando (progreso bytes, cancelar/reintentar) → listo → compilando → enlazando (si observable; si API no permite separar, informar fase conjunta) → ejecutando → finalizado/error/cancelado. Error de carga no es error de código. Si falla compilación, no iniciar ejecución; si llega un resultado antiguo, descartarlo. No ocultar salida parcial ante trap; etiquetarla como parcial.

### Adaptador, aislamiento y recuperación

Nombres conceptuales, sujetos al contrato real de práctica. No introducir APIs duplicadas hasta revisar el repositorio.

```ts
type CppRunRequest = {
  runId: string;
  revision: string;
  standard: 'c++20' | 'c++23';
  files: Record<string, string>; // inicialmente main.cpp
  stdin: string;
  argv: string[];
};
type CppEvent = {
  runId: string;
  revision: string;
  phase: 'prepare' | 'compile' | 'link' | 'execute' | 'done';
  kind: 'progress' | 'stdout' | 'stderr' | 'diagnostic' | 'exit' | 'trap' | 'cancelled' | 'timeout' | 'infrastructure-error';
  // payload discriminado y validado en implementación; no aceptar HTML.
};
```

Aceptar solo mensajes del canal autorizado, con schema validado, identificador de ejecución/revisión, fase permitida y límites de tamaño. No interpolar flags de shell ni aceptar flags del usuario en primer alcance; allowlist de modo C++20/C++23 acreditado. Rutas virtuales relativas normalizadas, rechazar `..`, absolutos, NUL y rutas reservadas de sysroot. Evitar `#include` con acceso al host, mantener sysroot de solo lectura y directorio nuevo por compilación. No pasar objetos de sesión/credenciales a workers. Instanciar solamente con imports WASI permitidos; no añadir JS de usuario al contexto principal. Compilador y código usuario aislados; si API del candidato exige un único Worker, verificar que VFS y capacidades se segregan entre compilación y ejecución y documentar diferencia.

Límites iniciales propuestos: fuente 128 KiB por archivo y 512 KiB de conjunto, stdin 64 KiB, argv 32 elementos de máximo 1 KiB, VFS de usuario 4 MiB, salida combinada 64 KiB con indicador de truncamiento, diagnósticos 64 KiB. Tiempo de compilación 20 s (medido desde listo), ejecución 2 s para ejemplos iniciales; preparación tiene timeout separado de 60 s y opción de reintento. Aplicar límites en host y mensajes, no solo en UI. Cancelación efectiva mediante `terminate()` del Worker bloqueado, no señal que dependa de que Wasm ceda control; al recrear Worker conservar snapshot y borrador, nunca ejecutar automáticamente al volver. Los límites son decisiones ajustables según §5 y contrato existente; no son garantías de seguridad del navegador.

### Sugerencias y diagnóstico

Primer alcance: completado léxico contextual de keywords, cabeceras estándar verificadas, snippets (`if`, `for`, `class`, `std::vector`) y nombres frecuentes de biblioteca incluidos en un catálogo versionado. No afirmar inferencia de tipos o análisis de símbolos sin motor semántico. No sugerir C++23 no habilitado ni extensiones GNU por defecto. Si se usa árbol sintáctico para nombres locales, etiquetarlo como aproximado; no llamar a compilador por cada tecla. Diagnósticos reales tras ejecutar, no inventados por autocompletado. Una fase posterior puede investigar clangd/AST en Wasm con benchmark y compatibilidad de sysroot; requiere prueba separada. Probar reemplazo del rango correcto ante `std::`, `#include <`, selecciones, cursor intermedio, UTF-8, y que no se inserten caracteres duplicados. Mapear byte/columna del compilador a posiciones UTF-16 del editor; conservar mensaje bruto si no puede localizarse.

### UI, rendimiento y regresiones

Carga diferida de CodeMirror/perfil/recursos únicamente al abrir práctica C++, sin descargar toolchain desde fichas locales. Validar navegación directa, regreso, foco al abrir/cerrar, Escape, Tab, teclado de ejecución y que el atajo no robe teclas de edición; pantalla 360×800, 768×1024 y escritorio 1280×800 (propuestos), scroll, rotación y teclado virtual, lector de pantalla para estados y diagnósticos. No medir progreso mediante un temporizador ficticio. Probar descarga fallida, artefacto corrupto, offline sin caché, navegador incompatible, Worker terminado y error de almacenamiento de borrador. Los perfiles SQL y Rust deben conservar su unidad de ejecución, estado, sugerencias y acciones originales. Docusaurus SSR/build no debe importar APIs de navegador en servidor.

## 7. Secuencia de entregas y TDD

Cada punto se implementará únicamente cuando el usuario lo solicite; esta especificación no modifica repositorio. B1–B5 identifican bloques de contenido, P identifica puntos de implementación. No hacer depender todo el temario de la toolchain: en caso de no-go de P3, P4 y P6–P12 editoriales avanzan con ejecución local; P5, P8 y las promociones web quedan bloqueadas o se replanifican. Pruebas rojas deben mostrar un comportamiento faltante real, no un fallo de instalación. Conservar exactamente la aserción funcional al pasar a verde.

| Punto | Entregable | Dependencias | Prueba roja | Criterio de cierre / evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol, contrato de `specs/cpp.md`, ficha mínima y registro de rutas | Guía y revisión del generador | El fixture no se genera o no encuentra `cpp/funciones/referencias`; falla si grupo no empieza con Definición o hay clave duplicada. | Fixture real parseado, primera ficha, rutas, búsqueda `T&`, acceso directo y favoritos/recientes sin duplicación; registrar comandos y salida. |
| 2 | B1 fundamentos (6 grupos), ejemplos locales, reto de mediciones | P1 | Falta ficha requerida o su ejemplo no devuelve lo esperado; caso de input inválido no tratado. | Cobertura de claves exacta, compilación/ejecución local, diagnósticos negativos, rutas y build; verificar ejemplos con GCC/Clang según alcance. |
| 3 | PoC de toolchain y despliegue estático aislado | P1; independiente de P2 | Fixture de C++ editable no compila localmente en navegador, cambio de salida ausente o error/offline falla. | §5 pruebas 1–7; límites, versiones, bytes/tiempos, licencias y evidencia go/no-go. Probar candidato alternativo si el primero no supera puerta. |
| 4 | B2 tipos compuestos, cadenas, colecciones, punteros, memoria, clases, copia/RAII, excepciones, archivos y preprocesador | P2 | Ejemplo de inventario da valor incorrecto, puntero/RAII o caso de archivo no cumple; falta ruta. | Grupo/fichas completas; tests de semilla, error y vida útil; pasos multifichero local; comandos y salidas. |
| 5 | Panel de práctica C++ inicial, integración del motor para B1 | P2 + P3 go | Ejecutar no compila revisión editada; diagnóstico no enlaza línea; cambio de ficha pierde borrador o llega resultado viejo. | Ejecución real, edición y offline caliente; stdin, argv según prueba; cancelación, timeout y errores; pruebas UI y regresión Rust/SQL, typecheck/build. |
| 6 | B3 herencia, polimorfismo y sobrecarga de operadores | P4 | Llamada virtual incorrecta, orden de destrucción incorrecto o `override` inválido no diagnosticado; falta ficha. | Ejemplos locales verifican despacho, slicing, RTTI, acceso y destructor; pruebas negativas con corrección, ejercicios propios. |
| 7 | B3 plantillas, contenedores, iteradores, lambdas, algoritmos y utilidades | P6 | Búsqueda ausente/orden incorrecto o instanciación inválida no cubierta; `vector` duplicado como identidad. | Pruebas de casos vacíos, duplicados, orden y complejidad declarada; ficha por API prevista; resultados locales. |
| 8 | Promoción web de B2/B3 por familias compatibles | P5 + P4 + P6/P7 por familia | Ejemplo acreditable no ejecuta semántica esperada, excepciones no se capturan o VFS no se reinicia. | Matriz real por ejemplo, versión, navegador; solo las filas verdes reciben botón. EH/archivos/multifuente son puertas independientes; negativos siguen local. |
| 9 | B4 características modernas y C++23 | P7 | Concept no restringe caso inválido, ranges produce orden erróneo o ejemplo C++23 usa modo incorrecto. | Prueba por feature y biblioteca, estándar mínimo, compilador registrado; módulos/coroutines con requisitos. |
| 10 | B4 concurrencia, interoperabilidad, herramientas | P9 | Proyecto C/C++ no enlaza, test de concurrencia falla o sanitizador no identifica caso intencional. | Comandos nativos separados por plataforma, resultados deterministas por propiedad, herramientas/versiones; sin botón web por defecto. |
| 11 | B5 ejercicios integradores y proyecto | P2, P4, P6–P10 según reto | Inventario no valida, proyecto no compila o CTest no detecta regresión. | Retos de §2, tests positivos/negativos, proyecto reproducible desde limpio, semilla y pasos; promociones web solo si acreditadas. |
| 12 | Cierre de cobertura, navegación, accesibilidad, rendimiento y mantenimiento | P1–P11 o excepciones documentadas | Enlace roto, ruta huérfana, botón sin evidencia, regresión de otro perfil o descarga al visitar ficha. | Auditoría completa, build y tipos verdes, suite de navegadores/versiones, límites y fallback, registro final de cobertura y pendientes. |

**Granularidad:** P4 y P7 contienen familias relacionadas pero pueden subdividirse en PRs pequeños (P4a tipos/cadenas/colecciones, P4b punteros/memoria, P4c clases/RAII/errores, P4d archivos/preprocesador; P7a plantillas/callables, P7b contenedores/iteradores, P7c algoritmos/utilidades). Mantener la dependencia y el criterio de cierre por familia. Los retos simples pueden aparecer junto a su bloque antes de P11; allí se comprueba la integración total sin introducir prerequisitos ocultos.

### Contrato de evidencia y pruebas transversales

- Contenido: parsear spec real; comparar árbol, orden, claves y títulos contra inventario aprobado; validar campos, ejemplos con requisitos, resultados y rutas únicas; links internos y cobertura de búsquedas. No confiar solo en snapshots textuales.
- C++ local: extraer ejemplos completos a directorios temporales; `g++ -std=c++20 -Wall -Wextra -pedantic-errors main.cpp -o ejemplo`, ejecutar con stdin, timeout y captura de exit/stdout/stderr; `clang++` equivalente. C++23 flags propios, proyectos CMake/CTest, `-pthread` cuando proceda en GCC/Clang POSIX, C y C++ compilados con sus drivers y enlazados con C++. En ASan/UBSan, registrar versión y fallo de herramienta (si no está disponible, bloqueo, no verde). No usar `-Werror` indiscriminado para ejemplos educativos de advertencia.
- Motor: E2E real con edición que cambia resultado, recuperación de compilación/link/error, stdout/stderr y exit, timeout/cancelación, memoria y salida, no red tras preparación. Mocks solo para UI/protocolo complementario, no sustituyen ejecución. Matriz de capacidad y evidencias con clave `cpp/<grupo>/<ficha>/<ejemplo>`, estándar, build del motor, flags, entorno, salida o propiedad comprobada.
- Integración: pruebas unitarias TS de adaptador, persistencia/revisión, enrutado, parsing de diagnósticos y validación de mensajes; E2E de rutas y panel, fallo de assets, cancelación, teclado, foco, viewport y rotación; tipos y build existentes. Inspeccionar scripts reales antes de fijar comandos npm, no inventar nombre de suite o ruta en repositorio ausente. Ejecutar suites de Rust/SQL y navegación/favoritos.
- Para cada P: `verification/cpp-point-<n>.md` propuesto con fecha, commit, plataforma/versiones, comandos exactos, caso rojo y salida, cambio aplicado, mismo caso verde, regresiones y limitaciones. Registrar cualquier infraestructura fallida como bloqueo. Evidencias de este SDD no sustituyen las de los puntos.

## 8. Decisiones pendientes y referencias

### Decisiones abiertas

| Decisión | Propuesta actual | Evidencia que la resuelve | Impacto |
| --- | --- | --- | --- |
| Estándar base y extensión | C++20, C++23 por ficha | Aprobar alcance, matriz de features GCC/Clang/libc++/libstdc++ y motor | P1, P2, P9 |
| Identidad y formato real de AllDoc | `cpp`, fuente `specs/cpp.md`, rutas por grupo/ficha | Inspeccionar repositorio, guías y generador; confirmar convenciones de práctica y claves | P1, P5 |
| Motor de compilación | Probar browsercc primero y CppStudio como alternativa | PoC con revisión/hash, licencias, imports, carga, memoria, diagnóstico, ejecución offline | P3, P5 |
| Distribución de binarios | Manifest versionado, partes bajo 25 MiB | Prueba Cloudflare staging y cabeceras efectivas; medición de reensamblado | P3 |
| Soporte EH, RTTI, VFS, multiarchivo y biblioteca moderna | Local hasta prueba por familia | Tests de enlace/ejecución, resultados observados y navegadores reales | P8, P9 |
| Persistencia y seguridad | Adaptar contrato existente; límites provisionales | Revisar contrato de práctica, storage, aislamiento, tests de cancelación | P5 |
| Plataformas/hilos | Local primero | Decidir si hay demanda de threads Wasm, cross-origin isolation y pruebas específicas | P10; no bloquea B1–B3 |
| Licencias de material y toolchain | Explicaciones originales; sin reproducir obras | Revisar notices/redistribución y fuentes antes del empaquetado | P1/P3 |
| Cobertura de navegadores y objetivos de rendimiento | Medir, no prometer soporte universal | PoC desktop/móvil, establecer dispositivos objetivo y política fallback | P3, P5, P12 |

No hay pregunta bloqueante para elaborar esta propuesta. Antes de ejecutar P1, basta aprobar o ajustar estándar y árbol, y disponer del repositorio. No se recibieron los archivos `sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md` ni `verification/rust-point-6.md`; se conserva el contexto explícito de la guía sin afirmar que se inspeccionaron sus implementaciones. No se realizaron modificaciones de código de AllDoc ni se acreditó compilación WASM en navegador.

### Fuentes adjuntas y complementarias

- **A0**. `guia-sdd-lenguajes.md`, secciones 1–8. Requisitos de navegación, práctica aislada, despliegue, contrato editorial y secuencia TDD.
- **A1**. Miguel Hernando Gutiérrez, UPM, *C++ estándar. Apuntes de Informática Industrial y Comunicaciones*, febrero 2020, `cpp-estandar.pdf`. Índice y caps. 1–8 para POO, referencias, genéricos y errores; caps. 9–11 distinguen contexto SO/redes y sockets. CC BY-NC-ND 3.0 según portada legal.
- **A2**. Vicente Benjumea y Manuel Roldán, UMA, *Fundamentos de Programación con el Lenguaje de Programación C++*, 23 octubre 2017, `cpp-fundamentos-programacion-uma.pdf`. Caps. 1–14, índice pp. 3–5, base pedagógica, algoritmos, módulos clásicos, memoria, clases y STL. CC BY-NC-SA 4.0.
- **A3**. Paul Bustamante, Iker Aguinaga, Miguel Aybar, Luis Olaizola e Iñigo Lazcano, Tecnun, *Aprenda C++ Básico como si estuviera en primero*, febrero 2004, `aprenda-c-basico-como-si-estuviera-en-primero.pdf`. Índice, caps. 1–10, léxico y tipos, control, punteros, funciones y preprocesador. Uso personal según aviso legal.
- **A4**. Mismos autores, Tecnun, *Aprenda C++ Avanzado como si estuviera en primero*, febrero 2004, `aprenda-c-avanzado-como-si-estuviera-en-primero.pdf`. Caps. 1–6, POO, flujos y plantillas. Uso personal según aviso legal.
- **A5**. Francisco Martínez del Río, UJA, *Fundamentos básicos de programación en C++*, copyright 2019, `cpp-fundamentos-basicos.pdf`. Introducción declara C++98 y algunas características C++11; temas 1–10, patrones de secuencias, memoria, recursividad y flujos. CC BY-NC 3.0.
- **A6**. Cristina Cachero y Pedro J. Ponce de León, UA, *Ejercicios propuestos de Programación orientada a objetos con C++*, `cpp-poo-ejercicios.pdf`. Ej. 1–9 consultados en pp. 2–11, en especial diagramas de composición/jerarquía, despacho y copia de objetos. Creative Commons sin modalidad específica confirmada en portada.
- **A7**. [Con Clase, Curso C++](https://conclase.net/c/curso), introducción consultada; cuarta revisión indicada, entorno MinGW; complemento pedagógico histórico.
- **A8**. [Luis Llana, Carlos Gregorio, Raquel Martínez, Pedro Palao y Cristóbal Pareja, Ejercicios de programación creativos y recreativos en C++](https://antares.sip.ucm.es/cpareja/libroCPP/), Prentice-Hall, 2002. Índice web consultado, progresión y práctica.
- **A9**. [Bruce Eckel, Pensar en C++, vol. 1](https://crysol.org/pensarencpp/vol1/index.html), original 2000, revisión traducción 2010-04-03. Tabla de contenidos consultada; abstracción, ciclo de vida y compilación separada.

### Referencia normativa, técnica y de versiones

- **N1**. [ISO C++ — The Standard](https://isocpp.org/std/the-Standard) y [estado](https://isocpp.org/std/status). Edición y evolución; [WG21, estándares y borradores](https://open-std.org/JTC1/SC22/WG21/docs/standards) enlaza N4849 (2020) y N4950 (2023). Para cada regla final, contrastar con borrador de edición fijada y defect reports aplicables; no usar el borrador en evolución como única autoridad de C++20.
- **N2**. [cppreference, compatibilidad de compiladores](https://www.cppreference.com/cpp/compiler_support). Referencia secundaria para versiones de características y bibliotecas; no garantiza el soporte de una toolchain concreta.
- **N3**. [Clang C++ status](https://clang.llvm.org/cxx_status.html). Modos `-std` y estado de implementación del frontend. Confirmar versión real de toolchain y biblioteca.
- **N4**. [Borrador de trabajo C++ navegable](https://eel.is/c++draft/), en evolución, especialmente [`basic.start.main`](https://eel.is/c++draft/basic.start.main), [`basic.life`](https://eel.is/c++draft/basic.life). Las etiquetas `dcl.ref`, `lex.name`, `basic.fundamental`, `over.sub`, `expr` y `class` orientan la revisión normativa de fichas; no se verificaron individualmente todas las cláusulas en el SDD. Contrastar reglas de C++20/23 con N1 durante su implementación.
- **N5**. [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines), documento vivo (consulta: edición web fechada 14 junio 2026). Recomendaciones de diseño y recursos, no norma ISO.
- **N6**. [Clang Command Guide](https://clang.llvm.org/docs/CommandGuide/clang.html). Opciones de compilación y fases; consultar documentación de versión específica de GCC, MSVC, CMake y sanitizadores al escribir las fichas.

### Referencias de ejecución y despliegue

- **W1**. [browsercc](https://github.com/BertalanD/browsercc), README, API, artefactos y ejemplo de WASI. No se descargó ni ejecutó el paquete.
- **W2**. [browser_wasi_shim](https://github.com/bjorn3/browser_wasi_shim), API y licencias. Candidato para host Preview 1, no aprobación de seguridad.
- **W3**. [wasm-clang-runtime](https://github.com/cppstudio-io/wasm-clang-runtime), README con versión, variantes de EH, tamaño declarado y notices.
- **W4**. [YoWASP Clang](https://github.com/YoWASP/clang) y [API npm](https://github.com/YoWASP/clang/blob/develop/npmjs/README.md). Compilación Wasm y estado archivado.
- **W5**. [binji/wasm-clang](https://github.com/binji/wasm-clang), demo histórica de Clang/LLD Wasm.
- **W6**. [emception](https://github.com/jprendes/emception), arquitectura Emscripten en navegador. Fijar distribución mantenida si se elige.
- **W7**. [wasi-sdk](https://github.com/WebAssembly/wasi-sdk), [releases](https://github.com/WebAssembly/wasi-sdk/releases), [C++ exceptions](https://github.com/WebAssembly/wasi-sdk/blob/main/CppExceptions.md). Distinguir release/sysroot; versiones recientes no implican soporte en un paquete antiguo.
- **W8**. [Emscripten](https://github.com/emscripten-core/emscripten), toolchain, licencias y runtime generado.
- **W9**. [Compiler Explorer](https://github.com/compiler-explorer/compiler-explorer), servicio de compilación externo.
- **W10**. [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/), límite de archivo estático de 25 MiB.
- **W11**. [Cloudflare Static Assets headers](https://developers.cloudflare.com/workers/static-assets/headers/), cabeceras, CORS y alcance de `_headers`.

Referencias web consultadas el 29-11-2026; versiones de repositorios y datos de tamaño son declaraciones documentales, no mediciones de AllDoc.

### Evidencia local de este SDD

Comprobación realizada en contenedor Linux `x86_64`. Se extrajo el código de la ficha de muestra y se compiló en un directorio temporal con `<compilador> -std=c++20 -Wall -Wextra -pedantic-errors main.cpp -o ejemplo`; ejecución `./ejemplo`. No se utilizó AllDoc ni Wasm.

| Compilador | Caso | Resultado observado |
| --- | --- | --- |
| g++ (Debian 14.2.0-19) 14.2.0 | original | stdout `5\n`, stderr vacío, exit 0 |
| g++ (Debian 14.2.0-19) 14.2.0 | edición 4→9 | stdout `10\n`, stderr vacío, exit 0 |
| g++ (Debian 14.2.0-19) 14.2.0 | referencia a temporal | Compilación rechazada (exit 1): `main.cpp:9:17: error: cannot bind non-const lvalue reference of type ‘int&’ to an rvalue of type ‘int’` |
| clang version 17.0.0 (https://github.com/swiftlang/llvm-project.git 10999b6d034fe318f3d56c83bddb6572593a8bb0) | original | stdout `5\n`, stderr vacío, exit 0 |
| clang version 17.0.0 (https://github.com/swiftlang/llvm-project.git 10999b6d034fe318f3d56c83bddb6572593a8bb0) | edición 4→9 | stdout `10\n`, stderr vacío, exit 0 |
| clang version 17.0.0 (https://github.com/swiftlang/llvm-project.git 10999b6d034fe318f3d56c83bddb6572593a8bb0) | referencia a temporal | Compilación rechazada (exit 1): `main.cpp:9:5: error: no matching function for call to 'incrementar'` |

Validación estructural del documento: 30 grupos y 301 fichas (incluye Definición), claves de grupo sin duplicados, claves de ficha únicas por grupo, Definición primera y prerrequisitos de grupo previos. Esta comprobación se realizó sobre la tabla Markdown del SDD, no sobre el parser de AllDoc. No se compiló el proyecto multifichero aún no implementado, ni se ejecutaron pruebas E2E o de Cloudflare. Todos los demás resultados permanecen como criterios de aceptación.
