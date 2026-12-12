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
    "key": "texto",
    "label": "Texto y Unicode",
    "children": [
      {
        "id": "lenguajes/go/texto/definicion",
        "label": "Definición",
        "description": "Una cadena de Go es una secuencia inmutable de bytes. Para representar texto, los literales suelen contener UTF-8."
      },
      {
        "id": "lenguajes/go/texto/literales",
        "label": "Literales interpretados y raw",
        "description": "Las comillas dobles permiten secuencias de escape. En un literal raw, delimitado por acentos graves, una barra invertida es un byte ordinario."
      },
      {
        "id": "lenguajes/go/texto/indices-longitud",
        "label": "Índices, longitud y slicing",
        "description": "`s[i]` devuelve un byte, `len(s)` cuenta bytes y `s[i:j]` toma el intervalo desde `i` hasta antes de `j`."
      },
      {
        "id": "lenguajes/go/texto/utf8-range",
        "label": "UTF-8 y range sobre string",
        "description": "En una cadena, `range` decodifica UTF-8. Entrega el índice en bytes y el punto de código como `rune`."
      },
      {
        "id": "lenguajes/go/texto/bytes-runas",
        "label": "Conversión a []byte y []rune",
        "description": "`[]byte(s)` obtiene los bytes de una cadena. `[]rune(s)` decodifica sus puntos de código."
      },
      {
        "id": "lenguajes/go/texto/strings",
        "label": "Paquete strings",
        "description": "`strings` agrupa operaciones para buscar, limpiar, dividir y unir cadenas."
      },
      {
        "id": "lenguajes/go/texto/strconv",
        "label": "Paquete strconv",
        "description": "`strconv` convierte entre cadenas y valores como enteros, booleanos y números de punto flotante."
      },
      {
        "id": "lenguajes/go/texto/unicode",
        "label": "Paquetes unicode y unicode/utf8",
        "description": "`unicode` clasifica puntos de código y ofrece transformaciones simples de mayúsculas. `unicode/utf8` valida y decodifica secuencias UTF-8."
      },
      {
        "id": "lenguajes/go/texto/builder",
        "label": "strings.Builder",
        "description": "`strings.Builder` acumula texto con métodos como `WriteString` y `WriteRune`. `String` entrega la cadena construida."
      }
    ]
  },
  {
    "key": "arrays",
    "label": "Arrays",
    "children": [
      {
        "id": "lenguajes/go/arrays/definicion",
        "label": "Definición",
        "description": "Un array agrupa un número fijo de elementos del mismo tipo. La longitud forma parte del tipo."
      },
      {
        "id": "lenguajes/go/arrays/declaracion",
        "label": "Declaración [N]T y [...]T",
        "description": "Un literal `[N]T{...}` fija la longitud. En `[...]T{...}`, el compilador la deduce del mayor índice inicializado."
      },
      {
        "id": "lenguajes/go/arrays/indices",
        "label": "Índice y len",
        "description": "Los índices de un array van de cero hasta `len(a)-1`. La expresión `a[i]` accede al elemento de esa posición."
      },
      {
        "id": "lenguajes/go/arrays/range",
        "label": "range sobre array",
        "description": "`range` recorre un array por índices crecientes. Con dos variables entrega también el valor de cada elemento."
      },
      {
        "id": "lenguajes/go/arrays/multidimensionales",
        "label": "Arrays multidimensionales",
        "description": "`[2][3]int` declara un array de dos elementos, cada uno de tipo `[3]int`. Encadena índices para seleccionar una casilla."
      },
      {
        "id": "lenguajes/go/arrays/copia-comparacion",
        "label": "Copia y comparabilidad",
        "description": "Asignar un array copia sus elementos. Dos arrays del mismo tipo se comparan con `==` si el tipo de sus elementos es comparable."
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
        "id": "lenguajes/go/slices/literales-nil",
        "label": "Literales y slice nil",
        "description": "Un slice sin inicializar tiene valor `nil`. El literal `[]T{}` crea un slice vacío cuyo valor es distinto de `nil`."
      },
      {
        "id": "lenguajes/go/slices/make-len-cap",
        "label": "make, len y cap",
        "description": "`make([]T, longitud, capacidad)` crea un slice con elementos inicializados al valor cero y reserva el espacio indicado."
      },
      {
        "id": "lenguajes/go/slices/slicing",
        "label": "Slicing y expresión de tres índices",
        "description": "`s[bajo:alto]` describe un tramo. Con `s[bajo:alto:maximo]`, la longitud es `alto-bajo` y la capacidad queda limitada a `maximo-bajo`."
      },
      {
        "id": "lenguajes/go/slices/append",
        "label": "append",
        "description": "`append` agrega elementos al final de un slice y devuelve el slice con la longitud actualizada."
      },
      {
        "id": "lenguajes/go/slices/copy",
        "label": "copy",
        "description": "`copy(destino, origen)` copia tantos elementos como permite el slice más corto y devuelve la cantidad copiada. Los dos slices pueden solaparse."
      },
      {
        "id": "lenguajes/go/slices/clear",
        "label": "clear",
        "description": "`clear(s)` asigna el valor cero a cada elemento dentro de la longitud del slice."
      },
      {
        "id": "lenguajes/go/slices/aliasing",
        "label": "Array subyacente compartido",
        "description": "Al copiar un slice o crear una vista, varios slices pueden referirse a los mismos elementos del array subyacente."
      },
      {
        "id": "lenguajes/go/slices/insercion-eliminacion",
        "label": "Inserción y eliminación",
        "description": "`slices.Insert` agrega elementos en una posición. `slices.Delete` quita el tramo desde `i` hasta antes de `j`."
      },
      {
        "id": "lenguajes/go/slices/paquete-slices",
        "label": "Paquete slices",
        "description": "`slices` ofrece operaciones como `Clone`, `Sort`, `Equal` y `Contains` sobre slices."
      }
    ]
  },
  {
    "key": "mapas",
    "label": "Mapas",
    "children": [
      {
        "id": "lenguajes/go/mapas/definicion",
        "label": "Definición",
        "description": "Un mapa `map[K]V` asocia claves únicas de tipo `K` con valores de tipo `V`."
      },
      {
        "id": "lenguajes/go/mapas/creacion",
        "label": "Literales y make",
        "description": "Un literal `map[K]V{...}` crea un mapa con los pares dados. `make(map[K]V)` prepara un mapa vacío que admite escrituras."
      },
      {
        "id": "lenguajes/go/mapas/lectura-escritura",
        "label": "Lectura y escritura",
        "description": "`m[clave]` lee un valor y `m[clave] = valor` inserta o actualiza la entrada. Una clave ausente se lee como el valor cero."
      },
      {
        "id": "lenguajes/go/mapas/comma-ok",
        "label": "Comprobación comma-ok",
        "description": "`valor, existe := m[clave]` entrega el valor asociado y un booleano que indica si la clave está presente."
      },
      {
        "id": "lenguajes/go/mapas/delete-clear",
        "label": "delete y clear",
        "description": "`delete(m, clave)` quita una entrada. `clear(m)` quita todas las entradas del mapa."
      },
      {
        "id": "lenguajes/go/mapas/mapa-nil",
        "label": "Mapa nil",
        "description": "Un mapa sin inicializar vale `nil`. Su longitud es cero y sus lecturas devuelven el valor cero del tipo."
      },
      {
        "id": "lenguajes/go/mapas/claves",
        "label": "Claves comparables",
        "description": "El tipo de las claves debe admitir `==` y `!=`. Son opciones comunes los enteros, las cadenas y los arrays o estructuras cuyos componentes sean comparables."
      },
      {
        "id": "lenguajes/go/mapas/range-orden",
        "label": "range y orden explícito",
        "description": "`range` recorre pares de clave y valor sin un orden garantizado. Para imprimir en orden, reúne las claves y ordénalas antes de consultar sus valores."
      },
      {
        "id": "lenguajes/go/mapas/paquete-maps",
        "label": "Paquete maps",
        "description": "`maps` incluye operaciones como `Clone`, `Copy`, `Equal` y `Keys`."
      }
    ]
  },
  {
    "key": "punteros",
    "label": "Punteros",
    "children": [
      {
        "id": "lenguajes/go/punteros/definicion",
        "label": "Definición",
        "description": "Un valor de tipo `*T` puede señalar una variable de tipo `T`. A través de ese puntero puedes consultar o modificar su valor."
      },
      {
        "id": "lenguajes/go/punteros/direccion-desreferencia",
        "label": "Dirección & y desreferencia *",
        "description": "`&x` obtiene la dirección de una variable. `*p` accede a la variable señalada por un puntero válido."
      },
      {
        "id": "lenguajes/go/punteros/puntero-nil",
        "label": "Puntero nil",
        "description": "Un puntero nil carece de una variable señalada. Compararlo con `nil` permite decidir si se puede desreferenciar."
      },
      {
        "id": "lenguajes/go/punteros/new",
        "label": "new(T) y new(expr)",
        "description": "`new(T)` devuelve un puntero a una variable inicializada con el valor cero de `T`. Desde Go 1.26, `new(expr)` inicializa la variable con el valor de la expresión."
      },
      {
        "id": "lenguajes/go/punteros/mutacion",
        "label": "Mutación mediante parámetros",
        "description": "Una función recibe una copia del puntero pasado como argumento. Ese puntero conserva acceso a la variable del llamador."
      },
      {
        "id": "lenguajes/go/punteros/aliasing",
        "label": "Valores compartidos y aliasing",
        "description": "Dos punteros iguales que señalan una variable permiten observar los cambios de esa misma variable. Copiar un puntero conserva el acceso al valor señalado."
      }
    ]
  },
  {
    "key": "estructuras",
    "label": "Estructuras",
    "children": [
      {
        "id": "lenguajes/go/estructuras/definicion",
        "label": "Definición",
        "description": "Una estructura agrupa campos, cada uno con su propio tipo. Los campos con nombre se consultan mediante un selector como `producto.Stock`."
      },
      {
        "id": "lenguajes/go/estructuras/struct",
        "label": "type y struct",
        "description": "Con `type Producto struct { ... }` declaras un tipo con nombre. Cada campo de la estructura declara su tipo."
      },
      {
        "id": "lenguajes/go/estructuras/literales-campos",
        "label": "Literales y campos",
        "description": "Un literal con claves, como `Producto{Nombre: \"Café\"}`, inicializa los campos indicados. Los demás reciben el valor cero."
      },
      {
        "id": "lenguajes/go/estructuras/literales-selectores",
        "label": "Selectores en literales de Go 1.27",
        "description": "Desde Go 1.27, un literal de estructura puede inicializar un campo promovido mediante su nombre, como `Stock: 4` para un campo de `Inventario` embebido."
      },
      {
        "id": "lenguajes/go/estructuras/anonimas-anidadas",
        "label": "Estructuras anónimas y anidadas",
        "description": "Puedes declarar una estructura sin asociarle un nombre de tipo. Un campo también puede tener su propio tipo de estructura, con nombre o anónimo."
      },
      {
        "id": "lenguajes/go/estructuras/embedding",
        "label": "Campos embebidos y promoción",
        "description": "Un campo embebido se declara con un tipo y sin un nombre de campo explícito. Sus campos pueden promoverse y consultarse con un selector corto cuando el nombre se resuelve sin ambigüedad."
      },
      {
        "id": "lenguajes/go/estructuras/comparacion-copia",
        "label": "Comparación y copia de estructuras",
        "description": "La asignación copia los valores de los campos de una estructura. Las estructuras de un mismo tipo se pueden comparar con `==` si todos sus campos son comparables."
      },
      {
        "id": "lenguajes/go/estructuras/factorias",
        "label": "Factorías NewX",
        "description": "Una función con un nombre como `NuevoProducto` puede reunir la validación y la inicialización de un tipo. En paquetes Go es común el nombre `New` o `NewTipo`."
      },
      {
        "id": "lenguajes/go/estructuras/tags",
        "label": "Tags de campos",
        "description": "Una etiqueta de campo es un literal de cadena unido a su declaración. Paquetes como `encoding/json` leen estas etiquetas para decidir cómo representar los datos."
      }
    ]
  },
  {
    "key": "metodos",
    "label": "Métodos",
    "children": [
      {
        "id": "lenguajes/go/metodos/definicion",
        "label": "Definición",
        "description": "Un método es una función asociada a un tipo por su receptor. Se invoca mediante un selector como `producto.Disponible()`."
      },
      {
        "id": "lenguajes/go/metodos/receptor",
        "label": "Declaración y receptor",
        "description": "El receptor se escribe entre `func` y el nombre del método, como `func (p Producto) Suficiente(n int) bool`."
      },
      {
        "id": "lenguajes/go/metodos/valor-puntero",
        "label": "Receptor por valor o puntero",
        "description": "Un receptor `Producto` recibe una copia. Un receptor `*Producto` da acceso a la estructura señalada y permite cambiar sus campos."
      },
      {
        "id": "lenguajes/go/metodos/method-set",
        "label": "Conjunto de métodos",
        "description": "Para un tipo definido `T`, su conjunto contiene los métodos con receptor `T`. El conjunto de `*T` incluye los métodos declarados con receptor `T` o `*T`."
      },
      {
        "id": "lenguajes/go/metodos/promocion",
        "label": "Promoción y colisiones de métodos",
        "description": "Un método de un campo embebido puede llamarse mediante el valor exterior si el selector se resuelve sin ambigüedad. Dos métodos al mismo nivel con el mismo nombre hacen ambiguo ese selector."
      },
      {
        "id": "lenguajes/go/metodos/valores-expresiones",
        "label": "Valores y expresiones de método",
        "description": "`producto.StockPara` es un valor de método con receptor ligado. `Producto.StockPara` es una expresión de método que recibe el receptor como primer argumento."
      }
    ]
  },
  {
    "key": "interfaces",
    "label": "Interfaces",
    "children": [
      {
        "id": "lenguajes/go/interfaces/definicion",
        "label": "Definición",
        "description": "Una interfaz describe un conjunto de tipos. Una interfaz de métodos permite trabajar con valores de cualquier tipo que ofrezca esas operaciones."
      },
      {
        "id": "lenguajes/go/interfaces/satisfaccion",
        "label": "Satisfacción implícita",
        "description": "Un tipo satisface una interfaz de métodos cuando su conjunto de métodos contiene todas las firmas requeridas."
      },
      {
        "id": "lenguajes/go/interfaces/valor-dinamico",
        "label": "Valor de interfaz y tipo dinámico",
        "description": "Una variable de interfaz tiene un tipo estático de interfaz. Al guardar un valor concreto contiene su tipo dinámico y su valor dinámico."
      },
      {
        "id": "lenguajes/go/interfaces/any",
        "label": "any e interface{}",
        "description": "`any` es un alias de `interface{}`. Esta interfaz permite guardar valores de cualquier tipo."
      },
      {
        "id": "lenguajes/go/interfaces/nil-tipado",
        "label": "Interfaz nil y puntero tipado nil",
        "description": "Una interfaz vale `nil` cuando carece de tipo dinámico. Si contiene un `*Producto` cuyo valor es nil, el tipo dinámico sigue siendo `*Producto`."
      },
      {
        "id": "lenguajes/go/interfaces/type-assertion",
        "label": "Type assertion y comma-ok",
        "description": "`v.(T)` comprueba en ejecución si el valor dinámico satisface el tipo pedido. Con un tipo concreto, comprueba que el tipo dinámico sea exactamente `T`."
      },
      {
        "id": "lenguajes/go/interfaces/type-switch",
        "label": "Type switch",
        "description": "`switch dato := valor.(type)` selecciona una rama según el tipo dinámico de la interfaz. Cada `case` puede mencionar tipos o `nil`."
      },
      {
        "id": "lenguajes/go/interfaces/composicion",
        "label": "Composición de interfaces",
        "description": "Una interfaz puede embeber otras interfaces. Cuando todas son de métodos, el valor que la satisface ofrece las operaciones de todas ellas."
      },
      {
        "id": "lenguajes/go/interfaces/reader-writer",
        "label": "io.Reader e io.Writer",
        "description": "`io.Reader` obtiene datos en un slice de bytes. `io.Writer` recibe bytes para escribirlos y devuelve su conteo junto con un error."
      },
      {
        "id": "lenguajes/go/interfaces/stringer",
        "label": "fmt.Stringer",
        "description": "`fmt.Stringer` exige `String() string`. `fmt` usa este método al aplicar formatos que convierten el valor a texto, como `%v`."
      },
      {
        "id": "lenguajes/go/interfaces/inyeccion",
        "label": "Inyección de dependencias con interfaces",
        "description": "Recibir una interfaz como parámetro permite que quien llama elija la implementación. La función se apoya en las operaciones de la interfaz."
      }
    ]
  },
  {
    "key": "errores",
    "label": "Errores y defer",
    "children": [
      {
        "id": "lenguajes/go/errores/definicion",
        "label": "Definición",
        "description": "Go representa un fallo esperado como un valor de tipo `error`. Muchas operaciones devuelven el resultado junto con ese valor."
      },
      {
        "id": "lenguajes/go/errores/error",
        "label": "error y err != nil",
        "description": "El tipo predeclarado `error` es una interfaz con el método `Error() string`. En una función que documenta el éxito con `nil`, `err != nil` detecta un fallo."
      },
      {
        "id": "lenguajes/go/errores/errors-new",
        "label": "errors.New",
        "description": "`errors.New(mensaje)` crea un error cuyo método `Error` devuelve ese mensaje."
      },
      {
        "id": "lenguajes/go/errores/errorf",
        "label": "fmt.Errorf y %w",
        "description": "En `fmt.Errorf`, `%w` añade contexto y envuelve el error recibido. `errors.Is` y `errors.As` pueden seguir ese envoltorio."
      },
      {
        "id": "lenguajes/go/errores/is-as",
        "label": "errors.Is y errors.As",
        "description": "`errors.Is` busca una coincidencia con un error objetivo. `errors.As` busca un error asignable al tipo de destino y, si lo encuentra, lo guarda allí."
      },
      {
        "id": "lenguajes/go/errores/errores-propios",
        "label": "Errores centinela y personalizados",
        "description": "Un centinela es un error conocido que se reutiliza. Un tipo de error propio implementa `Error() string` y puede guardar datos del fallo."
      },
      {
        "id": "lenguajes/go/errores/join",
        "label": "errors.Join",
        "description": "`errors.Join` reúne varios errores y permite inspeccionar cualquiera de ellos con `errors.Is` o `errors.As`."
      },
      {
        "id": "lenguajes/go/errores/defer",
        "label": "defer y orden LIFO",
        "description": "`defer` programa una llamada que se ejecuta cuando termina la función que la programó. Las llamadas diferidas se ejecutan en orden inverso al registro."
      },
      {
        "id": "lenguajes/go/errores/panic",
        "label": "panic",
        "description": "`panic` interrumpe el flujo normal de la goroutine y ejecuta las llamadas diferidas mientras se deshacen sus funciones activas."
      },
      {
        "id": "lenguajes/go/errores/recover",
        "label": "recover",
        "description": "Una llamada directa a `recover` desde una función diferida puede detener un panic de la misma goroutine y obtener su valor."
      },
      {
        "id": "lenguajes/go/errores/cierre-recursos",
        "label": "Cierre de recursos y errores de Close",
        "description": "Después de adquirir un recurso, puedes diferir su cierre. Si `Close` devuelve un error relevante, recógelo antes de terminar la función."
      }
    ]
  },
  {
    "key": "genericos",
    "label": "Genéricos",
    "children": [
      {
        "id": "lenguajes/go/genericos/definicion",
        "label": "Definición",
        "description": "Los genéricos permiten escribir funciones y tipos parametrizados por uno o más tipos. Al usarlos, Go comprueba las operaciones y los argumentos de tipo."
      },
      {
        "id": "lenguajes/go/genericos/parametros-tipo",
        "label": "Parámetros de tipo",
        "description": "Los parámetros de tipo se declaran entre corchetes. En `[K comparable, V any]`, `K` y `V` tienen restricciones diferentes."
      },
      {
        "id": "lenguajes/go/genericos/constraints",
        "label": "Constraints y conjuntos de tipos",
        "description": "Una restricción delimita el conjunto de tipos que se pueden usar como argumentos. Las operaciones sobre el parámetro deben ser válidas para los tipos de ese conjunto."
      },
      {
        "id": "lenguajes/go/genericos/constraints-basicas",
        "label": "any y comparable",
        "description": "`any` admite cualquier argumento de tipo. Una restricción `comparable` permite aplicar `==` y `!=` a valores del parámetro."
      },
      {
        "id": "lenguajes/go/genericos/uniones",
        "label": "Uniones y aproximación ~",
        "description": "En una restricción, `A | B` une conjuntos de tipos. `~int` incluye los tipos cuyo tipo subyacente es `int`."
      },
      {
        "id": "lenguajes/go/genericos/funciones-genericas",
        "label": "Funciones genéricas e inferencia",
        "description": "Go puede inferir los argumentos de tipo de una función genérica a partir de los argumentos de la llamada. También puedes escribirlos explícitamente."
      },
      {
        "id": "lenguajes/go/genericos/tipos-genericos",
        "label": "Tipos genéricos",
        "description": "Un tipo genérico declara parámetros que aparecen en sus campos u otras partes de su definición. Al instanciarlo, cada parámetro recibe un tipo concreto."
      },
      {
        "id": "lenguajes/go/genericos/alias-genericos",
        "label": "Alias genéricos de Go 1.24",
        "description": "Desde Go 1.24, un alias puede declarar parámetros de tipo. Una instancia del alias y su tipo de destino comparten identidad."
      },
      {
        "id": "lenguajes/go/genericos/receptor-generico",
        "label": "Métodos de tipos genéricos",
        "description": "Un método de un tipo genérico declara en el receptor los parámetros de ese tipo. La firma del método puede usar esos parámetros."
      },
      {
        "id": "lenguajes/go/genericos/metodos-genericos",
        "label": "Métodos genéricos de Go 1.27",
        "description": "Desde Go 1.27, un método de un tipo definido puede declarar sus propios parámetros de tipo tras el nombre. Puede hacerlo tanto en un receptor genérico como en uno sin parámetros."
      },
      {
        "id": "lenguajes/go/genericos/iteradores",
        "label": "Iteradores y range sobre función de Go 1.23",
        "description": "Desde Go 1.23, `range` acepta funciones iteradoras. `iter.Seq[T]` recibe una función `yield` a la que entrega cada valor de tipo `T`."
      }
    ]
  },
  {
    "key": "paquetes-modulos",
    "label": "Paquetes y módulos",
    "children": [
      {
        "id": "lenguajes/go/paquetes-modulos/definicion",
        "label": "Definición",
        "description": "Un paquete reúne archivos Go que se compilan juntos. Un módulo agrupa paquetes y declara en `go.mod` su ruta, la versión de Go y sus requisitos."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/paquetes",
        "label": "Paquetes y archivos",
        "description": "Los archivos Go del mismo directorio y con la misma declaración `package` forman un paquete. La compilación del paquete incorpora sus archivos aplicables."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/exportacion",
        "label": "Exportación de identificadores",
        "description": "Un identificador que empieza con una letra mayúscula se exporta si se declara en el bloque del paquete o es un campo o método."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/imports-variantes",
        "label": "Imports con alias, _ y punto",
        "description": "Un alias elige el nombre local de un paquete. `_` importa sus efectos de inicialización y el punto incorpora sus identificadores exportados al bloque del archivo."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/init",
        "label": "Inicialización y funciones init",
        "description": "Go inicializa los paquetes importados antes del paquete que los usa. Dentro de un paquete asigna sus variables y ejecuta sus funciones `init`."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/ciclos",
        "label": "Importaciones cíclicas",
        "description": "Las importaciones entre paquetes forman un grafo sin ciclos. Si un camino vuelve a un paquete que ya depende de él, Go rechaza la compilación."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/mod-init",
        "label": "go mod init y go.mod",
        "description": "`go mod init ruta` crea un `go.mod` en el directorio actual. La directiva `module` fija el prefijo de importación de los paquetes del proyecto."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/mod-tidy",
        "label": "go.sum y go mod tidy",
        "description": "`go mod tidy` ajusta los requisitos y sumas según los paquetes usados por el módulo. `go.sum` registra hashes de contenido y manifiestos descargados."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/go-get",
        "label": "go get y versiones",
        "description": "`go get módulo@versión` ajusta la versión requerida por el módulo actual. Go actualiza los archivos de dependencias."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/go-install",
        "label": "go install",
        "description": "`go install` compila comandos e instala su ejecutable en `GOBIN` o en el directorio de binarios por defecto de Go."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/internal-cmd",
        "label": "Paquetes internal y cmd",
        "description": "Un paquete en `internal` se importa desde el árbol de su directorio padre. La carpeta `cmd` es una convención para agrupar los ejecutables de un módulo."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/replace-vendor",
        "label": "replace y vendor",
        "description": "`replace` cambia la ubicación desde la que Go resuelve un módulo. `go mod vendor` reúne en `vendor` las fuentes necesarias para compilar y probar el módulo principal."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/go-work",
        "label": "go.work",
        "description": "Un workspace declara en `go.work` los directorios de varios módulos. La directiva `use` hace que Go los use juntos desde ese espacio."
      },
      {
        "id": "lenguajes/go/paquetes-modulos/build-tags",
        "label": "Build tags",
        "description": "Una línea `//go:build` expresa cuándo se incluye un archivo en la compilación. Go combina etiquetas del destino con las que proporciona `-tags`."
      }
    ]
  },
  {
    "key": "pruebas",
    "label": "Pruebas y herramientas",
    "children": [
      {
        "id": "lenguajes/go/pruebas/definicion",
        "label": "Definición",
        "description": "Las pruebas automatizan comprobaciones de un paquete. `go test` compila el paquete, incorpora sus archivos `_test.go` y ejecuta las pruebas seleccionadas."
      },
      {
        "id": "lenguajes/go/pruebas/testing",
        "label": "testing y archivos _test.go",
        "description": "Una prueba ordinaria se declara como `func TestNombre(t *testing.T)` dentro de un archivo `_test.go`."
      },
      {
        "id": "lenguajes/go/pruebas/table-driven",
        "label": "Pruebas de tabla",
        "description": "Una prueba de tabla reúne casos en un slice de estructuras. Cada fila contiene una entrada y su resultado esperado."
      },
      {
        "id": "lenguajes/go/pruebas/subtests",
        "label": "Subtests y t.Run",
        "description": "`t.Run` registra una subprueba con su propio nombre y su propio `*testing.T`. El resultado aparece asociado a ese nombre."
      },
      {
        "id": "lenguajes/go/pruebas/examples",
        "label": "Examples y Output",
        "description": "Una función `ExampleNombre` en un archivo de pruebas puede documentar el uso de una función. Si incluye `// Output:`, `go test` compara la salida con el texto del comentario."
      },
      {
        "id": "lenguajes/go/pruebas/go-test",
        "label": "go test y cobertura",
        "description": "`go test ./...` ejecuta las pruebas de los paquetes del módulo. La cobertura indica qué sentencias ejecutaron esas pruebas."
      },
      {
        "id": "lenguajes/go/pruebas/benchmarks",
        "label": "Benchmarks",
        "description": "Una función `BenchmarkNombre(b *testing.B)` mide una operación repetida. `go test -bench` selecciona los benchmarks por expresión regular."
      },
      {
        "id": "lenguajes/go/pruebas/fuzzing",
        "label": "Fuzzing",
        "description": "Una función `FuzzNombre(f *testing.F)` declara un corpus inicial y una propiedad comprobable para cada entrada que pruebe el motor de fuzzing."
      },
      {
        "id": "lenguajes/go/pruebas/vet",
        "label": "go vet",
        "description": "`go vet` analiza el código en busca de construcciones sospechosas, como formatos de impresión incompatibles con sus argumentos."
      },
      {
        "id": "lenguajes/go/pruebas/go-doc",
        "label": "go doc",
        "description": "`go doc` muestra documentación de paquetes, tipos y símbolos. Desde un paquete, `go doc Total` consulta el símbolo local."
      },
      {
        "id": "lenguajes/go/pruebas/depuracion-perfilado",
        "label": "Depuración y pprof",
        "description": "La depuración permite inspeccionar la ejecución con puntos de interrupción. Un perfil de CPU permite examinar en qué funciones se acumulan muestras de trabajo."
      }
    ]
  },
  {
    "key": "concurrencia",
    "label": "Goroutines y sincronización",
    "children": [
      {
        "id": "lenguajes/go/concurrencia/definicion",
        "label": "Definición",
        "description": "Un programa concurrente organiza tareas que pueden avanzar de forma independiente. Go inicia una tarea como goroutine y ofrece canales y primitivas de sincronización para coordinarla."
      },
      {
        "id": "lenguajes/go/concurrencia/goroutines",
        "label": "go y goroutines",
        "description": "Una sentencia `go f()` inicia la llamada en una goroutine. La ejecución del llamador sigue mientras el planificador gestiona ambas tareas."
      },
      {
        "id": "lenguajes/go/concurrencia/paralelismo",
        "label": "Concurrencia y paralelismo",
        "description": "La concurrencia estructura tareas que pueden avanzar de forma intercalada. El paralelismo permite que varias tareas se ejecuten simultáneamente."
      },
      {
        "id": "lenguajes/go/concurrencia/captura-bucle",
        "label": "Captura de variables de bucle",
        "description": "Desde Go 1.22, una variable declarada por el bucle se crea para cada iteración. Una clausura puede referirse a esa variable de su iteración."
      },
      {
        "id": "lenguajes/go/concurrencia/waitgroup",
        "label": "sync.WaitGroup",
        "description": "Un `sync.WaitGroup` permite esperar un conjunto de tareas. `Add` registra el trabajo, `Done` lo marca como terminado y `Wait` espera que el contador llegue a cero."
      },
      {
        "id": "lenguajes/go/concurrencia/mutex",
        "label": "sync.Mutex",
        "description": "`sync.Mutex` permite que una goroutine a la vez entre a una sección crítica protegida por el mismo bloqueo."
      },
      {
        "id": "lenguajes/go/concurrencia/rwmutex",
        "label": "sync.RWMutex",
        "description": "`sync.RWMutex` permite varias lecturas protegidas a la vez o una escritura exclusiva sobre los datos."
      },
      {
        "id": "lenguajes/go/concurrencia/once",
        "label": "sync.Once",
        "description": "`sync.Once` ejecuta como máximo una vez la función que recibe `Do`, aunque varias goroutines llamen al mismo valor Once."
      },
      {
        "id": "lenguajes/go/concurrencia/atomic",
        "label": "sync/atomic",
        "description": "`sync/atomic` ofrece operaciones indivisibles sobre valores compartidos. Tipos como `atomic.Int64` agrupan métodos para leer, actualizar y comparar ese valor."
      },
      {
        "id": "lenguajes/go/concurrencia/race",
        "label": "Carreras de datos y go test -race",
        "description": "Hay una carrera de datos cuando dos goroutines acceden sin sincronización a la misma ubicación y al menos una escribe. El detector instrumenta el programa y puede reportar carreras observadas."
      },
      {
        "id": "lenguajes/go/concurrencia/deadlocks",
        "label": "Deadlocks",
        "description": "Un deadlock o interbloqueo ocurre cuando las tareas esperan entre sí o quedan bloqueadas sin una ruta que permita avanzar."
      }
    ]
  },
  {
    "key": "canales",
    "label": "Canales",
    "children": [
      {
        "id": "lenguajes/go/canales/definicion",
        "label": "Definición",
        "description": "Un canal Go transporta valores de un tipo entre goroutines. Puede coordinar la entrega del siguiente valor y señalar cuándo termina el flujo."
      },
      {
        "id": "lenguajes/go/canales/creacion",
        "label": "make(chan T) y canal nil",
        "description": "`make(chan T)` crea un canal sin buffer y `make(chan T, n)` reserva espacio para `n` valores. El valor cero de un canal es `nil`."
      },
      {
        "id": "lenguajes/go/canales/envio-recepcion",
        "label": "Envío y recepción con <-",
        "description": "`canal <- valor` envía al canal. `<-canal` recibe su siguiente valor. Un canal sin buffer sincroniza el envío y la recepción."
      },
      {
        "id": "lenguajes/go/canales/buffer",
        "label": "Canales con buffer",
        "description": "Un canal con buffer permite acumular valores hasta su capacidad. Un envío espera cuando el buffer está lleno y una recepción espera si está vacío y sigue abierto."
      },
      {
        "id": "lenguajes/go/canales/direccionales",
        "label": "Canales direccionales",
        "description": "`chan<- T` permite enviar valores. `<-chan T` permite recibirlos. Una función puede limitar así lo que hace con un canal bidireccional."
      },
      {
        "id": "lenguajes/go/canales/close",
        "label": "close y recepción comma-ok",
        "description": "`close(canal)` indica que se enviaron todos los valores. La recepción `valor, ok := <-canal` da `ok=false` cuando el canal está cerrado y agotado."
      },
      {
        "id": "lenguajes/go/canales/range",
        "label": "range sobre canal",
        "description": "`for valor := range canal` recibe valores hasta que el canal se cierra y se consumen todos los datos pendientes."
      },
      {
        "id": "lenguajes/go/canales/select",
        "label": "select y default",
        "description": "`select` espera operaciones sobre canales. Si varios casos pueden avanzar, Go elige uno. Si ninguno puede avanzar y hay `default`, ejecuta ese bloque."
      },
      {
        "id": "lenguajes/go/canales/worker-pool",
        "label": "Pipeline y worker pool",
        "description": "Un pipeline encadena etapas que se comunican por canales. Un worker pool usa un número fijo de goroutines para procesar los trabajos de una etapa."
      }
    ]
  },
  {
    "key": "tiempo-cancelacion",
    "label": "Tiempo y cancelación",
    "children": [
      {
        "id": "lenguajes/go/tiempo-cancelacion/definicion",
        "label": "Definición",
        "description": "Un plazo limita cuánto puede esperar una operación. Un contexto permite comunicar plazos y cancelación a las goroutines que hacen el trabajo."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/time",
        "label": "time.Duration y time.Time",
        "description": "`time.Time` representa un instante. `time.Duration` representa una duración que puede sumarse a un instante o calcularse con `Sub`."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/timers",
        "label": "Temporizadores y tickers",
        "description": "`time.NewTimer` entrega una señal al vencer una vez. `time.NewTicker` entrega señales periódicas hasta que se detiene."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/timeout",
        "label": "time.After y select",
        "description": "`time.After(d)` devuelve un canal que entrega una señal transcurrida la duración. En un `select` se puede esperar esa señal junto con una respuesta."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/context",
        "label": "context.Context",
        "description": "`context.Context` lleva señales de cancelación y plazos por una cadena de llamadas. `Done` ofrece la señal y `Err` informa el motivo cuando el contexto termina."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/with-cancel",
        "label": "WithCancel",
        "description": "`context.WithCancel` crea un contexto derivado y una función que solicita cancelar. Cuando se cancela, el canal `Done` se cierra."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/deadline",
        "label": "WithTimeout y WithDeadline",
        "description": "`WithTimeout` fija un plazo relativo al instante actual. `WithDeadline` recibe un instante absoluto. En ambos casos, el contexto termina al vencer el plazo o cuando se cancela."
      },
      {
        "id": "lenguajes/go/tiempo-cancelacion/propagacion",
        "label": "Propagación y cierre de goroutines",
        "description": "Cancelar un contexto cancela también sus contextos derivados. Cada goroutine debe responder a la señal para terminar y liberar sus recursos."
      }
    ]
  },
  {
    "key": "entrada-salida",
    "label": "Entrada, salida y archivos",
    "children": [
      {
        "id": "lenguajes/go/entrada-salida/definicion",
        "label": "Definición",
        "description": "Los programas reciben bytes de una entrada y escriben bytes en una salida. La terminal, un archivo y un valor en memoria pueden implementar las mismas interfaces."
      },
      {
        "id": "lenguajes/go/entrada-salida/scan",
        "label": "fmt.Scan y Fscan",
        "description": "fmt.Scan lee valores separados por espacios desde la entrada estándar. fmt.Fscan aplica el mismo formato a un io.Reader."
      },
      {
        "id": "lenguajes/go/entrada-salida/bufio",
        "label": "bufio.Scanner y Reader",
        "description": "Scanner recorre tokens, por defecto líneas. Reader permite controlar delimitadores y conservar el fragmento recibido al llegar a EOF."
      },
      {
        "id": "lenguajes/go/entrada-salida/argumentos",
        "label": "os.Args y flag",
        "description": "os.Args contiene el nombre del ejecutable seguido de sus argumentos. flag convierte las opciones a tipos Go y permite consultar los argumentos restantes."
      },
      {
        "id": "lenguajes/go/entrada-salida/io",
        "label": "io.Copy e io.ReadAll",
        "description": "io.Copy transfiere datos entre un Reader y un Writer. io.ReadAll reúne los bytes disponibles hasta EOF."
      },
      {
        "id": "lenguajes/go/entrada-salida/buffers",
        "label": "bytes.Buffer y strings.Reader",
        "description": "bytes.Buffer acumula bytes y permite consumir su contenido. strings.Reader ofrece operaciones de lectura sobre una cadena existente."
      },
      {
        "id": "lenguajes/go/entrada-salida/archivos",
        "label": "os.ReadFile y WriteFile",
        "description": "ReadFile y WriteFile sirven para cargar y guardar archivos completos. WriteFile crea el archivo o reemplaza su contenido."
      },
      {
        "id": "lenguajes/go/entrada-salida/open-close",
        "label": "os.Open y Close",
        "description": "os.Open devuelve un descriptor para leer por partes. Cierra el archivo al terminar para liberar el recurso."
      },
      {
        "id": "lenguajes/go/entrada-salida/fs-embed",
        "label": "io/fs y embed",
        "description": "io/fs define una interfaz de solo lectura para sistemas de archivos. La directiva //go:embed incorpora archivos al binario durante la compilación."
      },
      {
        "id": "lenguajes/go/entrada-salida/rutas",
        "label": "filepath y directorios",
        "description": "path/filepath maneja rutas del sistema operativo. filepath.Join construye rutas y os.ReadDir enumera entradas de un directorio en orden de nombre."
      }
    ]
  },
  {
    "key": "biblioteca",
    "label": "Biblioteca estándar aplicada",
    "children": [
      {
        "id": "lenguajes/go/biblioteca/definicion",
        "label": "Definición",
        "description": "Go incluye paquetes para transformar datos, validar texto y serializar valores. Se importan desde la biblioteca de la toolchain."
      },
      {
        "id": "lenguajes/go/biblioteca/ordenacion",
        "label": "Ordenación sort y slices",
        "description": "sort.Ints ordena enteros. slices.SortFunc ordena slices con un comparador que indica el orden de dos valores."
      },
      {
        "id": "lenguajes/go/biblioteca/math",
        "label": "math",
        "description": "math proporciona funciones de punto flotante para raíces, potencias, redondeos y otras operaciones numéricas."
      },
      {
        "id": "lenguajes/go/biblioteca/rand",
        "label": "math/rand/v2",
        "description": "math/rand/v2 proporciona generadores pseudoaleatorios. Un generador local con semilla explícita permite reproducir una secuencia."
      },
      {
        "id": "lenguajes/go/biblioteca/regexp",
        "label": "regexp",
        "description": "regexp reconoce patrones usando la sintaxis de RE2. Compile devuelve un error para patrones inválidos."
      },
      {
        "id": "lenguajes/go/biblioteca/json",
        "label": "encoding/json",
        "description": "encoding/json traduce JSON a valores Go. Las etiquetas de estructura asocian campos exportados con nombres del documento."
      },
      {
        "id": "lenguajes/go/biblioteca/csv",
        "label": "encoding/csv",
        "description": "encoding/csv lee registros delimitados y respeta las comillas de los campos. Las columnas se reciben como texto."
      },
      {
        "id": "lenguajes/go/biblioteca/logging",
        "label": "log y log/slog",
        "description": "log escribe mensajes de texto. log/slog añade niveles y atributos con nombres que un Handler puede serializar."
      }
    ]
  },
  {
    "key": "http",
    "label": "HTTP y servicios",
    "children": [
      {
        "id": "lenguajes/go/http/definicion",
        "label": "Definición",
        "description": "net/http representa una petición con método, URL y cabeceras, y una respuesta con estado, cabeceras y cuerpo."
      },
      {
        "id": "lenguajes/go/http/cliente",
        "label": "net/http cliente",
        "description": "http.Client ejecuta peticiones y devuelve una respuesta o un error de transporte. Un estado 404 llega como una respuesta HTTP."
      },
      {
        "id": "lenguajes/go/http/handler",
        "label": "http.Handler y ServeMux",
        "description": "Handler recibe un ResponseWriter y una Request. ServeMux elige un handler a partir del patrón de método y ruta."
      },
      {
        "id": "lenguajes/go/http/servidor",
        "label": "Servidor local y rutas",
        "description": "Un http.Server escucha en una dirección y entrega las peticiones a un Handler. Este proyecto carga el inventario desde JSON y sirve GET /productos/{id}."
      },
      {
        "id": "lenguajes/go/http/json-http",
        "label": "JSON y códigos HTTP",
        "description": "En una respuesta JSON, el Content-Type describe el cuerpo y el código HTTP describe el resultado de la petición."
      },
      {
        "id": "lenguajes/go/http/httptest",
        "label": "httptest",
        "description": "ResponseRecorder captura lo que escribe un handler en memoria. NewServer abre un servidor de prueba en loopback para comprobar el viaje HTTP completo."
      },
      {
        "id": "lenguajes/go/http/database-sql",
        "label": "database/sql y driver",
        "description": "database/sql ofrece una API común para consultar bases de datos. El driver registra el motor y convierte las llamadas a su protocolo."
      }
    ]
  },
  {
    "key": "plataformas",
    "label": "Plataformas y despliegue",
    "children": [
      {
        "id": "lenguajes/go/plataformas/definicion",
        "label": "Definición",
        "description": "El sistema operativo y la arquitectura de destino determinan el binario que produce Go. El runtime expone esos valores como GOOS y GOARCH."
      },
      {
        "id": "lenguajes/go/plataformas/cross-compilation",
        "label": "GOOS, GOARCH y cross-compilation",
        "description": "GOOS indica el sistema de destino y GOARCH su arquitectura. Go puede compilar un binario de biblioteca estándar para otro destino desde el equipo de desarrollo."
      },
      {
        "id": "lenguajes/go/plataformas/wasm-js",
        "label": "WASM para navegador y syscall/js",
        "description": "GOOS=js y GOARCH=wasm compilan Go para un host JavaScript. syscall/js permite llamar a sus APIs, incluido el DOM cuando el host es un navegador."
      },
      {
        "id": "lenguajes/go/plataformas/wasi",
        "label": "WASI y wasip1",
        "description": "GOOS=wasip1 y GOARCH=wasm producen un programa que usa WASI Preview 1 para operaciones como escribir a la salida del host."
      },
      {
        "id": "lenguajes/go/plataformas/cgo",
        "label": "CGO y dependencias nativas",
        "description": "CGO permite declarar y llamar funciones C desde Go. Al compilar un paquete con import \"C\", Go incorpora las fuentes C del mismo directorio."
      },
      {
        "id": "lenguajes/go/plataformas/distribucion",
        "label": "Binarios y distribución",
        "description": "go build -o fija el nombre del ejecutable. go version -m muestra versión de Go, módulo y opciones de compilación incluidas en el binario."
      }
    ]
  },
  {
    "key": "ejercicios",
    "label": "Ejercicios integradores",
    "children": [
      {
        "id": "lenguajes/go/ejercicios/definicion",
        "label": "Definición",
        "description": "Los ejercicios integradores reúnen colecciones, pruebas, concurrencia y HTTP alrededor del mismo inventario."
      },
      {
        "id": "lenguajes/go/ejercicios/inventario",
        "label": "Inventario en memoria",
        "description": "Un slice de productos permite filtrar el stock cero, agrupar por categoría y calcular el valor total sin usar una base de datos."
      },
      {
        "id": "lenguajes/go/ejercicios/cli-inventario",
        "label": "CLI modular de inventario",
        "description": "La CLI lee la opción -id, carga el inventario JSON y delega la búsqueda al paquete interno."
      },
      {
        "id": "lenguajes/go/ejercicios/procesamiento-concurrente",
        "label": "Procesamiento concurrente",
        "description": "Dos workers reciben productos por un canal y devuelven su stock. El coordinador espera a los workers y reúne los resultados en orden de ID."
      },
      {
        "id": "lenguajes/go/ejercicios/api-inventario",
        "label": "API local de inventario",
        "description": "La API lista productos ordenados con GET /productos y devuelve un producto con GET /productos/{id}. Las respuestas del inventario tienen cuerpo JSON."
      }
    ]
  }
];
