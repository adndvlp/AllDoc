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
  },
  {
    "key": "patrones",
    "label": "Patrones",
    "children": [
      {
        "id": "lenguajes/csharp/patrones/definicion",
        "label": "Definición",
        "description": "Un patrón prueba el tipo, valor o forma de una expresión con `is` o `switch`."
      },
      {
        "id": "lenguajes/csharp/patrones/tipo-constante",
        "label": "Patrones de tipo y constantes",
        "description": "Un patrón de tipo comprueba compatibilidad. Un patrón constante reconoce un valor fijo como cero o `null`."
      },
      {
        "id": "lenguajes/csharp/patrones/relacionales-logicos",
        "label": "Patrones relacionales y lógicos",
        "description": "Los patrones relacionales comparan con un límite constante. `and`, `or` y `not` combinan coincidencias."
      },
      {
        "id": "lenguajes/csharp/patrones/propiedad",
        "label": "Patrones de propiedad",
        "description": "Un patrón de propiedad comprueba miembros por su nombre y requiere un valor exterior presente."
      },
      {
        "id": "lenguajes/csharp/patrones/posicionales",
        "label": "Patrones posicionales",
        "description": "Un patrón posicional comprueba componentes en el orden de una tupla o de su deconstrucción."
      },
      {
        "id": "lenguajes/csharp/patrones/lista",
        "label": "Patrones de lista",
        "description": "Un patrón de lista compara longitud y posiciones de una secuencia indexable. Una porción `..` permite elementos intermedios."
      },
      {
        "id": "lenguajes/csharp/patrones/switch-expression",
        "label": "switch expression y exhaustividad",
        "description": "Una expresión `switch` devuelve el valor del primer brazo que coincide. El descarte `_` cubre valores restantes."
      },
      {
        "id": "lenguajes/csharp/patrones/when",
        "label": "Guards when",
        "description": "La guarda `when` añade una condición booleana que se evalúa después del patrón."
      }
    ]
  },
  {
    "key": "delegados-y-eventos",
    "label": "Delegados y eventos",
    "children": [
      {
        "id": "lenguajes/csharp/delegados-y-eventos/definicion",
        "label": "Definición",
        "description": "Un delegado representa operaciones que comparten una firma. Puedes guardarlo, pasarlo como argumento e invocarlo después."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/delegate",
        "label": "delegate",
        "description": "La declaración `delegate` crea un tipo con nombre y una firma propia. Los métodos compatibles se pueden asignar a ese tipo."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/action-func",
        "label": "Action y Func",
        "description": "`Action` describe una operación sin resultado. En `Func`, el último argumento de tipo identifica el resultado."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/predicate",
        "label": "Predicate",
        "description": "`Predicate<T>` recibe un elemento y devuelve una condición booleana. `Array.FindAll` acepta ese delegado como criterio de selección."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/lambda",
        "label": "Expresiones lambda",
        "description": "Una lambda declara una operación breve con una expresión o un bloque. El tipo de destino ayuda a inferir sus parámetros."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/closures",
        "label": "Capturas y closures",
        "description": "Una lambda puede capturar una variable de su entorno. Al invocarla observa el valor actual de esa variable."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/event",
        "label": "Eventos y suscripción",
        "description": "Un evento permite suscribirse a una notificación. La clase que lo declara decide cuándo emitirla."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/event-handler",
        "label": "EventHandler",
        "description": "`EventHandler<TEventArgs>` ofrece una firma común para identificar el emisor y enviar datos junto a un aviso."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/extension-methods",
        "label": "Métodos de extensión",
        "description": "Un método estático con `this` en el primer parámetro puede llamarse con sintaxis de instancia si está en ámbito."
      },
      {
        "id": "lenguajes/csharp/delegados-y-eventos/extension-blocks",
        "label": "Bloques de extensión",
        "description": "C# 14 reúne miembros relacionados en un bloque `extension`. También permite definir propiedades de extensión."
      }
    ]
  },
  {
    "key": "linq",
    "label": "LINQ",
    "children": [
      {
        "id": "lenguajes/csharp/linq/definicion",
        "label": "Definición",
        "description": "LINQ reúne operadores tipados para seleccionar, ordenar y combinar datos."
      },
      {
        "id": "lenguajes/csharp/linq/sintaxis",
        "label": "Sintaxis de consulta y de métodos",
        "description": "Puedes escribir algunas consultas con cláusulas como `from` y `where`, o con métodos. El compilador traduce las cláusulas a llamadas."
      },
      {
        "id": "lenguajes/csharp/linq/where",
        "label": "Where",
        "description": "`Where` selecciona los elementos que cumplen un predicado. En LINQ to Objects el filtro se aplica al recorrer la consulta."
      },
      {
        "id": "lenguajes/csharp/linq/select",
        "label": "Select y SelectMany",
        "description": "`Select` proyecta un resultado por elemento. `SelectMany` concatena los elementos de las secuencias proyectadas."
      },
      {
        "id": "lenguajes/csharp/linq/order-by",
        "label": "OrderBy y ThenBy",
        "description": "`OrderBy` establece el criterio principal y `ThenBy` agrega un criterio para los empates."
      },
      {
        "id": "lenguajes/csharp/linq/group-by",
        "label": "GroupBy",
        "description": "`GroupBy` reúne elementos por una clave común. Cada grupo ofrece su clave y sus elementos."
      },
      {
        "id": "lenguajes/csharp/linq/join",
        "label": "Join y GroupJoin",
        "description": "`Join` devuelve pares con claves coincidentes. `GroupJoin` asocia cada elemento izquierdo con su grupo, que puede estar vacío."
      },
      {
        "id": "lenguajes/csharp/linq/conjuntos",
        "label": "Distinct y operaciones de conjuntos",
        "description": "`Distinct` elimina duplicados. `Union`, `Intersect` y `Except` combinan secuencias según un criterio de igualdad."
      },
      {
        "id": "lenguajes/csharp/linq/any-all",
        "label": "Any y All",
        "description": "`Any` pregunta si hay una coincidencia. `All` pregunta si cada elemento cumple la condición."
      },
      {
        "id": "lenguajes/csharp/linq/agregaciones",
        "label": "Count y agregaciones",
        "description": "`Count` devuelve la cantidad de elementos. `Sum`, `Min`, `Max` y `Average` resumen valores."
      },
      {
        "id": "lenguajes/csharp/linq/first",
        "label": "First y FirstOrDefault",
        "description": "`First` obtiene el primer resultado y falla si falta. `FirstOrDefault` devuelve un valor predeterminado cuando no encuentra elementos."
      },
      {
        "id": "lenguajes/csharp/linq/single",
        "label": "Single y SingleOrDefault",
        "description": "`Single` exige una coincidencia. `SingleOrDefault` admite cero coincidencias y rechaza las coincidencias múltiples."
      },
      {
        "id": "lenguajes/csharp/linq/paginacion",
        "label": "Skip y Take",
        "description": "`Skip` descarta elementos de la secuencia y `Take` limita los siguientes."
      },
      {
        "id": "lenguajes/csharp/linq/materializacion",
        "label": "ToList, ToArray y ToDictionary",
        "description": "Estos operadores ejecutan una consulta y guardan sus resultados en una lista, array o diccionario."
      },
      {
        "id": "lenguajes/csharp/linq/ejecucion-diferida",
        "label": "Ejecución diferida",
        "description": "Una consulta diferida conserva las operaciones y lee la fuente al enumerarla. Una enumeración posterior puede observar cambios en la fuente."
      },
      {
        "id": "lenguajes/csharp/linq/queryable",
        "label": "IEnumerable e IQueryable",
        "description": "`IEnumerable<T>` permite recorrer elementos. `IQueryable<T>` expone una expresión y un proveedor que puede interpretarla."
      }
    ]
  },
  {
    "key": "excepciones-y-recursos",
    "label": "Excepciones y recursos",
    "children": [
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/definicion",
        "label": "Definición",
        "description": "Una excepción interrumpe el flujo habitual y se propaga hasta un controlador compatible."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/try-catch",
        "label": "try y catch",
        "description": "`try` delimita instrucciones que pueden fallar. `catch` maneja una excepción compatible con su tipo."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/catch-filtros",
        "label": "Catch múltiple y filtros",
        "description": "Puedes encadenar controladores y usar `when` para evaluar una condición adicional."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/finally",
        "label": "finally",
        "description": "`finally` ejecuta instrucciones de limpieza al salir del bloque por retorno, flujo normal o propagación de una excepción."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/throw",
        "label": "throw y relanzamiento",
        "description": "`throw` inicia una excepción. Dentro de su `catch`, `throw;` la vuelve a propagar conservando el punto original de la traza."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/excepciones-propias",
        "label": "Excepciones propias",
        "description": "Una excepción propia expresa un fallo que el llamador necesita distinguir por su tipo."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/using-dispose",
        "label": "IDisposable y using",
        "description": "`using` llama a `Dispose` al salir del ámbito del recurso, incluso si la operación falla."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/await-using",
        "label": "IAsyncDisposable y await using",
        "description": "`await using` espera a que se complete `DisposeAsync` al salir del ámbito."
      },
      {
        "id": "lenguajes/csharp/excepciones-y-recursos/validacion",
        "label": "Errores esperables y validación",
        "description": "Un método `Try` permite informar que un dato esperado no pudo convertirse o no cumple un criterio."
      }
    ]
  },
  {
    "key": "biblioteca-estandar",
    "label": "Biblioteca estándar",
    "children": [
      {
        "id": "lenguajes/csharp/biblioteca-estandar/definicion",
        "label": "Definición",
        "description": "La biblioteca estándar de .NET ofrece tipos y operaciones para trabajar con fechas, colecciones, formatos y entrada o salida."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/math",
        "label": "Math y redondeo",
        "description": "`Math` reúne operaciones numéricas. `Math.Round` admite distintas reglas para redondear un empate."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/fecha-hora",
        "label": "DateTime y DateTimeOffset",
        "description": "`DateTime` representa una fecha y hora con un `Kind`. `DateTimeOffset` conserva también el desplazamiento respecto a UTC."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/tiempo",
        "label": "DateOnly, TimeOnly y TimeSpan",
        "description": "`DateOnly` guarda una fecha de calendario, `TimeOnly` una hora del día y `TimeSpan` una duración."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/guid",
        "label": "Guid",
        "description": "Un `Guid` es un identificador de 128 bits con varias representaciones textuales."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/random",
        "label": "Random y semilla",
        "description": "`Random` produce números pseudoaleatorios. Una semilla fija permite repetir la secuencia bajo la misma implementación y llamadas."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/cultura",
        "label": "CultureInfo",
        "description": "`CultureInfo` representa convenciones regionales, como los separadores numéricos y los formatos de fecha."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/json",
        "label": "JSON con System.Text.Json",
        "description": "`JsonSerializer` convierte objetos de .NET en JSON y reconstruye objetos de un tipo conocido. Las opciones controlan detalles como el nombre de las propiedades."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/regex",
        "label": "Expresiones regulares",
        "description": "Una expresión regular describe un patrón de texto que puedes buscar o usar para validar una entrada."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/archivos",
        "label": "Path, File y Directory",
        "description": "`Path` compone rutas, `Directory` organiza directorios y `File` lee o escribe archivos."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/streams",
        "label": "Stream y MemoryStream",
        "description": "Un `Stream` transporta bytes. `MemoryStream` los guarda en memoria y permite reposicionar el cursor."
      },
      {
        "id": "lenguajes/csharp/biblioteca-estandar/http-client",
        "label": "HttpClient",
        "description": "`HttpClient` envía peticiones HTTP y recibe respuestas. Quien llama decide cómo interpretar el estado y el contenido."
      }
    ]
  },
  {
    "key": "asincronia-y-concurrencia",
    "label": "Asincronía y concurrencia",
    "children": [
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/definicion",
        "label": "Definición",
        "description": "La asincronía permite esperar una operación sin detener el flujo en una espera síncrona. Varias operaciones concurrentes pueden estar en curso."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/task",
        "label": "Task y Task<T>",
        "description": "`Task` representa la finalización de una operación. `Task<T>` representa además un valor devuelto."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/async-await",
        "label": "async y await",
        "description": "Un método `async` puede usar `await` para continuar cuando la operación esperada termina."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/when-all-any",
        "label": "Task.WhenAll y WhenAny",
        "description": "`WhenAll` termina cuando concluyen todas las tareas suministradas. `WhenAny` devuelve la tarea que acaba primero."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/cancelacion",
        "label": "CancellationToken",
        "description": "Un `CancellationToken` comunica una petición de cancelación. La operación coopera al consultar el token o pasarlo a una API que lo admite."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/errores-async",
        "label": "Excepciones asíncronas",
        "description": "Un método asíncrono que devuelve `Task` comunica el fallo por esa tarea. Al esperarla, el llamador puede capturarlo."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/async-streams",
        "label": "IAsyncEnumerable y await foreach",
        "description": "`IAsyncEnumerable<T>` permite producir elementos conforme están disponibles. El consumidor avanza con `await foreach`."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/value-task",
        "label": "ValueTask",
        "description": "`ValueTask<T>` puede contener un valor inmediato o una operación pendiente. Su utilidad depende de cuántas operaciones terminan de inmediato."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/task-run",
        "label": "Task.Run y CPU",
        "description": "`Task.Run` encola trabajo en el grupo de hilos. Sirve para apartar un cálculo cuando el llamador debe mantenerse receptivo."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/thread",
        "label": "Thread y sincronización",
        "description": "`Thread` representa un hilo administrado. `Start` lo inicia y `Join` espera su finalización de forma bloqueante."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/sincronizacion",
        "label": "lock e Interlocked",
        "description": "`lock` protege una sección crítica cuando todos los participantes usan el mismo bloqueo. `Interlocked` ofrece operaciones atómicas sobre una ubicación."
      },
      {
        "id": "lenguajes/csharp/asincronia-y-concurrencia/concurrentes",
        "label": "Colecciones concurrentes",
        "description": "Las colecciones concurrentes ofrecen operaciones diseñadas para usarse desde varios hilos."
      }
    ]
  },
  {
    "key": "proyectos-y-paquetes",
    "label": "Proyectos y paquetes",
    "children": [
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/definicion",
        "label": "Definición",
        "description": "Un proyecto de .NET reúne los archivos que se compilan juntos. Una solución agrupa proyectos para restaurarlos, compilarlos y probarlos como conjunto."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/namespaces",
        "label": "Namespaces y using",
        "description": "Un `namespace` agrupa tipos por nombre. `using` permite usar sus nombres cortos en el archivo que los importa."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/global-using",
        "label": "global using y aliases",
        "description": "Una directiva `global using` aplica a todo el proyecto. Un alias asigna un nombre corto a un tipo o espacio de nombres."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/csproj",
        "label": "csproj y TFM",
        "description": "El `.csproj` declara el SDK, el tipo de salida y las referencias. El TFM `net10.0` selecciona las API objetivo de .NET 10."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/sdk",
        "label": "SDK y global.json",
        "description": "`global.json` controla qué SDK selecciona la CLI al ejecutar comandos desde el proyecto."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/soluciones",
        "label": "Soluciones y referencias",
        "description": "La solución `.slnx` enumera los proyectos que se trabajan en conjunto. Cada `ProjectReference` declara una dependencia directa entre proyectos."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/cli",
        "label": "dotnet restore, build y run",
        "description": "`restore` resuelve dependencias, `build` compila y `run` ejecuta un proyecto de aplicación."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/nuget",
        "label": "NuGet y PackageReference",
        "description": "`PackageReference` declara una dependencia NuGet en el `.csproj`. Al restaurar, NuGet incluye las dependencias transitivas de los paquetes."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/versionado",
        "label": "Versionado y lockfile",
        "description": "`packages.lock.json` registra el grafo resuelto, incluidas las versiones transitivas. `--locked-mode` comprueba que puede restaurarse ese mismo grafo."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/file-based-apps",
        "label": "File-based apps",
        "description": "El SDK de .NET 10 permite ejecutar un archivo `.cs` directamente desde la CLI. Sirve para programas cortos con una entrada bien definida."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/publish",
        "label": "dotnet publish",
        "description": "`dotnet publish` prepara una carpeta con la aplicación, sus dependencias y la configuración de ejecución."
      },
      {
        "id": "lenguajes/csharp/proyectos-y-paquetes/depuracion",
        "label": "Depuración",
        "description": "Un punto de interrupción detiene temporalmente el programa para inspeccionar variables y recorrer la ejecución."
      }
    ]
  },
  {
    "key": "metaprogramacion",
    "label": "Metaprogramación",
    "children": [
      {
        "id": "lenguajes/csharp/metaprogramacion/definicion",
        "label": "Definición",
        "description": "La metaprogramación usa información sobre el código y sus tipos para inspeccionarlos, interpretarlos o generar código."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/atributos",
        "label": "Atributos",
        "description": "Un atributo añade metadatos a una declaración. Un consumidor puede leer esos metadatos y decidir qué hacer con ellos."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/reflexion",
        "label": "Reflexión",
        "description": "La reflexión inspecciona tipos y miembros en ejecución. También puede crear instancias y consultar propiedades cuya identidad se conoce al ejecutar."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/expression-trees",
        "label": "Árboles de expresión",
        "description": "Un árbol de expresión representa una lambda como nodos que describen sus operaciones. El código puede recorrerlos o convertir el árbol en un delegado."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/preprocesador",
        "label": "Directivas de preprocesador",
        "description": "`#if` incluye un bloque durante la compilación cuando se cumple su condición sobre símbolos como `DEBUG`."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/xml-doc",
        "label": "Comentarios XML",
        "description": "Los comentarios con `///` documentan tipos y miembros. El compilador puede recoger sus etiquetas en un archivo XML que consumen los editores y generadores de documentación."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/roslyn",
        "label": "Roslyn y análisis estático",
        "description": "Roslyn expone los árboles sintácticos, símbolos y diagnósticos del compilador. El análisis estático inspecciona el código sin ejecutar el programa analizado."
      },
      {
        "id": "lenguajes/csharp/metaprogramacion/generadores",
        "label": "Source generators y analizadores",
        "description": "Un generador de código fuente aporta archivos a la compilación. Un analizador examina el código y emite diagnósticos sobre reglas concretas."
      }
    ]
  },
  {
    "key": "memoria-e-interoperabilidad",
    "label": "Memoria e interoperabilidad",
    "children": [
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/definicion",
        "label": "Definición",
        "description": "Una vista de memoria permite trabajar con una porción de datos existente. La interoperabilidad conecta un programa administrado con bibliotecas de otra plataforma o lenguaje."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/gc",
        "label": "GC y vida útil",
        "description": "El recolector de basura recupera memoria administrada de objetos que ya no son alcanzables. La vida útil de recursos como archivos se gestiona además con sus contratos de liberación."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/span",
        "label": "Span<T> y ReadOnlySpan<T>",
        "description": "`Span<T>` ofrece una vista mutable de memoria contigua. `ReadOnlySpan<T>` ofrece una vista de solo lectura de la misma región."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/memory",
        "label": "Memory<T>",
        "description": "`Memory<T>` representa una región que se puede guardar en un campo o conservar durante una operación asíncrona. Su propiedad `Span` abre una vista acotada para acceder a los datos."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/ref-struct",
        "label": "ref struct y scoped",
        "description": "Un `ref struct` puede contener referencias cuya vida útil debe acotar el compilador. `scoped` indica que una referencia queda limitada al ámbito de la declaración o llamada."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/stackalloc",
        "label": "stackalloc",
        "description": "`stackalloc` reserva un bloque de duración acotada en la pila. Con `Span<T>` puedes usarlo desde código seguro."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/unsafe",
        "label": "unsafe y punteros",
        "description": "Un contexto `unsafe` habilita operaciones como tomar una dirección y desreferenciar un puntero. El proyecto que las compila debe permitir código unsafe."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/p-invoke",
        "label": "P/Invoke",
        "description": "P/Invoke permite que C# llame a una función exportada por una biblioteca nativa. La declaración debe coincidir con su ABI, incluidos los tipos de la firma y la convención de llamada."
      },
      {
        "id": "lenguajes/csharp/memoria-e-interoperabilidad/trimming-aot",
        "label": "Trimming y AOT",
        "description": "El trimming elimina código que el publicador considera inalcanzable. Native AOT compila a código nativo al publicar para una plataforma concreta."
      }
    ]
  },
  {
    "key": "pruebas",
    "label": "Pruebas",
    "children": [
      {
        "id": "lenguajes/csharp/pruebas/definicion",
        "label": "Definición",
        "description": "Una prueba automatizada prepara un caso, ejecuta el código y comprueba su comportamiento con aserciones."
      },
      {
        "id": "lenguajes/csharp/pruebas/unitarias",
        "label": "Pruebas unitarias y AAA",
        "description": "AAA organiza una prueba en preparar (`Arrange`), actuar (`Act`) y comprobar (`Assert`)."
      },
      {
        "id": "lenguajes/csharp/pruebas/xunit",
        "label": "xUnit Fact y Theory",
        "description": "`[Fact]` define un caso individual. `[Theory]` ejecuta el mismo comportamiento para cada conjunto de datos, como los de `[InlineData]`."
      },
      {
        "id": "lenguajes/csharp/pruebas/dobles",
        "label": "Dobles y dependencias",
        "description": "Un doble controlado sustituye una dependencia externa durante la prueba. Inyectar `TimeProvider` permite elegir el reloj del informe."
      },
      {
        "id": "lenguajes/csharp/pruebas/integracion",
        "label": "Pruebas de integración",
        "description": "Una prueba de integración verifica el comportamiento de componentes conectados a través de sus interfaces reales."
      },
      {
        "id": "lenguajes/csharp/pruebas/dotnet-test",
        "label": "dotnet test",
        "description": "`dotnet test` descubre y ejecuta las pruebas del proyecto o de la solución. `--filter` selecciona casos por una expresión."
      },
      {
        "id": "lenguajes/csharp/pruebas/tdd",
        "label": "TDD y regresiones",
        "description": "En TDD, escribes una prueba que falla por la regla que falta, implementas la regla y luego reorganizas el código manteniendo la prueba en verde."
      }
    ]
  },
  {
    "key": "aspnet-core",
    "label": "ASP.NET Core",
    "children": [
      {
        "id": "lenguajes/csharp/aspnet-core/definicion",
        "label": "Definición",
        "description": "ASP.NET Core permite crear aplicaciones HTTP con .NET. Una misma aplicación puede ofrecer páginas HTML y una API JSON."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/hosting",
        "label": "Hosting y Program.cs",
        "description": "`WebApplication.CreateBuilder` prepara el host, la configuración y los servicios. `Build` crea la aplicación y `Run` la pone a escuchar con Kestrel."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/middleware",
        "label": "Middleware",
        "description": "El middleware compone la canalización HTTP. Puede actuar antes o después del siguiente componente y también terminar la petición."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/routing",
        "label": "Routing",
        "description": "El enrutamiento selecciona un endpoint por método HTTP y patrón de URL. La restricción `{id:int}` exige que el segmento se pueda interpretar como entero."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/minimal-apis",
        "label": "Minimal APIs",
        "description": "Una Minimal API asocia un método HTTP y una ruta con una función. `MapGroup` permite que varios endpoints compartan un prefijo."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/mvc",
        "label": "MVC",
        "description": "MVC organiza la vista HTML, el modelo que recibe y la acción que procesa la petición."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/controladores",
        "label": "Controladores y acciones",
        "description": "Un controlador agrupa acciones HTTP. Los atributos de ruta y verbo indican qué peticiones llegan a cada acción."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/razor",
        "label": "Razor, vistas y modelos",
        "description": "Razor combina HTML y C# para renderizar una vista. `@model` declara el tipo de datos que la vista espera."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/model-binding",
        "label": "Model binding y validación",
        "description": "El enlazado de modelos toma datos de una petición y los convierte en parámetros o propiedades. La validación comprueba el contrato de esos valores."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/di",
        "label": "DI y ciclos de vida",
        "description": "La inyección de dependencias entrega los servicios a sus consumidores. `Transient` crea una instancia por resolución, `Scoped` una por alcance y `Singleton` una por aplicación."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/configuracion",
        "label": "Configuración y logging",
        "description": "ASP.NET Core combina fuentes de configuración y permite enlazar una sección a un tipo de opciones. `ILogger<T>` registra eventos con una categoría y propiedades estructuradas."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/identity",
        "label": "Autenticación e Identity",
        "description": "La autenticación identifica a la persona que hace la petición. ASP.NET Core Identity administra cuentas, contraseñas y sesiones."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/autorizacion",
        "label": "Autorización, roles y propiedad de recursos",
        "description": "La autorización decide qué acción puede realizar una cuenta autenticada. Una política puede exigir un rol y una consulta puede restringir el acceso a las filas que pertenecen a esa cuenta."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/seguridad",
        "label": "Seguridad HTTP y antiforgery",
        "description": "Antiforgery comprueba que una petición con credenciales automáticas, como una cookie, presenta también un token asociado a la sesión. Ayuda a prevenir la falsificación de peticiones entre sitios (CSRF)."
      },
      {
        "id": "lenguajes/csharp/aspnet-core/pruebas-http",
        "label": "Pruebas HTTP",
        "description": "Una prueba de integración HTTP arranca la aplicación con un host de pruebas y verifica sus rutas con `HttpClient`."
      }
    ]
  },
  {
    "key": "acceso-a-datos",
    "label": "Acceso a datos",
    "children": [
      {
        "id": "lenguajes/csharp/acceso-a-datos/definicion",
        "label": "Definición",
        "description": "La capa de acceso a datos consulta y guarda el estado en un motor externo a los objetos del programa. En `todo-web`, EF Core usa un archivo SQLite."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/ado-net",
        "label": "ADO.NET y conexiones",
        "description": "ADO.NET permite abrir una conexión con un proveedor, enviar comandos y leer los resultados directamente. `SqlConnection` es la conexión del proveedor de SQL Server."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/parametros-sql",
        "label": "Comandos parametrizados",
        "description": "Un comando parametrizado declara los marcadores en el SQL y enlaza los valores por separado. Cada parámetro puede especificar el tipo y la longitud."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/crud",
        "label": "Lectura y CRUD",
        "description": "CRUD reúne las operaciones de alta, lectura, actualización y borrado. La API de tareas las expone con `POST`, `GET`, `PUT` y `DELETE`."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/transacciones",
        "label": "Transacciones",
        "description": "Una transacción agrupa operaciones que se confirman juntas. Si se revierte, los cambios de esa unidad de trabajo se descartan."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/ef-core",
        "label": "EF Core y DbContext",
        "description": "EF Core representa las tablas y relaciones como un modelo de entidades. `DbContext` mantiene la conexión y la unidad de trabajo que usa la aplicación."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/db-set",
        "label": "DbSet y relaciones",
        "description": "Cada `DbSet<T>` permite consultar y escribir entidades de un tipo. Una clave externa vincula cada tarea con su usuario."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/migraciones",
        "label": "Migraciones",
        "description": "Una migración describe una transición del esquema a partir del modelo. EF Core lleva un registro de las migraciones aplicadas a cada base."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/consultas",
        "label": "Consultas traducidas y tracking",
        "description": "El proveedor traduce las expresiones LINQ compatibles a SQL. `AsNoTracking` evita conservar estado de seguimiento de las entidades cuando solo se leen."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/guardar",
        "label": "SaveChangesAsync",
        "description": "`Add` registra una entidad nueva en el contexto. `SaveChangesAsync` envía esos cambios al proveedor y recoge valores generados, como el ID."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/proveedores",
        "label": "SQLite y SQL Server",
        "description": "SQLite almacena datos en un archivo que la aplicación abre directamente. SQL Server usa un servicio de base de datos al que se conecta el cliente."
      },
      {
        "id": "lenguajes/csharp/acceso-a-datos/pruebas-datos",
        "label": "Pruebas con SQLite",
        "description": "Una prueba de datos comprueba el esquema, las consultas y las escrituras contra el proveedor que usa la aplicación. Un archivo temporal permite reutilizar la base entre dos hosts de prueba."
      }
    ]
  },
  {
    "key": "windows-forms",
    "label": "Windows Forms",
    "children": [
      {
        "id": "lenguajes/csharp/windows-forms/definicion",
        "label": "Definición",
        "description": "Windows Forms es un framework de escritorio para Windows. Una ventana contiene controles y procesa sus eventos en el hilo de interfaz."
      },
      {
        "id": "lenguajes/csharp/windows-forms/proyecto",
        "label": "Proyecto Windows",
        "description": "Un proyecto SDK de WinForms indica el destino Windows y habilita las referencias del framework de escritorio."
      },
      {
        "id": "lenguajes/csharp/windows-forms/form-eventos",
        "label": "Form y eventos",
        "description": "`Form` representa la ventana. Los controladores suscritos reciben notificaciones cuando el usuario actúa sobre los controles."
      },
      {
        "id": "lenguajes/csharp/windows-forms/label-button",
        "label": "Label y Button",
        "description": "`Label` muestra texto informativo. `Button` dispara `Click` y permite modificar la etiqueta desde el controlador."
      },
      {
        "id": "lenguajes/csharp/windows-forms/textbox",
        "label": "TextBox",
        "description": "`TextBox` captura texto editable. Su propiedad `Text` contiene la entrada que el formulario recibe."
      },
      {
        "id": "lenguajes/csharp/windows-forms/checkbox-radio",
        "label": "CheckBox y RadioButton",
        "description": "`CheckBox` guarda una selección independiente. Los `RadioButton` del mismo contenedor permiten elegir una opción del grupo."
      },
      {
        "id": "lenguajes/csharp/windows-forms/combobox",
        "label": "ComboBox",
        "description": "`ComboBox` reúne varias opciones en una lista desplegable. `SelectedItem` indica la elección activa."
      },
      {
        "id": "lenguajes/csharp/windows-forms/disenador",
        "label": "Diseñador y propiedades",
        "description": "El diseñador visual edita las propiedades y la disposición de los controles. La inicialización pertenece a la clase parcial del formulario."
      }
    ]
  },
  {
    "key": "arquitectura-y-despliegue",
    "label": "Arquitectura y despliegue",
    "children": [
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/definicion",
        "label": "Definición",
        "description": "La arquitectura organiza responsabilidades y dependencias. El despliegue dispone el ejecutable, su configuración y sus datos para que el servicio pueda recibir peticiones."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/capas",
        "label": "Capas y dependencias",
        "description": "Una capa agrupa una responsabilidad. En todo-web, los endpoints procesan HTTP, el servicio coordina las tareas y EF Core hace las consultas."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/dominio",
        "label": "DTO, dominio y servicios",
        "description": "Un DTO expresa el contrato de entrada o salida. El dominio representa el estado y las reglas que la aplicación aplica alrededor de esos datos."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/repositorios",
        "label": "Repositorios y límites",
        "description": "Un repositorio define operaciones de acceso a los datos alrededor de una necesidad del dominio. Un filtro de propiedad reduce las filas que pueden usarse en esa operación."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/ddd",
        "label": "DDD y bounded contexts",
        "description": "El diseño dirigido por el dominio organiza el software a partir del lenguaje y las reglas de una actividad. Un bounded context delimita dónde mantiene su significado un modelo."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/microservicios",
        "label": "Monolito modular y microservicios",
        "description": "Un monolito modular organiza componentes dentro de una unidad de despliegue. Los microservicios definen servicios que pueden desplegarse por separado."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/comunicacion",
        "label": "Comunicación HTTP y mensajes",
        "description": "Una llamada HTTP devuelve una respuesta al solicitante. Con mensajería asíncrona, el emisor entrega un mensaje y el consumidor lo procesa con su propio ritmo."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/docker",
        "label": "Docker y publicación",
        "description": "Una imagen reúne el binario publicado y su entorno de ejecución. Un build por etapas separa el SDK usado para compilar del runtime que inicia el servicio."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/compose",
        "label": "Compose y configuración",
        "description": "Compose define el servicio, su entorno, los puertos y el volumen. Un volumen con nombre conserva archivos independientemente del contenedor que lo usa."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/proxy",
        "label": "Kestrel y proxy inverso",
        "description": "Kestrel recibe las peticiones HTTP de la aplicación. Un proxy inverso puede actuar como punto de entrada y reenviar el tráfico después de terminar TLS."
      },
      {
        "id": "lenguajes/csharp/arquitectura-y-despliegue/hosting",
        "label": "Azure y otros destinos",
        "description": "Un servicio de hosting administra el entorno donde corre ASP.NET Core. El destino determina cómo se suministran la configuración, el almacenamiento, las claves y el tráfico HTTPS."
      }
    ]
  },
  {
    "key": "versiones",
    "label": "Versiones del lenguaje",
    "children": [
      {
        "id": "lenguajes/csharp/versiones/definicion",
        "label": "Definición",
        "description": "La versión de C# determina qué sintaxis acepta el compilador. El SDK incluye las herramientas de compilación y el TFM indica las bibliotecas y el runtime de destino."
      },
      {
        "id": "lenguajes/csharp/versiones/compatibilidad",
        "label": "Compatibilidad y migración",
        "description": "Comprobar compatibilidad implica distinguir la versión del SDK, el conjunto de características permitido por LangVersion y el destino de ejecución del proyecto."
      },
      {
        "id": "lenguajes/csharp/versiones/collection-arguments",
        "label": "C# 15 — collection expression arguments",
        "description": "Una expresión de colección puede empezar con `with(...)` para pasar argumentos al mecanismo que crea la colección."
      },
      {
        "id": "lenguajes/csharp/versiones/union-types",
        "label": "C# 15 — union types",
        "description": "Una unión permite representar un valor que pertenece a uno de varios tipos de caso. La declaración `union` crea las conversiones desde esos tipos."
      },
      {
        "id": "lenguajes/csharp/versiones/closed-hierarchies",
        "label": "C# 15 — closed hierarchies",
        "description": "Una clase marcada con `closed` es abstracta y sus descendientes directos se declaran en su mismo ensamblado."
      },
      {
        "id": "lenguajes/csharp/versiones/extension-indexers",
        "label": "C# 15 — extension indexers",
        "description": "Un bloque `extension` puede declarar un indexador de instancia para otro tipo. El receptor debe tener nombre para usarse en el cuerpo del indexador."
      },
      {
        "id": "lenguajes/csharp/versiones/labeled-control",
        "label": "C# 15 — labeled break y continue",
        "description": "`break etiqueta` sale de un bucle o switch exterior identificado por un nombre. `continue etiqueta` avanza a la siguiente iteración del bucle exterior nombrado."
      },
      {
        "id": "lenguajes/csharp/versiones/static-interface-members",
        "label": "C# 15 — static interface members",
        "description": "C# 15 permite declarar y llamar miembros estáticos no virtuales de una interfaz aunque el destino carezca de soporte para implementaciones predeterminadas de interfaz."
      }
    ]
  }
];
