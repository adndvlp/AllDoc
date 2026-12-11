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
  }
];
