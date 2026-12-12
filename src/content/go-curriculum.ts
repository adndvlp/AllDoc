// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const goCurriculum = [
  {
    "key": "fundamentos",
    "label": "Fundamentos",
    "children": [
      {
        "id": "lenguajes/go/fundamentos/definicion",
        "label": "Definición",
        "description": "Go es un lenguaje compilado y de tipado estático. La función `main` del paquete `main` inicia un programa ejecutable."
      },
      {
        "id": "lenguajes/go/fundamentos/instalacion",
        "label": "Instalación y go version",
        "description": "Instala la herramienta `go` para tu sistema y comprueba que la terminal la encuentra con `go version`."
      },
      {
        "id": "lenguajes/go/fundamentos/programa-main",
        "label": "Estructura de un programa con main",
        "description": "Un ejecutable declara `package main` y define `func main()` como punto de entrada."
      },
      {
        "id": "lenguajes/go/fundamentos/comentarios-identificadores",
        "label": "Comentarios e identificadores",
        "description": "`//` inicia un comentario de línea y `/* ... */` delimita un bloque. Un identificador empieza con una letra o un guion bajo y puede incluir cifras después."
      },
      {
        "id": "lenguajes/go/fundamentos/import",
        "label": "Importaciones",
        "description": "`import` permite usar los nombres exportados de otro paquete. Usa el nombre del paquete para calificar sus funciones, como en `fmt.Println`."
      },
      {
        "id": "lenguajes/go/fundamentos/salida-fmt",
        "label": "Salida con fmt.Print, Println y Printf",
        "description": "`Print` escribe valores, `Println` añade espacios entre ellos y un salto final, y `Printf` aplica un formato."
      },
      {
        "id": "lenguajes/go/fundamentos/run-build",
        "label": "go run y go build",
        "description": "`go run` compila y ejecuta el programa. `go build` permite guardar un ejecutable para iniciarlo por separado."
      },
      {
        "id": "lenguajes/go/fundamentos/formato",
        "label": "gofmt y go fmt",
        "description": "`gofmt` aplica el estilo de código de Go. `go fmt` invoca el formateador sobre los archivos o paquetes indicados."
      },
      {
        "id": "lenguajes/go/fundamentos/diagnosticos",
        "label": "Errores básicos de compilación",
        "description": "Los diagnósticos del compilador señalan un archivo y una posición. Una variable local declarada y sin uso impide compilar."
      }
    ]
  },
  {
    "key": "variables-constantes",
    "label": "Variables y constantes",
    "children": [
      {
        "id": "lenguajes/go/variables-constantes/definicion",
        "label": "Definición",
        "description": "Las variables guardan valores que pueden cambiar. Las constantes asocian un nombre a un valor conocido al compilar."
      },
      {
        "id": "lenguajes/go/variables-constantes/var",
        "label": "var",
        "description": "`var` declara una variable con tipo explícito o inferido de su valor inicial."
      },
      {
        "id": "lenguajes/go/variables-constantes/declaracion-corta",
        "label": "Declaración corta :=",
        "description": "`:=` declara variables locales e infiere sus tipos. Si reutiliza variables del mismo bloque, conserva sus tipos y debe introducir al menos una variable nueva."
      },
      {
        "id": "lenguajes/go/variables-constantes/asignacion",
        "label": "Asignación y asignación múltiple",
        "description": "`=` cambia el valor de una variable existente. La asignación múltiple evalúa los valores del lado derecho antes de escribir los destinos."
      },
      {
        "id": "lenguajes/go/variables-constantes/identificador-blanco",
        "label": "Identificador blanco _",
        "description": "El identificador blanco recibe un valor que quieres descartar. Puede aparecer en la parte izquierda de una asignación."
      },
      {
        "id": "lenguajes/go/variables-constantes/valores-cero",
        "label": "Valores cero",
        "description": "Una variable sin inicializador recibe el valor cero de su tipo. Para números es `0`, para `bool` es `false` y para `string` es la cadena vacía."
      },
      {
        "id": "lenguajes/go/variables-constantes/ambito",
        "label": "Ámbito y shadowing",
        "description": "El ámbito indica dónde se puede usar un nombre. Una declaración interna puede ocultar un nombre de un bloque exterior."
      },
      {
        "id": "lenguajes/go/variables-constantes/const",
        "label": "const",
        "description": "`const` da nombre a un valor que el compilador puede determinar. Puede usar literales y expresiones constantes."
      },
      {
        "id": "lenguajes/go/variables-constantes/iota",
        "label": "iota",
        "description": "`iota` vale el índice de la declaración dentro de un grupo `const`, contado desde cero."
      }
    ]
  },
  {
    "key": "tipos",
    "label": "Tipos de datos",
    "children": [
      {
        "id": "lenguajes/go/tipos/definicion",
        "label": "Definición",
        "description": "Un tipo establece qué valores puede almacenar una variable y qué operaciones admite."
      },
      {
        "id": "lenguajes/go/tipos/bool",
        "label": "bool",
        "description": "`bool` representa `true` o `false`. Una comparación produce un valor de este tipo."
      },
      {
        "id": "lenguajes/go/tipos/enteros",
        "label": "Enteros con y sin signo",
        "description": "Los tipos `int8` a `int64` representan enteros con signo. Los tipos `uint8` a `uint64` representan enteros sin signo."
      },
      {
        "id": "lenguajes/go/tipos/flotantes",
        "label": "float32 y float64",
        "description": "`float32` y `float64` representan números de punto flotante con precisiones distintas. Al declarar `precio := 2.5`, Go le da a `precio` el tipo `float64`."
      },
      {
        "id": "lenguajes/go/tipos/complejos",
        "label": "complex64 y complex128",
        "description": "Los tipos complejos almacenan una parte real y una imaginaria. `complex64` usa dos valores `float32` y `complex128` usa dos `float64`."
      },
      {
        "id": "lenguajes/go/tipos/tipos-texto",
        "label": "string, byte y rune",
        "description": "`string` guarda una secuencia inmutable de bytes. `byte` es un alias de `uint8` y `rune` es un alias de `int32` que suele representar un punto de código Unicode."
      },
      {
        "id": "lenguajes/go/tipos/conversion",
        "label": "Conversión explícita",
        "description": "Escribe `T(x)` para convertir un valor al tipo `T` cuando la especificación lo permite."
      },
      {
        "id": "lenguajes/go/tipos/tipos-definidos-alias",
        "label": "Tipos definidos y alias",
        "description": "`type Unidades int` declara un tipo distinto con el mismo tipo subyacente. `type Cantidad = int` da otro nombre al mismo tipo."
      },
      {
        "id": "lenguajes/go/tipos/nil-comparabilidad",
        "label": "nil y comparabilidad",
        "description": "`nil` es el valor cero de los punteros, slices, mapas, canales, funciones e interfaces. Un slice admite comparación con `nil`."
      }
    ]
  },
  {
    "key": "operadores",
    "label": "Operadores",
    "children": [
      {
        "id": "lenguajes/go/operadores/definicion",
        "label": "Definición",
        "description": "Un operador combina valores o aplica una operación a uno de ellos. El tipo de los operandos determina qué operadores están permitidos."
      },
      {
        "id": "lenguajes/go/operadores/aritmeticos",
        "label": "Aritméticos y división entera",
        "description": "`+`, `-`, `*` y `/` operan con números. Con enteros, `/` trunca el cociente hacia cero y `%` obtiene el resto."
      },
      {
        "id": "lenguajes/go/operadores/comparacion",
        "label": "Comparación",
        "description": "`==` y `!=` comparan igualdad. `<`, `<=`, `>` y `>=` ordenan los valores de tipos que admiten esas relaciones."
      },
      {
        "id": "lenguajes/go/operadores/logicos",
        "label": "Lógicos y cortocircuito",
        "description": "`&&` exige que ambos operandos sean verdaderos, `||` acepta que alguno lo sea y `!` niega un booleano."
      },
      {
        "id": "lenguajes/go/operadores/bits",
        "label": "Bit a bit y desplazamientos",
        "description": "`&` conserva los bits comunes, `|` junta bits, `^` alterna los bits indicados y `&^` los borra. `<<` y `>>` desplazan bits."
      },
      {
        "id": "lenguajes/go/operadores/asignacion-incremento",
        "label": "Asignaciones compuestas e incremento",
        "description": "`+=` y `-=` combinan una operación con la asignación. `x++` y `x--` aumentan o reducen `x` en uno."
      },
      {
        "id": "lenguajes/go/operadores/precedencia",
        "label": "Precedencia",
        "description": "La precedencia determina qué operadores se agrupan primero. La multiplicación se agrupa antes de la suma."
      }
    ]
  },
  {
    "key": "control-flujo",
    "label": "Control de flujo",
    "children": [
      {
        "id": "lenguajes/go/control-flujo/definicion",
        "label": "Definición",
        "description": "El control de flujo elige qué sentencias se ejecutan y cuáles se repiten. Go usa `if`, `switch` y `for` para esas decisiones."
      },
      {
        "id": "lenguajes/go/control-flujo/if",
        "label": "if, else if y else",
        "description": "`if` ejecuta un bloque cuando su condición es verdadera. `else if` prueba otra condición y `else` cubre el caso restante."
      },
      {
        "id": "lenguajes/go/control-flujo/if-inicializacion",
        "label": "if con inicialización",
        "description": "Puedes ejecutar una sentencia breve antes de la condición de `if`. Se separa de la condición con punto y coma."
      },
      {
        "id": "lenguajes/go/control-flujo/switch",
        "label": "switch y default",
        "description": "`switch` prueba sus casos en orden y ejecuta la rama que coincide. `default` cubre los valores que quedaron sin coincidencia."
      },
      {
        "id": "lenguajes/go/control-flujo/fallthrough",
        "label": "fallthrough",
        "description": "`fallthrough` continúa con el bloque del siguiente caso de un `switch` de expresiones, aunque su condición no coincida."
      },
      {
        "id": "lenguajes/go/control-flujo/for-condicion",
        "label": "for con condición",
        "description": "`for condición { ... }` repite el bloque mientras la condición sea verdadera. Go la evalúa antes de cada vuelta."
      },
      {
        "id": "lenguajes/go/control-flujo/for-clausulas",
        "label": "for con tres cláusulas",
        "description": "`for inicio; condición; avance { ... }` agrupa la inicialización, la condición y el paso que ocurre al terminar cada iteración."
      },
      {
        "id": "lenguajes/go/control-flujo/for-infinito",
        "label": "for sin condición",
        "description": "`for { ... }` repite el bloque sin evaluar una condición inicial. Un `break` dentro del bucle permite salir."
      },
      {
        "id": "lenguajes/go/control-flujo/break-continue",
        "label": "break y continue",
        "description": "Dentro de un `for`, `break` termina el bucle y `continue` salta el resto de la vuelta actual."
      },
      {
        "id": "lenguajes/go/control-flujo/etiquetas-goto",
        "label": "Etiquetas y goto",
        "description": "Una etiqueta nombra una posición dentro de una función. `goto` transfiere el control a una etiqueta de esa misma función."
      },
      {
        "id": "lenguajes/go/control-flujo/range-entero",
        "label": "range sobre entero",
        "description": "Desde Go 1.22, `for i := range n` recorre los enteros del cero al anterior a `n`."
      }
    ]
  },
  {
    "key": "funciones",
    "label": "Funciones",
    "children": [
      {
        "id": "lenguajes/go/funciones/definicion",
        "label": "Definición",
        "description": "Una función reúne sentencias bajo una firma que determina sus parámetros y sus resultados."
      },
      {
        "id": "lenguajes/go/funciones/func",
        "label": "Declaración y parámetros",
        "description": "`func` introduce la declaración de una función. Puedes declarar varios parámetros consecutivos del mismo tipo como `a, b int`."
      },
      {
        "id": "lenguajes/go/funciones/return",
        "label": "return y múltiples resultados",
        "description": "`return` termina la función y entrega los resultados declarados. Una función puede devolver varios valores en una llamada."
      },
      {
        "id": "lenguajes/go/funciones/resultados-nombrados",
        "label": "Resultados nombrados",
        "description": "Los resultados con nombre actúan como variables de la función y empiezan con el valor cero de su tipo."
      },
      {
        "id": "lenguajes/go/funciones/variadicas",
        "label": "Funciones variádicas",
        "description": "Un último parámetro declarado como `...T` admite cero o más argumentos de tipo `T`."
      },
      {
        "id": "lenguajes/go/funciones/funciones-anonimas",
        "label": "Funciones anónimas",
        "description": "Un literal de función usa `func` sin nombre. Puedes guardarlo como valor o invocarlo en el mismo lugar."
      },
      {
        "id": "lenguajes/go/funciones/funciones-valor",
        "label": "Funciones como valores",
        "description": "Un valor de tipo función se puede asignar a una variable, pasar como argumento o devolver como resultado."
      },
      {
        "id": "lenguajes/go/funciones/closures",
        "label": "Closures",
        "description": "Un literal de función puede conservar acceso a variables del bloque donde se creó, incluso después de que ese bloque termine."
      },
      {
        "id": "lenguajes/go/funciones/paso-valor",
        "label": "Paso por valor",
        "description": "Al llamar una función, Go copia el valor de cada argumento en su parámetro. Reasignar un parámetro escalar deja intacta la variable del llamador."
      },
      {
        "id": "lenguajes/go/funciones/recursion",
        "label": "Recursión",
        "description": "Una función recursiva se llama a sí misma con un problema más pequeño hasta alcanzar un caso base."
      }
    ]
  },
  {
    "key": "slices",
    "label": "Slices",
    "children": [
      {
        "id": "lenguajes/go/slices/definicion",
        "label": "Definición",
        "description": "Un slice describe un tramo de un array. `len` cuenta los elementos visibles y `cap` indica cuántos caben desde el primer elemento del tramo hasta el final del array subyacente, salvo que el slicing haya reducido ese límite."
      },
      {
        "id": "lenguajes/go/slices/append",
        "label": "append",
        "description": "`append` agrega elementos al final de un slice y devuelve el slice con la longitud actualizada."
      }
    ]
  }
];
