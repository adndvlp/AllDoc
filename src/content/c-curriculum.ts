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
    "key": "punteros",
    "label": "Punteros",
    "children": [
      {
        "id": "lenguajes/c/punteros/definicion",
        "label": "Definición",
        "description": "Un puntero tiene un tipo que indica qué clase de objeto o función puede designar. Un puntero nulo no designa ninguno."
      },
      {
        "id": "lenguajes/c/punteros/indireccion",
        "label": "Indirección *",
        "description": "El operador unario `*` accede al objeto designado por un puntero válido. En una declaración como `int *p`, el asterisco indica que `p` es un puntero a `int`."
      }
    ]
  }
];
