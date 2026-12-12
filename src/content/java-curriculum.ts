// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const javaCurriculum = [
  {
    "key": "introduccion",
    "label": "Introducción y entorno",
    "children": [
      {
        "id": "lenguajes/java/introduccion/definicion",
        "label": "Definición",
        "description": "Java es un lenguaje de propósito general con tipos estáticos. El JDK permite compilar el código y la máquina virtual ejecuta el bytecode resultante."
      },
      {
        "id": "lenguajes/java/introduccion/java-jvm-jdk-jre",
        "label": "Java, JVM, JDK y JRE",
        "description": "La JVM ejecuta bytecode. Un JRE reúne la máquina virtual y bibliotecas de ejecución. Un JDK incluye esas capacidades más herramientas de desarrollo como javac."
      },
      {
        "id": "lenguajes/java/introduccion/instalacion",
        "label": "Instalar y verificar JDK",
        "description": "El JDK instala java para iniciar la aplicación y javac para compilarla. La terminal los localiza mediante PATH."
      },
      {
        "id": "lenguajes/java/introduccion/main",
        "label": "Hola mundo y main",
        "description": "En el punto de entrada clásico, `public static void main(String[] args)` recibe los argumentos y comienza la ejecución."
      },
      {
        "id": "lenguajes/java/introduccion/compilar-ejecutar",
        "label": "Compilar con javac y ejecutar con java",
        "description": "javac transforma una unidad fuente en archivos de clase. java recibe el nombre de la clase que contiene el punto de entrada."
      },
      {
        "id": "lenguajes/java/introduccion/bytecode",
        "label": "Bytecode y archivos .class",
        "description": "Un archivo .class contiene bytecode y metadatos de una clase en el formato que lee la JVM."
      },
      {
        "id": "lenguajes/java/introduccion/archivo-fuente",
        "label": "Ejecutar archivo fuente",
        "description": "Desde Java 11, `java Main.java` permite iniciar un programa desde su archivo fuente. El lanzador lo compila en memoria antes de ejecutarlo."
      },
      {
        "id": "lenguajes/java/introduccion/jshell",
        "label": "JShell",
        "description": "JShell es la consola interactiva del JDK para evaluar expresiones y probar pequeños fragmentos a partir de Java 9."
      },
      {
        "id": "lenguajes/java/introduccion/ide-api",
        "label": "IDE y documentación de API",
        "description": "El IDE ayuda a editar, compilar y depurar. La documentación de la API describe los tipos, métodos, argumentos y resultados disponibles en la biblioteca."
      },
      {
        "id": "lenguajes/java/introduccion/versiones",
        "label": "Versiones y --release",
        "description": "`javac --release N` aplica las reglas del lenguaje, el formato de clase y la API pública de la versión Java N que admite ese compilador."
      }
    ]
  },
  {
    "key": "sintaxis",
    "label": "Sintaxis",
    "children": [
      {
        "id": "lenguajes/java/sintaxis/definicion",
        "label": "Definición",
        "description": "La sintaxis define cómo se escriben declaraciones, expresiones y sentencias que el compilador puede interpretar."
      },
      {
        "id": "lenguajes/java/sintaxis/archivo-java",
        "label": "Estructura de un archivo .java",
        "description": "Un archivo fuente puede tener declaración de paquete, imports y tipos de nivel superior. El nombre del archivo coincide con el tipo público que contiene."
      },
      {
        "id": "lenguajes/java/sintaxis/identificadores",
        "label": "Identificadores y palabras reservadas",
        "description": "Los identificadores nombran entidades como variables y clases. Java distingue mayúsculas y minúsculas y reserva palabras que forman su gramática."
      },
      {
        "id": "lenguajes/java/sintaxis/comentarios",
        "label": "Comentarios y Javadoc",
        "description": "Java tiene comentarios de línea y de bloque. Las herramientas de Javadoc procesan los comentarios de documentación que acompañan a declaraciones."
      },
      {
        "id": "lenguajes/java/sintaxis/sentencias",
        "label": "Sentencias, bloques y separadores",
        "description": "Una sentencia describe un paso. Un bloque delimitado por llaves agrupa declaraciones y sentencias y define un ámbito."
      },
      {
        "id": "lenguajes/java/sintaxis/convenciones",
        "label": "Convenciones de nombres",
        "description": "Los nombres de clases suelen usar UpperCamelCase. Variables y métodos usan lowerCamelCase y las constantes habituales se escriben en mayúsculas con guiones bajos."
      }
    ]
  },
  {
    "key": "tipos-variables",
    "label": "Tipos y variables",
    "children": [
      {
        "id": "lenguajes/java/tipos-variables/definicion",
        "label": "Definición",
        "description": "El tipo de una variable determina qué valores puede guardar y qué operaciones admite el compilador."
      },
      {
        "id": "lenguajes/java/tipos-variables/primitivos",
        "label": "Tipos primitivos",
        "description": "Los ocho tipos primitivos son byte, short, int, long, float, double, char y boolean. Los enteros con signo tienen rangos fijos."
      },
      {
        "id": "lenguajes/java/tipos-variables/literales",
        "label": "Literales numéricos",
        "description": "Los literales representan valores escritos en el código. Java ofrece bases decimal, binaria, octal y hexadecimal para enteros."
      },
      {
        "id": "lenguajes/java/tipos-variables/boolean-char",
        "label": "boolean y char",
        "description": "boolean tiene los valores true y false. char almacena una unidad de código UTF-16 entre 0 y 65535."
      },
      {
        "id": "lenguajes/java/tipos-variables/referencias-null",
        "label": "Tipos de referencia y null",
        "description": "Una referencia puede apuntar a un objeto o contener null. Invocar un método de instancia mediante una referencia nula provoca NullPointerException."
      },
      {
        "id": "lenguajes/java/tipos-variables/declaracion",
        "label": "Declaración, inicialización y asignación",
        "description": "Declarar una variable le da nombre y tipo. Inicializarla le da su primer valor al declarar. Una asignación posterior guarda otro valor."
      },
      {
        "id": "lenguajes/java/tipos-variables/ambito",
        "label": "Ámbito y duración",
        "description": "El ámbito de una variable es la región donde se puede usar su nombre. Una variable local se crea al ejecutar su declaración."
      },
      {
        "id": "lenguajes/java/tipos-variables/final",
        "label": "final y constantes",
        "description": "Una variable final se asigna una sola vez. Si guarda una referencia, el objeto referenciado todavía puede admitir cambios."
      },
      {
        "id": "lenguajes/java/tipos-variables/var",
        "label": "Inferencia local var",
        "description": "Desde Java 10, var permite al compilador inferir el tipo de una variable local a partir de su inicializador."
      },
      {
        "id": "lenguajes/java/tipos-variables/conversiones",
        "label": "Conversiones widening y narrowing",
        "description": "Una conversión widening amplía el tipo sin exigir cast en casos como int a long. Una narrowing reduce el rango o cambia la representación y suele exigir cast."
      },
      {
        "id": "lenguajes/java/tipos-variables/wrappers",
        "label": "Wrappers y autoboxing",
        "description": "Las clases wrapper, como Integer y Double, representan valores primitivos como objetos. Boxing y unboxing convierten entre ambos tipos."
      },
      {
        "id": "lenguajes/java/tipos-variables/inicializacion",
        "label": "Valores por defecto y asignación definida",
        "description": "Los campos y los elementos de arrays reciben un valor por defecto. El compilador exige asignación definida antes de leer una variable local."
      }
    ]
  },
  {
    "key": "operadores",
    "label": "Operadores",
    "children": [
      {
        "id": "lenguajes/java/operadores/definicion",
        "label": "Definición",
        "description": "Un operador combina o transforma operandos. El tipo de los operandos y la precedencia determinan cómo se calcula la expresión."
      },
      {
        "id": "lenguajes/java/operadores/aritmeticos",
        "label": "Aritméticos y división entera",
        "description": "Los operadores aritméticos incluyen +, -, *, / y %. Con operandos enteros, el cociente se trunca hacia cero."
      },
      {
        "id": "lenguajes/java/operadores/asignacion",
        "label": "Asignación y asignación compuesta",
        "description": "El operador = guarda el valor de la derecha. Una asignación compuesta, como +=, aplica la operación y convierte el resultado al tipo de la variable."
      },
      {
        "id": "lenguajes/java/operadores/incremento-decremento",
        "label": "Incremento y decremento",
        "description": "++ y -- actualizan una variable en una unidad. La forma prefija produce el valor nuevo y la posfija produce el valor anterior."
      },
      {
        "id": "lenguajes/java/operadores/relacionales",
        "label": "Relacionales",
        "description": "<, <=, > y >= comparan magnitudes numéricas y producen un boolean."
      },
      {
        "id": "lenguajes/java/operadores/igualdad",
        "label": "Igualdad == y !=",
        "description": "Los operadores == y != comprueban igualdad o desigualdad. Entre referencias, comparan identidad y admiten la comparación con null."
      },
      {
        "id": "lenguajes/java/operadores/logicos",
        "label": "Lógicos y cortocircuito",
        "description": "&& y || evalúan de izquierda a derecha. Si el primer boolean determina el resultado, omiten el operando derecho. ! invierte un boolean."
      },
      {
        "id": "lenguajes/java/operadores/bits",
        "label": "Bit a bit y desplazamientos",
        "description": "Con enteros, &, |, ^ y ~ operan sobre bits. << desplaza a la izquierda, >> conserva el signo y >>> rellena con ceros por la izquierda."
      },
      {
        "id": "lenguajes/java/operadores/ternario",
        "label": "Operador ternario ?:",
        "description": "El operador condicional ?: produce un valor. Evalúa la condición y después una sola de las dos expresiones alternativas."
      },
      {
        "id": "lenguajes/java/operadores/precedencia",
        "label": "Precedencia y orden de evaluación",
        "description": "La precedencia y la asociatividad determinan cómo se agrupa una expresión. Java evalúa los operandos de cada operación de izquierda a derecha."
      },
      {
        "id": "lenguajes/java/operadores/overflow-precision",
        "label": "Overflow y precisión",
        "description": "Si una suma int supera el rango, el resultado conserva los 32 bits bajos. double almacena aproximaciones binarias y algunas fracciones decimales pierden exactitud."
      }
    ]
  },
  {
    "key": "consola",
    "label": "Entrada y salida de consola",
    "children": [
      {
        "id": "lenguajes/java/consola/definicion",
        "label": "Definición",
        "description": "Los procesos Java tienen entrada estándar, salida estándar y salida de errores. System expone los tres canales mediante in, out y err."
      },
      {
        "id": "lenguajes/java/consola/print-println",
        "label": "System.out.print y println",
        "description": "print escribe sin terminar la línea. println escribe el valor seguido del separador de línea del sistema."
      },
      {
        "id": "lenguajes/java/consola/printf",
        "label": "printf y formato",
        "description": "printf combina valores con especificadores de formato. Por ejemplo, %d formatea enteros, %.2f fija dos decimales y %n inserta un salto de línea."
      },
      {
        "id": "lenguajes/java/consola/stderr",
        "label": "System.err",
        "description": "System.err escribe en el canal de errores, separado de la salida estándar."
      },
      {
        "id": "lenguajes/java/consola/scanner",
        "label": "Scanner y entrada de datos",
        "description": "Scanner lee tokens con métodos como nextInt. nextLine devuelve lo que queda de la línea y consume su separador."
      },
      {
        "id": "lenguajes/java/consola/parseo",
        "label": "Parseo y validación de entradas",
        "description": "Integer.parseInt convierte texto a int. Devuelve el número o lanza NumberFormatException si el texto o el rango son inválidos."
      },
      {
        "id": "lenguajes/java/consola/argumentos",
        "label": "Argumentos String[] args",
        "description": "El lanzador entrega a main los valores posteriores al nombre de la clase como elementos de String[] args."
      }
    ]
  },
  {
    "key": "condicionales",
    "label": "Condicionales",
    "children": [
      {
        "id": "lenguajes/java/condicionales/definicion",
        "label": "Definición",
        "description": "Una condición booleana selecciona qué acciones ejecutar. if usa una expresión booleana y switch selecciona casos de un valor."
      },
      {
        "id": "lenguajes/java/condicionales/if",
        "label": "if",
        "description": "if ejecuta su sentencia o bloque cuando la condición booleana se cumple."
      },
      {
        "id": "lenguajes/java/condicionales/else-if",
        "label": "else y else if",
        "description": "else agrega una alternativa a if. Una cadena else if comprueba las condiciones en orden hasta encontrar la primera verdadera."
      },
      {
        "id": "lenguajes/java/condicionales/anidadas",
        "label": "Condiciones anidadas",
        "description": "Una condición anidada se evalúa dentro de la rama de otra condición. Sirve cuando la segunda decisión depende de la primera."
      },
      {
        "id": "lenguajes/java/condicionales/switch",
        "label": "switch statement y fall-through",
        "description": "switch elige el punto de entrada según el selector. Con etiquetas case seguidas de dos puntos, el flujo puede continuar por el caso siguiente hasta salir del switch."
      },
      {
        "id": "lenguajes/java/condicionales/switch-expression",
        "label": "Switch expression y yield",
        "description": "Una expresión switch devuelve un valor y cubre todas las entradas posibles. Un caso con flecha puede devolver una expresión o ejecutar un bloque que entrega un valor mediante yield."
      },
      {
        "id": "lenguajes/java/condicionales/ejercicio-clasificacion",
        "label": "Ejercicio de clasificación",
        "description": "Para clasificar valores, define primero los casos inválidos, los intervalos y qué sucede en sus fronteras."
      }
    ]
  },
  {
    "key": "bucles",
    "label": "Bucles",
    "children": [
      {
        "id": "lenguajes/java/bucles/definicion",
        "label": "Definición",
        "description": "Un bucle repite un bloque mientras una condición se cumple o quedan elementos por recorrer."
      },
      {
        "id": "lenguajes/java/bucles/while",
        "label": "while",
        "description": "while comprueba la condición antes de ejecutar el bloque. Si la condición comienza en false, el bloque se omite."
      },
      {
        "id": "lenguajes/java/bucles/do-while",
        "label": "do while",
        "description": "do while ejecuta primero el cuerpo y comprueba la condición después. Por eso el cuerpo se ejecuta al menos una vez."
      },
      {
        "id": "lenguajes/java/bucles/for",
        "label": "for",
        "description": "El for clásico agrupa inicialización, condición y actualización. La inicialización ocurre una vez y la actualización al final de cada vuelta que sigue el flujo normal."
      },
      {
        "id": "lenguajes/java/bucles/break-continue",
        "label": "break y continue",
        "description": "break termina el bucle. continue interrumpe la vuelta actual y pasa a la siguiente comprobación, con la actualización correspondiente en un for."
      },
      {
        "id": "lenguajes/java/bucles/etiquetas",
        "label": "Etiquetas",
        "description": "Una etiqueta da nombre a una sentencia. En un bucle anidado, break seguido de la etiqueta sale de la sentencia nombrada."
      },
      {
        "id": "lenguajes/java/bucles/anidados",
        "label": "Bucles anidados",
        "description": "Un bucle anidado ejecuta su recorrido interno para cada vuelta del externo."
      },
      {
        "id": "lenguajes/java/bucles/acumuladores",
        "label": "Acumuladores y contadores",
        "description": "Un contador registra cuántas veces ocurre algo. Un acumulador combina los valores recorridos, por ejemplo con una suma."
      },
      {
        "id": "lenguajes/java/bucles/ejercicio-busqueda",
        "label": "Ejercicio de búsqueda",
        "description": "Una búsqueda lineal inspecciona valores en orden y puede detenerse en la primera coincidencia."
      }
    ]
  },
  {
    "key": "arrays",
    "label": "Arrays",
    "children": [
      {
        "id": "lenguajes/java/arrays/definicion",
        "label": "Definición",
        "description": "Un array es un objeto con una longitud fija y elementos del mismo tipo declarado. Cada elemento se accede por un índice entero."
      },
      {
        "id": "lenguajes/java/arrays/creacion",
        "label": "Declaración y creación",
        "description": "La expresión new crea un array de la longitud indicada. Una lista de inicializadores permite asignar los elementos al crearlo."
      },
      {
        "id": "lenguajes/java/arrays/indices",
        "label": "Índices y length",
        "description": "Los índices válidos de un array no vacío van desde cero hasta length - 1. length es un campo del array."
      },
      {
        "id": "lenguajes/java/arrays/for-each",
        "label": "Enhanced for",
        "description": "El for mejorado recorre valores de un array o de un Iterable. En un array sigue el orden de los índices."
      },
      {
        "id": "lenguajes/java/arrays/multidimensionales",
        "label": "Arrays multidimensionales e irregulares",
        "description": "Un array multidimensional contiene referencias a otros arrays. Las filas pueden tener diferentes longitudes y una fila puede ser null."
      },
      {
        "id": "lenguajes/java/arrays/copia",
        "label": "Copia y aliasing",
        "description": "Asignar una variable de array a otra copia la referencia y ambas señalan el mismo array. Arrays.copyOf crea un array nuevo."
      },
      {
        "id": "lenguajes/java/arrays/orden-busqueda",
        "label": "Arrays.sort y binarySearch",
        "description": "Arrays.sort ordena el array. Arrays.binarySearch busca en el orden requerido y devuelve un índice o codifica el punto de inserción."
      },
      {
        "id": "lenguajes/java/arrays/utilidades",
        "label": "Arrays.equals y toString",
        "description": "Arrays.equals compara los elementos de dos arrays. Arrays.toString devuelve su representación de una dimensión."
      },
      {
        "id": "lenguajes/java/arrays/limites",
        "label": "ArrayIndexOutOfBoundsException",
        "description": "Leer o escribir un elemento con índice negativo o mayor o igual que length lanza ArrayIndexOutOfBoundsException al ejecutar."
      },
      {
        "id": "lenguajes/java/arrays/ejercicio-matriz",
        "label": "Ejercicio de matriz",
        "description": "Un subtotal por fila se obtiene recorriendo los elementos de cada fila por separado."
      }
    ]
  },
  {
    "key": "metodos",
    "label": "Métodos",
    "children": [
      {
        "id": "lenguajes/java/metodos/definicion",
        "label": "Definición",
        "description": "Un método agrupa un comportamiento bajo un nombre e indica qué parámetros recibe y si devuelve un valor."
      },
      {
        "id": "lenguajes/java/metodos/declaracion",
        "label": "Declaración e invocación",
        "description": "La declaración de un método indica su nombre, parámetros, tipo de retorno y cuerpo. La invocación llama al método con argumentos compatibles."
      },
      {
        "id": "lenguajes/java/metodos/parametros",
        "label": "Parámetros y argumentos",
        "description": "Un parámetro es la variable declarada por el método. Un argumento es la expresión que se evalúa en una invocación y cuyo valor recibe ese parámetro."
      },
      {
        "id": "lenguajes/java/metodos/return",
        "label": "return y void",
        "description": "return sale de un método. En un método con resultado entrega un valor compatible y en un método void puede aparecer sin expresión."
      },
      {
        "id": "lenguajes/java/metodos/static",
        "label": "Métodos static",
        "description": "Un método static pertenece a la clase. Puede invocarse mediante el nombre de la clase y se ejecuta sin un receptor de instancia."
      },
      {
        "id": "lenguajes/java/metodos/paso-por-valor",
        "label": "Paso por valor",
        "description": "Java pasa argumentos por valor. Al pasar una referencia, el parámetro recibe una copia que apunta al mismo objeto."
      },
      {
        "id": "lenguajes/java/metodos/sobrecarga",
        "label": "Sobrecarga",
        "description": "La sobrecarga permite declarar métodos con el mismo nombre y listas de parámetros diferentes. El compilador elige la firma aplicable con los tipos de compilación."
      },
      {
        "id": "lenguajes/java/metodos/varargs",
        "label": "Varargs",
        "description": "Un último parámetro declarado con ... permite pasar cero o más valores compatibles. El método recibe estos valores en un array."
      },
      {
        "id": "lenguajes/java/metodos/recursividad",
        "label": "Recursividad",
        "description": "Un método recursivo se llama a sí mismo con un problema más pequeño. Un caso base devuelve el resultado sin otra llamada."
      },
      {
        "id": "lenguajes/java/metodos/modularidad",
        "label": "Descomposición modular",
        "description": "La descomposición modular divide el programa en tareas con nombres e interfaces que permiten leerlas y probarlas por separado."
      }
    ]
  },
  {
    "key": "cadenas",
    "label": "Cadenas de texto",
    "children": [
      {
        "id": "lenguajes/java/cadenas/definicion",
        "label": "Definición",
        "description": "Una cadena es un objeto `String` que representa texto. Una vez creado el objeto, su contenido permanece igual."
      },
      {
        "id": "lenguajes/java/cadenas/string",
        "label": "String e inmutabilidad",
        "description": "Una vez creada, una instancia de String conserva su contenido. Las operaciones que producen texto devuelven un valor que puedes asignar a una variable."
      },
      {
        "id": "lenguajes/java/cadenas/concatenacion",
        "label": "Concatenación",
        "description": "Cuando uno de los operandos de + es String, Java convierte el otro a texto y concatena. La agrupación de + es de izquierda a derecha."
      },
      {
        "id": "lenguajes/java/cadenas/longitud-caracteres",
        "label": "length, charAt y codePoints",
        "description": "length y charAt cuentan o acceden a unidades UTF-16. codePoints recorre valores de código Unicode y combina los pares sustitutos válidos."
      },
      {
        "id": "lenguajes/java/cadenas/equals",
        "label": "equals y equalsIgnoreCase",
        "description": "`String.equals(Object)` compara el contenido. `equalsIgnoreCase(String)` compara las cadenas sin distinguir mayúsculas y minúsculas según las reglas del método."
      },
      {
        "id": "lenguajes/java/cadenas/compare-to",
        "label": "compareTo",
        "description": "String.compareTo compara cadenas en orden lexicográfico según sus unidades UTF-16. Devuelve un número negativo, cero o uno positivo."
      },
      {
        "id": "lenguajes/java/cadenas/substring",
        "label": "substring",
        "description": "substring obtiene una parte de la cadena. Incluye el índice inicial y excluye el final."
      },
      {
        "id": "lenguajes/java/cadenas/busqueda",
        "label": "indexOf y contains",
        "description": "indexOf encuentra la primera posición y devuelve -1 si el texto está ausente. contains indica si existe sin devolver la posición."
      },
      {
        "id": "lenguajes/java/cadenas/prefijo-sufijo",
        "label": "startsWith y endsWith",
        "description": "startsWith comprueba el texto inicial y endsWith comprueba el texto final. Las dos comparaciones distinguen mayúsculas y minúsculas."
      },
      {
        "id": "lenguajes/java/cadenas/reemplazo",
        "label": "replace y replaceAll",
        "description": "replace interpreta el texto buscado literalmente. replaceAll interpreta el primer argumento como una expresión regular y reconoce referencias a grupos en el reemplazo."
      },
      {
        "id": "lenguajes/java/cadenas/espacios",
        "label": "strip, trim y isBlank",
        "description": "trim quita unidades de código menores o iguales que U+0020 en los bordes. Desde Java 11, strip e isBlank usan la noción de espacio de Character.isWhitespace."
      },
      {
        "id": "lenguajes/java/cadenas/split-join",
        "label": "split y join",
        "description": "split separa una cadena usando una expresión regular. String.join une valores con un separador literal."
      },
      {
        "id": "lenguajes/java/cadenas/string-builder",
        "label": "StringBuilder",
        "description": "StringBuilder acumula texto mutable. append agrega contenido y toString crea un String con el contenido actual."
      },
      {
        "id": "lenguajes/java/cadenas/text-blocks",
        "label": "Text blocks",
        "description": "Un bloque de texto, disponible desde Java 15, escribe una cadena en varias líneas. El compilador quita la indentación incidental."
      },
      {
        "id": "lenguajes/java/cadenas/regex",
        "label": "Pattern y Matcher",
        "description": "Pattern compila una expresión regular. Un Matcher permite recorrer las coincidencias de un texto y extraer grupos."
      }
    ]
  }
];
