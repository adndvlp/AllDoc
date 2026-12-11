// Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs.
export const cppCurriculum = [
  {
    "key": "introduccion",
    "label": "Introducción",
    "children": [
      {
        "id": "lenguajes/cpp/introduccion/definicion",
        "label": "Definición",
        "description": "C++ permite programar con funciones, tipos propios y objetos. Un programa de consola puede usar la biblioteca estándar para leer y escribir datos."
      },
      {
        "id": "lenguajes/cpp/introduccion/main",
        "label": "Primer programa y main",
        "description": "En un programa de consola con entorno completo, `main` es la función de entrada y devuelve un `int` con el estado del programa."
      },
      {
        "id": "lenguajes/cpp/introduccion/comentarios",
        "label": "Comentarios",
        "description": "`//` comenta hasta el fin de la línea. `/*` abre un comentario que termina en el primer `*/`."
      },
      {
        "id": "lenguajes/cpp/introduccion/identificadores",
        "label": "Identificadores y palabras reservadas",
        "description": "Un identificador da nombre a una entidad. C++ distingue mayúsculas de minúsculas y reserva palabras como `int`, `class` e `if` para el lenguaje."
      },
      {
        "id": "lenguajes/cpp/introduccion/compilar-ejecutar",
        "label": "Compilar y ejecutar",
        "description": "El compilador traduce la unidad de traducción a un objeto. El enlazador une los objetos y las bibliotecas para producir el ejecutable."
      },
      {
        "id": "lenguajes/cpp/introduccion/diagnosticos",
        "label": "Errores y advertencias",
        "description": "Un error de compilación impide obtener el objeto. Un error de enlace puede aparecer aun con objetos válidos. Una advertencia señala algo que conviene revisar y la compilación puede continuar."
      },
      {
        "id": "lenguajes/cpp/introduccion/argumentos-main",
        "label": "Argumentos argc y argv",
        "description": "En `int main(int argc, char* argv[])`, `argc` indica cuántas cadenas hay y `argv` permite acceder a ellas. El primer argumento del usuario, si existe, está en `argv[1]`."
      }
    ]
  },
  {
    "key": "tipos-variables",
    "label": "Tipos y variables",
    "children": [
      {
        "id": "lenguajes/cpp/tipos-variables/definicion",
        "label": "Definición",
        "description": "Un tipo determina qué valores puede representar una expresión y qué operaciones ofrece. Una variable tiene un tipo que permanece durante su uso."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/inicializacion",
        "label": "Declaración, definición e inicialización",
        "description": "Una declaración introduce un nombre. Una definición de variable proporciona el objeto y la inicialización determina su estado inicial."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/enteros",
        "label": "Enteros y signo",
        "description": "Los tipos enteros signed representan valores negativos y positivos. Sus variantes unsigned representan solo valores no negativos y usan aritmética modular."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/flotantes",
        "label": "float, double, long double",
        "description": "Los tipos de punto flotante representan un conjunto finito de valores aproximados. `double` ofrece al menos la precisión de `float` y `long double` al menos la de `double`."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/bool",
        "label": "bool",
        "description": "`bool` tiene dos valores, `false` y `true`. Al convertir un entero, cero se convierte en `false` y cualquier valor distinto de cero en `true`."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/char",
        "label": "char y codificación",
        "description": "`char` almacena una unidad de la codificación de caracteres ordinaria. Un carácter Unicode puede necesitar varias unidades en UTF-8."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/void",
        "label": "void",
        "description": "Como tipo de retorno, `void` indica que la función no produce un valor. Una llamada aún puede tener un efecto como escribir en un flujo."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/literales",
        "label": "Literales y sufijos",
        "description": "Un literal expresa un valor directamente. Los prefijos y sufijos influyen en la base o el tipo, como `0b1010` para binario, `10U` para unsigned y `1.5F` para float."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/const",
        "label": "const",
        "description": "`const` impide modificar el valor mediante el objeto o acceso así declarado. El valor inicial puede venir de un cálculo en tiempo de ejecución."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/constexpr",
        "label": "constexpr",
        "description": "Un objeto `constexpr` requiere una inicialización válida como expresión constante. Una función `constexpr` puede evaluarse en compilación cuando se usa en ese contexto."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/deduccion-tipos",
        "label": "auto y decltype",
        "description": "`auto` deduce un tipo a partir del inicializador. `decltype` obtiene un tipo a partir de la forma y, para una expresión general, de su categoría de valor."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/sizeof-limites",
        "label": "sizeof y límites",
        "description": "`sizeof` devuelve el tamaño de un objeto o tipo en unidades del tamaño de `char`. `<limits>` ofrece propiedades como el valor máximo y la cantidad de dígitos útiles."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/conversion-implicita",
        "label": "Conversiones implícitas",
        "description": "Al inicializar, pasar argumentos o combinar operandos, el lenguaje puede convertir valores de manera implícita. La conversión puede cambiar la precisión o el rango disponible."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/static-cast",
        "label": "static_cast",
        "description": "`static_cast<T>(expresión)` solicita explícitamente una conversión que admiten las reglas de tipos. Puede perder información y no comprueba por sí mismo el rango de destino."
      },
      {
        "id": "lenguajes/cpp/tipos-variables/alias-tipos",
        "label": "Alias using y typedef",
        "description": "`using` y `typedef` dan otro nombre a un tipo existente. Un alias puede expresar intención, por ejemplo para una unidad de medida."
      }
    ]
  },
  {
    "key": "operadores",
    "label": "Operadores y expresiones",
    "children": [
      {
        "id": "lenguajes/cpp/operadores/definicion",
        "label": "Definición",
        "description": "Un operador actúa sobre uno o más operandos. Una expresión puede producir un valor y también efectos como asignar a una variable."
      },
      {
        "id": "lenguajes/cpp/operadores/aritmeticos",
        "label": "Aritméticos",
        "description": "`+`, `-` y `*` realizan sumas, restas y productos. El resultado depende de los tipos efectivos de los operandos."
      },
      {
        "id": "lenguajes/cpp/operadores/division-modulo",
        "label": "División y módulo",
        "description": "La división entera trunca el cociente hacia cero. El operador `%` obtiene el resto entero de esa división."
      },
      {
        "id": "lenguajes/cpp/operadores/asignacion",
        "label": "Asignación y operadores compuestos",
        "description": "`=` reemplaza el valor almacenado en el operando izquierdo. Operadores como `+=` y `*=` actualizan ese valor a partir de su estado anterior."
      },
      {
        "id": "lenguajes/cpp/operadores/incremento",
        "label": "Incremento y decremento",
        "description": "`++` incrementa y `--` decrementa. La versión prefija produce el valor actualizado y la posfija proporciona el valor previo."
      },
      {
        "id": "lenguajes/cpp/operadores/comparacion",
        "label": "Comparación",
        "description": "Los operadores integrados `==`, `!=`, `<`, `<=`, `>` y `>=` producen un `bool`. Las conversiones de los operandos se aplican antes de compararlos."
      },
      {
        "id": "lenguajes/cpp/operadores/logicos",
        "label": "Lógicos y cortocircuito",
        "description": "Los operadores lógicos integrados `&&` y `||` evalúan de izquierda a derecha y pueden omitir el segundo operando. `!` niega una condición."
      },
      {
        "id": "lenguajes/cpp/operadores/bits",
        "label": "Bit a bit y desplazamientos",
        "description": "`&`, `|`, `^` y `~` operan sobre bits. `<<` y `>>` desplazan un valor entero. Una máscara permite seleccionar o cambiar un subconjunto de bits."
      },
      {
        "id": "lenguajes/cpp/operadores/ternario",
        "label": "Operador condicional ?:",
        "description": "En `condición ? valor1 : valor2` se evalúa la condición y luego solo una de las alternativas. El conjunto forma una expresión."
      },
      {
        "id": "lenguajes/cpp/operadores/precedencia",
        "label": "Precedencia y asociatividad",
        "description": "La precedencia agrupa operadores de distinto nivel. La asociatividad resuelve cómo se agrupan ciertos operadores del mismo nivel."
      },
      {
        "id": "lenguajes/cpp/operadores/evaluacion",
        "label": "Orden de evaluación",
        "description": "La agrupación sintáctica y el orden de evaluación son reglas distintas. En C++20 una llamada normal no fija qué argumento se evalúa primero."
      }
    ]
  },
  {
    "key": "entrada-salida",
    "label": "Entrada y salida",
    "children": [
      {
        "id": "lenguajes/cpp/entrada-salida/definicion",
        "label": "Definición",
        "description": "La biblioteca estándar ofrece flujos para leer entrada y producir salida. Los operadores `>>` y `<<` extraen e insertan valores formateados."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/cout",
        "label": "std::cout y <<",
        "description": "`std::cout` es el flujo de salida estándar. Cada inserción con `<<` devuelve el flujo, lo que permite encadenar varias inserciones."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/cin",
        "label": "std::cin y >>",
        "description": "`std::cin >> valor` intenta interpretar la entrada según el tipo de `valor`. La expresión devuelve el flujo, que puede comprobarse como condición."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/cerr-clog",
        "label": "std::cerr y std::clog",
        "description": "`std::cerr` y `std::clog` se asocian a la salida estándar de errores. `std::cerr` solicita el vaciado de su búfer después de las operaciones de salida. `std::clog` es apropiado para mensajes de registro."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/endl-flush",
        "label": "std::endl, \\n y flush",
        "description": "`std::endl` inserta un salto de línea y vacía el flujo. `\\n` solo representa el salto. `std::flush` vacía el flujo sin insertar caracteres."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/getline",
        "label": "std::getline",
        "description": "`std::getline` lee hasta el delimitador, por defecto el salto de línea, y guarda el texto en una cadena. Extrae el delimitador sin añadirlo a la cadena."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/ws-ignore",
        "label": "std::ws e ignore",
        "description": "`std::ws` consume los espacios en blanco iniciales, incluidos saltos de línea. `ignore` descarta hasta un límite o un delimitador y también consume el delimitador si lo encuentra."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/estado-flujo",
        "label": "Estados good, fail, bad y eof",
        "description": "`good()` indica que el flujo no tiene bits de estado activos. `eof()` señala fin de entrada, `fail()` señala un fallo de operación y `bad()` un fallo más grave del flujo."
      },
      {
        "id": "lenguajes/cpp/entrada-salida/formato",
        "label": "Formato fixed, setprecision y setw",
        "description": "`std::fixed` selecciona notación fija. En ese modo, `std::setprecision(n)` fija cuántos decimales se muestran. `std::setw` establece un ancho mínimo para la siguiente inserción formateada."
      }
    ]
  },
  {
    "key": "control-flujo",
    "label": "Control de flujo",
    "children": [
      {
        "id": "lenguajes/cpp/control-flujo/definicion",
        "label": "Definición",
        "description": "El flujo de control determina qué sentencias se ejecutan y cuántas veces. Una condición puede decidir qué bloque sigue."
      },
      {
        "id": "lenguajes/cpp/control-flujo/bloques",
        "label": "Bloques y sentencias",
        "description": "Las llaves agrupan sentencias en un bloque. Un nombre declarado dentro del bloque tiene un ámbito que termina con él."
      },
      {
        "id": "lenguajes/cpp/control-flujo/if-else",
        "label": "if, else if y else",
        "description": "`if` evalúa una condición. Si es falsa, se puede pasar a otra condición con `else if` o a una rama final `else`."
      },
      {
        "id": "lenguajes/cpp/control-flujo/switch",
        "label": "switch, case y default",
        "description": "`switch` elige un punto del bloque por el valor de selección. Las etiquetas `case` tienen valores constantes y `default` cubre los valores sin caso."
      },
      {
        "id": "lenguajes/cpp/control-flujo/while",
        "label": "while",
        "description": "Un `while` comprueba su condición antes de cada vuelta. Si la condición es falsa desde el comienzo, su cuerpo se ejecuta cero veces."
      },
      {
        "id": "lenguajes/cpp/control-flujo/do-while",
        "label": "do while",
        "description": "`do while` comprueba la condición al terminar la vuelta. Si el flujo llega al bucle, su cuerpo comienza al menos una vez."
      },
      {
        "id": "lenguajes/cpp/control-flujo/for",
        "label": "for",
        "description": "La forma clásica de `for` separa la inicialización, la condición y la actualización. La actualización se ejecuta al terminar una vuelta normal o tras un `continue`."
      },
      {
        "id": "lenguajes/cpp/control-flujo/break-continue",
        "label": "break y continue",
        "description": "`break` sale del bucle o `switch` más cercano. `continue` salta al siguiente paso de iteración del bucle más cercano."
      },
      {
        "id": "lenguajes/cpp/control-flujo/goto",
        "label": "goto y etiquetas",
        "description": "`goto` transfiere el flujo a una etiqueta de la misma función. El lenguaje limita los saltos que entrarían en un ámbito eludiendo ciertas inicializaciones."
      },
      {
        "id": "lenguajes/cpp/control-flujo/bucles-anidados",
        "label": "Bucles anidados",
        "description": "En dos bucles anidados, el recorrido interior se reinicia para cada vuelta del exterior. Esto permite recorrer filas y columnas."
      },
      {
        "id": "lenguajes/cpp/control-flujo/patrones-secuencias",
        "label": "Validación, centinelas y acumuladores",
        "description": "Valida cada entrada antes de incorporarla al resultado. Un centinela señala el final de una secuencia y un acumulador guarda un total parcial."
      }
    ]
  },
  {
    "key": "funciones",
    "label": "Funciones",
    "children": [
      {
        "id": "lenguajes/cpp/funciones/definicion",
        "label": "Definición",
        "description": "Una función reúne operaciones bajo un nombre. Su declaración indica los parámetros y el tipo devuelto. La definición añade el cuerpo que se ejecuta al llamarla."
      },
      {
        "id": "lenguajes/cpp/funciones/declaracion-llamada",
        "label": "Prototipo, definición y llamada",
        "description": "Una declaración anticipada indica el nombre, los tipos de los parámetros y el tipo de retorno. Una definición proporciona el cuerpo. Una llamada entrega los argumentos y ejecuta ese cuerpo."
      },
      {
        "id": "lenguajes/cpp/funciones/return",
        "label": "return y void",
        "description": "`return` termina la función actual. Una función con retorno de valor entrega una expresión convertible a su tipo de retorno. Una función `void` puede salir con `return;`."
      },
      {
        "id": "lenguajes/cpp/funciones/por-valor",
        "label": "Parámetros por valor",
        "description": "Un parámetro por valor es un objeto distinto que se inicializa con el argumento. Al cambiar ese parámetro de tipo `int`, el entero original conserva su valor."
      },
      {
        "id": "lenguajes/cpp/funciones/referencias",
        "label": "Referencias T&",
        "description": "Una referencia permite acceder a un objeto con otro nombre. Un parámetro como `int& valor` se vincula al entero que recibe y puede modificarlo."
      },
      {
        "id": "lenguajes/cpp/funciones/referencia-const",
        "label": "Parámetros const T&",
        "description": "Un parámetro `const T&` permite leer el objeto referenciado sin crear una copia del mismo tipo. El acceso por ese parámetro no permite modificarlo."
      },
      {
        "id": "lenguajes/cpp/funciones/sobrecarga",
        "label": "Sobrecarga",
        "description": "Varias funciones pueden compartir nombre si sus listas de parámetros permiten distinguirlas. La resolución de sobrecargas compara los argumentos con las candidatas."
      },
      {
        "id": "lenguajes/cpp/funciones/argumentos-defecto",
        "label": "Argumentos por defecto",
        "description": "Un argumento por defecto proporciona el valor que se usa si se omite el argumento correspondiente. El valor se toma de las declaraciones visibles en el lugar de la llamada."
      },
      {
        "id": "lenguajes/cpp/funciones/ambito",
        "label": "Ámbito local y global",
        "description": "El ámbito de un nombre delimita dónde se puede localizar. Una variable de un bloque interior puede ocultar otro nombre de un ámbito exterior."
      },
      {
        "id": "lenguajes/cpp/funciones/duracion",
        "label": "Duración automática, estática, dinámica y de hilo",
        "description": "La duración de almacenamiento determina cuánto se reserva el almacenamiento de un objeto. Los locales ordinarios tienen duración automática. También existe almacenamiento estático, dinámico y por hilo."
      },
      {
        "id": "lenguajes/cpp/funciones/inline",
        "label": "inline",
        "description": "Una función `inline` puede tener definiciones equivalentes en varias unidades de traducción bajo las reglas del lenguaje. Esto permite definir ciertas funciones pequeñas en cabeceras."
      },
      {
        "id": "lenguajes/cpp/funciones/recursividad",
        "label": "Recursividad",
        "description": "Una función recursiva se llama directa o indirectamente a sí misma. El caso base resuelve una entrada sin otra llamada."
      },
      {
        "id": "lenguajes/cpp/funciones/contrato-funcion",
        "label": "Precondiciones y postcondiciones",
        "description": "Una precondición describe qué debe cumplirse antes de llamar a una función. Una postcondición describe qué garantiza la función al terminar bajo el contrato acordado."
      }
    ]
  },
  {
    "key": "tipos-compuestos",
    "label": "Arrays y registros",
    "children": [
      {
        "id": "lenguajes/cpp/tipos-compuestos/definicion",
        "label": "Definición",
        "description": "Los arrays reúnen elementos del mismo tipo. Un registro reúne miembros con nombres y puede combinar tipos distintos."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/arrays",
        "label": "Arrays nativos",
        "description": "Un array nativo de tipo T[N] guarda N objetos T contiguos."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/indices",
        "label": "Índices y límites",
        "description": "Los índices válidos de un array de N elementos van de cero a N menos uno."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/matrices",
        "label": "Arrays multidimensionales",
        "description": "Una matriz nativa de dos dimensiones es un array de filas, cada una con igual cantidad de elementos."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/std-array",
        "label": "std::array",
        "description": "std::array guarda una cantidad fija de elementos, ofrece size y permite copiar el contenedor completo."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/range-for",
        "label": "Range-based for",
        "description": "Un for por rango enlaza o copia de manera sucesiva los elementos de un rango."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/struct",
        "label": "struct y agregados",
        "description": "Los miembros de una struct son públicos por defecto. Un agregado permite inicializar los miembros con una lista de llaves."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/enum",
        "label": "enum y enum class",
        "description": "Una enumeración define valores con nombre. enum class añade un ámbito y evita la conversión implícita a enteros."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/union",
        "label": "union",
        "description": "Una union comparte almacenamiento entre sus miembros. En general se lee el miembro cuya vida está activa."
      },
      {
        "id": "lenguajes/cpp/tipos-compuestos/structured-bindings",
        "label": "Descomposición estructurada",
        "description": "La descomposición estructurada declara nombres para los componentes de un objeto compatible."
      }
    ]
  },
  {
    "key": "cadenas",
    "label": "Cadenas de caracteres",
    "children": [
      {
        "id": "lenguajes/cpp/cadenas/definicion",
        "label": "Definición",
        "description": "El texto puede residir en una cadena propietaria, un array terminado en cero o una vista de caracteres prestados."
      },
      {
        "id": "lenguajes/cpp/cadenas/string",
        "label": "std::string",
        "description": "std::string posee y administra una secuencia de elementos char que puede crecer."
      },
      {
        "id": "lenguajes/cpp/cadenas/size-empty-at",
        "label": "size, empty, at",
        "description": "size cuenta elementos, empty comprueba si la cadena está vacía y at comprueba el índice."
      },
      {
        "id": "lenguajes/cpp/cadenas/concatenacion-comparacion",
        "label": "Concatenación y comparación",
        "description": "El operador + concatena si al menos un operando es std::string. La comparación sigue el orden lexicográfico."
      },
      {
        "id": "lenguajes/cpp/cadenas/find-npos",
        "label": "find, npos",
        "description": "find devuelve la posición de la primera coincidencia o npos si el texto no aparece."
      },
      {
        "id": "lenguajes/cpp/cadenas/substr",
        "label": "substr",
        "description": "substr construye una cadena independiente a partir de un segmento de la original."
      },
      {
        "id": "lenguajes/cpp/cadenas/modificacion",
        "label": "insert, erase, replace",
        "description": "insert añade texto, erase quita un tramo y replace lo sustituye."
      },
      {
        "id": "lenguajes/cpp/cadenas/conversion",
        "label": "Conversión stoi, to_string",
        "description": "stoi convierte un prefijo en un int y to_string escribe un número como cadena."
      },
      {
        "id": "lenguajes/cpp/cadenas/c-strings",
        "label": "Cadenas C y terminador nulo",
        "description": "Una cadena C termina con un char de valor cero. strlen lee hasta encontrar ese terminador."
      },
      {
        "id": "lenguajes/cpp/cadenas/string-view",
        "label": "std::string_view y vida útil",
        "description": "std::string_view describe un rango de caracteres sin poseer sus bytes."
      },
      {
        "id": "lenguajes/cpp/cadenas/utf8",
        "label": "UTF-8 y unidades de código",
        "description": "UTF-8 usa uno o más bytes por punto de código. Un carácter percibido puede abarcar varios puntos de código."
      }
    ]
  },
  {
    "key": "colecciones-basicas",
    "label": "Colecciones iniciales y algoritmos manuales",
    "children": [
      {
        "id": "lenguajes/cpp/colecciones-basicas/definicion",
        "label": "Definición",
        "description": "Una colección almacena elementos y ofrece operaciones para agregarlos, recorrerlos o encontrar uno."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/vector",
        "label": "std::vector",
        "description": "std::vector almacena elementos contiguos y ajusta su capacidad al crecer."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/size-capacity-reserve",
        "label": "size, capacity, reserve",
        "description": "size cuenta elementos construidos. capacity cuenta cuántos caben sin reasignar y reserve pide una capacidad mínima."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/modificar-vector",
        "label": "push_back, pop_back, resize",
        "description": "push_back añade un elemento, pop_back elimina el último y resize cambia el tamaño."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/acceso-vector",
        "label": "at y operator[]",
        "description": "En vector, at comprueba el índice y operator[] exige que esté dentro del tamaño del contenedor."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/busqueda-lineal",
        "label": "Búsqueda lineal",
        "description": "La búsqueda lineal compara con cada elemento hasta encontrar una coincidencia o agotar la colección."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/busqueda-binaria",
        "label": "Búsqueda binaria",
        "description": "La búsqueda binaria descarta aproximadamente la mitad del rango ordenado en cada paso."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/ordenacion-manual",
        "label": "Selección, burbuja e inserción",
        "description": "Selección fija el menor pendiente. Burbuja intercambia vecinos desordenados. Inserción desplaza parte del rango ordenado."
      },
      {
        "id": "lenguajes/cpp/colecciones-basicas/complejidad",
        "label": "Complejidad básica",
        "description": "La complejidad describe cómo crecen las operaciones o la memoria al aumentar el tamaño de la entrada."
      }
    ]
  },
  {
    "key": "punteros",
    "label": "Punteros",
    "children": [
      {
        "id": "lenguajes/cpp/punteros/definicion",
        "label": "Definición",
        "description": "Un puntero puede designar un objeto, representar la posición posterior a un array o ser nulo."
      },
      {
        "id": "lenguajes/cpp/punteros/direccion-indireccion",
        "label": "Dirección & y desreferencia *",
        "description": "El operador unario & toma una dirección. El operador unario * accede al objeto que el puntero designa."
      },
      {
        "id": "lenguajes/cpp/punteros/nullptr",
        "label": "nullptr",
        "description": "nullptr expresa el valor nulo y se convierte a un tipo de puntero compatible."
      },
      {
        "id": "lenguajes/cpp/punteros/const-punteros",
        "label": "Punteros a const y punteros constantes",
        "description": "const T* prohíbe modificar T mediante ese puntero. T* const mantiene fija la dirección almacenada."
      },
      {
        "id": "lenguajes/cpp/punteros/puntero-referencia",
        "label": "Punteros y referencias",
        "description": "Una referencia se enlaza al inicializarse. Un puntero puede reasignarse y admitir un valor nulo."
      },
      {
        "id": "lenguajes/cpp/punteros/array-decay",
        "label": "Arrays y decaimiento a puntero",
        "description": "En muchas expresiones, un array nativo se convierte en un puntero al primer elemento."
      },
      {
        "id": "lenguajes/cpp/punteros/aritmetica-punteros",
        "label": "Aritmética y diferencia de punteros",
        "description": "La suma avanza en elementos, y la resta calcula la distancia entre posiciones del mismo array."
      },
      {
        "id": "lenguajes/cpp/punteros/puntero-struct",
        "label": "Punteros a estructuras y ->",
        "description": "p->miembro accede al miembro del objeto al que apunta p y equivale a (*p).miembro con punteros nativos."
      },
      {
        "id": "lenguajes/cpp/punteros/parametros-retorno",
        "label": "Parámetros y retornos de puntero",
        "description": "Un parámetro de puntero puede permitir acceso opcional. Un retorno prestado sigue sujeto a la vida del objeto original."
      },
      {
        "id": "lenguajes/cpp/punteros/punteros-funciones",
        "label": "Punteros a funciones",
        "description": "Un puntero a función identifica una función con firma compatible y permite invocarla indirectamente."
      },
      {
        "id": "lenguajes/cpp/punteros/dangling",
        "label": "Punteros colgantes",
        "description": "Un puntero queda colgante cuando el objeto al que permitía acceder pierde su vida útil."
      }
    ]
  },
  {
    "key": "memoria",
    "label": "Memoria y vida útil",
    "children": [
      {
        "id": "lenguajes/cpp/memoria/definicion",
        "label": "Definición",
        "description": "El almacenamiento proporciona espacio a un objeto durante cierto periodo. Su vida útil determina cuándo se puede usar como objeto de ese tipo."
      },
      {
        "id": "lenguajes/cpp/memoria/vida-util",
        "label": "Almacenamiento y vida útil",
        "description": "Un objeto automático se destruye al salir de su alcance. Uno estático local se inicializa una vez y perdura hasta la terminación del programa."
      },
      {
        "id": "lenguajes/cpp/memoria/new-delete",
        "label": "new y delete",
        "description": "new reserva almacenamiento y construye un objeto. delete destruye ese objeto y libera el almacenamiento."
      },
      {
        "id": "lenguajes/cpp/memoria/new-delete-array",
        "label": "new[] y delete[]",
        "description": "new[] construye un array dinámico. delete[] destruye sus elementos y libera el bloque."
      },
      {
        "id": "lenguajes/cpp/memoria/errores-memoria",
        "label": "Fugas, doble liberación y use-after-free",
        "description": "Una fuga deja recursos sin liberar. Liberar dos veces o acceder después de liberar infringe las reglas de vida útil."
      },
      {
        "id": "lenguajes/cpp/memoria/ub",
        "label": "Comportamiento indefinido",
        "description": "Cuando una ejecución incurre en comportamiento indefinido, el estándar no impone requisitos sobre esa ejecución."
      },
      {
        "id": "lenguajes/cpp/memoria/copia-registros",
        "label": "Copia superficial y profunda (caso de registros)",
        "description": "Copiar un puntero conserva la dirección. Copiar un registro con datos por valor puede crear datos independientes."
      },
      {
        "id": "lenguajes/cpp/memoria/listas-enlazadas",
        "label": "Listas enlazadas educativas",
        "description": "Una lista enlazada conecta cada nodo con el siguiente. El frente permite iniciar el recorrido."
      },
      {
        "id": "lenguajes/cpp/memoria/contenedores-memoria",
        "label": "Contenedores frente a asignación manual",
        "description": "Los contenedores estándar gestionan sus objetos y su almacenamiento según sus reglas de propiedad."
      }
    ]
  },
  {
    "key": "clases",
    "label": "Clases y objetos",
    "children": [
      {
        "id": "lenguajes/cpp/clases/definicion",
        "label": "Definición",
        "description": "Una clase define un tipo con estado, operaciones y reglas de acceso. Un objeto es una instancia con su propia vida útil."
      },
      {
        "id": "lenguajes/cpp/clases/class-struct",
        "label": "class y struct",
        "description": "class y struct permiten declarar miembros y métodos. Sus reglas de acceso por defecto son private y public, respectivamente."
      },
      {
        "id": "lenguajes/cpp/clases/miembros",
        "label": "Atributos y métodos",
        "description": "Los miembros de datos representan estado. Las funciones miembro operan sobre un objeto o definen operaciones estáticas del tipo."
      },
      {
        "id": "lenguajes/cpp/clases/acceso",
        "label": "public, private, protected",
        "description": "public permite acceso general, private lo reserva a la clase y sus amigos, y protected permite además determinados accesos desde tipos derivados."
      },
      {
        "id": "lenguajes/cpp/clases/encapsulamiento",
        "label": "Encapsulamiento e invariantes",
        "description": "Una invariante es una condición que debe conservar un objeto cuando concluye una operación pública."
      },
      {
        "id": "lenguajes/cpp/clases/constructor",
        "label": "Constructor y lista de inicialización",
        "description": "Un constructor prepara un objeto. Su lista de inicialización construye bases y miembros antes del cuerpo."
      },
      {
        "id": "lenguajes/cpp/clases/constructores-variantes",
        "label": "Constructor por defecto y explicit",
        "description": "Un constructor por defecto puede invocarse sin argumentos. explicit evita determinadas conversiones automáticas por construcción."
      },
      {
        "id": "lenguajes/cpp/clases/destructor",
        "label": "Destructor",
        "description": "El destructor de una clase se invoca al terminar la vida de un objeto y permite liberar sus recursos."
      },
      {
        "id": "lenguajes/cpp/clases/metodos-const",
        "label": "Métodos const",
        "description": "Una función miembro const puede invocarse sobre un objeto const y trata el objeto como de solo lectura a través de this."
      },
      {
        "id": "lenguajes/cpp/clases/this",
        "label": "this",
        "description": "Dentro de una función miembro no estática, this apunta al objeto asociado a la llamada."
      },
      {
        "id": "lenguajes/cpp/clases/static",
        "label": "Miembros static",
        "description": "Un miembro de datos static es compartido por las instancias. Un método static no dispone de this."
      },
      {
        "id": "lenguajes/cpp/clases/friend",
        "label": "friend",
        "description": "Una declaración friend concede acceso a miembros privados y protegidos a una función o clase identificada."
      },
      {
        "id": "lenguajes/cpp/clases/composicion",
        "label": "Composición y agregación",
        "description": "Por composición, un objeto contiene otro como miembro y controla su vida útil. Una relación de agregación puede referirse a un objeto con dueño externo."
      }
    ]
  },
  {
    "key": "copia-movimiento",
    "label": "Copia, movimiento y RAII",
    "children": [
      {
        "id": "lenguajes/cpp/copia-movimiento/definicion",
        "label": "Definición",
        "description": "La copia construye un estado equivalente. El movimiento puede transferir recursos. RAII vincula la administración del recurso a la vida del objeto."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/constructor-copia",
        "label": "Constructor de copia",
        "description": "El constructor de copia construye otro objeto a partir de una instancia existente."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/asignacion-copia",
        "label": "Asignación de copia",
        "description": "La asignación de copia actualiza un objeto que ya existe a partir de otro objeto."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/rvalue",
        "label": "Referencias rvalue T&&",
        "description": "Una referencia rvalue a un tipo concreto puede enlazarse a un temporal o a una expresión que permite tratar el objeto como movible."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/move",
        "label": "std::move y estado movido",
        "description": "std::move convierte una expresión en rvalue. Una operación posterior decide si toma sus recursos o la copia."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/operaciones-movimiento",
        "label": "Constructor y asignación de movimiento",
        "description": "El constructor de movimiento crea una instancia. La asignación de movimiento reemplaza el estado de una existente."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/default-delete",
        "label": "= default y = delete",
        "description": "= default solicita la implementación generada de una función especial. = delete declara que una operación no se puede usar."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/reglas-especiales",
        "label": "Regla de cero, tres y cinco",
        "description": "La regla de cero delega recursos a sus miembros. Las reglas de tres y cinco recuerdan revisar copia, destrucción y movimiento si el tipo administra recursos directamente."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/raii",
        "label": "RAII",
        "description": "RAII gestiona un recurso a través de la construcción y destrucción de su dueño."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/unique-ptr",
        "label": "unique_ptr y make_unique",
        "description": "unique_ptr representa un dueño exclusivo. make_unique construye el objeto bajo esa propiedad."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/shared-ptr",
        "label": "shared_ptr y make_shared",
        "description": "shared_ptr permite que varios dueños mantengan vivo un objeto. make_shared crea el objeto y gestiona su propiedad compartida."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/weak-ptr",
        "label": "weak_ptr",
        "description": "weak_ptr observa un objeto con propiedad compartida sin prolongar su vida. lock intenta obtener un dueño fuerte temporal."
      },
      {
        "id": "lenguajes/cpp/copia-movimiento/propiedad",
        "label": "Propiedad y préstamos",
        "description": "El dueño se encarga del recurso. Una función puede tomar una referencia temporal sin hacerse responsable de destruirlo."
      }
    ]
  },
  {
    "key": "excepciones",
    "label": "Excepciones y errores",
    "children": [
      {
        "id": "lenguajes/cpp/excepciones/definicion",
        "label": "Definición",
        "description": "Una excepción permite propagar un fallo a un manejador. El programa también puede expresar fallos esperados con un estado explícito."
      },
      {
        "id": "lenguajes/cpp/excepciones/try-catch",
        "label": "try y catch",
        "description": "try delimita un bloque y catch maneja excepciones que coincidan con su tipo."
      },
      {
        "id": "lenguajes/cpp/excepciones/throw",
        "label": "throw y relanzamiento",
        "description": "throw con expresión crea una excepción. throw sin expresión relanza la excepción que se está manejando."
      },
      {
        "id": "lenguajes/cpp/excepciones/exception",
        "label": "Excepciones estándar",
        "description": "std::exception es la base de numerosas excepciones de biblioteca. what permite consultar un mensaje asociado."
      },
      {
        "id": "lenguajes/cpp/excepciones/stack-unwinding",
        "label": "Desenrollado y RAII",
        "description": "Al propagarse una excepción hasta un manejador, se destruyen los objetos automáticos ya construidos en los ámbitos que se abandonan."
      },
      {
        "id": "lenguajes/cpp/excepciones/noexcept",
        "label": "noexcept",
        "description": "Una función declarada noexcept no permite que salga una excepción. El operador noexcept inspecciona si una expresión es potencialmente lanzadora."
      },
      {
        "id": "lenguajes/cpp/excepciones/garantias",
        "label": "Garantías de excepción",
        "description": "La garantía básica conserva invariantes y recursos. La fuerte preserva el estado anterior. La de no lanzamiento evita que se propague una excepción."
      },
      {
        "id": "lenguajes/cpp/excepciones/error-code",
        "label": "Códigos de error y std::error_code",
        "description": "std::error_code empareja un valor con su categoría y permite comprobar el error sin usar excepciones para ese fallo."
      },
      {
        "id": "lenguajes/cpp/excepciones/assert",
        "label": "assert y static_assert",
        "description": "assert comprueba una condición en ejecución si está activo. static_assert exige que la condición constante sea cierta durante la compilación."
      }
    ]
  },
  {
    "key": "archivos",
    "label": "Archivos y flujos",
    "children": [
      {
        "id": "lenguajes/cpp/archivos/definicion",
        "label": "Definición",
        "description": "Un flujo representa una fuente o destino de datos y conserva banderas que describen el estado de cada operación."
      },
      {
        "id": "lenguajes/cpp/archivos/stringstream",
        "label": "istringstream y ostringstream",
        "description": "Los flujos de cadena leen desde memoria o construyen texto con la misma interfaz de extracción e inserción que otros flujos."
      },
      {
        "id": "lenguajes/cpp/archivos/ifstream",
        "label": "ifstream",
        "description": "ifstream abre un archivo en modo de lectura y ofrece operaciones de extracción."
      },
      {
        "id": "lenguajes/cpp/archivos/ofstream",
        "label": "ofstream",
        "description": "ofstream escribe en un archivo. El modo de salida por defecto reemplaza el contenido anterior al abrir."
      },
      {
        "id": "lenguajes/cpp/archivos/fstream",
        "label": "fstream y modos de apertura",
        "description": "fstream permite leer y escribir. Los indicadores in, out, trunc, app y binary determinan cómo se abre y usa el archivo."
      },
      {
        "id": "lenguajes/cpp/archivos/lectura-lineas",
        "label": "Lectura por líneas y EOF",
        "description": "getline extrae una línea. El bucle avanza solo mientras la extracción sea válida, incluso si la última línea carece de salto final."
      },
      {
        "id": "lenguajes/cpp/archivos/posicion",
        "label": "seekg, seekp, tellg, tellp",
        "description": "seekg y seekp mueven posiciones de lectura y escritura. tellg y tellp consultan la posición correspondiente."
      },
      {
        "id": "lenguajes/cpp/archivos/binario",
        "label": "Lectura y escritura binaria",
        "description": "Los flujos binarios permiten transferir bytes sin traducción de texto, con read y write para bloques de tamaño conocido."
      },
      {
        "id": "lenguajes/cpp/archivos/filesystem",
        "label": "std::filesystem (C++17)",
        "description": "std::filesystem ofrece rutas y operaciones de archivos con un modelo común desde C++17."
      }
    ]
  },
  {
    "key": "preprocesador",
    "label": "Preprocesador y compilación separada",
    "children": [
      {
        "id": "lenguajes/cpp/preprocesador/definicion",
        "label": "Definición",
        "description": "El preprocesamiento prepara los tokens de cada unidad de traducción. El compilador produce objetos y el enlazador conecta sus símbolos."
      },
      {
        "id": "lenguajes/cpp/preprocesador/include",
        "label": "#include y cabeceras",
        "description": "include incorpora una cabecera a la unidad actual. Una cabecera propia suele publicar el contrato de un módulo."
      },
      {
        "id": "lenguajes/cpp/preprocesador/include-guards",
        "label": "Guardas de inclusión",
        "description": "Una guarda de inclusión evita procesar varias veces el cuerpo de una misma cabecera dentro de una unidad de traducción."
      },
      {
        "id": "lenguajes/cpp/preprocesador/define",
        "label": "#define y macros",
        "description": "define crea una sustitución de tokens. Una macro con parámetros puede repetir expresiones o cambiar su precedencia."
      },
      {
        "id": "lenguajes/cpp/preprocesador/compilacion-condicional",
        "label": "#if, #ifdef, #elif, #endif, #undef",
        "description": "if y sus variantes del preprocesador eligen qué tokens llegan al compilador según las macros definidas."
      },
      {
        "id": "lenguajes/cpp/preprocesador/traduccion-enlazado",
        "label": "Unidad de traducción y enlazado",
        "description": "Una unidad de traducción contiene el código fuente ya preprocesado. El enlazador resuelve las referencias entre los objetos compilados."
      },
      {
        "id": "lenguajes/cpp/preprocesador/namespace",
        "label": "namespace y std::",
        "description": "Un namespace introduce un ámbito de nombres. std contiene nombres de la biblioteca estándar."
      },
      {
        "id": "lenguajes/cpp/preprocesador/linkage-odr",
        "label": "extern, linkage y ODR",
        "description": "extern puede declarar una entidad definida en otro lugar. El linkage determina qué declaraciones nombran la misma entidad."
      },
      {
        "id": "lenguajes/cpp/preprocesador/bibliotecas",
        "label": "Bibliotecas estáticas y dinámicas",
        "description": "El enlazador extrae objetos de una biblioteca estática. Una biblioteca dinámica se carga de acuerdo con las reglas del sistema."
      }
    ]
  },
  {
    "key": "herencia",
    "label": "Herencia",
    "children": [
      {
        "id": "lenguajes/cpp/herencia/definicion",
        "label": "Definición",
        "description": "La herencia incorpora un subobjeto de la clase base en cada instancia de la derivada. Así puedes reutilizar estado y operaciones de la base."
      },
      {
        "id": "lenguajes/cpp/herencia/base-derivada",
        "label": "Clase base y derivada",
        "description": "Una derivada contiene la parte base y puede declarar miembros propios. Con herencia pública puedes pasar la derivada a una función que recibe una referencia a la base."
      },
      {
        "id": "lenguajes/cpp/herencia/acceso-herencia",
        "label": "Herencia public, protected, private",
        "description": "El acceso de herencia determina cómo se ven los miembros públicos y protegidos de la base a través de la derivada."
      },
      {
        "id": "lenguajes/cpp/herencia/orden-construccion",
        "label": "Construcción y destrucción en jerarquías",
        "description": "Se construyen primero las bases y luego los miembros, antes del cuerpo de la derivada. Al destruir, se invierte el orden de construcción."
      },
      {
        "id": "lenguajes/cpp/herencia/ocultacion",
        "label": "Ocultación de nombres y using",
        "description": "Un miembro declarado en la derivada puede ocultar todos los miembros homónimos de la base, incluso si sus parámetros son diferentes."
      },
      {
        "id": "lenguajes/cpp/herencia/herencia-multiple",
        "label": "Herencia múltiple",
        "description": "Una clase puede tener varias bases directas. Cada base puede contribuir con estado y con su propia interfaz."
      },
      {
        "id": "lenguajes/cpp/herencia/herencia-virtual",
        "label": "Bases virtuales y diamante",
        "description": "La herencia virtual hace que distintas ramas de una jerarquía compartan la misma base virtual en el objeto completo."
      },
      {
        "id": "lenguajes/cpp/herencia/composicion-herencia",
        "label": "Composición frente a herencia",
        "description": "Por composición un objeto contiene otro como miembro y delega tareas. La herencia pública expresa una relación en la que la derivada puede usarse como base."
      }
    ]
  },
  {
    "key": "polimorfismo",
    "label": "Polimorfismo",
    "children": [
      {
        "id": "lenguajes/cpp/polimorfismo/definicion",
        "label": "Definición",
        "description": "El polimorfismo permite usar varios tipos concretos a través de una interfaz común. Con funciones virtuales se selecciona la implementación del objeto concreto en ejecución."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/tipos-estatico-dinamico",
        "label": "Tipo estático y dinámico",
        "description": "El tipo estático se deduce de cómo está declarada la expresión. El tipo dinámico corresponde al objeto concreto que designa la expresión."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/virtual",
        "label": "virtual",
        "description": "Una función miembro virtual permite seleccionar una implementación redefinida según el objeto que recibe la llamada."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/override-final",
        "label": "override y final",
        "description": "`override` exige que un método redefina una función virtual de la base. `final` impide una nueva redefinición de ese método o una nueva derivación de esa clase."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/virtual-pura",
        "label": "Funciones virtuales puras",
        "description": "El especificador `= 0` marca una función virtual como pura. Un tipo con una función cuyo último override sigue siendo puro permanece abstracto."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/abstractas",
        "label": "Clases abstractas",
        "description": "Una clase abstracta sirve de base e interfaz. Los objetos concretos pueden usarse mediante punteros o referencias a ella."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/destructor-virtual",
        "label": "Destructor virtual",
        "description": "Un destructor virtual permite destruir mediante un puntero de la base un objeto que en realidad pertenece a una derivada."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/slicing",
        "label": "Object slicing",
        "description": "El recorte de objeto ocurre al copiar la parte base de un objeto derivado a un nuevo objeto del tipo base. El nuevo objeto carece de la parte derivada."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/dynamic-cast",
        "label": "dynamic_cast",
        "description": "`dynamic_cast` permite comprobar una conversión dentro de una jerarquía. Para bajar de una base a una derivada se usa una base polimórfica."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/rtti",
        "label": "RTTI y typeid",
        "description": "RTTI permite consultar información de tipos en ejecución. Con `typeid` y una expresión que designa un objeto polimórfico se obtiene información sobre su tipo dinámico."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/despacho-construccion",
        "label": "Despacho en construcción/destrucción",
        "description": "Cuando un constructor o destructor llama a un método virtual sobre el objeto que está construyendo o destruyendo, el despacho se limita a la clase de ese constructor o destructor."
      },
      {
        "id": "lenguajes/cpp/polimorfismo/clone",
        "label": "Colecciones polimórficas y clone",
        "description": "Una operación virtual `clone` delega la copia al tipo concreto. El resultado puede vivir en la misma colección de punteros a la base."
      }
    ]
  },
  {
    "key": "sobrecarga-operadores",
    "label": "Sobrecarga de operadores",
    "children": [
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/definicion",
        "label": "Definición",
        "description": "La sobrecarga asigna una operación de un tipo propio a un operador que ya existe en C++."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/reglas",
        "label": "Reglas y restricciones",
        "description": "Una función que sobrecarga un operador debe involucrar al menos un operando de clase o enumeración. Su sintaxis conserva precedencia, asociación y número de operandos."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/unarios",
        "label": "Operadores unarios",
        "description": "Un operador unario toma un operando. Si se implementa como miembro, ese operando es el propio objeto."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/binarios",
        "label": "Operadores binarios",
        "description": "Un operador binario toma dos operandos. Una función libre permite declarar ambos tipos explícitamente, mientras un operador miembro recibe el izquierdo como objeto."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/incremento-decremento",
        "label": "Prefijo y sufijo",
        "description": "La versión prefija no recibe parámetro extra y la sufija se distingue por un parámetro `int`. Por convención, el prefijo ofrece el valor actualizado y el sufijo conserva el anterior."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/comparaciones",
        "label": "Comparaciones y <=> (C++20)",
        "description": "El operador `<=>` compara dos valores en tres direcciones. C++20 puede usar su resultado para resolver comparaciones relacionales como `<` y `>=`."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/acceso-llamada",
        "label": "operator[] y operator()",
        "description": "`operator[]` define acceso por índice. `operator()` permite llamar a un objeto como una función y puede aceptar varios argumentos."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/streams",
        "label": "operator<< y operator>>",
        "description": "`operator<<` y `operator>>` permiten insertar o extraer un tipo propio en un flujo. Devuelven el flujo por referencia para poder encadenar operaciones."
      },
      {
        "id": "lenguajes/cpp/sobrecarga-operadores/conversion",
        "label": "Operadores de conversión",
        "description": "Un operador de conversión es una función miembro que permite convertir el objeto a otro tipo. En la declaración, el tipo de destino aparece después de `operator`."
      }
    ]
  },
  {
    "key": "plantillas",
    "label": "Plantillas",
    "children": [
      {
        "id": "lenguajes/cpp/plantillas/definicion",
        "label": "Definición",
        "description": "Una plantilla define una familia de entidades a partir de parámetros conocidos al compilar, como tipos y valores."
      },
      {
        "id": "lenguajes/cpp/plantillas/funcion-template",
        "label": "Plantillas de función",
        "description": "Una plantilla de función permite declarar parámetros genéricos. Los argumentos de plantilla pueden deducirse de los parámetros de la llamada."
      },
      {
        "id": "lenguajes/cpp/plantillas/clase-template",
        "label": "Plantillas de clase",
        "description": "Una plantilla de clase genera tipos. Cada lista de argumentos puede producir un tipo distinto con sus propios miembros."
      },
      {
        "id": "lenguajes/cpp/plantillas/parametros",
        "label": "Parámetros de tipo, valor y plantilla",
        "description": "Un parámetro de plantilla puede representar un tipo, un valor conocido al compilar o una plantilla con una forma compatible."
      },
      {
        "id": "lenguajes/cpp/plantillas/deduccion",
        "label": "Deducción de argumentos y CTAD",
        "description": "La deducción obtiene argumentos de plantilla a partir de los argumentos de una llamada o, para una clase, de su inicialización. Esta última se conoce como CTAD."
      },
      {
        "id": "lenguajes/cpp/plantillas/especializacion",
        "label": "Especialización",
        "description": "Una especialización da otra definición a una selección de argumentos de la plantilla. Puede ser completa y, en clases y variables, también parcial."
      },
      {
        "id": "lenguajes/cpp/plantillas/instanciacion",
        "label": "Instanciación y visibilidad de definiciones",
        "description": "Al utilizar una plantilla con argumentos concretos, el compilador forma la especialización necesaria y comprueba las operaciones que dependen de esos argumentos."
      },
      {
        "id": "lenguajes/cpp/plantillas/alias-variable",
        "label": "Alias y plantillas de variable",
        "description": "Una plantilla de alias da un nombre a un tipo que depende de parámetros. Una plantilla de variable define un valor para cada lista de argumentos."
      },
      {
        "id": "lenguajes/cpp/plantillas/variadicas",
        "label": "Plantillas variádicas",
        "description": "Un paquete de parámetros representa cero o más argumentos de plantilla. La expansión aplica un patrón a cada elemento del paquete."
      },
      {
        "id": "lenguajes/cpp/plantillas/fold",
        "label": "Fold expressions",
        "description": "Una fold expression combina los elementos de un paquete aplicando un operador binario repetidamente."
      }
    ]
  },
  {
    "key": "contenedores",
    "label": "Contenedores de la STL",
    "children": [
      {
        "id": "lenguajes/cpp/contenedores/definicion",
        "label": "Definición",
        "description": "Un contenedor almacena elementos y define cómo acceder a ellos, insertarlos y recorrerlos."
      },
      {
        "id": "lenguajes/cpp/contenedores/deque",
        "label": "std::deque",
        "description": "`std::deque` es una secuencia que permite acceso por índice y crecer en ambos extremos."
      },
      {
        "id": "lenguajes/cpp/contenedores/list",
        "label": "std::list y forward_list",
        "description": "`std::list` enlaza elementos en ambas direcciones. `std::forward_list` enlaza solo hacia delante."
      },
      {
        "id": "lenguajes/cpp/contenedores/stack",
        "label": "std::stack",
        "description": "`std::stack` adapta una secuencia para retirar primero el último elemento que se agregó."
      },
      {
        "id": "lenguajes/cpp/contenedores/queue",
        "label": "std::queue",
        "description": "`std::queue` adapta una secuencia para retirar primero el elemento que llegó antes."
      },
      {
        "id": "lenguajes/cpp/contenedores/priority-queue",
        "label": "std::priority_queue",
        "description": "`std::priority_queue` mantiene arriba el elemento que tiene mayor prioridad según el comparador."
      },
      {
        "id": "lenguajes/cpp/contenedores/map",
        "label": "std::map y multimap",
        "description": "`std::map` asocia claves únicas con valores y mantiene las claves ordenadas. `std::multimap` admite varias entradas para una clave."
      },
      {
        "id": "lenguajes/cpp/contenedores/set",
        "label": "std::set y multiset",
        "description": "`std::set` mantiene claves únicas ordenadas. `std::multiset` mantiene el orden y conserva las ocurrencias repetidas."
      },
      {
        "id": "lenguajes/cpp/contenedores/unordered-map",
        "label": "std::unordered_map",
        "description": "`std::unordered_map` asocia claves únicas con valores mediante una tabla hash y no proporciona un recorrido ordenado por clave."
      },
      {
        "id": "lenguajes/cpp/contenedores/unordered-set",
        "label": "std::unordered_set",
        "description": "`std::unordered_set` guarda claves únicas y usa una función hash para buscar y comprobar pertenencia."
      },
      {
        "id": "lenguajes/cpp/contenedores/span",
        "label": "std::span",
        "description": "`std::span` representa un tramo contiguo de elementos con tamaño conocido. La vista no posee esos elementos."
      },
      {
        "id": "lenguajes/cpp/contenedores/seleccion-contenedor",
        "label": "Selección de contenedores",
        "description": "Para elegir un contenedor compara acceso por posición, búsqueda por clave, orden de recorrido y cambios en los elementos."
      }
    ]
  },
  {
    "key": "iteradores",
    "label": "Iteradores",
    "children": [
      {
        "id": "lenguajes/cpp/iteradores/definicion",
        "label": "Definición",
        "description": "Un iterador representa una posición en una secuencia. Permite que un algoritmo recorra elementos con una interfaz común a distintos contenedores."
      },
      {
        "id": "lenguajes/cpp/iteradores/begin-end",
        "label": "begin, end, cbegin, cend",
        "description": "`begin` y `end` marcan el intervalo de un contenedor. `cbegin` y `cend` obtienen iteradores de lectura."
      },
      {
        "id": "lenguajes/cpp/iteradores/categorias",
        "label": "Categorías y conceptos de iterador",
        "description": "Las categorías describen qué operaciones admite un iterador. Los conceptos de C++20 permiten comprobar requisitos como recorrido hacia delante, bidireccional o acceso aleatorio."
      },
      {
        "id": "lenguajes/cpp/iteradores/advance-distance",
        "label": "advance, next, distance",
        "description": "`std::advance` modifica un iterador. `std::next` devuelve otro iterador y `std::distance` cuenta el desplazamiento entre dos posiciones."
      },
      {
        "id": "lenguajes/cpp/iteradores/reverse-iterator",
        "label": "Iteradores inversos",
        "description": "Los iteradores inversos recorren una secuencia desde el último elemento hacia el primero. `rbegin` y `rend` delimitan ese recorrido."
      },
      {
        "id": "lenguajes/cpp/iteradores/insercion",
        "label": "Adaptadores de inserción",
        "description": "Adaptadores como `back_inserter` convierten escrituras por iterador en inserciones en el contenedor."
      },
      {
        "id": "lenguajes/cpp/iteradores/invalidacion",
        "label": "Invalidación por operaciones de contenedor",
        "description": "Una modificación puede dejar iteradores, punteros y referencias sin validez según el contenedor y la operación."
      }
    ]
  },
  {
    "key": "callables",
    "label": "Callables y lambdas",
    "children": [
      {
        "id": "lenguajes/cpp/callables/definicion",
        "label": "Definición",
        "description": "Un invocable es una entidad que puede llamarse con una lista de argumentos, como una función, una lambda o un objeto con `operator()`."
      },
      {
        "id": "lenguajes/cpp/callables/functors",
        "label": "Objetos función",
        "description": "Un objeto función almacena estado y ofrece uno o más operadores de llamada."
      },
      {
        "id": "lenguajes/cpp/callables/lambdas",
        "label": "Lambdas y capturas",
        "description": "Una lambda crea un objeto invocable. Su lista de capturas indica qué estado externo toma por valor o por referencia."
      },
      {
        "id": "lenguajes/cpp/callables/lambdas-variantes",
        "label": "Lambdas genéricas y mutable",
        "description": "Un parámetro `auto` hace que la llamada a una lambda pueda instanciarse con distintos tipos. `mutable` permite modificar las capturas por valor del objeto."
      },
      {
        "id": "lenguajes/cpp/callables/function",
        "label": "std::function",
        "description": "`std::function` envuelve un invocable compatible con una firma determinada. Permite cambiar de implementación manteniendo el mismo tipo de interfaz."
      },
      {
        "id": "lenguajes/cpp/callables/invoke",
        "label": "std::invoke",
        "description": "`std::invoke` llama a invocables con una interfaz uniforme. También permite invocar un puntero a método pasando el objeto correspondiente."
      },
      {
        "id": "lenguajes/cpp/callables/predicados",
        "label": "Predicados y comparadores",
        "description": "Un predicado decide si se cumple una condición. Un comparador de orden decide si un elemento debe ir antes que el otro."
      }
    ]
  },
  {
    "key": "algoritmos-stl",
    "label": "Algoritmos estándar",
    "children": [
      {
        "id": "lenguajes/cpp/algoritmos-stl/definicion",
        "label": "Definición",
        "description": "Los algoritmos estándar recorren intervalos de iteradores para buscar, ordenar, transformar o combinar elementos."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/find",
        "label": "find y find_if",
        "description": "`find` busca el primer valor igual al indicado. `find_if` busca el primer elemento que cumple un predicado."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/count",
        "label": "count y count_if",
        "description": "`count` cuenta coincidencias de un valor. `count_if` cuenta los elementos que cumplen una condición."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/predicados-rango",
        "label": "all_of, any_of, none_of",
        "description": "`all_of`, `any_of` y `none_of` comprueban si todos, alguno o ninguno de los elementos cumplen el predicado."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/sort",
        "label": "sort, stable_sort",
        "description": "`sort` ordena con un comparador y requiere iteradores de acceso aleatorio. `stable_sort` conserva el orden relativo de los elementos equivalentes según el comparador."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/busqueda-ordenada",
        "label": "lower_bound, upper_bound, binary_search",
        "description": "`lower_bound` devuelve la primera posición que no precede al valor buscado y `upper_bound` la primera que lo supera. `binary_search` comprueba pertenencia."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/min-max",
        "label": "min_element, max_element",
        "description": "`min_element` encuentra el primer elemento mínimo y `max_element` el primero máximo según el comparador."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/transform",
        "label": "transform",
        "description": "`transform` aplica una operación a cada elemento y escribe sus resultados en un intervalo de destino."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/copy",
        "label": "copy, copy_if",
        "description": "`copy` transfiere todos los elementos. `copy_if` solo transfiere aquellos que cumplen un predicado y conserva su orden relativo."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/erase-remove",
        "label": "remove, remove_if y erase",
        "description": "`remove` y `remove_if` desplazan los elementos conservados al frente y devuelven el nuevo final lógico. `erase` elimina el tramo restante del contenedor."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/unique",
        "label": "unique",
        "description": "`unique` conserva un representante por cada tramo de elementos equivalentes consecutivos. Devuelve un nuevo final lógico."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/for-each",
        "label": "for_each",
        "description": "`for_each` llama a una operación con cada elemento de un intervalo. La operación puede modificarlo si recibe una referencia mutable."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/accumulate",
        "label": "accumulate",
        "description": "`accumulate` combina los elementos en orden, comenzando con un valor inicial."
      },
      {
        "id": "lenguajes/cpp/algoritmos-stl/reverse-rotate",
        "label": "reverse, rotate",
        "description": "`reverse` invierte un intervalo. `rotate` reubica la posición indicada al frente y conserva el orden interno de los dos tramos."
      }
    ]
  },
  {
    "key": "utilidades",
    "label": "Utilidades de biblioteca",
    "children": [
      {
        "id": "lenguajes/cpp/utilidades/definicion",
        "label": "Definición",
        "description": "La biblioteca estándar ofrece tipos y funciones para representar resultados, agrupar valores y resolver operaciones frecuentes."
      },
      {
        "id": "lenguajes/cpp/utilidades/pair-tuple",
        "label": "pair y tuple",
        "description": "`pair` reúne dos valores y `tuple` agrupa una cantidad fija de valores que pueden tener tipos distintos."
      },
      {
        "id": "lenguajes/cpp/utilidades/optional",
        "label": "optional",
        "description": "`optional<T>` contiene un valor de tipo T o representa su ausencia mediante `nullopt`."
      },
      {
        "id": "lenguajes/cpp/utilidades/variant",
        "label": "variant y visit",
        "description": "`variant` representa una de varias alternativas de tipos conocidas. `visit` aplica una operación a la alternativa activa."
      },
      {
        "id": "lenguajes/cpp/utilidades/any",
        "label": "any",
        "description": "`any` guarda un único valor copiable de un tipo que puede decidirse en ejecución. `any_cast` recupera el valor si el tipo coincide."
      },
      {
        "id": "lenguajes/cpp/utilidades/cmath",
        "label": "<cmath>",
        "description": "La cabecera `cmath` incluye funciones matemáticas como `sqrt`, `hypot`, `ceil` y `floor`."
      },
      {
        "id": "lenguajes/cpp/utilidades/numeric",
        "label": "<numeric>",
        "description": "La cabecera `numeric` reúne operaciones como `iota`, `gcd`, `lcm` y `accumulate`."
      },
      {
        "id": "lenguajes/cpp/utilidades/random",
        "label": "<random>",
        "description": "La cabecera `random` separa el motor que genera valores seudoaleatorios de la distribución que los transforma."
      },
      {
        "id": "lenguajes/cpp/utilidades/chrono",
        "label": "<chrono>",
        "description": "La cabecera `chrono` permite representar duraciones y puntos en el tiempo con unidades expresadas en los tipos."
      },
      {
        "id": "lenguajes/cpp/utilidades/regex",
        "label": "<regex>",
        "description": "Las expresiones regulares describen patrones de texto. `regex_match` exige que coincida el texto completo y `regex_search` puede encontrar una parte."
      },
      {
        "id": "lenguajes/cpp/utilidades/format",
        "label": "std::format (C++20)",
        "description": "`std::format` construye texto a partir de una plantilla con campos de reemplazo. C++20 incorpora la función en la cabecera `format`."
      }
    ]
  },
  {
    "key": "cpp-moderno",
    "label": "C++ moderno avanzado",
    "children": [
      {
        "id": "lenguajes/cpp/cpp-moderno/definicion",
        "label": "Definición",
        "description": "C++20 amplía las plantillas con restricciones y añade Rangos, módulos y corutinas. C++23 incorpora, entre otras utilidades, `std::expected` y las funciones de salida de `<print>`."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/if-constexpr",
        "label": "if constexpr",
        "description": "`if constexpr` usa una condición de compilación. En una plantilla, una rama descartada tras sustituir el tipo queda fuera de la instanciación."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/consteval-constinit",
        "label": "consteval, constinit",
        "description": "Las llamadas inmediatas a una función `consteval` deben evaluarse como expresiones constantes. `constinit` exige inicialización estática para una variable de duración estática o de hilo."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/type-traits",
        "label": "Type traits",
        "description": "Los type traits consultan o transforman un tipo durante la compilación. `is_integral_v<T>` produce un booleano y `remove_cvref_t<T>` quita la referencia y los calificadores de primer nivel."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/forward",
        "label": "Perfect forwarding y std::forward",
        "description": "Una plantilla con un parámetro `T&&` de tipo deducido puede reenviar argumentos con `std::forward<T>`. El reenvío preserva la categoría de valor al llamar a la función de destino."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/concepts",
        "label": "Concepts y requires",
        "description": "Un concept nombra una restricción comprobable en compilación. Una expresión `requires` comprueba que determinadas expresiones sean válidas y puede restringir su tipo de resultado."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/ranges",
        "label": "Ranges",
        "description": "Un rango tiene un inicio y un final. Los algoritmos de `std::ranges` aceptan el rango completo y varios admiten una proyección para operar con una propiedad de cada elemento."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/views",
        "label": "Views y evaluación perezosa",
        "description": "Los adaptadores de `std::views` permiten encadenar operaciones sobre un rango. Una vista con `filter` y `transform` produce los elementos conforme se recorre, sin construir una colección con todos los resultados."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/modules",
        "label": "Módulos C++20",
        "description": "Un módulo nombrado define una interfaz importable. `export module` identifica su unidad de interfaz principal y `export` marca lo que pueden usar los importadores."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/coroutines",
        "label": "Coroutines: co_await, co_yield, co_return",
        "description": "Una corutina puede suspenderse y conservar su estado hasta que alguien la reanude. `co_await` usa un awaiter, `co_yield` entrega un valor a través de la promesa y `co_return` termina el cuerpo."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/expected",
        "label": "C++23: std::expected",
        "description": "`std::expected<T, E>` contiene un valor de tipo `T` o un error de tipo `E`. Construye un error con `std::unexpected` y comprueba primero qué caso contiene el objeto."
      },
      {
        "id": "lenguajes/cpp/cpp-moderno/print",
        "label": "C++23: std::print, std::println",
        "description": "`std::print` escribe una plantilla formateada en un flujo. `std::println` añade un salto de línea. Las sobrecargas de `<print>` pueden recibir un `FILE*` como `stderr`."
      }
    ]
  },
  {
    "key": "concurrencia",
    "label": "Concurrencia",
    "children": [
      {
        "id": "lenguajes/cpp/concurrencia/definicion",
        "label": "Definición",
        "description": "La concurrencia permite coordinar tareas con periodos de ejecución que se solapan. La biblioteca estándar proporciona hilos y primitivas para compartir trabajo y resultados."
      },
      {
        "id": "lenguajes/cpp/concurrencia/thread",
        "label": "std::thread y join",
        "description": "`std::thread` inicia un hilo que ejecuta una función. `join()` espera a que termine y sincroniza su finalización con el hilo que lo llamó."
      },
      {
        "id": "lenguajes/cpp/concurrencia/jthread",
        "label": "std::jthread y cancelación cooperativa",
        "description": "`std::jthread` puede pasar un `std::stop_token` a la tarea. Su destructor solicita la parada y une el hilo cuando sigue siendo joinable."
      },
      {
        "id": "lenguajes/cpp/concurrencia/data-race",
        "label": "Data races y modelo de memoria",
        "description": "Existe una data race cuando dos accesos conflictivos a la misma ubicación pueden ejecutarse concurrentemente, al menos uno es no atómico, y falta una relación de sincronización que los ordene. En C++ produce comportamiento indefinido."
      },
      {
        "id": "lenguajes/cpp/concurrencia/mutex",
        "label": "mutex, lock_guard, scoped_lock",
        "description": "Un mutex permite dar acceso exclusivo a una región crítica. `lock_guard` libera el bloqueo al salir de su ámbito y `scoped_lock` puede adquirir varios mutex en la misma operación."
      },
      {
        "id": "lenguajes/cpp/concurrencia/condition-variable",
        "label": "condition_variable",
        "description": "Una variable de condición permite dormir mientras se espera un cambio en el estado compartido. La variante de `wait` con predicado reevalúa la condición bajo el mutex."
      },
      {
        "id": "lenguajes/cpp/concurrencia/atomic",
        "label": "atomic",
        "description": "`std::atomic<T>` ofrece operaciones atómicas sobre un valor. `fetch_add` realiza la lectura y la modificación como una sola operación."
      },
      {
        "id": "lenguajes/cpp/concurrencia/future-async",
        "label": "future, promise, async",
        "description": "`std::promise` establece un valor o una excepción en un estado compartido. `std::future` permite recuperar ese resultado y `std::async` crea un futuro a partir de una función."
      }
    ]
  },
  {
    "key": "interoperabilidad",
    "label": "Interoperabilidad y plataforma",
    "children": [
      {
        "id": "lenguajes/cpp/interoperabilidad/definicion",
        "label": "Definición",
        "description": "La interoperabilidad permite que un programa C++ use componentes construidos con otros lenguajes o con APIs de una plataforma. La interfaz compartida gobierna los tipos, el enlace y la propiedad de los recursos."
      },
      {
        "id": "lenguajes/cpp/interoperabilidad/c-vs-cpp",
        "label": "C frente a C++",
        "description": "C y C++ tienen reglas y bibliotecas propias. En una integración cada unidad se compila en su lenguaje, y el programa C++ puede envolver una interfaz C con tipos y gestión de vida de su biblioteca."
      },
      {
        "id": "lenguajes/cpp/interoperabilidad/extern-c",
        "label": "extern \"C\"",
        "description": "`extern \"C\"` declara enlace de lenguaje C para una interfaz desde C++. Un encabezado compartido puede condicionar ese bloque con `__cplusplus`."
      },
      {
        "id": "lenguajes/cpp/interoperabilidad/malloc-free",
        "label": "malloc y free",
        "description": "`malloc` reserva almacenamiento y `free` lo libera. En C++20 ese almacenamiento puede iniciar implícitamente la vida de tipos adecuados como `int`. Los tipos con construcción no trivial requieren gestionar también la construcción y destrucción."
      },
      {
        "id": "lenguajes/cpp/interoperabilidad/casts-avanzados",
        "label": "const_cast y reinterpret_cast",
        "description": "`const_cast` ajusta calificadores como `const`. `reinterpret_cast` permite conversiones de bajo nivel con reglas propias de alineación y acceso."
      },
      {
        "id": "lenguajes/cpp/interoperabilidad/abi",
        "label": "Portabilidad, ABI y alineación",
        "description": "La ABI define convenciones binarias como llamadas, símbolos, alineación y disposición de datos. El tamaño y los desplazamientos de una estructura pueden variar por compilador u objetivo."
      },
      {
        "id": "lenguajes/cpp/interoperabilidad/sockets",
        "label": "Sockets POSIX y Winsock",
        "description": "Los sockets son recursos del sistema operativo. POSIX usa descriptores y `close`. Winsock requiere inicialización y usa `SOCKET`, `closesocket` y `WSACleanup`."
      }
    ]
  },
  {
    "key": "herramientas",
    "label": "Herramientas de proyecto",
    "children": [
      {
        "id": "lenguajes/cpp/herramientas/definicion",
        "label": "Definición",
        "description": "Las herramientas de proyecto convierten fuentes en un ejecutable, configuran dependencias y ayudan a observar, comprobar y medir el programa."
      },
      {
        "id": "lenguajes/cpp/herramientas/compiladores",
        "label": "GCC, Clang y MSVC",
        "description": "GCC, Clang y MSVC son familias de compiladores. En GCC se usa `g++` y en Clang `clang++` para enlazar C++. En MSVC el driver es `cl`."
      },
      {
        "id": "lenguajes/cpp/herramientas/build",
        "label": "Make y CMake",
        "description": "Make ejecuta reglas escritas en un Makefile. CMake configura y genera un sistema de construcción para un proyecto descrito en `CMakeLists.txt`."
      },
      {
        "id": "lenguajes/cpp/herramientas/paquetes",
        "label": "Dependencias y paquetes",
        "description": "Una dependencia proporciona cabeceras, bibliotecas o herramientas que usa el proyecto. Con CMake, `find_package` puede cargar la configuración de un paquete y exponer sus targets."
      },
      {
        "id": "lenguajes/cpp/herramientas/debug",
        "label": "Depuración",
        "description": "Un depurador permite localizar funciones y examinar el programa mientras se ejecuta. Compilar con `-g` conserva información de depuración y `-O0` facilita relacionarla con el código fuente."
      },
      {
        "id": "lenguajes/cpp/herramientas/sanitizers",
        "label": "Sanitizadores ASan y UBSan",
        "description": "AddressSanitizer instrumenta accesos para detectar errores de memoria. UndefinedBehaviorSanitizer instrumenta operaciones para detectar ciertas clases de comportamiento indefinido."
      },
      {
        "id": "lenguajes/cpp/herramientas/pruebas",
        "label": "Pruebas unitarias",
        "description": "Una prueba unitaria comprueba un comportamiento de una función o componente aislado. CTest puede ejecutar los casos registrados en CMake y comunicar cuáles fallaron."
      },
      {
        "id": "lenguajes/cpp/herramientas/optimizacion",
        "label": "Optimización y medición",
        "description": "Las opciones de optimización cambian cómo el compilador genera el programa. Una medición útil fija el trabajo, comprueba el resultado y repite las corridas en condiciones comparables."
      }
    ]
  },
  {
    "key": "ejercicios",
    "label": "Ejercicios integradores",
    "children": [
      {
        "id": "lenguajes/cpp/ejercicios/definicion",
        "label": "Definición",
        "description": "Los retos integradores reúnen los ejemplos de consola, colecciones, archivos y diseño de clases. Cada reto incluye una entrada reproducible y un resultado que permite comprobar el programa."
      },
      {
        "id": "lenguajes/cpp/ejercicios/resumen-mediciones",
        "label": "Resumen de mediciones",
        "description": "El reto parte de una cantidad de mediciones, valida cada una y calcula cuenta, suma, máximo y media con acumuladores."
      },
      {
        "id": "lenguajes/cpp/ejercicios/inventario",
        "label": "Inventario en memoria",
        "description": "El reto construye una colección de productos y calcula su valor en centavos. Cada producto tiene un identificador positivo único, un nombre y cantidades no negativas."
      },
      {
        "id": "lenguajes/cpp/ejercicios/inventario-archivos",
        "label": "Inventario persistente",
        "description": "El reto carga un CSV simple, verifica sus campos y guarda los mismos productos en otra ruta. El valor se calcula en centavos y se conserva el orden de las filas."
      },
      {
        "id": "lenguajes/cpp/ejercicios/equipos-polimorficos",
        "label": "Equipos polimórficos",
        "description": "El reto trata un sensor y un actuador a través de la interfaz de un equipo. La colección conserva la propiedad de los objetos y ejecuta el método virtual de cada tipo concreto."
      },
      {
        "id": "lenguajes/cpp/ejercicios/biblioteca-generica",
        "label": "Biblioteca genérica",
        "description": "El reto filtra productos con existencias, ordena por precio e identificador y ofrece una búsqueda genérica con un resultado opcional."
      },
      {
        "id": "lenguajes/cpp/ejercicios/proyecto-cmake",
        "label": "Proyecto modular con CMake",
        "description": "El proyecto separa la aplicación, la biblioteca de inventario y las pruebas. CMake ensambla los targets y CTest ejecuta los casos de valor, validación y persistencia."
      }
    ]
  }
];
