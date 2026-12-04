// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.
export const cCurriculum = [
  {
    "key": "introduccion",
    "label": "Introducción",
    "children": [
      {
        "id": "lenguajes/c/introduccion/definicion",
        "label": "Definición",
        "description": "C es un lenguaje compilado de propósito general. Un programa define datos y funciones que expresan cómo transformarlos."
      },
      {
        "id": "lenguajes/c/introduccion/estandares",
        "label": "Historia y estándares",
        "description": "C surgió a principios de los años setenta. ANSI publicó C89 e ISO adoptó C90. C99, C11, C17 y C23 identifican revisiones posteriores."
      },
      {
        "id": "lenguajes/c/introduccion/programa-minimo",
        "label": "Programa mínimo",
        "description": "Un programa C alojado puede reducirse a una definición de `main` que indique al entorno si terminó bien."
      },
      {
        "id": "lenguajes/c/introduccion/main",
        "label": "main",
        "description": "`main` es la función de entrada de un programa alojado. Su valor de retorno expresa el estado de terminación."
      },
      {
        "id": "lenguajes/c/introduccion/compilar-ejecutar",
        "label": "Compilar y ejecutar",
        "description": "El compilador traduce el archivo fuente y el enlazador reúne el código y las bibliotecas en un ejecutable. El comando cc puede coordinar ambas etapas."
      },
      {
        "id": "lenguajes/c/introduccion/identificadores",
        "label": "Identificadores y palabras clave",
        "description": "Un identificador nombra una entidad como una variable o una función. En los nombres ASCII se admiten letras, dígitos y guion bajo, con una letra o guion bajo inicial."
      },
      {
        "id": "lenguajes/c/introduccion/comentarios",
        "label": "Comentarios",
        "description": "Los comentarios documentan el código. // llega al fin de la línea y /* ... */ delimita un comentario de bloque."
      },
      {
        "id": "lenguajes/c/introduccion/bloques-sentencias",
        "label": "Bloques y sentencias",
        "description": "Una sentencia representa una acción o controla el flujo. Un bloque agrupa declaraciones y sentencias entre llaves."
      },
      {
        "id": "lenguajes/c/introduccion/cabeceras-biblioteca",
        "label": "Cabeceras y biblioteca estándar",
        "description": "Las cabeceras estándar proporcionan declaraciones, tipos y macros de la biblioteca. La directiva `#include` incorpora una cabecera a la unidad de traducción."
      }
    ]
  },
  {
    "key": "tipos-datos",
    "label": "Tipos de datos",
    "children": [
      {
        "id": "lenguajes/c/tipos-datos/definicion",
        "label": "Definición",
        "description": "El tipo determina qué valores puede representar un objeto y qué operaciones admite. C distingue enteros, flotantes, punteros y otros tipos."
      },
      {
        "id": "lenguajes/c/tipos-datos/char",
        "label": "char",
        "description": "`char` es un tipo entero de tamaño de un byte C. `char`, `signed` `char` y `unsigned` `char` son tipos distintos."
      },
      {
        "id": "lenguajes/c/tipos-datos/enteros",
        "label": "Enteros short, int, long, long long",
        "description": "Estos tipos enteros con signo ofrecen rangos mínimos crecientes o iguales. Sus tamaños concretos dependen de la implementación."
      },
      {
        "id": "lenguajes/c/tipos-datos/signed-unsigned",
        "label": "signed y unsigned",
        "description": "Los enteros `signed` representan valores negativos, cero y positivos. Los `unsigned` representan valores desde cero y su aritmética reduce los resultados módulo uno más que su máximo."
      },
      {
        "id": "lenguajes/c/tipos-datos/flotantes",
        "label": "float, double, long double",
        "description": "Los tipos flotantes representan valores aproximados. `double` ofrece al menos la precisión y el rango de `float`, y `long double` ofrece al menos los de `double`."
      },
      {
        "id": "lenguajes/c/tipos-datos/bool",
        "label": "_Bool y bool",
        "description": "`_Bool` convierte cero a 0 y cualquier valor escalar distinto de cero a 1. En C17, `<stdbool.h>` ofrece `bool`, true y false."
      },
      {
        "id": "lenguajes/c/tipos-datos/void",
        "label": "void",
        "description": "`void` expresa ausencia de valor. En una función puede indicar que no devuelve un resultado. Una lista de parámetros (`void`) indica que no recibe argumentos."
      },
      {
        "id": "lenguajes/c/tipos-datos/literales",
        "label": "Literales y sufijos",
        "description": "Los literales expresan valores en el código. Los sufijos U, L, LL y F influyen en el tipo según la clase del literal."
      },
      {
        "id": "lenguajes/c/tipos-datos/bases-numericas",
        "label": "Bases decimal, octal y hexadecimal",
        "description": "Una constante entera con prefijo 0x o 0X se escribe en hexadecimal. Una que empieza por 0 se escribe en octal. Las demás se escriben en decimal."
      },
      {
        "id": "lenguajes/c/tipos-datos/bits-bytes",
        "label": "Bits y bytes",
        "description": "Un byte es la unidad que mide `sizeof`. `<limits.h>` define `CHAR_BIT` como el número de bits de un byte, con un mínimo de ocho."
      },
      {
        "id": "lenguajes/c/tipos-datos/sizeof",
        "label": "sizeof",
        "description": "El operador `sizeof` mide un tipo u objeto en bytes C y devuelve `size_t`. En los casos de tamaño fijo, su operando no se evalúa."
      },
      {
        "id": "lenguajes/c/tipos-datos/limites",
        "label": "<limits.h> y <float.h>",
        "description": "`<limits.h>` describe rangos de tipos enteros y `<float.h>` describe rangos y precisión de los tipos flotantes."
      },
      {
        "id": "lenguajes/c/tipos-datos/enteros-ancho-fijo",
        "label": "<stdint.h> y <inttypes.h>",
        "description": "`<stdint.h>` define familias de tipos enteros por ancho. `<inttypes.h>` añade macros de formato para imprimir esos tipos."
      },
      {
        "id": "lenguajes/c/tipos-datos/conversiones-implicitas",
        "label": "Conversiones implícitas y promociones",
        "description": "Las promociones enteras convierten tipos pequeños a `int` si puede representar todos sus valores y a `unsigned` `int` en caso contrario. Las conversiones aritméticas usuales determinan el tipo común de muchos operadores."
      },
      {
        "id": "lenguajes/c/tipos-datos/cast",
        "label": "Conversión explícita / cast",
        "description": "Una conversión explícita solicita un tipo para un valor con la sintaxis (tipo) expresión."
      },
      {
        "id": "lenguajes/c/tipos-datos/desbordamiento-precision",
        "label": "Desbordamiento y precisión",
        "description": "Una operación entera con signo cuyo resultado queda fuera del rango tiene comportamiento indefinido. Las operaciones flotantes pueden redondear su resultado."
      }
    ]
  },
  {
    "key": "variables-constantes",
    "label": "Variables y constantes",
    "children": [
      {
        "id": "lenguajes/c/variables-constantes/definicion",
        "label": "Definición",
        "description": "Una variable es un objeto identificado por un nombre. Una constante expresa un valor fijo, como un literal o una constante de enumeración."
      },
      {
        "id": "lenguajes/c/variables-constantes/declaracion-definicion",
        "label": "Declaración y definición",
        "description": "Una declaración da a conocer un nombre y sus propiedades. La definición de un objeto también proporciona el almacenamiento para ese objeto."
      },
      {
        "id": "lenguajes/c/variables-constantes/inicializacion",
        "label": "Inicialización",
        "description": "La inicialización asigna el valor inicial al objeto como parte de su definición. Puede usar una expresión compatible con el tipo."
      },
      {
        "id": "lenguajes/c/variables-constantes/asignacion",
        "label": "Asignación",
        "description": "La asignación con = almacena un valor en un objeto modificable. El valor se convierte al tipo del objeto de destino."
      },
      {
        "id": "lenguajes/c/variables-constantes/const",
        "label": "const",
        "description": "`const` califica un tipo. Un objeto declarado con ese calificador no es un destino válido para una asignación directa."
      },
      {
        "id": "lenguajes/c/variables-constantes/constantes-simbolicas",
        "label": "Constantes simbólicas",
        "description": "Una macro de objeto sustituye tokens antes de compilar. Una constante de enumeración proporciona un nombre de tipo `int` con un valor entero constante en C17."
      },
      {
        "id": "lenguajes/c/variables-constantes/ambito",
        "label": "Ámbito local y global",
        "description": "El ámbito delimita dónde se puede usar un nombre. Un nombre declarado fuera de las funciones tiene ámbito de archivo. Un bloque puede introducir nombres locales."
      },
      {
        "id": "lenguajes/c/variables-constantes/duracion",
        "label": "Duración de almacenamiento",
        "description": "La duración determina cuándo existe el almacenamiento de un objeto. Para objetos ordinarios, la duración automática sigue la entrada y la salida del bloque y la estática cubre toda la ejecución."
      },
      {
        "id": "lenguajes/c/variables-constantes/auto-register",
        "label": "auto y register",
        "description": "En C17, `auto` declara almacenamiento automático en un bloque. `register` también se usa con almacenamiento automático y sugiere acceso rápido a la implementación."
      },
      {
        "id": "lenguajes/c/variables-constantes/static",
        "label": "static",
        "description": "Dentro de un bloque, `static` da duración estática al objeto. En ámbito de archivo, `static` da enlace interno a los objetos y funciones."
      },
      {
        "id": "lenguajes/c/variables-constantes/extern-enlace",
        "label": "extern y enlace",
        "description": "El enlace determina si dos declaraciones designan la misma entidad. `extern` puede declarar un objeto o función que se define en otro lugar."
      },
      {
        "id": "lenguajes/c/variables-constantes/volatile",
        "label": "volatile",
        "description": "`volatile` califica objetos cuyo valor puede cambiar por medios que el compilador desconoce o cuyos accesos tienen efectos para el entorno."
      }
    ]
  },
  {
    "key": "operadores",
    "label": "Operadores y expresiones",
    "children": [
      {
        "id": "lenguajes/c/operadores/definicion",
        "label": "Definición",
        "description": "Un operador combina o transforma sus operandos dentro de una expresión. Algunas expresiones también producen efectos, como cambiar el valor de un objeto."
      },
      {
        "id": "lenguajes/c/operadores/aritmeticos",
        "label": "Aritméticos",
        "description": "Los operadores +, -, *, / y % permiten sumar, restar, multiplicar, dividir y obtener el resto entero."
      },
      {
        "id": "lenguajes/c/operadores/division-resto",
        "label": "División entera y resto",
        "description": "La división de enteros trunca el cociente hacia cero. El resto satisface (a / b) * b + a % b == a cuando el cociente es representable."
      },
      {
        "id": "lenguajes/c/operadores/incremento-decremento",
        "label": "Incremento y decremento",
        "description": "++ incrementa un objeto modificable y -- lo decrementa. En prefijo la expresión usa el valor actualizado. En posfijo usa el valor anterior."
      },
      {
        "id": "lenguajes/c/operadores/asignacion-compuesta",
        "label": "Asignación compuesta",
        "description": "Operadores como += y *= calculan un valor y lo almacenan en el operando izquierdo. La expresión que identifica el destino se evalúa una vez."
      },
      {
        "id": "lenguajes/c/operadores/comparacion",
        "label": "Comparación",
        "description": "Los operadores relacionales y de igualdad comparan valores. El resultado tiene tipo `int` y vale 1 cuando la comparación es verdadera y 0 cuando es falsa."
      },
      {
        "id": "lenguajes/c/operadores/logicos",
        "label": "Lógicos y cortocircuito",
        "description": "&& y || combinan condiciones y pueden omitir su operando derecho. ! invierte la condición. Los tres dan un `int`, 0 o 1."
      },
      {
        "id": "lenguajes/c/operadores/condicional",
        "label": "Operador condicional ?:",
        "description": "La expresión condición ? a : b evalúa la condición y elige uno de los otros dos operandos. Solo evalúa el operando elegido."
      },
      {
        "id": "lenguajes/c/operadores/bit-a-bit",
        "label": "Operadores bit a bit",
        "description": "&, | y ^ combinan bits correspondientes. ~ complementa los bits. Sus operandos son enteros y las promociones pueden cambiar el tipo de la operación."
      },
      {
        "id": "lenguajes/c/operadores/desplazamientos",
        "label": "Desplazamientos",
        "description": "<< desplaza bits a la izquierda y >> a la derecha. La cuenta debe ser no negativa y menor que el ancho del operando izquierdo tras promoverlo."
      },
      {
        "id": "lenguajes/c/operadores/coma",
        "label": "Operador coma",
        "description": "El operador coma evalúa la expresión izquierda, completa sus efectos y luego evalúa la derecha. El resultado es el valor de la expresión derecha."
      },
      {
        "id": "lenguajes/c/operadores/precedencia",
        "label": "Precedencia y asociatividad",
        "description": "La precedencia decide qué operadores se agrupan primero. La asociatividad resuelve el agrupamiento de operadores del mismo nivel."
      },
      {
        "id": "lenguajes/c/operadores/orden-evaluacion",
        "label": "Orden de evaluación y secuenciación",
        "description": "El orden en que se evalúan muchos operandos y argumentos no está fijado por C. Dos efectos incompatibles sobre el mismo objeto sin secuenciar pueden causar comportamiento indefinido."
      }
    ]
  },
  {
    "key": "salida-estandar",
    "label": "Salida estándar",
    "children": [
      {
        "id": "lenguajes/c/salida-estandar/definicion",
        "label": "Definición",
        "description": "La salida estándar, stdout, es un flujo que recibe los resultados del programa. En un uso interactivo suele estar conectado a la terminal."
      },
      {
        "id": "lenguajes/c/salida-estandar/printf",
        "label": "printf",
        "description": "`printf` escribe en stdout usando una cadena de formato. Cada especificador consume un argumento del tipo correspondiente."
      },
      {
        "id": "lenguajes/c/salida-estandar/formatos",
        "label": "Especificadores de formato",
        "description": "Los especificadores indican el tipo esperado por `printf` y cómo se presenta. `%d` muestra un `int`, `%u` un `unsigned` `int`, `%s` una cadena y `%%` un signo de porcentaje."
      },
      {
        "id": "lenguajes/c/salida-estandar/escapes",
        "label": "Secuencias de escape",
        "description": "Una secuencia de escape representa un carácter especial dentro de un literal. `\\n` indica salto de línea, `\\t` tabulador y `\\\\` una barra inversa."
      },
      {
        "id": "lenguajes/c/salida-estandar/puts",
        "label": "puts",
        "description": "`puts` escribe una cadena en stdout y añade un salto de línea al final."
      },
      {
        "id": "lenguajes/c/salida-estandar/putchar",
        "label": "putchar",
        "description": "`putchar` escribe un carácter en stdout. La función recibe un `int`, lo convierte a `unsigned` `char` para la salida y devuelve `EOF` si ocurre un error."
      },
      {
        "id": "lenguajes/c/salida-estandar/flujos-salida",
        "label": "stdout y stderr",
        "description": "stdout y stderr son flujos de texto predefinidos. Es posible redirigirlos a destinos distintos desde una terminal."
      },
      {
        "id": "lenguajes/c/salida-estandar/fprintf-stderr",
        "label": "fprintf a stderr",
        "description": "`fprintf` escribe texto con formato al flujo indicado. Con stderr permite comunicar un problema sin mezclarlo con los resultados de stdout."
      }
    ]
  },
  {
    "key": "control-flujo",
    "label": "Control de flujo",
    "children": [
      {
        "id": "lenguajes/c/control-flujo/definicion",
        "label": "Definición",
        "description": "El control de flujo determina qué sentencias se ejecutan y en qué secuencia. Las decisiones, los bucles y los saltos pueden cambiar el recorrido."
      },
      {
        "id": "lenguajes/c/control-flujo/if-else",
        "label": "if y else",
        "description": "`if` ejecuta su cuerpo cuando la condición escalar es distinta de cero. `else`, cuando existe, ejecuta su cuerpo si la condición es cero."
      },
      {
        "id": "lenguajes/c/control-flujo/switch",
        "label": "switch, case, default",
        "description": "`switch` selecciona una etiqueta según una expresión entera. Cada `case` usa un valor entero constante y `default` cubre los valores restantes."
      },
      {
        "id": "lenguajes/c/control-flujo/while",
        "label": "while",
        "description": "`while` comprueba su condición antes de cada iteración y repite su cuerpo mientras la condición sea verdadera."
      },
      {
        "id": "lenguajes/c/control-flujo/do-while",
        "label": "do...while",
        "description": "do...`while` comprueba la condición después de ejecutar el cuerpo. El cuerpo se ejecuta al menos una vez."
      },
      {
        "id": "lenguajes/c/control-flujo/for",
        "label": "for",
        "description": "`for` reúne la inicialización, la condición y el paso de un bucle. La inicialización ocurre una vez y el paso normalmente sigue a cada iteración."
      },
      {
        "id": "lenguajes/c/control-flujo/break",
        "label": "break",
        "description": "`break` termina el bucle o el `switch` más interno que lo contiene y continúa después de su cierre."
      },
      {
        "id": "lenguajes/c/control-flujo/continue",
        "label": "continue",
        "description": "`continue` omite lo que queda de la iteración actual del bucle más interno. En un `for`, el control pasa a la expresión de paso."
      },
      {
        "id": "lenguajes/c/control-flujo/bucles-anidados",
        "label": "Bucles anidados",
        "description": "Un bucle puede contener otro. Si el interno recorre su rango completo en cada vuelta externa, se visitan todas las combinaciones de ambos rangos."
      },
      {
        "id": "lenguajes/c/control-flujo/goto",
        "label": "goto y etiquetas",
        "description": "`goto` transfiere el control a una etiqueta de la misma función. En C17 una etiqueta precede a una sentencia."
      }
    ]
  },
  {
    "key": "funciones",
    "label": "Funciones",
    "children": [
      {
        "id": "lenguajes/c/funciones/definicion",
        "label": "Definición",
        "description": "Una función reúne instrucciones que se pueden invocar por nombre. Su interfaz indica los tipos de los parámetros y del resultado."
      },
      {
        "id": "lenguajes/c/funciones/prototipos",
        "label": "Prototipos",
        "description": "Un prototipo declara una función con su tipo de retorno y los tipos de sus parámetros. Puede aparecer antes del cuerpo de la función."
      },
      {
        "id": "lenguajes/c/funciones/definicion-llamada",
        "label": "Definición y llamada",
        "description": "La definición incluye el cuerpo de una función. En una llamada se evalúan los argumentos y cada parámetro recibe el valor correspondiente."
      },
      {
        "id": "lenguajes/c/funciones/parametros-valor",
        "label": "Parámetros por valor",
        "description": "C pasa los argumentos por valor. Asignar un valor a un parámetro cambia la copia que pertenece a esa llamada."
      },
      {
        "id": "lenguajes/c/funciones/return",
        "label": "return y void",
        "description": "`return` termina la llamada actual. Una función con resultado devuelve un valor mediante `return` expresión. Una función `void` puede terminar con `return` sin expresión."
      },
      {
        "id": "lenguajes/c/funciones/recursion",
        "label": "Recursión",
        "description": "Una función recursiva puede volver a llamarse antes de terminar. Cada llamada conserva su propio estado local."
      },
      {
        "id": "lenguajes/c/funciones/inline",
        "label": "inline",
        "description": "`inline` permite que la implementación sustituya una llamada por el cuerpo de la función. La decisión concreta pertenece al compilador."
      },
      {
        "id": "lenguajes/c/funciones/argc-argv",
        "label": "main con argumentos",
        "description": "En `int` `main`(`int` `argc`, `char` *`argv`[]), `argc` cuenta los argumentos disponibles y `argv` referencia cadenas. `argv`[`argc`] es un puntero nulo."
      },
      {
        "id": "lenguajes/c/funciones/pila-llamadas",
        "label": "Pila de llamadas",
        "description": "La pila de llamadas es un modelo para seguir llamadas pendientes y retornos. Cada invocación activa tiene sus parámetros y objetos automáticos."
      }
    ]
  },
  {
    "key": "punteros",
    "label": "Punteros",
    "children": [
      {
        "id": "lenguajes/c/punteros/definicion",
        "label": "Definición",
        "description": "Un puntero tiene un tipo que indica qué clase de objeto o función puede designar. Un puntero nulo no designa ninguno."
      },
      {
        "id": "lenguajes/c/punteros/direccion",
        "label": "Dirección &",
        "description": "El operador unario & obtiene la dirección de un objeto designado por su operando. Para un objeto `int` produce un puntero de tipo `int` *."
      },
      {
        "id": "lenguajes/c/punteros/indireccion",
        "label": "Indirección *",
        "description": "El operador unario `*` accede al objeto designado por un puntero válido. En una declaración como `int *p`, el asterisco indica que `p` es un puntero a `int`."
      },
      {
        "id": "lenguajes/c/punteros/null",
        "label": "NULL",
        "description": "`NULL` expresa una constante de puntero nulo mediante una macro de la biblioteca estándar. Un puntero nulo se compara distinto de la dirección de cualquier objeto o función."
      },
      {
        "id": "lenguajes/c/punteros/void-pointer",
        "label": "void *",
        "description": "`void` * es un puntero genérico para objetos. Convertir un puntero a objeto a `void` * y regresarlo a su tipo original conserva la dirección."
      },
      {
        "id": "lenguajes/c/punteros/punteros-const",
        "label": "Punteros y const",
        "description": "`const` `int` * protege el objeto del acceso de escritura a través del puntero. `int` *`const` fija el valor de la propia variable puntero."
      },
      {
        "id": "lenguajes/c/punteros/parametros-puntero",
        "label": "Punteros como argumentos",
        "description": "Un parámetro puntero recibe una copia de una dirección. La función puede operar sobre el objeto del llamador si la dirección es válida y el acceso está permitido."
      },
      {
        "id": "lenguajes/c/punteros/retorno-puntero",
        "label": "Punteros como retorno",
        "description": "Una función puede devolver una dirección. El objeto designado debe seguir vivo cuando quien llama utilice esa dirección."
      },
      {
        "id": "lenguajes/c/punteros/doble-puntero",
        "label": "Punteros a punteros",
        "description": "Un puntero de tipo `int` ** puede designar una variable de tipo `int` *. Una desreferencia accede al puntero y dos acceden al entero designado."
      },
      {
        "id": "lenguajes/c/punteros/punteros-funciones",
        "label": "Punteros a funciones",
        "description": "Un puntero a función almacena una referencia a una función con firma compatible. Se puede usar para escoger qué operación invocar."
      },
      {
        "id": "lenguajes/c/punteros/restrict",
        "label": "restrict",
        "description": "`restrict` expresa un compromiso sobre el acceso a objetos a través de un puntero. Si se modifica un objeto bajo ese contrato, los accesos a ese objeto deben respetar las reglas de alias de `restrict`."
      },
      {
        "id": "lenguajes/c/punteros/validez-puntero",
        "label": "Validez y vida del objeto apuntado",
        "description": "Un acceso mediante puntero requiere un objeto vivo, un tipo compatible y una dirección dentro del objeto. La posición justo después de un array sirve como límite de recorrido."
      }
    ]
  },
  {
    "key": "arrays",
    "label": "Arrays",
    "children": [
      {
        "id": "lenguajes/c/arrays/definicion",
        "label": "Definición",
        "description": "Un array agrupa elementos contiguos de un mismo tipo. Un array declarado con longitud fija tiene un número determinado de elementos."
      },
      {
        "id": "lenguajes/c/arrays/declaracion-inicializacion",
        "label": "Declaración e inicialización",
        "description": "Una declaración de array combina el tipo de elemento y su número de elementos. Una lista inicializa los elementos en orden y los restantes reciben el valor cero del tipo."
      },
      {
        "id": "lenguajes/c/arrays/indices-recorrido",
        "label": "Índices y recorrido",
        "description": "El índice selecciona un elemento del array. Los índices válidos van de cero a uno menos que la longitud."
      },
      {
        "id": "lenguajes/c/arrays/longitud",
        "label": "Longitud y sizeof",
        "description": "En el ámbito donde una expresión conserva el tipo de array, divide su tamaño en bytes por el tamaño de un elemento para obtener la cantidad."
      },
      {
        "id": "lenguajes/c/arrays/arrays-punteros",
        "label": "Arrays y punteros",
        "description": "En muchas expresiones, un array se convierte en un puntero a su primer elemento. `sizeof` y el operador unario & son excepciones habituales."
      },
      {
        "id": "lenguajes/c/arrays/aritmetica-punteros",
        "label": "Aritmética y comparación de punteros",
        "description": "La suma o resta de un entero a un puntero avanza por elementos del mismo array. El límite justo después del array también es válido para comparar o restar."
      },
      {
        "id": "lenguajes/c/arrays/parametros-array",
        "label": "Arrays como parámetros",
        "description": "Un parámetro escrito como `const` `int` datos[] se ajusta a un puntero a `const` `int`. La función necesita que el llamador indique cuántos elementos puede acceder."
      },
      {
        "id": "lenguajes/c/arrays/multidimensionales",
        "label": "Arrays multidimensionales",
        "description": "Un array multidimensional es un array cuyos elementos también son arrays. En `int` datos[2][3], cada una de las dos filas contiene tres enteros."
      },
      {
        "id": "lenguajes/c/arrays/arrays-punteros-elementos",
        "label": "Arrays de punteros",
        "description": "Un array de punteros contiene direcciones como elementos. Cada dirección puede designar un objeto distinto."
      },
      {
        "id": "lenguajes/c/arrays/vla",
        "label": "VLA",
        "description": "Un VLA es un array de longitud variable. Su longitud se evalúa durante la ejecución al pasar por su declaración. C17 permite implementaciones sin VLA."
      },
      {
        "id": "lenguajes/c/arrays/inicializadores-designados",
        "label": "Inicializadores designados",
        "description": "Un inicializador de la forma [índice] = valor indica qué elemento se va a inicializar. C permite combinar posiciones explícitas y elementos en orden."
      }
    ]
  },
  {
    "key": "cadenas",
    "label": "Cadenas de caracteres",
    "children": [
      {
        "id": "lenguajes/c/cadenas/definicion",
        "label": "Definición",
        "description": "Una cadena C es una secuencia de caracteres seguida por un carácter nulo. Puede almacenarse en un array de `char`."
      },
      {
        "id": "lenguajes/c/cadenas/terminador-capacidad",
        "label": "Terminador \\0 y capacidad",
        "description": "La longitud de una cadena cuenta bytes hasta el primer carácter nulo. La capacidad es el total de bytes disponibles en el array."
      },
      {
        "id": "lenguajes/c/cadenas/literales-arrays",
        "label": "Literales y arrays de char",
        "description": "Un literal como \"luna\" tiene duración estática e incluye un terminador. Usarlo para inicializar un array `char` crea un objeto modificable con una copia de sus bytes."
      },
      {
        "id": "lenguajes/c/cadenas/strlen",
        "label": "strlen",
        "description": "`strlen` cuenta los bytes de una cadena hasta el primer terminador nulo. Devuelve `size_t`."
      },
      {
        "id": "lenguajes/c/cadenas/strcpy-strncpy",
        "label": "strcpy y strncpy",
        "description": "`strcpy` copia una cadena con su terminador. `strncpy` escribe la cantidad indicada y rellena con ceros si el origen es más corto."
      },
      {
        "id": "lenguajes/c/cadenas/strcat-strncat",
        "label": "strcat y strncat",
        "description": "`strcat` añade una cadena completa al final del destino. `strncat` limita cuántos bytes toma del origen y añade un terminador."
      },
      {
        "id": "lenguajes/c/cadenas/strcmp-strncmp",
        "label": "strcmp y strncmp",
        "description": "`strcmp` compara dos cadenas por sus bytes interpretados como `unsigned char`. `strncmp` compara como máximo la cantidad indicada."
      },
      {
        "id": "lenguajes/c/cadenas/strchr-strrchr",
        "label": "strchr y strrchr",
        "description": "`strchr` busca la primera aparición de un carácter en una cadena y `strrchr` la última. Si no lo encuentran devuelven `NULL`."
      },
      {
        "id": "lenguajes/c/cadenas/strstr",
        "label": "strstr",
        "description": "`strstr` busca la primera aparición de una subcadena dentro de otra. Devuelve una dirección en el texto original o `NULL`."
      },
      {
        "id": "lenguajes/c/cadenas/strtok",
        "label": "strtok",
        "description": "`strtok` divide una cadena modificable en tokens. Sustituye algunos delimitadores por caracteres nulos y guarda el estado para la siguiente llamada."
      },
      {
        "id": "lenguajes/c/cadenas/snprintf-sprintf",
        "label": "snprintf y sprintf",
        "description": "Las dos funciones escriben texto formateado en un buffer. `snprintf` recibe su capacidad y devuelve la longitud que habría escrito sin incluir el terminador."
      },
      {
        "id": "lenguajes/c/cadenas/memcpy",
        "label": "memcpy",
        "description": "`memcpy` copia una cantidad de bytes entre regiones que no se superponen. La cuenta describe bytes y puede incluir terminadores."
      },
      {
        "id": "lenguajes/c/cadenas/memmove",
        "label": "memmove",
        "description": "`memmove` copia bytes y permite que origen y destino se superpongan. Su resultado se comporta como si hubiera usado almacenamiento temporal."
      },
      {
        "id": "lenguajes/c/cadenas/memset",
        "label": "memset",
        "description": "`memset` escribe el mismo valor de byte en una región. Convierte ese valor a `unsigned char` antes de repetirlo."
      },
      {
        "id": "lenguajes/c/cadenas/memcmp",
        "label": "memcmp",
        "description": "`memcmp` compara los primeros n bytes de dos regiones como `unsigned char`. Los bytes nulos también cuentan en la comparación."
      },
      {
        "id": "lenguajes/c/cadenas/ctype",
        "label": "<ctype.h>",
        "description": "ctype.h declara funciones para clasificar y convertir caracteres según la configuración regional. Su argumento debe ser `EOF` o un valor representable como `unsigned char`."
      }
    ]
  },
  {
    "key": "entrada-estandar",
    "label": "Entrada y validación",
    "children": [
      {
        "id": "lenguajes/c/entrada-estandar/definicion",
        "label": "Definición",
        "description": "La entrada estándar es el flujo `stdin`. Un programa puede recibir texto de la terminal, un archivo redirigido o la salida de otro comando."
      },
      {
        "id": "lenguajes/c/entrada-estandar/stdin-eof",
        "label": "stdin y EOF",
        "description": "`stdin` es el flujo de entrada predefinido. Las lecturas como `getchar` devuelven `EOF` para indicar fin de archivo o fallo de lectura."
      },
      {
        "id": "lenguajes/c/entrada-estandar/scanf",
        "label": "scanf",
        "description": "`scanf` intenta leer de `stdin` los campos que describe un formato. Devuelve la cantidad de asignaciones hechas o `EOF` si falla la entrada antes de completar la primera conversión."
      },
      {
        "id": "lenguajes/c/entrada-estandar/getchar",
        "label": "getchar",
        "description": "`getchar` lee el siguiente carácter de `stdin`. Su retorno permite distinguir un valor de carácter de `EOF`."
      },
      {
        "id": "lenguajes/c/entrada-estandar/fgets",
        "label": "fgets",
        "description": "`fgets` lee hasta capacidad menos uno, un salto de línea o el fin de archivo. Si leyó correctamente, termina el buffer con un byte nulo."
      },
      {
        "id": "lenguajes/c/entrada-estandar/sscanf",
        "label": "sscanf",
        "description": "`sscanf` aplica un formato a una cadena que ya está en memoria. Devuelve el número de asignaciones efectivas."
      },
      {
        "id": "lenguajes/c/entrada-estandar/strtol-strtoul",
        "label": "strtol y strtoul",
        "description": "`strtol` convierte texto a long y `strtoul` a unsigned long. `endptr` localiza el primer carácter que quedó sin convertir."
      },
      {
        "id": "lenguajes/c/entrada-estandar/strtod",
        "label": "strtod",
        "description": "`strtod` convierte texto a `double` y devuelve en `endptr` la posición donde terminó. Según la entrada puede reconocer exponentes, infinito y NaN."
      },
      {
        "id": "lenguajes/c/entrada-estandar/atoi",
        "label": "atoi y limitaciones",
        "description": "`atoi` convierte una cadena a `int` sin ofrecer un puntero al final ni un mecanismo fiable para detectar errores."
      },
      {
        "id": "lenguajes/c/entrada-estandar/validacion",
        "label": "Validar rangos y errores de lectura",
        "description": "Validar una cantidad implica comprobar la lectura, la sintaxis consumida y el rango permitido por la aplicación."
      },
      {
        "id": "lenguajes/c/entrada-estandar/entrada-truncada",
        "label": "Entrada truncada y limpieza de línea",
        "description": "Cuando `fgets` llena el buffer sin guardar un salto, pueden quedar bytes de la misma línea en `stdin`. Leer el siguiente carácter distingue el salto pendiente, `EOF` y el inicio de un excedente."
      },
      {
        "id": "lenguajes/c/entrada-estandar/gets-historico",
        "label": "gets (histórico)",
        "description": "`gets` fue una función de versiones antiguas de C que leía una línea sin recibir la capacidad del buffer. C11 retiró esa función de la biblioteca estándar."
      }
    ]
  },
  {
    "key": "tipos-agregados",
    "label": "Tipos agregados",
    "children": [
      {
        "id": "lenguajes/c/tipos-agregados/definicion",
        "label": "Definición",
        "description": "Un tipo agregado reúne varios valores en un objeto. Las estructuras agrupan miembros con nombre y los arrays agrupan elementos del mismo tipo."
      },
      {
        "id": "lenguajes/c/tipos-agregados/struct",
        "label": "struct",
        "description": "Una declaración de `struct` define miembros con nombre y tipo. Cada objeto de ese tipo almacena sus propios miembros."
      },
      {
        "id": "lenguajes/c/tipos-agregados/acceso-miembros",
        "label": "Acceso . y ->",
        "description": "`.` accede a un miembro desde un objeto. `->` accede al mismo miembro desde un puntero válido a ese objeto."
      },
      {
        "id": "lenguajes/c/tipos-agregados/arrays-struct",
        "label": "Arrays de estructuras",
        "description": "Un array de estructuras contiene registros consecutivos del mismo tipo y permite recorrerlos por posición."
      },
      {
        "id": "lenguajes/c/tipos-agregados/struct-anidadas",
        "label": "Estructuras anidadas",
        "description": "Una estructura puede guardar otra estructura como miembro. El objeto interior forma parte del registro exterior."
      },
      {
        "id": "lenguajes/c/tipos-agregados/copia-struct",
        "label": "Copia y paso de estructuras",
        "description": "Asignar una estructura copia los valores de sus miembros, incluidos los elementos de un array miembro. Pasarla a una función por valor crea un parámetro independiente."
      },
      {
        "id": "lenguajes/c/tipos-agregados/enum",
        "label": "enum",
        "description": "Una enumeración da nombres a constantes enteras relacionadas. Se pueden asignar sus valores explícitamente."
      },
      {
        "id": "lenguajes/c/tipos-agregados/union",
        "label": "union",
        "description": "Los miembros de una unión comparten espacio. Una etiqueta separada permite saber qué miembro se escribió y debe consultarse."
      },
      {
        "id": "lenguajes/c/tipos-agregados/typedef",
        "label": "typedef",
        "description": "`typedef` declara otro nombre para un tipo existente. Permite usar ese nombre en declaraciones de variables y parámetros."
      },
      {
        "id": "lenguajes/c/tipos-agregados/campos-bits",
        "label": "Campos de bits",
        "description": "Un miembro con ancho en bits limita los valores que se pueden representar en él. El orden de los bits y su distribución en memoria dependen de la implementación."
      },
      {
        "id": "lenguajes/c/tipos-agregados/alineacion-padding",
        "label": "Alineación y padding",
        "description": "La alineación restringe las direcciones válidas de un objeto. Una estructura puede incluir bytes de relleno entre sus miembros y al final."
      },
      {
        "id": "lenguajes/c/tipos-agregados/offsetof-alignof",
        "label": "offsetof y _Alignof",
        "description": "`offsetof` de `<stddef.h>` mide el desplazamiento de un miembro en bytes. `_Alignof(T)` indica la alineación requerida por el tipo completo `T`."
      },
      {
        "id": "lenguajes/c/tipos-agregados/tipos-incompletos",
        "label": "Tipos incompletos y miembros flexibles",
        "description": "Una declaración adelantada permite usar un puntero a una estructura antes de conocer sus miembros. Un miembro de array flexible va al final de una estructura con otro miembro con nombre."
      }
    ]
  },
  {
    "key": "memoria-dinamica",
    "label": "Memoria dinámica",
    "children": [
      {
        "id": "lenguajes/c/memoria-dinamica/definicion",
        "label": "Definición",
        "description": "La memoria dinámica permite elegir en ejecución el espacio necesario para un objeto. La duración de ese espacio termina al liberarlo."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/almacenamiento",
        "label": "Almacenamiento automático, estático y asignado",
        "description": "La duración automática suele corresponder al bloque que declara una variable. La estática abarca todo el programa. La asignada empieza al reservar el objeto y termina al liberarlo."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/malloc",
        "label": "malloc",
        "description": "`malloc(bytes)` devuelve un puntero al espacio reservado o `NULL` si falla. El contenido inicial es indeterminado."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/calloc",
        "label": "calloc",
        "description": "`calloc(cantidad, tamaño)` reserva espacio para los elementos y establece todos sus bits a cero. El puntero nulo indica un fallo de la reserva."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/realloc",
        "label": "realloc",
        "description": "`realloc` cambia el tamaño del objeto reservado y puede moverlo. Si falla con un tamaño positivo, el bloque anterior sigue válido."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/free",
        "label": "free",
        "description": "`free` termina la vida de un bloque reservado al recibir el puntero original. Llamarla con `NULL` es válido."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/propiedad",
        "label": "Propiedad y responsabilidad de liberar",
        "description": "La propiedad es un contrato del programa que asigna a una parte del código la obligación de liberar un bloque. Un préstamo permite acceder al objeto mientras vive."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/fallo-reserva",
        "label": "Fallos de reserva y cálculo de tamaño",
        "description": "Multiplicar elementos por tamaño puede desbordar `size_t` antes de reservar. Un bloque demasiado pequeño deja el recorrido fuera de sus límites."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/arrays-dinamicos",
        "label": "Arrays y cadenas dinámicos",
        "description": "Un bloque puede alojar un array cuyo tamaño se decide durante la ejecución. Para copiar una cadena reserva también el byte nulo final."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/matrices-dinamicas",
        "label": "Matrices dinámicas",
        "description": "Un bloque contiguo puede representar filas y columnas con el índice `fila * columnas + columna`. Su capacidad total depende de ambos tamaños."
      },
      {
        "id": "lenguajes/c/memoria-dinamica/errores-memoria",
        "label": "Fugas, doble liberación y punteros colgantes",
        "description": "Una fuga deja memoria reservada sin posibilidad de liberarla. Una segunda liberación del mismo bloque o usarlo tras liberarlo produce comportamiento indefinido."
      }
    ]
  },
  {
    "key": "archivos",
    "label": "Archivos",
    "children": [
      {
        "id": "lenguajes/c/archivos/definicion",
        "label": "Definición",
        "description": "Un archivo permite guardar datos fuera de la memoria del programa. La biblioteca de C ofrece flujos para leerlos o escribirlos."
      },
      {
        "id": "lenguajes/c/archivos/file",
        "label": "FILE *",
        "description": "`FILE *` identifica un flujo administrado por `<stdio.h>` con su posición e indicadores de error y fin."
      },
      {
        "id": "lenguajes/c/archivos/fopen",
        "label": "fopen y modos",
        "description": "`fopen` devuelve el flujo abierto o `NULL`. `r` abre para lectura, `w` crea o trunca, `a` agrega, `+` habilita actualización y `b` pide modo binario."
      },
      {
        "id": "lenguajes/c/archivos/fclose",
        "label": "fclose",
        "description": "`fclose` vacía los datos pendientes de escritura y cierra el flujo. Devuelve cero si tiene éxito y `EOF` si detecta un error."
      },
      {
        "id": "lenguajes/c/archivos/fgetc-fputc",
        "label": "fgetc y fputc",
        "description": "`fgetc` entrega el siguiente carácter como `unsigned char` convertido a `int` o devuelve `EOF`. `fputc` escribe el carácter o devuelve `EOF` si falla."
      },
      {
        "id": "lenguajes/c/archivos/texto-lineas",
        "label": "fgets y fputs en archivos",
        "description": "`fgets` lee un fragmento terminado en nulo y puede incluir el salto de línea. `fputs` envía la cadena sin añadir un salto extra."
      },
      {
        "id": "lenguajes/c/archivos/archivo-formato",
        "label": "fprintf y fscanf",
        "description": "`fprintf` escribe texto con formato en un flujo. `fscanf` convierte datos del flujo y devuelve la cantidad de asignaciones realizadas o `EOF` ante un fallo de entrada temprano."
      },
      {
        "id": "lenguajes/c/archivos/fread-fwrite",
        "label": "fread y fwrite",
        "description": "`fread` y `fwrite` transfieren grupos de bytes y devuelven cuántos elementos completos procesaron."
      },
      {
        "id": "lenguajes/c/archivos/estado-flujo",
        "label": "feof, ferror, clearerr",
        "description": "`feof` y `ferror` consultan indicadores del flujo tras una operación. `clearerr` borra ambos indicadores."
      },
      {
        "id": "lenguajes/c/archivos/posicionamiento",
        "label": "fseek, ftell, rewind",
        "description": "`fseek` cambia la posición, `ftell` la consulta y `rewind` vuelve al inicio y borra el indicador de error."
      },
      {
        "id": "lenguajes/c/archivos/fflush",
        "label": "fflush",
        "description": "`fflush` entrega al entorno los datos pendientes de un flujo de salida. Su retorno permite detectar un error antes de cerrar."
      },
      {
        "id": "lenguajes/c/archivos/remove-rename",
        "label": "remove y rename",
        "description": "`remove` elimina un nombre de archivo y `rename` cambia el nombre. C17 deja detalles de archivos abiertos y destinos existentes a la implementación."
      },
      {
        "id": "lenguajes/c/archivos/serializacion",
        "label": "Texto, binario y serialización portable",
        "description": "Un formato portable define el orden de los bytes, el ancho de cada dato y cómo reconocer registros incompletos. El formato de texto define una codificación y delimitadores."
      }
    ]
  },
  {
    "key": "biblioteca-estandar",
    "label": "Biblioteca estándar",
    "children": [
      {
        "id": "lenguajes/c/biblioteca-estandar/definicion",
        "label": "Definición",
        "description": "La biblioteca estándar de C ofrece interfaces para entrada y salida, memoria, cadenas, matemáticas y otras operaciones comunes."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/math",
        "label": "<math.h> y sqrt, pow, floor, ceil",
        "description": "`<math.h>` declara funciones matemáticas. `sqrt` calcula la raíz, `pow` eleva a una potencia, `floor` redondea hacia abajo y `ceil` hacia arriba."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/valor-absoluto",
        "label": "abs, labs, fabs",
        "description": "`abs` y `labs` operan sobre `int` y `long` en `<stdlib.h>`. Para `double` usa `fabs` de `<math.h>`."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/rand-srand",
        "label": "rand y srand",
        "description": "`rand` devuelve un entero seudoaleatorio entre cero y `RAND_MAX`. Volver a inicializar `srand` con la misma semilla reproduce la secuencia de esa implementación."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/time",
        "label": "<time.h>",
        "description": "`<time.h>` incluye `time` para la hora de calendario, `difftime` para la diferencia en segundos y `clock` para el tiempo de procesador consumido."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/errno-perror",
        "label": "errno y perror",
        "description": "`errno` conserva un código de error para operaciones que documentan su uso. `perror` escribe en `stderr` una descripción dependiente del entorno."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/assert",
        "label": "assert",
        "description": "`assert` comprueba una condición durante el desarrollo. Si está activa y falla, escribe un diagnóstico y llama a `abort`."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/exit",
        "label": "exit, EXIT_SUCCESS, EXIT_FAILURE, atexit",
        "description": "`exit` termina normalmente el programa. `EXIT_SUCCESS` y `EXIT_FAILURE` comunican su estado al entorno y `atexit` registra funciones de finalización."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/qsort",
        "label": "qsort",
        "description": "`qsort` ordena un array en el lugar usando un comparador que devuelve un valor negativo, cero o positivo según el orden de dos elementos."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/bsearch",
        "label": "bsearch",
        "description": "`bsearch` busca una clave en un array ordenado. El comparador recibe primero la clave y después un elemento."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/stdarg",
        "label": "<stdarg.h> y funciones variádicas",
        "description": "`va_list` permite recorrer los argumentos variádicos con `va_start`, `va_arg` y `va_end`. El contrato de la función indica el número y tipo de argumentos."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/complex-tgmath",
        "label": "<complex.h> y <tgmath.h>",
        "description": "`<complex.h>` define interfaces para números complejos. Las macros de `<tgmath.h>` eligen una función matemática según el tipo de los argumentos."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/texto-localizacion",
        "label": "<locale.h>, <wchar.h>, <uchar.h>",
        "description": "`<locale.h>` selecciona convenciones de localización. `<wchar.h>` y `<uchar.h>` ofrecen conversiones multibyte y tipos adecuados para representar unidades de texto."
      },
      {
        "id": "lenguajes/c/biblioteca-estandar/indice-cabeceras",
        "label": "Índice de cabeceras",
        "description": "Consulta la cabecera según la operación. `<stdio.h>` agrupa flujos, `<stdlib.h>` utilidades y memoria, `<string.h>` cadenas y bytes, y `<math.h>` matemáticas."
      }
    ]
  },
  {
    "key": "preprocesador",
    "label": "Preprocesador",
    "children": [
      {
        "id": "lenguajes/c/preprocesador/definicion",
        "label": "Definición",
        "description": "El preprocesador transforma el texto fuente antes de que el compilador analice sus declaraciones y expresiones. Incluye cabeceras, expande macros y selecciona secciones según directivas."
      },
      {
        "id": "lenguajes/c/preprocesador/include",
        "label": "#include",
        "description": "La directiva incorpora el contenido de una cabecera a la unidad de traducción. Las formas con comillas y con ángulos usan reglas de búsqueda que dependen del compilador."
      },
      {
        "id": "lenguajes/c/preprocesador/define",
        "label": "#define",
        "description": "Un #define de objeto asocia un nombre con los tokens que lo sustituyen al preprocesar."
      },
      {
        "id": "lenguajes/c/preprocesador/macros-argumentos",
        "label": "Macros con argumentos",
        "description": "Una macro de función recibe argumentos en forma de tokens. Una expansión puede insertar un argumento varias veces."
      },
      {
        "id": "lenguajes/c/preprocesador/macros-variadicas",
        "label": "Macros variádicas",
        "description": "Una macro cuyo parámetro final se escribe con puntos suspensivos puede reenviar sus argumentos con __VA_ARGS__."
      },
      {
        "id": "lenguajes/c/preprocesador/stringify-concat",
        "label": "# y ##",
        "description": "Dentro de una macro de función, # convierte los tokens de un argumento en un literal de cadena y ## pega tokens para formar uno nuevo."
      },
      {
        "id": "lenguajes/c/preprocesador/undef",
        "label": "#undef",
        "description": "La directiva #undef borra la definición de una macro a partir del punto en que aparece."
      },
      {
        "id": "lenguajes/c/preprocesador/condicional",
        "label": "#if, #ifdef, #ifndef, #elif, #else, #endif",
        "description": "Estas directivas eligen qué partes del archivo llegan al compilador. #if evalúa una expresión entera del preprocesador y #ifdef comprueba si existe una macro."
      },
      {
        "id": "lenguajes/c/preprocesador/include-guards",
        "label": "Guardas de inclusión",
        "description": "Una guarda usa una macro para procesar el cuerpo de la cabecera una sola vez por unidad de traducción."
      },
      {
        "id": "lenguajes/c/preprocesador/macros-predefinidas",
        "label": "Macros predefinidas",
        "description": "El compilador define macros estándar para consultar datos como la edición del lenguaje, el archivo de origen o la línea actual."
      },
      {
        "id": "lenguajes/c/preprocesador/otras-directivas",
        "label": "#error, #line, #pragma",
        "description": "#error solicita un diagnóstico, #line reasigna la línea o el nombre de archivo que se informa y #pragma comunica directivas estándar o específicas de la implementación."
      }
    ]
  },
  {
    "key": "compilacion-proyectos",
    "label": "Compilación y proyectos",
    "children": [
      {
        "id": "lenguajes/c/compilacion-proyectos/definicion",
        "label": "Definición",
        "description": "Un proyecto C reúne fuentes, cabeceras y comandos de construcción. El compilador produce objetos y el enlazador reúne los objetos y las bibliotecas en el producto final."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/fases-traduccion",
        "label": "Fases de traducción",
        "description": "El estándar describe fases conceptuales de traducción. En GCC y Clang, el controlador permite conservar intermediarios del preprocesamiento, la generación de ensamblador y el ensamblado en un objeto."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/unidades-traduccion",
        "label": "Unidades de traducción",
        "description": "Una unidad de traducción comprende un archivo fuente después de procesar sus inclusiones y directivas."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/headers-fuentes",
        "label": "Archivos .h y .c",
        "description": "La cabecera .h publica declaraciones que necesitan otras unidades. El archivo .c contiene las definiciones que se compilan."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/compilacion-separada",
        "label": "Compilación separada y enlazado",
        "description": "Compilar por separado produce un objeto por fuente. El paso de enlace resuelve los símbolos que unas unidades usan y otras definen."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/bibliotecas-estaticas",
        "label": "Bibliotecas estáticas",
        "description": "Una biblioteca estática agrupa objetos en un archivo, normalmente con extensión .a. El enlazador selecciona los miembros necesarios al construir el ejecutable."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/bibliotecas-dinamicas",
        "label": "Bibliotecas dinámicas",
        "description": "Una biblioteca compartida conserva código en un archivo que el cargador dinámico localiza al iniciar el programa. El formato y las opciones dependen del sistema."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/make",
        "label": "Make y Makefile",
        "description": "Make calcula qué objetivos reconstruir a partir de sus dependencias y fechas de modificación. Un Makefile declara esas relaciones y los comandos."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/tipos-opacos",
        "label": "API pública y tipos opacos",
        "description": "Una API puede declarar un tipo de estructura incompleto en la cabecera y reservar sus miembros para la implementación."
      },
      {
        "id": "lenguajes/c/compilacion-proyectos/interop-cpp",
        "label": "Integración con C++",
        "description": "Una cabecera compartida puede aplicar extern \"C\" al compilarse como C++ para declarar funciones con enlace de lenguaje C."
      }
    ]
  },
  {
    "key": "depuracion",
    "label": "Errores y depuración",
    "children": [
      {
        "id": "lenguajes/c/depuracion/definicion",
        "label": "Definición",
        "description": "Depurar consiste en reproducir un problema, localizar la etapa que falla y comprobar la corrección con el mismo caso."
      },
      {
        "id": "lenguajes/c/depuracion/errores-compilacion",
        "label": "Errores de sintaxis y restricciones",
        "description": "El compilador diagnostica errores de sintaxis y violaciones de restricciones como usar un identificador sin declarar. El archivo y la línea orientan la revisión."
      },
      {
        "id": "lenguajes/c/depuracion/errores-enlace",
        "label": "Errores de enlace",
        "description": "El enlace puede fallar cuando una referencia externa carece de definición o cuando hay definiciones incompatibles con las reglas del enlazador."
      },
      {
        "id": "lenguajes/c/depuracion/advertencias",
        "label": "Advertencias",
        "description": "Las advertencias señalan construcciones que merecen revisión. Algunas permiten finalizar la compilación con éxito."
      },
      {
        "id": "lenguajes/c/depuracion/codigos-salida",
        "label": "Códigos de salida",
        "description": "El código de salida indica si un programa tuvo éxito. Una terminal POSIX permite consultarlo con $?. Las funciones de biblioteca pueden usar otras convenciones para indicar errores."
      },
      {
        "id": "lenguajes/c/depuracion/ub",
        "label": "Comportamiento indefinido",
        "description": "El estándar deja de imponer requisitos sobre una ejecución que incurre en comportamiento indefinido. El desbordamiento de un entero con signo es un caso."
      },
      {
        "id": "lenguajes/c/depuracion/comportamientos",
        "label": "Comportamiento no especificado y definido por implementación",
        "description": "El comportamiento no especificado admite varias opciones sin exigir que se documente cuál se toma. El comportamiento definido por implementación exige que la opción elegida se documente."
      },
      {
        "id": "lenguajes/c/depuracion/depuradores",
        "label": "GDB y LLDB",
        "description": "Un depurador permite detener el programa en un punto de ruptura, examinar variables y consultar la pila de llamadas."
      },
      {
        "id": "lenguajes/c/depuracion/sanitizers",
        "label": "AddressSanitizer y UndefinedBehaviorSanitizer",
        "description": "ASan instrumenta comprobaciones de errores de memoria como accesos fuera de los límites de una reserva. UBSan comprueba operaciones seleccionadas como el desbordamiento de enteros con signo."
      },
      {
        "id": "lenguajes/c/depuracion/pruebas-assert",
        "label": "Pruebas con assert",
        "description": "La macro assert de assert.h comprueba invariantes durante las pruebas y el desarrollo. Con NDEBUG definido, elimina la comprobación."
      },
      {
        "id": "lenguajes/c/depuracion/portabilidad-abi",
        "label": "Portabilidad y ABI",
        "description": "Una ABI fija convenciones binarias como la llamada a funciones, el tamaño y la alineación de tipos y la representación de ciertos datos en una plataforma."
      }
    ]
  },
  {
    "key": "algoritmos",
    "label": "Algoritmos",
    "children": [
      {
        "id": "lenguajes/c/algoritmos/definicion",
        "label": "Definición",
        "description": "Un algoritmo describe pasos finitos que transforman una entrada en un resultado. Su contrato especifica las entradas válidas, qué devuelve y si modifica datos."
      },
      {
        "id": "lenguajes/c/algoritmos/busqueda-lineal",
        "label": "Búsqueda lineal",
        "description": "La búsqueda lineal visita los elementos desde el principio hasta encontrar una coincidencia o agotar la entrada. Funciona con datos en cualquier orden."
      },
      {
        "id": "lenguajes/c/algoritmos/busqueda-binaria",
        "label": "Búsqueda binaria",
        "description": "La búsqueda binaria descarta aproximadamente la mitad del intervalo a cada paso. Requiere datos ordenados con el mismo criterio usado para comparar."
      },
      {
        "id": "lenguajes/c/algoritmos/seleccion",
        "label": "Ordenación por selección",
        "description": "La ordenación por selección busca el mínimo de lo que falta y lo intercambia con la primera posición pendiente."
      },
      {
        "id": "lenguajes/c/algoritmos/insercion",
        "label": "Ordenación por inserción",
        "description": "La ordenación por inserción mantiene ordenado un prefijo. Para añadir un elemento, desplaza los anteriores que sean estrictamente mayores."
      },
      {
        "id": "lenguajes/c/algoritmos/burbuja",
        "label": "Burbuja",
        "description": "La ordenación burbuja intercambia vecinos que están en orden inverso. Cada pasada deja el valor mayor restante al final del tramo recorrido."
      },
      {
        "id": "lenguajes/c/algoritmos/mergesort",
        "label": "Mergesort",
        "description": "Mergesort divide la entrada en mitades, ordena cada una y mezcla ambos resultados con un recorrido lineal."
      },
      {
        "id": "lenguajes/c/algoritmos/quicksort",
        "label": "Quicksort",
        "description": "Quicksort particiona el array respecto a un pivote. Esta variante agrupa menores, iguales y mayores, y solo vuelve a ordenar los tramos exteriores."
      },
      {
        "id": "lenguajes/c/algoritmos/complejidad",
        "label": "Complejidad y casos de prueba",
        "description": "La complejidad describe cómo crecen los recursos de un algoritmo con el tamaño de su entrada. Para comparar, fija qué operación cuentas y si analizas el mejor, el peor o el caso esperado."
      },
      {
        "id": "lenguajes/c/algoritmos/operaciones-matrices",
        "label": "Operaciones de matrices",
        "description": "Sumar matrices exige las mismas dimensiones. Para multiplicarlas, las columnas de la primera deben coincidir con las filas de la segunda."
      }
    ]
  },
  {
    "key": "estructuras-datos",
    "label": "Estructuras de datos",
    "children": [
      {
        "id": "lenguajes/c/estructuras-datos/definicion",
        "label": "Definición",
        "description": "Una estructura de datos organiza valores y define las operaciones válidas sobre ellos. En C, los arrays, las estructuras y los punteros permiten construir esas representaciones."
      },
      {
        "id": "lenguajes/c/estructuras-datos/vector-dinamico",
        "label": "Vector redimensionable",
        "description": "Un vector redimensionable guarda elementos contiguos, una longitud y una capacidad. Amplía la reserva cuando se llena."
      },
      {
        "id": "lenguajes/c/estructuras-datos/lista-simple",
        "label": "Lista simplemente enlazada",
        "description": "Cada nodo de una lista simplemente enlazada contiene un valor y la dirección del siguiente. La cabeza apunta al primer nodo o es NULL si la lista está vacía."
      },
      {
        "id": "lenguajes/c/estructuras-datos/lista-doble",
        "label": "Lista doblemente enlazada",
        "description": "Una lista doblemente enlazada asigna a cada nodo referencias al anterior y al siguiente. Puede recorrerse en ambos sentidos."
      },
      {
        "id": "lenguajes/c/estructuras-datos/pila",
        "label": "Pila",
        "description": "Una pila devuelve primero el elemento que se añadió más recientemente. Esta disciplina se llama LIFO."
      },
      {
        "id": "lenguajes/c/estructuras-datos/cola",
        "label": "Cola",
        "description": "Una cola devuelve primero el elemento que lleva más tiempo esperando. Esta disciplina se llama FIFO. Un buffer circular reaprovecha los huecos del inicio."
      },
      {
        "id": "lenguajes/c/estructuras-datos/arbol-binario",
        "label": "Árbol binario y recorridos",
        "description": "En un árbol binario, cada nodo tiene como máximo un hijo izquierdo y uno derecho. Los recorridos preorden, inorden y postorden difieren en cuándo visitan la raíz."
      },
      {
        "id": "lenguajes/c/estructuras-datos/arbol-busqueda",
        "label": "Árbol binario de búsqueda",
        "description": "Un árbol binario de búsqueda ordena las claves por subárbol. En esta versión, las menores van a la izquierda, las mayores a la derecha y cada clave se guarda una vez."
      },
      {
        "id": "lenguajes/c/estructuras-datos/tabla-hash",
        "label": "Tabla hash",
        "description": "Una tabla hash transforma una clave en una posición inicial. Dos claves pueden obtener la misma posición. El sondeo lineal avanza a la siguiente casilla para resolver esa colisión."
      },
      {
        "id": "lenguajes/c/estructuras-datos/conjuntos",
        "label": "Conjuntos y multiconjuntos",
        "description": "Un conjunto indica si un valor está presente. Un multiconjunto mantiene además cuántas veces aparece cada valor."
      },
      {
        "id": "lenguajes/c/estructuras-datos/mapas",
        "label": "Mapas y multimapas",
        "description": "Un mapa asocia cada clave con un valor. Un multimapa puede conservar varios valores para la misma clave."
      },
      {
        "id": "lenguajes/c/estructuras-datos/iteradores-acumuladores",
        "label": "Iteradores y acumuladores",
        "description": "Un iterador representa la posición del recorrido. Un acumulador conserva un resumen mientras llegan elementos, como el total o la cantidad visitada."
      },
      {
        "id": "lenguajes/c/estructuras-datos/agrupacion",
        "label": "Agrupación",
        "description": "Agrupar reúne elementos con una misma clave. Si solo se necesita un resumen por clave, se puede acumular directamente el conteo, la suma u otra medida."
      },
      {
        "id": "lenguajes/c/estructuras-datos/tipos-genericos",
        "label": "Tipos genéricos mediante void * y callbacks",
        "description": "Una función genérica de C puede recibir un bloque sin conocer el tipo de sus elementos. El llamador proporciona el tamaño de cada elemento y una función que sabe operar sobre el tipo real."
      }
    ]
  },
  {
    "key": "proyectos-practicos",
    "label": "Proyectos prácticos",
    "children": [
      {
        "id": "lenguajes/c/proyectos-practicos/definicion",
        "label": "Definición",
        "description": "Un proyecto combina varias tareas con contratos propios. Separar los datos, los cálculos y la salida permite comprobar cada parte sin depender del programa completo."
      },
      {
        "id": "lenguajes/c/proyectos-practicos/estadisticas-inventario",
        "label": "Estadísticas de inventario",
        "description": "Un resumen de inventario recorre las existencias y acumula unidades, valor y productos agotados."
      },
      {
        "id": "lenguajes/c/proyectos-practicos/inventario-persistente",
        "label": "Inventario persistente modular",
        "description": "Un proyecto modular combina una cabecera pública, una implementación, un programa principal y sus pruebas. Aquí la implementación carga un inventario, lo ordena por ID y guarda una copia validada."
      },
      {
        "id": "lenguajes/c/proyectos-practicos/frecuencias-palabras",
        "label": "Frecuencias de palabras",
        "description": "Un contador de frecuencias lee palabras, registra cuántas veces aparece cada una y ordena las claves al mostrar el resumen."
      }
    ]
  },
  {
    "key": "c-moderno",
    "label": "C moderno",
    "children": [
      {
        "id": "lenguajes/c/c-moderno/definicion",
        "label": "Definición",
        "description": "C99, C11, C17 y C23 son ediciones del mismo lenguaje. Cada edición define qué sintaxis y qué interfaces de biblioteca puede usar un programa conforme."
      },
      {
        "id": "lenguajes/c/c-moderno/c99",
        "label": "Cambios de C99",
        "description": "C99 incorporó, entre otros cambios, comentarios de línea, declaraciones dentro del bucle for, inicializadores designados y la cabecera stdint.h."
      },
      {
        "id": "lenguajes/c/c-moderno/generic",
        "label": "Selección genérica _Generic",
        "description": "La selección genérica de C11 elige una expresión según el tipo de la expresión de control. Se decide durante la compilación."
      },
      {
        "id": "lenguajes/c/c-moderno/static-assert",
        "label": "_Static_assert",
        "description": "La aserción estática de C11 exige que una expresión constante entera sea verdadera. Si es falsa, el compilador emite un diagnóstico."
      },
      {
        "id": "lenguajes/c/c-moderno/alignas",
        "label": "_Alignas y almacenamiento alineado",
        "description": "El especificador _Alignas de C11 solicita una alineación para un objeto o un miembro. _Alignof consulta la alineación de un tipo."
      },
      {
        "id": "lenguajes/c/c-moderno/c23-bool-nullptr",
        "label": "C23: bool, nullptr",
        "description": "C23 incorpora bool, true y false como palabras clave, y nullptr como constante de puntero nulo. En C99 a C17, stdbool.h proporciona los nombres booleanos como macros."
      },
      {
        "id": "lenguajes/c/c-moderno/c23-inferencia",
        "label": "C23: typeof, typeof_unqual, auto",
        "description": "C23 permite escribir el tipo de una expresión con typeof y obtenerlo sin sus calificadores de nivel superior con typeof_unqual. En una definición de objeto, auto puede inferir el tipo a partir del inicializador."
      },
      {
        "id": "lenguajes/c/c-moderno/c23-constantes",
        "label": "C23: constexpr y static_assert",
        "description": "C23 permite declarar ciertos objetos con constexpr y usar su valor en expresiones constantes. static_assert es la grafía sin guion bajo de la aserción estática."
      },
      {
        "id": "lenguajes/c/c-moderno/c23-literales",
        "label": "C23: literales binarios y separadores de dígitos",
        "description": "C23 admite el prefijo 0b o 0B para enteros binarios y el apóstrofo como separador entre dígitos. El separador no altera el valor del literal."
      },
      {
        "id": "lenguajes/c/c-moderno/c23-atributos-embed",
        "label": "C23: atributos y #embed",
        "description": "Los atributos estándar de C23 añaden información a declaraciones. La directiva #embed incorpora los bytes de un recurso durante el preprocesamiento."
      },
      {
        "id": "lenguajes/c/c-moderno/c23-biblioteca",
        "label": "C23: cambios en biblioteca",
        "description": "C23 añade cabeceras como stdbit.h para utilidades de bits. Un compilador capaz de leer C23 puede trabajar con una biblioteca estándar que todavía carezca de esa cabecera."
      },
      {
        "id": "lenguajes/c/c-moderno/version-deteccion",
        "label": "Compatibilidad y detección de versión",
        "description": "El preprocesador expone __STDC_VERSION__ cuando el modo de C declara una edición mediante esa macro. Sirve para seleccionar código según la edición solicitada."
      }
    ]
  },
  {
    "key": "concurrencia-plataformas",
    "label": "Concurrencia y plataformas",
    "children": [
      {
        "id": "lenguajes/c/concurrencia-plataformas/definicion",
        "label": "Definición",
        "description": "La concurrencia permite que varias tareas estén en curso a la vez. El paralelismo implica ejecutarlas de forma simultánea. Las APIs disponibles dependen de la plataforma y la biblioteca."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/atomicos",
        "label": "<stdatomic.h>",
        "description": "Los objetos atómicos de C11 admiten operaciones como cargar, almacenar o leer y modificar un valor en una sola operación atómica."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/threads",
        "label": "<threads.h>",
        "description": "La cabecera threads.h define interfaces de C11 para crear hilos, esperar su término y sincronizar trabajo. Su disponibilidad depende de la implementación."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/thread-local",
        "label": "Duración _Thread_local",
        "description": "Un objeto con duración de almacenamiento de hilo tiene una instancia distinta por hilo. Cada instancia tiene su propia inicialización y vida."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/senales-saltos",
        "label": "Señales y <setjmp.h>",
        "description": "Las señales notifican eventos al programa. setjmp y longjmp permiten volver a un punto guardado mientras la función que lo guarda siga activa."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/posix-sockets",
        "label": "POSIX y sockets",
        "description": "POSIX especifica interfaces de sistema como descriptores y sockets. socketpair puede crear dos extremos conectados para que un programa intercambie datos localmente."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/windows-consola",
        "label": "Windows y consola",
        "description": "Win32 representa la entrada y la salida estándar mediante handles. GetStdHandle consulta el handle que el proceso tiene asociado a la consola, a un archivo o a una tubería."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/bibliotecas-externas",
        "label": "curses, SDL y GLib",
        "description": "curses ofrece control de terminal, SDL ofrece ventanas, eventos y multimedia, y GLib ofrece utilidades y estructuras de datos. Cada biblioteca se instala y enlaza por separado."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/freestanding",
        "label": "Freestanding y embebidos",
        "description": "Un entorno freestanding puede ejecutar C sin ofrecer todas las funciones de una aplicación alojada. El arranque, la memoria y los periféricos dependen del destino."
      },
      {
        "id": "lenguajes/c/concurrencia-plataformas/webassembly",
        "label": "Interoperabilidad WebAssembly",
        "description": "Clang puede generar un módulo WebAssembly que exporta funciones de C. El entorno anfitrión instancia el módulo y llama a sus exportaciones."
      }
    ]
  }
];
