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
  }
];
