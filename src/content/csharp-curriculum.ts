// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const csharpCurriculum = [
  {
    "key": "fundamentos",
    "label": "Fundamentos",
    "children": [
      {
        "id": "lenguajes/csharp/fundamentos/definicion",
        "label": "Definición",
        "description": "C# es un lenguaje de tipado estático de la plataforma .NET. Desde un programa de consola se puede usar su biblioteca estándar."
      },
      {
        "id": "lenguajes/csharp/fundamentos/csharp-y-dotnet",
        "label": "C# y .NET",
        "description": "C# define la sintaxis del código. .NET aporta el entorno de ejecución y las bibliotecas que utiliza el programa."
      },
      {
        "id": "lenguajes/csharp/fundamentos/sdk-y-primer-programa",
        "label": "SDK y primer programa",
        "description": "El SDK de .NET incluye el compilador y la CLI `dotnet`. El archivo del proyecto declara el destino que compilará el SDK."
      },
      {
        "id": "lenguajes/csharp/fundamentos/punto-de-entrada",
        "label": "Main y top-level statements",
        "description": "El programa comienza en `Main`. Las instrucciones de nivel superior permiten escribir el mismo inicio sin declarar ese método."
      },
      {
        "id": "lenguajes/csharp/fundamentos/comentarios",
        "label": "Comentarios",
        "description": "`//` comenta hasta el fin de la línea. `/*` y `*/` delimitan un comentario de bloque. `///` se usa para documentación de miembros."
      },
      {
        "id": "lenguajes/csharp/fundamentos/identificadores",
        "label": "Identificadores y palabras clave",
        "description": "Un identificador da nombre a una variable u otro elemento. C# distingue mayúsculas de minúsculas y reserva palabras como `class`."
      },
      {
        "id": "lenguajes/csharp/fundamentos/salida-consola",
        "label": "Console.WriteLine y Write",
        "description": "`Console.Write` escribe texto sin cerrar la línea. `Console.WriteLine` añade un salto de línea después de escribir."
      },
      {
        "id": "lenguajes/csharp/fundamentos/entrada-consola",
        "label": "Console.ReadLine y argumentos",
        "description": "`Console.ReadLine` lee una línea de la entrada estándar. Los argumentos son cadenas que recibe el programa al iniciarse."
      },
      {
        "id": "lenguajes/csharp/fundamentos/errores",
        "label": "Errores de compilación y lógica",
        "description": "Un error de compilación impide generar el ejecutable. Un error de lógica permite ejecutar el programa y produce un resultado incorrecto."
      }
    ]
  },
  {
    "key": "tipos-y-variables",
    "label": "Tipos y variables",
    "children": [
      {
        "id": "lenguajes/csharp/tipos-y-variables/definicion",
        "label": "Definición",
        "description": "En C#, el tipo de una variable determina qué valores puede guardar y cómo se pueden usar."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/variables",
        "label": "Declaración y asignación",
        "description": "Una declaración indica el tipo y el nombre de una variable. La asignación cambia el valor que guarda."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/valor-y-referencia",
        "label": "Tipos de valor y referencia",
        "description": "Asignar un tipo de valor copia su valor. Al asignar una referencia, las dos variables pueden apuntar al mismo objeto."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/enteros",
        "label": "Enteros",
        "description": "`byte`, `int` y `long` representan enteros con distintos rangos. El signo determina si el tipo admite valores negativos."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/punto-flotante",
        "label": "float y double",
        "description": "`float` y `double` representan números de punto flotante binario. `double` ofrece mayor precisión que `float`."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/decimal",
        "label": "decimal",
        "description": "`decimal` representa fracciones en base diez. Es útil cuando importan los dígitos decimales, como al registrar importes."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/bool",
        "label": "bool",
        "description": "`bool` tiene los valores `true` y `false`. Las comparaciones y las operaciones lógicas producen valores de ese tipo."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/char",
        "label": "char y Unicode",
        "description": "`char` almacena una unidad UTF-16. Un punto de código fuera del plano básico necesita dos unidades."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/string",
        "label": "string",
        "description": "`string` representa una secuencia inmutable de unidades UTF-16. Las operaciones que cambian su contenido devuelven otra cadena."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/object",
        "label": "object",
        "description": "`object` es el alias de `System.Object`. Una variable de ese tipo puede referirse a valores de muchos tipos distintos."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/var",
        "label": "var",
        "description": "`var` permite omitir el tipo de una variable local inicializada. El compilador lo deduce a partir de la expresión de inicio."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/const-y-readonly",
        "label": "const y readonly",
        "description": "Una constante `const` requiere un valor conocido al compilar. Un campo `readonly` se puede fijar al declararlo o en el constructor correspondiente."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/default",
        "label": "default",
        "description": "`default` produce el valor inicial definido para un tipo. Para `int` es cero y para una referencia es `null`."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/conversiones",
        "label": "Conversiones implícitas y explícitas",
        "description": "Una conversión implícita se aplica sin indicar un tipo de destino en la expresión. Una conversión explícita usa un cast y puede perder datos."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/parse-y-tryparse",
        "label": "Parse y TryParse",
        "description": "`Parse` convierte texto y lanza una excepción si el formato o el rango son inválidos. `TryParse` devuelve un booleano y entrega el valor mediante `out`."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/boxing",
        "label": "Boxing y unboxing",
        "description": "El boxing copia un valor en un objeto al asignarlo a una referencia como `object`. El unboxing extrae el valor con el tipo compatible."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/nullable-valor",
        "label": "Nullable de valor",
        "description": "`int?` es una forma de escribir `Nullable<int>`. Guarda un entero o indica que no hay valor."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/nullable-referencia",
        "label": "Referencias anulables",
        "description": "`string?` indica que una referencia admite `null`. Con el análisis de nulabilidad habilitado, el compilador advierte si se accede a un miembro de una referencia que podría ser nula."
      },
      {
        "id": "lenguajes/csharp/tipos-y-variables/dynamic",
        "label": "dynamic",
        "description": "Con `dynamic`, el compilador deja para el tiempo de ejecución la resolución de ciertas operaciones y accesos a miembros."
      }
    ]
  },
  {
    "key": "operadores",
    "label": "Operadores",
    "children": [
      {
        "id": "lenguajes/csharp/operadores/definicion",
        "label": "Definición",
        "description": "Un operador aplica una operación a uno o más operandos. El tipo de los operandos influye en la operación y su resultado."
      },
      {
        "id": "lenguajes/csharp/operadores/aritmeticos",
        "label": "Aritméticos",
        "description": "`+`, `-`, `*`, `/` y `%` permiten sumar, restar, multiplicar, dividir y obtener el resto."
      },
      {
        "id": "lenguajes/csharp/operadores/division-y-resto",
        "label": "División entera y resto",
        "description": "Si ambos operandos son enteros, `/` trunca el cociente hacia cero. `%` devuelve el resto, con el signo del dividendo cuando el resto es distinto de cero."
      },
      {
        "id": "lenguajes/csharp/operadores/asignacion",
        "label": "Asignación y asignación compuesta",
        "description": "`=` guarda el valor de la derecha en el destino. Una asignación compuesta como `+=` combina una operación con la escritura en el destino."
      },
      {
        "id": "lenguajes/csharp/operadores/incremento",
        "label": "Incremento y decremento",
        "description": "`++` y `--` cambian el operando en una unidad. El prefijo devuelve el valor actualizado y el posfijo devuelve el valor previo."
      },
      {
        "id": "lenguajes/csharp/operadores/comparacion",
        "label": "Comparación e igualdad",
        "description": "`<`, `>`, `<=` y `>=` comparan valores. `==` y `!=` comprueban igualdad o desigualdad según el tipo."
      },
      {
        "id": "lenguajes/csharp/operadores/logicos",
        "label": "Lógicos y cortocircuito",
        "description": "`&&` y `||` evalúan la derecha solo cuando hace falta para decidir el resultado. `!` invierte una condición."
      },
      {
        "id": "lenguajes/csharp/operadores/bits",
        "label": "Bits y desplazamientos",
        "description": "`&`, `|`, `^` y `~` operan sobre bits de enteros. `<<` y `>>` desplazan esos bits."
      },
      {
        "id": "lenguajes/csharp/operadores/condicional",
        "label": "Operador condicional",
        "description": "`condición ? valorSiCierta : valorSiFalsa` elige una expresión a partir de una condición booleana."
      },
      {
        "id": "lenguajes/csharp/operadores/operadores-null",
        "label": "Coalescencia y acceso condicional a null",
        "description": "`?.` omite el acceso cuando la referencia es nula. `??` aporta un respaldo y `??=` asigna un valor solo si el destino contiene `null`."
      },
      {
        "id": "lenguajes/csharp/operadores/precedencia",
        "label": "Precedencia y asociatividad",
        "description": "La precedencia determina qué operadores agrupan primero. La asociatividad determina cómo se agrupan operadores de la misma precedencia."
      },
      {
        "id": "lenguajes/csharp/operadores/overflow",
        "label": "checked y unchecked",
        "description": "`checked` detecta el desbordamiento de las operaciones y conversiones enteras integradas. En `unchecked` se descartan los bits que no caben."
      },
      {
        "id": "lenguajes/csharp/operadores/operadores-tipo",
        "label": "is y as",
        "description": "`is` comprueba un patrón y puede capturar un valor del tipo probado. `as` intenta una conversión admitida a una referencia o un tipo nullable y devuelve `null` si falla."
      }
    ]
  },
  {
    "key": "cadenas",
    "label": "Cadenas",
    "children": [
      {
        "id": "lenguajes/csharp/cadenas/definicion",
        "label": "Definición",
        "description": "Una cadena guarda texto como una secuencia inmutable de unidades UTF-16."
      },
      {
        "id": "lenguajes/csharp/cadenas/literales",
        "label": "Literales y escape",
        "description": "Las comillas dobles delimitan un literal de cadena. Dentro puedes usar escapes como `\\n`, `\\t` y `\\\\`."
      },
      {
        "id": "lenguajes/csharp/cadenas/literales-multilinea",
        "label": "Verbatim y raw strings",
        "description": "Un literal verbatim conserva las barras inversas. Un literal raw puede incluir comillas y saltos de línea sin escapes ordinarios."
      },
      {
        "id": "lenguajes/csharp/cadenas/interpolacion",
        "label": "Interpolación",
        "description": "Una cadena que empieza con `$` puede evaluar expresiones entre llaves e incluir sus resultados."
      },
      {
        "id": "lenguajes/csharp/cadenas/longitud-e-indices",
        "label": "Longitud e índices",
        "description": "`Length` cuenta unidades UTF-16. El índice cero corresponde a la primera unidad de una cadena con contenido."
      },
      {
        "id": "lenguajes/csharp/cadenas/substring",
        "label": "Substring y rangos",
        "description": "`Substring(inicio, longitud)` recibe una posición y una cantidad. Un rango `inicio..fin` excluye la posición final."
      },
      {
        "id": "lenguajes/csharp/cadenas/buscar",
        "label": "Contains, StartsWith y EndsWith",
        "description": "`Contains` busca un fragmento en cualquier posición. `StartsWith` y `EndsWith` lo comprueban al inicio o al final."
      },
      {
        "id": "lenguajes/csharp/cadenas/index-of",
        "label": "IndexOf",
        "description": "`IndexOf` devuelve la posición de la primera coincidencia. Si no encuentra el fragmento, devuelve `-1`."
      },
      {
        "id": "lenguajes/csharp/cadenas/replace",
        "label": "Replace",
        "description": "`Replace` devuelve una cadena en la que se sustituyen las coincidencias encontradas."
      },
      {
        "id": "lenguajes/csharp/cadenas/split-y-join",
        "label": "Split y Join",
        "description": "`Split` separa el texto en partes. `Join` intercala un separador entre los elementos y devuelve una cadena."
      },
      {
        "id": "lenguajes/csharp/cadenas/trim",
        "label": "Trim y espacios",
        "description": "`Trim` elimina los espacios en blanco de los extremos. `TrimStart` aplica el recorte al inicio y `TrimEnd` al final."
      },
      {
        "id": "lenguajes/csharp/cadenas/comparacion",
        "label": "Comparación ordinal y cultural",
        "description": "La comparación ordinal usa el valor de las unidades de texto. Las comparaciones culturales aplican las reglas de ordenación de una cultura."
      },
      {
        "id": "lenguajes/csharp/cadenas/formato",
        "label": "Formato de valores",
        "description": "Una cadena de formato controla cómo se representa un valor como texto. El valor almacenado conserva su tipo y su precisión."
      },
      {
        "id": "lenguajes/csharp/cadenas/string-builder",
        "label": "StringBuilder",
        "description": "`StringBuilder` acumula texto en un búfer mutable. `ToString()` devuelve el contenido como cadena."
      }
    ]
  },
  {
    "key": "control-de-flujo",
    "label": "Control de flujo",
    "children": [
      {
        "id": "lenguajes/csharp/control-de-flujo/definicion",
        "label": "Definición",
        "description": "El control de flujo decide qué instrucciones se ejecutan, cuántas veces se repiten y cuándo terminan."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/if-else",
        "label": "if y else",
        "description": "`if` ejecuta un bloque si la condición es cierta. `else` ejecuta el bloque alternativo si la condición es falsa."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/switch",
        "label": "switch",
        "description": "`switch` selecciona un bloque según el valor o patrón que coincida. El caso `default` sirve para valores no reconocidos."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/while",
        "label": "while",
        "description": "`while` comprueba una condición antes de cada vuelta. Si la condición inicial es falsa, el cuerpo no se ejecuta."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/do-while",
        "label": "do while",
        "description": "`do while` ejecuta el cuerpo y después evalúa la condición para decidir si repite."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/for",
        "label": "for",
        "description": "`for` reúne la inicialización, la condición y la actualización de un bucle en una sola cabecera."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/foreach",
        "label": "foreach",
        "description": "`foreach` recorre los elementos de una secuencia y entrega uno en cada vuelta."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/break-continue",
        "label": "break y continue",
        "description": "`break` sale del bucle más cercano. `continue` omite el resto de la vuelta actual y continúa con la siguiente."
      },
      {
        "id": "lenguajes/csharp/control-de-flujo/transferencia",
        "label": "return y goto",
        "description": "`return` termina la llamada actual y puede devolver un valor. `goto` transfiere el control a una etiqueta dentro del alcance permitido."
      }
    ]
  },
  {
    "key": "metodos",
    "label": "Métodos",
    "children": [
      {
        "id": "lenguajes/csharp/metodos/definicion",
        "label": "Definición",
        "description": "Un método agrupa instrucciones bajo un nombre. Sus parámetros describen las entradas y su tipo de retorno indica qué valor entrega."
      },
      {
        "id": "lenguajes/csharp/metodos/firma",
        "label": "Firma y retorno",
        "description": "La firma de un método distingue su nombre y la forma de sus parámetros. El retorno indica qué entrega la llamada y no basta por sí solo para crear una sobrecarga."
      },
      {
        "id": "lenguajes/csharp/metodos/parametros-valor",
        "label": "Parámetros por valor",
        "description": "Por defecto un método recibe una copia del valor pasado. Si ese valor es una referencia, la copia puede apuntar al mismo objeto."
      },
      {
        "id": "lenguajes/csharp/metodos/parametros-referencia",
        "label": "ref, out e in",
        "description": "`ref` permite leer y cambiar la variable del llamador. `out` obliga al método a asignarla. `in` permite leerla mediante una referencia de solo lectura."
      },
      {
        "id": "lenguajes/csharp/metodos/params",
        "label": "params",
        "description": "`params` acepta una lista de argumentos de un mismo tipo en el último parámetro. Un caso habitual usa `params int[]`."
      },
      {
        "id": "lenguajes/csharp/metodos/parametros-opcionales",
        "label": "Parámetros opcionales y nombrados",
        "description": "Un parámetro opcional tiene un valor predeterminado. Un argumento nombrado indica explícitamente qué parámetro recibe el valor."
      },
      {
        "id": "lenguajes/csharp/metodos/sobrecarga",
        "label": "Sobrecarga",
        "description": "Una sobrecarga permite usar el mismo nombre de método con distintas listas de parámetros. El compilador selecciona la llamada aplicable."
      },
      {
        "id": "lenguajes/csharp/metodos/static",
        "label": "Métodos estáticos",
        "description": "Un método `static` pertenece al tipo y se puede llamar sin crear una instancia. Para usar datos de una instancia, necesita recibirla o tener acceso a ella."
      },
      {
        "id": "lenguajes/csharp/metodos/funciones-locales",
        "label": "Funciones locales",
        "description": "Una función local se declara dentro de otro bloque y solo se puede llamar desde el alcance habilitado por esa declaración."
      },
      {
        "id": "lenguajes/csharp/metodos/expression-body",
        "label": "Miembros con cuerpo de expresión",
        "description": "Un cuerpo de expresión define un miembro sencillo con `=>` y una expresión. En métodos con retorno, la expresión calcula el valor devuelto."
      },
      {
        "id": "lenguajes/csharp/metodos/recursividad",
        "label": "Recursividad",
        "description": "Un método recursivo se llama a sí mismo con un problema más pequeño. Un caso base devuelve directamente un resultado."
      }
    ]
  },
  {
    "key": "arrays-y-tuplas",
    "label": "Arrays y tuplas",
    "children": [
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/definicion",
        "label": "Definición",
        "description": "Un array contiene una cantidad fija de elementos de un mismo tipo. Una tupla agrupa un número pequeño de valores que pueden tener tipos distintos."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/array",
        "label": "Array unidimensional",
        "description": "Un array unidimensional tiene un solo índice. La primera posición es cero y la última es `Length - 1` si hay elementos."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/recorrido",
        "label": "Length y recorrido",
        "description": "`Length` indica cuántos elementos contiene el array. Un recorrido puede leerlos por índice con `for` o recibir cada valor con `foreach`."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/matrices",
        "label": "Array multidimensional",
        "description": "Un array rectangular `T[,]` guarda una cuadrícula. Todas sus filas tienen el mismo número de columnas."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/jagged-array",
        "label": "Array dentado",
        "description": "Un array dentado `T[][]` contiene arrays como elementos. Cada array interior puede tener una longitud diferente."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/index-range",
        "label": "Índices y rangos",
        "description": "`^1` empieza a contar desde el último elemento. Un rango como `1..^1` describe una sección con el extremo final excluido."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/ordenar",
        "label": "Array.Sort y Array.Reverse",
        "description": "`Array.Sort` ordena el array que recibe. `Array.Reverse` invierte el orden de ese mismo array."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/copia",
        "label": "Copia y redimensionamiento",
        "description": "`Array.Copy` copia elementos a otro array. `Array.Resize` cambia la variable pasada por `ref` para señalar un array con el tamaño solicitado."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/collection-expressions",
        "label": "Collection expressions",
        "description": "Una expresión de colección como `[1, 2]` crea una colección según el tipo que espera el contexto. `..` incorpora los elementos de otra secuencia."
      },
      {
        "id": "lenguajes/csharp/arrays-y-tuplas/tuplas",
        "label": "ValueTuple y deconstrucción",
        "description": "Las tuplas de C# usan `ValueTuple` y permiten agrupar varios valores con nombres opcionales. La deconstrucción asigna cada posición a una variable."
      }
    ]
  },
  {
    "key": "clases-y-objetos",
    "label": "Clases y objetos",
    "children": [
      {
        "id": "lenguajes/csharp/clases-y-objetos/definicion",
        "label": "Definición",
        "description": "Una clase define un tipo con datos y operaciones. Un objeto es una instancia de ese tipo."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/class",
        "label": "class y new",
        "description": "`class` declara un tipo de referencia. `new` crea una instancia y ejecuta el constructor aplicable."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/campos",
        "label": "Campos",
        "description": "Un campo guarda datos directamente en la instancia o en el tipo si es estático."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/propiedades",
        "label": "Propiedades y accesores",
        "description": "Una propiedad expone un valor mediante accesores. `get` lo lee y `set` recibe el valor solicitado mediante `value`."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/constructores",
        "label": "Constructores",
        "description": "Un constructor inicializa la instancia creada por `new`. Lleva el nombre del tipo y carece de tipo de retorno."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/this",
        "label": "this",
        "description": "`this` representa la instancia actual dentro de un miembro de instancia."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/inicializadores",
        "label": "Inicializadores de objetos",
        "description": "Un inicializador de objeto asigna miembros accesibles después del constructor como parte de la expresión de creación."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/accesibilidad",
        "label": "Encapsulación y accesibilidad",
        "description": "Los modificadores de acceso delimitan dónde se puede usar un tipo o miembro. `private` limita el acceso al tipo y `public` expone el miembro."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/static",
        "label": "Miembros y clases static",
        "description": "Un miembro `static` pertenece al tipo. Un campo de instancia se guarda por separado en cada objeto."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/init-required",
        "label": "init y required",
        "description": "`init` permite asignar una propiedad durante la inicialización. `required` obliga al código de creación a inicializar el miembro según el contrato del constructor."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/indexadores",
        "label": "Indexadores",
        "description": "Un indexador permite acceder a una instancia con corchetes. Se declara como `this[...]` y puede tener accesores."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/sobrecarga-operadores",
        "label": "Sobrecarga de operadores",
        "description": "Un tipo propio puede definir qué significa un operador compatible para sus valores."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/partial",
        "label": "partial",
        "description": "`partial` permite declarar partes del mismo tipo. El compilador reúne esas declaraciones durante la compilación."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/primary-constructors",
        "label": "Primary constructors",
        "description": "Un constructor principal coloca sus parámetros en la declaración del tipo. Esos parámetros se pueden usar para inicializar miembros o desde miembros de instancia."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/igualdad",
        "label": "Igualdad e identidad",
        "description": "La identidad pregunta si dos referencias apuntan a la misma instancia. La igualdad puede comparar valores según el contrato del tipo."
      },
      {
        "id": "lenguajes/csharp/clases-y-objetos/field",
        "label": "field y propiedades",
        "description": "`field` accede al campo de respaldo generado por el compilador desde un accesor de propiedad."
      }
    ]
  },
  {
    "key": "herencia-e-interfaces",
    "label": "Herencia e interfaces",
    "children": [
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/definicion",
        "label": "Definición",
        "description": "La herencia define una relación entre una clase base y una derivada. Una interfaz expresa un contrato que pueden implementar distintos tipos."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/herencia",
        "label": "Herencia y base",
        "description": "Una clase derivada recibe los miembros heredables de su clase base. `base` permite acceder a miembros de la base que estén disponibles."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/constructores-base",
        "label": "Orden de constructores",
        "description": "El constructor de la clase base se ejecuta antes que el cuerpo del constructor derivado."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/virtual-override",
        "label": "virtual y override",
        "description": "`virtual` permite redefinir un miembro heredado. `override` reemplaza su implementación para las instancias de la clase derivada."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/abstract",
        "label": "abstract",
        "description": "Una clase `abstract` se usa como base. Un miembro abstracto declara la operación que una clase derivada concreta debe implementar."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/sealed",
        "label": "sealed",
        "description": "Una clase `sealed` no admite clases derivadas. Un `sealed override` conserva esa implementación para las clases que hereden después."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/ocultacion",
        "label": "new y ocultación",
        "description": "`new` puede ocultar un miembro de la base mediante otro miembro del mismo nombre."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/polimorfismo",
        "label": "Polimorfismo",
        "description": "El polimorfismo permite invocar un mismo contrato en objetos con comportamientos distintos."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/interface",
        "label": "interface",
        "description": "Una interfaz define operaciones o propiedades que pueden ofrecer tipos diferentes."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/implementacion-explicita",
        "label": "Implementación explícita",
        "description": "Una implementación explícita indica la interfaz a la que pertenece el miembro. Se invoca por medio de esa interfaz."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/default-interface",
        "label": "Miembros predeterminados",
        "description": "Una interfaz puede aportar un cuerpo predeterminado para un miembro."
      },
      {
        "id": "lenguajes/csharp/herencia-e-interfaces/composicion",
        "label": "Composición e inyección por constructor",
        "description": "La composición construye un objeto a partir de otros. Con la inyección por constructor, el objeto recibe el colaborador del que depende."
      }
    ]
  },
  {
    "key": "tipos-definidos",
    "label": "Struct, enum y records",
    "children": [
      {
        "id": "lenguajes/csharp/tipos-definidos/definicion",
        "label": "Definición",
        "description": "`struct` declara un tipo de valor, `enum` nombra un conjunto de valores enteros y `record` expresa datos con igualdad generada."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/struct",
        "label": "struct",
        "description": "`struct` declara un tipo de valor. Al asignarlo a otra variable, se copian sus campos."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/readonly-struct",
        "label": "readonly struct",
        "description": "`readonly struct` indica que los miembros de instancia no cambian el estado propio de la estructura."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/enum",
        "label": "enum y Flags",
        "description": "`enum` da nombres a valores enteros. Con `Flags` se pueden representar combinaciones si cada indicador independiente ocupa un bit."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/record-class",
        "label": "record class",
        "description": "`record class` es un tipo de referencia con igualdad por valor generada a partir de sus miembros."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/record-struct",
        "label": "record struct",
        "description": "`record struct` combina copia por valor con los miembros generados de un record."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/with",
        "label": "with y copia no profunda",
        "description": "`with` crea una copia con las modificaciones indicadas. En un record con miembros de referencia, la copia por defecto comparte los objetos referidos."
      },
      {
        "id": "lenguajes/csharp/tipos-definidos/igualdad",
        "label": "Igualdad estructural",
        "description": "La igualdad generada de un record compara sus miembros mediante los comparadores de sus respectivos tipos."
      }
    ]
  },
  {
    "key": "genericos",
    "label": "Genéricos",
    "children": [
      {
        "id": "lenguajes/csharp/genericos/definicion",
        "label": "Definición",
        "description": "Los genéricos permiten escribir tipos y métodos que trabajan con un tipo indicado al usarlos."
      },
      {
        "id": "lenguajes/csharp/genericos/tipos-genericos",
        "label": "Tipos genéricos",
        "description": "Un tipo genérico puede usar su parámetro de tipo en campos, propiedades, parámetros y retornos."
      },
      {
        "id": "lenguajes/csharp/genericos/metodos-genericos",
        "label": "Métodos genéricos",
        "description": "Un método genérico declara sus propios parámetros de tipo. El compilador puede inferirlos a partir de los argumentos de una llamada."
      },
      {
        "id": "lenguajes/csharp/genericos/restricciones",
        "label": "Restricciones where",
        "description": "Una cláusula `where` declara capacidades o categorías que debe cumplir el argumento de tipo."
      },
      {
        "id": "lenguajes/csharp/genericos/varianza",
        "label": "Covarianza y contravarianza",
        "description": "La covarianza permite usar un contrato productor de un tipo derivado donde se espera uno de base. La contravarianza permite usar un consumidor de base para valores derivados."
      },
      {
        "id": "lenguajes/csharp/genericos/matematica-generica",
        "label": "static abstract y matemática genérica",
        "description": "Las interfaces con miembros estáticos abstractos permiten expresar operaciones como un operador disponible para un parámetro de tipo."
      }
    ]
  },
  {
    "key": "colecciones",
    "label": "Colecciones",
    "children": [
      {
        "id": "lenguajes/csharp/colecciones/definicion",
        "label": "Definición",
        "description": "Las colecciones agrupan elementos y ofrecen operaciones específicas. Una lista usa posiciones y un diccionario permite buscar por clave."
      },
      {
        "id": "lenguajes/csharp/colecciones/ienumerable",
        "label": "IEnumerable e IEnumerator",
        "description": "`IEnumerable<T>` proporciona un enumerador. En cada paso, `MoveNext()` indica si se puede consultar `Current`."
      },
      {
        "id": "lenguajes/csharp/colecciones/list",
        "label": "List<T>",
        "description": "`List<T>` guarda elementos en orden y permite acceder por índice. Su tamaño varía al agregar o quitar elementos."
      },
      {
        "id": "lenguajes/csharp/colecciones/dictionary",
        "label": "Dictionary<TKey,TValue>",
        "description": "`Dictionary<TKey,TValue>` asocia claves únicas con valores."
      },
      {
        "id": "lenguajes/csharp/colecciones/hashset",
        "label": "HashSet<T>",
        "description": "`HashSet<T>` modela un conjunto de valores únicos según un comparador de igualdad."
      },
      {
        "id": "lenguajes/csharp/colecciones/queue",
        "label": "Queue<T>",
        "description": "`Queue<T>` entrega primero el elemento que entró primero."
      },
      {
        "id": "lenguajes/csharp/colecciones/stack",
        "label": "Stack<T>",
        "description": "`Stack<T>` entrega primero el elemento agregado en último lugar."
      },
      {
        "id": "lenguajes/csharp/colecciones/linked-list",
        "label": "LinkedList<T>",
        "description": "`LinkedList<T>` guarda nodos enlazados en ambos sentidos. Se puede insertar con relación a un nodo que ya se conoce."
      },
      {
        "id": "lenguajes/csharp/colecciones/ordenadas",
        "label": "SortedDictionary y SortedSet",
        "description": "`SortedDictionary` recorre pares ordenados por clave. `SortedSet` conserva elementos únicos y los recorre según su comparador."
      },
      {
        "id": "lenguajes/csharp/colecciones/solo-lectura",
        "label": "IReadOnlyCollection y solo lectura",
        "description": "`IReadOnlyCollection<T>` expone el conteo y el recorrido. Una vista de solo lectura puede reflejar cambios realizados en la colección original."
      },
      {
        "id": "lenguajes/csharp/colecciones/comparadores",
        "label": "Igualdad y comparadores",
        "description": "Un comparador de igualdad decide qué valores deben considerarse equivalentes. Un comparador de orden decide cuál va primero."
      },
      {
        "id": "lenguajes/csharp/colecciones/inmutables",
        "label": "Colecciones inmutables",
        "description": "Una colección inmutable conserva su contenido. Una operación de cambio devuelve otra colección con el resultado."
      }
    ]
  },
  {
    "key": "algoritmos",
    "label": "Estructuras y algoritmos",
    "children": [
      {
        "id": "lenguajes/csharp/algoritmos/definicion",
        "label": "Definición",
        "description": "Una estructura de datos organiza valores. Un algoritmo define pasos para resolver un problema sobre esos valores."
      },
      {
        "id": "lenguajes/csharp/algoritmos/busqueda",
        "label": "Búsqueda lineal y binaria",
        "description": "La búsqueda lineal revisa elementos en orden. La binaria reduce a la mitad el intervalo de búsqueda en cada paso cuando los datos están ordenados."
      },
      {
        "id": "lenguajes/csharp/algoritmos/ordenamiento",
        "label": "Ordenamiento",
        "description": "El ordenamiento por inserción recorre el array y coloca cada elemento en la posición que le corresponde dentro del prefijo ordenado."
      },
      {
        "id": "lenguajes/csharp/algoritmos/vectores-paralelos",
        "label": "Vectores paralelos y objetos",
        "description": "Los arrays paralelos asocian valores mediante la misma posición en varios arrays. Una colección de objetos reúne los datos de cada elemento en una sola entrada."
      },
      {
        "id": "lenguajes/csharp/algoritmos/lista-enlazada",
        "label": "Lista enlazada manual",
        "description": "Una lista enlazada guarda en cada nodo el valor y una referencia al siguiente nodo."
      },
      {
        "id": "lenguajes/csharp/algoritmos/pila-cola",
        "label": "Pila y cola manual",
        "description": "Una pila enlazada agrega y retira por la cabecera. Una cola enlazada agrega por el extremo final y retira por la cabecera."
      },
      {
        "id": "lenguajes/csharp/algoritmos/arbol-binario",
        "label": "Árbol binario",
        "description": "En un árbol binario de búsqueda, cada nodo tiene como máximo dos hijos. Los valores menores van a la izquierda y los mayores a la derecha según la regla elegida."
      },
      {
        "id": "lenguajes/csharp/algoritmos/recorrido-arbol",
        "label": "Recorrido de árboles",
        "description": "Inorden visita izquierda, raíz y derecha. Preorden visita la raíz antes de recorrer sus dos hijos."
      },
      {
        "id": "lenguajes/csharp/algoritmos/complejidad",
        "label": "Complejidad temporal y espacial",
        "description": "La complejidad temporal describe cómo crece el trabajo con la entrada. La espacial describe cómo crece la memoria adicional."
      }
    ]
  }
];
