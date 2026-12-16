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
  },
  {
    "key": "clases-objetos",
    "label": "Clases y objetos",
    "children": [
      {
        "id": "lenguajes/java/clases-objetos/definicion",
        "label": "Definición",
        "description": "Una clase declara los campos y comportamientos de un tipo. Una instancia reúne valores concretos de esos campos."
      },
      {
        "id": "lenguajes/java/clases-objetos/class-new",
        "label": "class y new",
        "description": "class declara un tipo de referencia. Una expresión new crea una instancia e invoca el constructor seleccionado."
      },
      {
        "id": "lenguajes/java/clases-objetos/miembros-instancia",
        "label": "Campos y métodos de instancia",
        "description": "Cada instancia tiene sus propios campos de instancia. Al invocar un método de instancia, el receptor determina qué estado está disponible mediante this."
      },
      {
        "id": "lenguajes/java/clases-objetos/constructores",
        "label": "Constructores y sobrecarga",
        "description": "Un constructor inicializa una instancia. Usa el nombre de la clase y carece de tipo de retorno. Puedes declarar varias firmas para crearlo con distintos argumentos."
      },
      {
        "id": "lenguajes/java/clases-objetos/this",
        "label": "this y this()",
        "description": "this designa el objeto actual. Una invocación this(…) delega en otro constructor de la misma clase."
      },
      {
        "id": "lenguajes/java/clases-objetos/encapsulacion",
        "label": "Encapsulación y validación",
        "description": "La encapsulación guarda las decisiones internas de una clase detrás de un conjunto de operaciones. La validación mantiene sus invariantes al construir o actualizar un objeto."
      },
      {
        "id": "lenguajes/java/clases-objetos/acceso",
        "label": "public, private, protected y package access",
        "description": "Los modificadores limitan el acceso a miembros. public permite acceso donde el tipo esté accesible, private lo limita al tipo superior que los contiene y omitir el modificador da acceso de paquete."
      },
      {
        "id": "lenguajes/java/clases-objetos/miembros-static-final",
        "label": "Miembros static y final",
        "description": "Un campo static pertenece a la clase. Un campo final recibe un valor una vez. Una constante de compilación usa un tipo primitivo o String y una expresión constante."
      },
      {
        "id": "lenguajes/java/clases-objetos/inicializacion",
        "label": "Inicialización de clases e instancias",
        "description": "La inicialización estática de una clase ejecuta sus inicializadores estáticos una vez por clase cargada. Al crear una instancia se ejecutan sus inicializadores de instancia y el constructor según el orden de construcción."
      },
      {
        "id": "lenguajes/java/clases-objetos/composicion",
        "label": "Composición y delegación",
        "description": "La composición incorpora un colaborador como campo. La delegación encomienda parte de una operación a ese objeto."
      },
      {
        "id": "lenguajes/java/clases-objetos/clases-anidadas",
        "label": "Clases anidadas, internas, locales y anónimas",
        "description": "Una clase anidada está declarada dentro de otra. Una clase miembro static carece de una instancia exterior implícita. Una clase interna miembro puede usar su objeto exterior."
      },
      {
        "id": "lenguajes/java/clases-objetos/enum",
        "label": "enum",
        "description": "Un enum declara un conjunto cerrado de instancias con nombre. Cada constante puede llevar datos y el tipo puede declarar métodos."
      },
      {
        "id": "lenguajes/java/clases-objetos/record",
        "label": "record",
        "description": "Un record declara componentes y obtiene un constructor canónico, accesores, equals, hashCode y toString. Un constructor compacto puede validar o normalizar los parámetros."
      },
      {
        "id": "lenguajes/java/clases-objetos/inmutabilidad",
        "label": "Inmutabilidad y copia defensiva",
        "description": "Un objeto inmutable conserva su estado después de construirse. Una copia defensiva evita que referencias externas modifiquen su estado interno."
      }
    ]
  },
  {
    "key": "herencia-interfaces",
    "label": "Herencia e interfaces",
    "children": [
      {
        "id": "lenguajes/java/herencia-interfaces/definicion",
        "label": "Definición",
        "description": "La herencia establece una relación entre una clase y su superclase. Una interfaz permite que tipos distintos compartan un contrato."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/extends-super",
        "label": "extends y super",
        "description": "extends declara la superclase directa. super(…) invoca un constructor de esa clase y super.metodo(…) permite usar una implementación heredada."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/override",
        "label": "Override y despacho dinámico",
        "description": "La sobrescritura reemplaza un método de instancia heredable. El despacho dinámico usa la clase del receptor para seleccionar la implementación de la firma elegida."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/abstract",
        "label": "Clases abstractas",
        "description": "Una clase abstracta puede compartir campos, constructores y métodos implementados. Un método abstracto declara una operación que debe completar una subclase concreta."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/final",
        "label": "Clases y métodos final",
        "description": "Una clase final impide subclases. Un método final impide que una subclase sobrescriba esa implementación de instancia."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/interfaces",
        "label": "interface e implements",
        "description": "Una interfaz define un tipo que una clase puede implementar. Una clase puede implementar varias interfaces y debe proporcionar los métodos abstractos exigidos si es concreta."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/metodos-interface",
        "label": "default, static y private en interfaces",
        "description": "Una interfaz puede ofrecer métodos default de instancia, métodos static propios y métodos private auxiliares desde Java 9."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/polimorfismo",
        "label": "Polimorfismo y sustitución",
        "description": "Una variable de tipo interfaz o superclase puede referirse a objetos de distintas clases compatibles. Las llamadas de instancia usan la implementación de cada objeto."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/cast-instanceof",
        "label": "Upcast, downcast e instanceof",
        "description": "Un upcast cambia la vista a un supertipo. Un downcast exige que el objeto sea compatible con el tipo más específico, o lanza ClassCastException."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/sealed",
        "label": "Sealed classes e interfaces",
        "description": "Un tipo sealed limita sus subtipos directos a los declarados o inferidos como permitidos. Una subclase permitida declara si es final, sealed o non-sealed."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/record-patterns",
        "label": "Record patterns",
        "description": "Un patrón de record comprueba el tipo y descompone sus componentes. Los patrones pueden anidarse cuando un componente es otro record."
      },
      {
        "id": "lenguajes/java/herencia-interfaces/switch-patterns",
        "label": "Pattern matching para switch",
        "description": "Desde Java 21 un switch puede seleccionar casos mediante patrones de tipo, patrones de record o condiciones when. Una expresión switch debe cubrir todas las alternativas."
      }
    ]
  },
  {
    "key": "igualdad-orden",
    "label": "Igualdad, identidad y orden",
    "children": [
      {
        "id": "lenguajes/java/igualdad-orden/definicion",
        "label": "Definición",
        "description": "La identidad distingue objetos. La igualdad lógica compara los valores que define un tipo. Un orden permite situar esos valores antes, después o en empate."
      },
      {
        "id": "lenguajes/java/igualdad-orden/object",
        "label": "Object y métodos heredados",
        "description": "Object es la raíz de las clases Java. Sus métodos incluyen getClass, equals, hashCode y toString."
      },
      {
        "id": "lenguajes/java/igualdad-orden/identidad",
        "label": "Identidad frente a igualdad lógica",
        "description": "Entre referencias, == comprueba si ambas apuntan al mismo objeto o son null. equals aplica la igualdad definida por el tipo del receptor."
      },
      {
        "id": "lenguajes/java/igualdad-orden/equals-hashcode",
        "label": "equals y hashCode",
        "description": "equals establece una relación reflexiva, simétrica, transitiva y consistente para valores comparables. Si dos objetos son iguales según equals, deben tener el mismo hashCode."
      },
      {
        "id": "lenguajes/java/igualdad-orden/to-string",
        "label": "toString",
        "description": "toString devuelve una representación textual del objeto. Conviene que identifique sus valores útiles para leer registros o depurar."
      },
      {
        "id": "lenguajes/java/igualdad-orden/comparable",
        "label": "Comparable y compareTo",
        "description": "Comparable<T> define el orden natural de un tipo. compareTo devuelve un entero negativo, cero o positivo según el orden relativo."
      },
      {
        "id": "lenguajes/java/igualdad-orden/comparator",
        "label": "Comparator",
        "description": "Comparator define un criterio de comparación externo al tipo. Puedes combinar criterios y elegir un orden ascendente o descendente."
      },
      {
        "id": "lenguajes/java/igualdad-orden/ordenacion",
        "label": "Ordenación con empates",
        "description": "Un comparador puede devolver cero para dos elementos distintos. La ordenación estable de List.sort conserva el orden original de los empates."
      }
    ]
  },
  {
    "key": "genericos",
    "label": "Genéricos",
    "children": [
      {
        "id": "lenguajes/java/genericos/definicion",
        "label": "Definición",
        "description": "Los genéricos parametrizan tipos y métodos. El compilador usa los argumentos de tipo para comprobar inserciones, lecturas y llamadas."
      },
      {
        "id": "lenguajes/java/genericos/tipos-genericos",
        "label": "Clases e interfaces genéricas",
        "description": "Una clase o interfaz genérica declara parámetros como T. El tipo concreto sustituye esos parámetros en la API que usa el llamador."
      },
      {
        "id": "lenguajes/java/genericos/metodos-genericos",
        "label": "Métodos genéricos",
        "description": "Un método genérico declara sus parámetros de tipo antes del retorno. El compilador puede inferirlos a partir de los argumentos y del contexto de la llamada."
      },
      {
        "id": "lenguajes/java/genericos/diamond",
        "label": "Diamond e inferencia",
        "description": "El operador diamond <> permite inferir los argumentos de tipo al construir objetos genéricos. El tipo esperado y los argumentos pueden aportar información."
      },
      {
        "id": "lenguajes/java/genericos/bounds",
        "label": "Bounds extends",
        "description": "Un límite superior como T extends Number restringe los tipos admitidos y permite usar operaciones de su límite."
      },
      {
        "id": "lenguajes/java/genericos/wildcards",
        "label": "Wildcards ?, extends y super",
        "description": "Un comodín ? representa un argumento de tipo desconocido. ? extends T expresa un subtipo de T y ? super T expresa un supertipo de T."
      },
      {
        "id": "lenguajes/java/genericos/invarianza-pecs",
        "label": "Invarianza y PECS",
        "description": "List<Integer> y List<Number> son tipos distintos sin relación de subtipo entre sí. Los comodines permiten declarar qué relación necesita una operación."
      },
      {
        "id": "lenguajes/java/genericos/type-erasure",
        "label": "Type erasure y raw types",
        "description": "El borrado de tipos transforma tipos parametrizados para el código en ejecución. Un tipo raw nombra la clase genérica sin argumentos de tipo y ofrece menos comprobaciones estáticas."
      },
      {
        "id": "lenguajes/java/genericos/restricciones",
        "label": "Restricciones y arrays genéricos",
        "description": "Los argumentos de tipo genéricos son referencias. Java restringe creaciones como new T() y new List<String>[n] porque el tipo necesario para esas operaciones no está disponible completamente en ejecución."
      }
    ]
  },
  {
    "key": "colecciones",
    "label": "Colecciones",
    "children": [
      {
        "id": "lenguajes/java/colecciones/definicion",
        "label": "Definición",
        "description": "Las colecciones reúnen elementos y les dan una forma de acceso. List conserva posiciones, Set representa elementos únicos y Map asocia claves con valores."
      },
      {
        "id": "lenguajes/java/colecciones/collection-iterable",
        "label": "Collection e Iterable",
        "description": "Iterable permite obtener un iterador y usar for-each. Collection amplía Iterable con operaciones como size, contains y métodos de modificación opcionales."
      },
      {
        "id": "lenguajes/java/colecciones/list-arraylist",
        "label": "List y ArrayList",
        "description": "List conserva una secuencia de elementos y permite acceder por posición. ArrayList crece según sea necesario y admite elementos repetidos."
      },
      {
        "id": "lenguajes/java/colecciones/linked-list",
        "label": "LinkedList",
        "description": "LinkedList implementa List y Deque mediante nodos doblemente enlazados. Las operaciones de los extremos pueden hacerse directamente y el acceso por índice recorre la estructura."
      },
      {
        "id": "lenguajes/java/colecciones/set-hashset",
        "label": "Set y HashSet",
        "description": "Set conserva elementos únicos. HashSet usa hashCode y equals para consultar si un elemento ya pertenece al conjunto."
      },
      {
        "id": "lenguajes/java/colecciones/sets-ordenados",
        "label": "LinkedHashSet y TreeSet",
        "description": "LinkedHashSet conserva el orden de encuentro, inicialmente el de inserción. TreeSet recorre sus elementos ordenados por su orden natural o su comparador."
      },
      {
        "id": "lenguajes/java/colecciones/map-hashmap",
        "label": "Map y HashMap",
        "description": "Map asocia claves únicas con valores. HashMap organiza las claves mediante hashCode y equals y no garantiza orden de recorrido."
      },
      {
        "id": "lenguajes/java/colecciones/maps-ordenados",
        "label": "LinkedHashMap y TreeMap",
        "description": "LinkedHashMap conserva un orden de encuentro. TreeMap recorre claves por orden natural o por el comparador configurado."
      },
      {
        "id": "lenguajes/java/colecciones/map-entry",
        "label": "Map.Entry y entrySet",
        "description": "entrySet devuelve una vista de los pares del mapa como objetos Map.Entry. Cada entrada permite leer su clave y su valor."
      },
      {
        "id": "lenguajes/java/colecciones/map-operaciones",
        "label": "getOrDefault, putIfAbsent y merge",
        "description": "getOrDefault devuelve un valor alternativo si falta la clave. putIfAbsent asocia un valor cuando falta la clave o su valor es null. merge combina un valor presente con el nuevo."
      },
      {
        "id": "lenguajes/java/colecciones/queue-deque",
        "label": "Queue y Deque",
        "description": "Queue representa elementos pendientes de consumir. Una Deque permite agregar o retirar elementos desde los dos extremos."
      },
      {
        "id": "lenguajes/java/colecciones/priority-queue",
        "label": "PriorityQueue",
        "description": "PriorityQueue selecciona el siguiente elemento por orden natural o por un comparador. El orden de su iterador puede diferir del orden de extracción."
      },
      {
        "id": "lenguajes/java/colecciones/iterator",
        "label": "Iterator y ListIterator",
        "description": "Iterator recorre elementos hacia adelante. ListIterator puede avanzar, retroceder y realizar cambios admitidos a partir de su posición."
      },
      {
        "id": "lenguajes/java/colecciones/collections",
        "label": "Collections y utilidades",
        "description": "La clase Collections reúne algoritmos y adaptadores para colecciones. Sus métodos estáticos incluyen sort, reverse, min, max y frequency."
      },
      {
        "id": "lenguajes/java/colecciones/factorias",
        "label": "List.of, Set.of y Map.of",
        "description": "List.of, Set.of y Map.of crean colecciones no modificables desde Java 9. Rechazan null. Set.of rechaza duplicados y Map.of rechaza claves repetidas."
      },
      {
        "id": "lenguajes/java/colecciones/mutabilidad",
        "label": "Colecciones no modificables y vistas",
        "description": "Una vista no modificable bloquea cambios por esa referencia y refleja los cambios del origen. List.copyOf crea una lista no modificable cuyo contenido estructural queda fijado."
      },
      {
        "id": "lenguajes/java/colecciones/sequenced-collections",
        "label": "SequencedCollection, SequencedSet y SequencedMap",
        "description": "Desde Java 21, SequencedCollection y sus variantes para conjuntos y mapas exponen el orden de encuentro con operaciones de extremos y una vista invertida."
      },
      {
        "id": "lenguajes/java/colecciones/eleccion",
        "label": "Complejidad y elección de estructura",
        "description": "La estructura adecuada depende de las operaciones dominantes. ArrayList permite acceso por índice rápido, HashMap ofrece búsquedas por clave habitualmente constantes y TreeMap garantiza costo logarítmico en sus operaciones básicas."
      }
    ]
  },
  {
    "key": "excepciones",
    "label": "Excepciones y recursos",
    "children": [
      {
        "id": "lenguajes/java/excepciones/definicion",
        "label": "Definición",
        "description": "Una excepción interrumpe el flujo actual y se propaga hasta un manejador compatible. Puede comunicar que una operación no pudo completarse."
      },
      {
        "id": "lenguajes/java/excepciones/jerarquia",
        "label": "Throwable, Error y Exception",
        "description": "Throwable es el tipo base de los valores lanzables. Exception representa errores que una aplicación puede gestionar. Error suele indicar problemas graves del entorno o de la aplicación."
      },
      {
        "id": "lenguajes/java/excepciones/checked-unchecked",
        "label": "Checked y unchecked exceptions",
        "description": "Una excepción checked debe capturarse o declararse cuando el compilador puede detectar que una operación la lanza. Las unchecked se propagan sin exigir esa declaración."
      },
      {
        "id": "lenguajes/java/excepciones/try-catch",
        "label": "try y catch",
        "description": "try delimita el código que puede fallar. El primer catch compatible recibe la excepción si esta se lanza dentro del try."
      },
      {
        "id": "lenguajes/java/excepciones/finally",
        "label": "finally",
        "description": "finally ejecuta su bloque cuando salen normalmente el try y sus catch, y también cuando terminan abruptamente mediante retorno o excepción."
      },
      {
        "id": "lenguajes/java/excepciones/throw-throws",
        "label": "throw y throws",
        "description": "throw lanza un objeto Throwable. throws forma parte de la declaración de un método e indica excepciones que pueden propagarse a quien lo invoca."
      },
      {
        "id": "lenguajes/java/excepciones/multi-catch",
        "label": "Multi-catch",
        "description": "Un multi-catch une varias alternativas con | cuando comparten tratamiento. Las alternativas deben ser tipos que no sean subtipos entre sí."
      },
      {
        "id": "lenguajes/java/excepciones/try-with-resources",
        "label": "Try-with-resources y AutoCloseable",
        "description": "try-with-resources cierra las instancias AutoCloseable adquiridas. Si el cuerpo falla y close también falla, se conserva la excepción del cuerpo y la de cierre queda suprimida."
      },
      {
        "id": "lenguajes/java/excepciones/personalizadas",
        "label": "Excepciones propias",
        "description": "Una excepción propia comunica un fallo del dominio con un tipo específico. Puede conservar datos estructurados y una causa."
      },
      {
        "id": "lenguajes/java/excepciones/stack-trace",
        "label": "Stack trace y causas",
        "description": "La traza registra llamadas asociadas al momento de captura de la excepción. Una excepción envolvente puede conservar la original como causa."
      },
      {
        "id": "lenguajes/java/excepciones/validacion",
        "label": "Validación frente a manejo de excepciones",
        "description": "La validación verifica condiciones conocidas, como un rango permitido. El manejo de excepciones actúa cuando una operación comunica un fallo mediante una excepción."
      }
    ]
  },
  {
    "key": "lambdas",
    "label": "Lambdas e interfaces funcionales",
    "children": [
      {
        "id": "lenguajes/java/lambdas/definicion",
        "label": "Definición",
        "description": "Una lambda expresa el comportamiento que espera una interfaz funcional. El compilador obtiene los tipos a partir de la firma de destino."
      },
      {
        "id": "lenguajes/java/lambdas/functional-interface",
        "label": "@FunctionalInterface y SAM",
        "description": "Una interfaz funcional tiene un único método abstracto relevante para su contrato. Puede declarar métodos default y static."
      },
      {
        "id": "lenguajes/java/lambdas/lambda",
        "label": "Expresiones lambda",
        "description": "Una lambda separa parámetros y cuerpo con ->. Un cuerpo puede ser una expresión o un bloque de sentencias."
      },
      {
        "id": "lenguajes/java/lambdas/captura",
        "label": "Captura y effectively final",
        "description": "Una lambda puede usar variables locales final o efectivamente finales. El compilador comprueba que una variable local capturada no se reasigne."
      },
      {
        "id": "lenguajes/java/lambdas/method-reference",
        "label": "Method references ::",
        "description": "Una referencia con :: usa un método o constructor existente como implementación de una interfaz funcional compatible."
      },
      {
        "id": "lenguajes/java/lambdas/predicate",
        "label": "Predicate",
        "description": "Predicate<T> recibe un valor y devuelve boolean en test. and, or y negate permiten combinar criterios."
      },
      {
        "id": "lenguajes/java/lambdas/function",
        "label": "Function y BiFunction",
        "description": "Function<T,R> transforma un argumento en un resultado. BiFunction<T,U,R> transforma dos argumentos en un resultado."
      },
      {
        "id": "lenguajes/java/lambdas/consumer",
        "label": "Consumer y BiConsumer",
        "description": "Consumer<T> recibe un argumento y su operación accept no devuelve un valor. BiConsumer hace lo mismo con dos argumentos."
      },
      {
        "id": "lenguajes/java/lambdas/supplier",
        "label": "Supplier",
        "description": "Supplier<T> produce un resultado sin argumentos mediante get. Puede construir un objeto cuando se solicita."
      },
      {
        "id": "lenguajes/java/lambdas/operators",
        "label": "UnaryOperator y BinaryOperator",
        "description": "UnaryOperator<T> transforma un T en otro T. BinaryOperator<T> combina dos T y produce un T."
      },
      {
        "id": "lenguajes/java/lambdas/composicion",
        "label": "Composición de funciones",
        "description": "Function.andThen ejecuta primero la función receptora. Function.compose ejecuta primero la función que recibe como argumento."
      },
      {
        "id": "lenguajes/java/lambdas/optional",
        "label": "Optional",
        "description": "Optional representa un valor presente o la ausencia de valor. map transforma un valor presente, y orElseGet obtiene una alternativa solo si hace falta."
      }
    ]
  },
  {
    "key": "streams",
    "label": "Streams",
    "children": [
      {
        "id": "lenguajes/java/streams/definicion",
        "label": "Definición",
        "description": "Un stream describe un recorrido y un cálculo sobre elementos de una fuente. Encadena operaciones intermedias y consume el pipeline con una operación terminal."
      },
      {
        "id": "lenguajes/java/streams/pipeline",
        "label": "Creación y pipeline",
        "description": "Un pipeline encadena una fuente, operaciones intermedias como filter, sorted y map, y una operación terminal que produce el resultado."
      },
      {
        "id": "lenguajes/java/streams/filter",
        "label": "filter",
        "description": "filter conserva los elementos para los que el predicado devuelve true. Los elementos conservan su valor."
      },
      {
        "id": "lenguajes/java/streams/map-flatmap",
        "label": "map y flatMap",
        "description": "map produce un resultado por elemento de entrada. flatMap transforma cada elemento en un stream y concatena los streams resultantes."
      },
      {
        "id": "lenguajes/java/streams/distinct",
        "label": "distinct",
        "description": "distinct elimina duplicados según equals. En un stream ordenado conserva la primera aparición de cada valor."
      },
      {
        "id": "lenguajes/java/streams/sorted",
        "label": "sorted",
        "description": "sorted entrega un stream ordenado por el orden natural o por un Comparator. La fuente se mantiene como estaba."
      },
      {
        "id": "lenguajes/java/streams/limit-skip",
        "label": "limit y skip",
        "description": "skip descarta los primeros elementos y limit toma hasta una cantidad indicada. El orden en que se encadenan cambia el resultado."
      },
      {
        "id": "lenguajes/java/streams/match",
        "label": "anyMatch, allMatch y noneMatch",
        "description": "anyMatch comprueba si algún elemento coincide, allMatch si coinciden todos y noneMatch si no coincide ninguno. Pueden terminar al conocer la respuesta."
      },
      {
        "id": "lenguajes/java/streams/find",
        "label": "findFirst y findAny",
        "description": "findFirst devuelve el primer elemento según el orden de encuentro, si existe. findAny puede devolver cualquiera de los elementos conservados."
      },
      {
        "id": "lenguajes/java/streams/agregacion",
        "label": "count, min y max",
        "description": "count cuenta elementos. min y max usan un comparador y devuelven Optional porque la secuencia puede estar vacía."
      },
      {
        "id": "lenguajes/java/streams/reduce",
        "label": "reduce",
        "description": "reduce combina los elementos para obtener un único valor. La variante con identidad ofrece un resultado incluso en vacío."
      },
      {
        "id": "lenguajes/java/streams/collect",
        "label": "collect y Collectors",
        "description": "collect reúne elementos en un resultado. Los Collector predefinidos describen operaciones como unir texto, construir listas y agrupar."
      },
      {
        "id": "lenguajes/java/streams/grouping",
        "label": "groupingBy y partitioningBy",
        "description": "groupingBy clasifica elementos en claves calculadas. partitioningBy separa dos grupos con claves booleanas."
      },
      {
        "id": "lenguajes/java/streams/to-map",
        "label": "toMap",
        "description": "Collectors.toMap calcula una clave y un valor por elemento. Cuando dos elementos generan la misma clave, la variante simple lanza IllegalStateException."
      },
      {
        "id": "lenguajes/java/streams/to-list",
        "label": "toList y mutabilidad",
        "description": "Stream.toList devuelve una lista no modificable desde Java 16. Collectors.toList no especifica el tipo concreto ni garantiza mutabilidad."
      },
      {
        "id": "lenguajes/java/streams/streams-primitivos",
        "label": "Streams primitivos",
        "description": "IntStream, LongStream y DoubleStream procesan primitivos. mapToInt y mapToLong convierten los elementos a la especialización numérica elegida."
      },
      {
        "id": "lenguajes/java/streams/for-each",
        "label": "forEach y forEachOrdered",
        "description": "forEach aplica una acción a cada elemento y puede variar el orden en un stream paralelo. forEachOrdered respeta el orden de encuentro cuando existe."
      },
      {
        "id": "lenguajes/java/streams/lazy-evaluation",
        "label": "Lazy evaluation y reutilización",
        "description": "Las operaciones intermedias se ejecutan bajo demanda al consumir el pipeline. Un stream consumido no está disponible para otra operación terminal."
      },
      {
        "id": "lenguajes/java/streams/parallel-streams",
        "label": "Parallel streams",
        "description": "Un stream paralelo puede repartir trabajo entre hilos. Las reducciones correctas necesitan operaciones compatibles con la combinación de resultados parciales."
      },
      {
        "id": "lenguajes/java/streams/imperativo",
        "label": "Equivalencia imperativa",
        "description": "Un bucle y un stream pueden expresar el mismo filtro y acumulación. Cada forma permite explicar la misma operación con un nivel distinto de detalle."
      }
    ]
  },
  {
    "key": "apis",
    "label": "APIs de uso general",
    "children": [
      {
        "id": "lenguajes/java/apis/definicion",
        "label": "Definición",
        "description": "La biblioteca estándar de Java ofrece tipos y operaciones de propósito general para números, fechas, texto y validación."
      },
      {
        "id": "lenguajes/java/apis/math",
        "label": "Math",
        "description": "Math agrupa métodos estáticos para operaciones numéricas, redondeos y comprobaciones de operaciones exactas."
      },
      {
        "id": "lenguajes/java/apis/big-integer",
        "label": "BigInteger",
        "description": "BigInteger representa enteros de precisión arbitraria mediante objetos inmutables, con el tamaño limitado por los recursos disponibles."
      },
      {
        "id": "lenguajes/java/apis/big-decimal",
        "label": "BigDecimal y RoundingMode",
        "description": "BigDecimal representa valores decimales exactos. Una división puede requerir una escala y un modo de redondeo para obtener un decimal finito."
      },
      {
        "id": "lenguajes/java/apis/random",
        "label": "Random con semilla",
        "description": "Random produce una secuencia seudoaleatoria. Con la misma semilla y las mismas llamadas, dos instancias de Random producen la misma secuencia."
      },
      {
        "id": "lenguajes/java/apis/fecha-hora",
        "label": "LocalDate y LocalTime",
        "description": "LocalDate representa una fecha de calendario y LocalTime una hora del día. Cada tipo carece de zona horaria y conserva su valor al aplicar operaciones."
      },
      {
        "id": "lenguajes/java/apis/instantes-zonas",
        "label": "Instant, ZoneId y ZonedDateTime",
        "description": "Instant representa un punto en la línea temporal. ZoneId identifica la zona y sus reglas. ZonedDateTime expresa el instante con fecha y hora de esa zona."
      },
      {
        "id": "lenguajes/java/apis/duracion-periodo",
        "label": "Duration y Period",
        "description": "Duration mide tiempo en segundos y nanosegundos. Period expresa años, meses y días del calendario."
      },
      {
        "id": "lenguajes/java/apis/date-time-formatter",
        "label": "DateTimeFormatter",
        "description": "DateTimeFormatter analiza y formatea fechas y horas. Un patrón determina los campos y su presentación."
      },
      {
        "id": "lenguajes/java/apis/locale-formato",
        "label": "Locale y NumberFormat",
        "description": "Locale identifica una configuración regional. NumberFormat usa esa configuración para presentar números y monedas."
      },
      {
        "id": "lenguajes/java/apis/objects",
        "label": "Objects.requireNonNull",
        "description": "Objects.requireNonNull devuelve su argumento si tiene valor. Si recibe null lanza NullPointerException con el mensaje opcional."
      }
    ]
  },
  {
    "key": "archivos",
    "label": "Archivos y flujos de E/S",
    "children": [
      {
        "id": "lenguajes/java/archivos/definicion",
        "label": "Definición",
        "description": "Java distingue rutas, operaciones sobre archivos y flujos de entrada y salida. Los flujos manejan bytes o caracteres según la necesidad."
      },
      {
        "id": "lenguajes/java/archivos/path-files",
        "label": "Path y Files",
        "description": "Path representa una ruta y aporta operaciones como resolve. Files realiza operaciones que consultan o modifican el sistema de archivos."
      },
      {
        "id": "lenguajes/java/archivos/leer-texto",
        "label": "Leer texto UTF-8",
        "description": "Files.readString convierte un archivo completo a texto desde Java 11. Para entradas grandes conviene un lector progresivo."
      },
      {
        "id": "lenguajes/java/archivos/escribir-texto",
        "label": "Escribir y añadir texto",
        "description": "Files.writeString escribe texto usando una codificación explícita. APPEND conserva el contenido y añade datos al final."
      },
      {
        "id": "lenguajes/java/archivos/buffered",
        "label": "BufferedReader y BufferedWriter",
        "description": "BufferedReader lee caracteres con un búfer y ofrece readLine. BufferedWriter agrupa escrituras de texto antes de enviarlas al destino."
      },
      {
        "id": "lenguajes/java/archivos/bytes",
        "label": "InputStream y OutputStream",
        "description": "InputStream lee bytes y OutputStream los escribe. Una lectura individual usa un int para distinguir los valores de byte del indicador -1 de fin."
      },
      {
        "id": "lenguajes/java/archivos/caracteres",
        "label": "Reader y Writer",
        "description": "Reader y Writer manejan caracteres. InputStreamReader y OutputStreamWriter enlazan esos flujos con bytes mediante una codificación."
      },
      {
        "id": "lenguajes/java/archivos/directorios",
        "label": "Directorios y archivos temporales",
        "description": "Files.createDirectories crea los directorios que faltan. createTempDirectory genera un directorio único para archivos de corta vida."
      },
      {
        "id": "lenguajes/java/archivos/files-lines",
        "label": "Files.lines y cierre",
        "description": "Files.lines devuelve un stream perezoso que mantiene abierto el archivo. Las operaciones terminales consumen líneas, y el cierre del stream libera su recurso."
      },
      {
        "id": "lenguajes/java/archivos/csv",
        "label": "CSV sencillo y validación",
        "description": "Este CSV didáctico separa campos simples con comas. Lee los dos archivos en UTF-8, valida sus filas y aplica los movimientos en orden de fecha."
      },
      {
        "id": "lenguajes/java/archivos/serializacion",
        "label": "Serialización y límites de confianza",
        "description": "ObjectOutputStream y ObjectInputStream permiten guardar y recuperar un grafo serializable. El flujo conserva información sobre las clases de origen."
      }
    ]
  },
  {
    "key": "paquetes-modulos",
    "label": "Paquetes, módulos y distribución",
    "children": [
      {
        "id": "lenguajes/java/paquetes-modulos/definicion",
        "label": "Definición",
        "description": "Un paquete organiza tipos bajo un nombre cualificado. Un módulo agrupa paquetes y declara dependencias y accesos."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/package",
        "label": "package",
        "description": "Una declaración package fija el paquete de los tipos de la unidad fuente. El compilador usa ese nombre y el tipo para organizar la salida de clases."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/import",
        "label": "import e import static",
        "description": "import permite escribir un nombre simple para un tipo accesible. import static permite usar el nombre simple de un miembro estático."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/classpath",
        "label": "Classpath y nombres cualificados",
        "description": "El classpath indica raíces o archivos JAR donde el cargador busca clases. Cada ruta a un .class corresponde al nombre cualificado del tipo."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/multifichero",
        "label": "Compilación multifichero",
        "description": "javac puede compilar varias unidades a la vez y resolver sus dependencias mientras las analiza. -d separa los .class de las fuentes."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/jar",
        "label": "JAR y manifest",
        "description": "Un JAR agrupa archivos de clase y recursos. Un manifiesto con Main-Class identifica el punto de entrada de un JAR ejecutable."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/jpms",
        "label": "module-info.java y JPMS",
        "description": "JPMS define módulos con nombres y relaciones explícitas. module-info.java describe las dependencias y la API visible del módulo."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/directivas",
        "label": "requires, exports y opens",
        "description": "requires declara lectura de otro módulo. exports habilita el acceso a los tipos públicos del paquete. opens permite acceso reflexivo en ejecución."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/module-path",
        "label": "Module path",
        "description": "El module path señala las carpetas o archivos que contienen módulos. El lanzador resuelve un módulo principal y sus dependencias."
      },
      {
        "id": "lenguajes/java/paquetes-modulos/herramientas",
        "label": "Javadoc y javap",
        "description": "Javadoc genera documentación a partir de declaraciones y comentarios. javap inspecciona clases ya compiladas, con -c para ver instrucciones de bytecode."
      }
    ]
  },
  {
    "key": "pruebas",
    "label": "Pruebas y depuración",
    "children": [
      {
        "id": "lenguajes/java/pruebas/definicion",
        "label": "Definición",
        "description": "Una prueba prepara una entrada, ejecuta un comportamiento y compara el resultado observado con una expectativa."
      },
      {
        "id": "lenguajes/java/pruebas/tipos-error",
        "label": "Errores de compilación, ejecución y lógica",
        "description": "Un error de compilación impide obtener bytecode válido. Una excepción de ejecución interrumpe un programa compilado. Un error lógico produce un resultado incorrecto aun cuando la ejecución termina."
      },
      {
        "id": "lenguajes/java/pruebas/diagnosticos",
        "label": "Diagnósticos de javac",
        "description": "javac informa el archivo y la ubicación del error de compilación. -XDrawDiagnostics expone las claves que usa el compilador."
      },
      {
        "id": "lenguajes/java/pruebas/assert",
        "label": "assert y -ea",
        "description": "assert comprueba una condición cuando las aserciones están habilitadas. Si falla, lanza AssertionError y puede incluir un mensaje."
      },
      {
        "id": "lenguajes/java/pruebas/casos-limite",
        "label": "Casos límite y regresión",
        "description": "Los casos límite comprueban el valor exacto donde cambia una regla y los valores cercanos. Una regresión guarda la entrada que reveló un fallo anterior."
      },
      {
        "id": "lenguajes/java/pruebas/junit",
        "label": "JUnit Jupiter",
        "description": "JUnit Jupiter define pruebas con anotaciones y aserciones. Maven y Surefire compilan el proyecto y ejecutan las pruebas en la fase test."
      },
      {
        "id": "lenguajes/java/pruebas/parametrizadas",
        "label": "Pruebas parametrizadas",
        "description": "Una prueba parametrizada ejecuta el mismo contrato con varios conjuntos de argumentos. CsvSource permite expresar pares de entradas y resultados en la anotación."
      },
      {
        "id": "lenguajes/java/pruebas/debugging",
        "label": "Depuración con breakpoints",
        "description": "Un breakpoint pausa la ejecución en un lugar elegido. Inspeccionar argumentos, variables y pasos consecutivos permite contrastar el estado con lo que esperabas."
      },
      {
        "id": "lenguajes/java/pruebas/tdd",
        "label": "TDD: rojo, verde, refactor",
        "description": "TDD parte de una prueba que falla por un requisito ausente. Una implementación mínima la hace pasar antes de refactorizar con la prueba en verde."
      }
    ]
  }
];
