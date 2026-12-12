// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/genericos/definicion",
    "remember": "Un parámetro de tipo permite compartir código conservando tipos concretos en cada llamada.",
    "note": "Las funciones y los tipos genéricos se incorporaron en Go 1.18.",
    "related": [
      "lenguajes/go/genericos/parametros-tipo",
      "lenguajes/go/genericos/constraints"
    ],
    "reference": "https://go.dev/ref/spec#Type_parameter_declarations",
    "examples": [
      {
        "id": "go/genericos/definicion/agrupar-valores",
        "title": "Agrupar valores de tipos diferentes",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc agrupar[T any](valor T) []T {\n\treturn []T{valor}\n}\nfunc main() {\n\tfmt.Println(agrupar(4), agrupar(\"Café\"))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa la misma función con un número y con un nombre. El tipo de los elementos del slice se conserva.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4] [Café]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4] [Café]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/parametros-tipo",
    "remember": "Instanciar una función con `asociar[string, int]` fija los tipos que aparecerán en sus parámetros y resultados.",
    "note": "Los argumentos de tipo van entre corchetes. Los valores de la llamada van entre paréntesis.",
    "related": [
      "lenguajes/go/genericos/constraints-basicas",
      "lenguajes/go/genericos/funciones-genericas"
    ],
    "reference": "https://go.dev/ref/spec#Type_parameter_declarations",
    "examples": [
      {
        "id": "go/genericos/parametros-tipo/asociar-tipos",
        "title": "Crear mapas con argumentos de tipo explícitos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc asociar[K comparable, V any](clave K, valor V) map[K]V {\n\treturn map[K]V{clave: valor}\n}\nfunc main() {\n\tstock := asociar[string, int](\"bebidas\", 4)\n\tproductos := asociar[int, string](7, \"Café\")\n\tfmt.Println(stock[\"bebidas\"], productos[7])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Fija por separado el tipo de las claves y el de los valores en dos llamadas.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/constraints",
    "remember": "Selecciona una restricción que permita las operaciones del cuerpo. Al instanciar la función, usa un tipo que la satisfaga.",
    "note": "Una interfaz con términos de tipo, como `~int`, se usa como restricción.",
    "related": [
      "lenguajes/go/genericos/uniones",
      "lenguajes/go/genericos/constraints-basicas"
    ],
    "reference": "https://go.dev/ref/spec#Type_constraints",
    "examples": [
      {
        "id": "go/genericos/constraints/rechazar-flotante",
        "title": "Rechazar un flotante con una restricción de enteros",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Cuenta interface {\n\t~int | ~int64\n}\n\nfunc sumar[T Cuenta](a, b T) T {\n\treturn a + b\n}\nfunc main() {\n\tfmt.Println(sumar(2.5, 3.5))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Llama con dos literales decimales a una función cuyos argumentos deben ser enteros admitidos por Cuenta.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "fragment": "float64 does not satisfy Cuenta",
          "line": 13
        },
        "textOutput": "float64 does not satisfy Cuenta",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/genericos/constraints/sumar-cantidades",
        "title": "Sumar valores de un tipo admitido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Cuenta interface {\n\t~int | ~int64\n}\n\nfunc sumar[T Cuenta](a, b T) T {\n\treturn a + b\n}\nfunc main() {\n\tfmt.Println(sumar(3, 4))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa cantidades enteras para que el tipo inferido satisfaga la restricción.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/constraints-basicas",
    "remember": "Usa `any` para guardar o devolver valores y `comparable` cuando el cuerpo necesita compararlos o usarlos como claves.",
    "note": "Desde Go 1.20, un tipo de interfaz puede satisfacer `comparable`. Comparar sus valores puede causar un panic si el tipo dinámico carece de comparación.",
    "related": [
      "lenguajes/go/interfaces/any",
      "lenguajes/go/mapas/claves",
      "lenguajes/go/genericos/constraints"
    ],
    "reference": "https://go.dev/ref/spec#Type_constraints",
    "examples": [
      {
        "id": "go/genericos/constraints-basicas/escoger-restriccion",
        "title": "Conservar un valor y comparar cantidades",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc conservar[T any](valor T) T {\n\treturn valor\n}\nfunc iguales[T comparable](a, b T) bool {\n\treturn a == b\n}\nfunc main() {\n\tfmt.Println(conservar(\"Café\"), iguales(4, 4), iguales(4, 7))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Devuelve un nombre mediante any y comprueba dos cantidades con comparable.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/uniones",
    "remember": "`~int` admite tanto `int` como un tipo declarado mediante `type Unidades int`.",
    "note": "En una unión, los conjuntos de los términos que son tipos concretos o formas `~T` deben ser disjuntos.",
    "related": [
      "lenguajes/go/tipos/tipos-definidos-alias",
      "lenguajes/go/genericos/constraints"
    ],
    "reference": "https://go.dev/ref/spec#General_interfaces",
    "examples": [
      {
        "id": "go/genericos/uniones/conservar-tipo-definido",
        "title": "Sumar unidades de un tipo definido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Unidades int\ntype Cuenta interface {\n\t~int | ~int64\n}\n\nfunc sumar[T Cuenta](a, b T) T {\n\treturn a + b\n}\nfunc main() {\n\tresultado := sumar(Unidades(4), Unidades(3))\n\tfmt.Printf(\"%T %d\\n\", resultado, resultado)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa dos valores cuyo tipo subyacente es int y comprueba el tipo que devuelve la función.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "main.Unidades 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "main.Unidades 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/funciones-genericas",
    "remember": "Usa argumentos de tipo explícitos cuando el compilador no tenga suficiente información para inferirlos.",
    "note": "Go 1.27 amplía la inferencia de funciones genéricas a contextos de asignación como los valores de un literal compuesto. La forma explícita `[]func(int) string{etiqueta[int]}` también fija el tipo en ese literal.",
    "related": [
      "lenguajes/go/genericos/parametros-tipo",
      "lenguajes/go/genericos/tipos-genericos"
    ],
    "reference": "https://go.dev/ref/spec#Type_inference",
    "examples": [
      {
        "id": "go/genericos/funciones-genericas/inferir-argumentos",
        "title": "Comparar instanciación explícita e inferencia",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc primero[T any](a, b T) T {\n\treturn a\n}\nfunc main() {\n\tcantidad := primero[int](4, 7)\n\tetiqueta := primero(\"Café\", \"Té\")\n\tfmt.Println(cantidad, etiqueta)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Pasa int explícitamente y deja que Go infiera string a partir de los valores del segundo llamado.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 Café\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "go/genericos/funciones-genericas/inferir-en-literal",
        "title": "Inferir el tipo de una función dentro de un literal",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc etiqueta[T any](dato T) string {\n\treturn fmt.Sprint(dato, \" unidades\")\n}\nfunc main() {\n\tformateadores := []func(int) string{etiqueta}\n\tfmt.Println(formateadores[0](4))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa el tipo de los elementos del slice para que Go infiera el argumento de tipo de etiqueta.",
        "requirements": "Go 1.27 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 unidades\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 unidades\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/tipos-genericos",
    "remember": "La instancia `Caja[int]` guarda un entero y `Caja[string]` guarda una cadena. Indica los argumentos de tipo al escribir la instancia.",
    "related": [
      "lenguajes/go/genericos/alias-genericos",
      "lenguajes/go/genericos/receptor-generico"
    ],
    "reference": "https://go.dev/ref/spec#Type_definitions",
    "examples": [
      {
        "id": "go/genericos/tipos-genericos/crear-cajas-tipadas",
        "title": "Crear dos instancias de una estructura genérica",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Caja[T any] struct {\n\tValor T\n}\n\nfunc main() {\n\tcantidad := Caja[int]{Valor: 4}\n\tnombre := Caja[string]{Valor: \"Café\"}\n\tfmt.Println(cantidad.Valor, nombre.Valor)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara una caja de enteros y una de cadenas, y consulta sus valores.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/alias-genericos",
    "remember": "`type Existencia[T any] = Caja[T]` permite usar `Existencia[string]` como otro nombre de `Caja[string]`.",
    "note": "La declaración con `=` conserva la identidad. Una definición como `type Otra[T any] Caja[T]` crea un tipo distinto.",
    "related": [
      "lenguajes/go/genericos/tipos-genericos",
      "lenguajes/go/tipos/tipos-definidos-alias"
    ],
    "reference": "https://go.dev/ref/spec#Alias_declarations",
    "examples": [
      {
        "id": "go/genericos/alias-genericos/compartir-identidad",
        "title": "Asignar una instancia del alias a su tipo original",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Caja[T any] struct {\n\tValor T\n}\ntype Existencia[T any] = Caja[T]\n\nfunc main() {\n\tnombre := Existencia[string]{Valor: \"Café\"}\n\tvar normal Caja[string] = nombre\n\tfmt.Println(normal.Valor, nombre == normal)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Asigna el alias a una variable del tipo original y compara ambos valores.",
        "requirements": "Go 1.24 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/receptor-generico",
    "remember": "En `func (c Caja[T]) Obtener() T`, el tipo de retorno proviene de la instancia de `Caja`.",
    "note": "Esta forma está disponible desde Go 1.18. Los parámetros propios declarados tras el nombre del método se incorporaron en Go 1.27.",
    "related": [
      "lenguajes/go/genericos/metodos-genericos",
      "lenguajes/go/metodos/receptor"
    ],
    "reference": "https://go.dev/ref/spec#Method_declarations",
    "examples": [
      {
        "id": "go/genericos/receptor-generico/leer-caja",
        "title": "Leer valores con un método del tipo genérico",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Caja[T any] struct {\n\tValor T\n}\n\nfunc (c Caja[T]) Obtener() T {\n\treturn c.Valor\n}\nfunc main() {\n\tcantidad := Caja[int]{Valor: 4}\n\tnombre := Caja[string]{Valor: \"Café\"}\n\tfmt.Println(cantidad.Obtener(), nombre.Obtener())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Invoca Obtener en una caja de enteros y otra de cadenas.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 Café\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 Café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/metodos-genericos",
    "remember": "En `Transformar[U any]`, `U` pertenece al método. Si el receptor es `Caja[T]`, `T` sigue perteneciendo a la instancia de la caja.",
    "note": "Una interfaz puede declarar parámetros de tipo que sus métodos usen en sus firmas. Cada instancia fija esos tipos para todas sus firmas.",
    "related": [
      "lenguajes/go/genericos/receptor-generico",
      "lenguajes/go/genericos/funciones-genericas"
    ],
    "reference": "https://go.dev/blog/generic-methods",
    "examples": [
      {
        "id": "go/genericos/metodos-genericos/transformar-caja",
        "title": "Transformar el contenido con un parámetro del método",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Caja[T any] struct {\n\tValor T\n}\n\nfunc (c Caja[T]) Transformar[U any](convertir func(T) U) U {\n\treturn convertir(c.Valor)\n}\nfunc main() {\n\tcantidad := Caja[int]{Valor: 4}\n\tresultado := cantidad.Transformar(func(n int) string {\n\t\treturn fmt.Sprint(n, \" unidades\")\n\t})\n\tfmt.Println(resultado)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa una Caja de enteros y transforma su contenido en una cadena. Go infiere el tipo de salida desde la función.",
        "requirements": "Go 1.27 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 unidades\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 unidades\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "go/genericos/metodos-genericos/transformar-con-funcion",
        "title": "Transformar el contenido con una función compatible",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Caja[T any] struct {\n\tValor T\n}\n\nfunc transformar[T, U any](c Caja[T], convertir func(T) U) U {\n\treturn convertir(c.Valor)\n}\nfunc main() {\n\tcantidad := Caja[int]{Valor: 4}\n\tresultado := transformar(cantidad, func(n int) string {\n\t\treturn fmt.Sprint(n, \" unidades\")\n\t})\n\tfmt.Println(resultado)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Pasa la Caja como primer argumento de una función genérica. Esta forma se puede usar en versiones anteriores a los métodos genéricos.",
        "requirements": "Go 1.18 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 unidades\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 unidades\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/genericos/iteradores",
    "remember": "Cuando `yield` devuelve `false`, termina la iteración sin volver a llamarla.",
    "note": "`iter.Seq2[K, V]` entrega dos valores por iteración. Un `break` en el bucle consumidor hace que `yield` devuelva `false`.",
    "related": [
      "lenguajes/go/control-flujo/break-continue",
      "lenguajes/go/genericos/tipos-genericos"
    ],
    "reference": "https://go.dev/ref/spec#For_range",
    "examples": [
      {
        "id": "go/genericos/iteradores/detener-recorrido",
        "title": "Detener el iterador después de dos valores",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"iter\"\n)\n\nfunc existencias(visitados *int) iter.Seq[int] {\n\treturn func(yield func(int) bool) {\n\t\tfor _, cantidad := range []int{4, 7, 9} {\n\t\t\t*visitados += 1\n\t\t\tif !yield(cantidad) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\nfunc main() {\n\tvisitados, total := 0, 0\n\tfor cantidad := range existencias(&visitados) {\n\t\tfmt.Println(cantidad)\n\t\ttotal += cantidad\n\t\tif total >= 10 {\n\t\t\tbreak\n\t\t}\n\t}\n\tfmt.Println(\"visitados:\", visitados)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Suma unidades hasta alcanzar el umbral y comprueba que el iterador visitó solo dos cantidades.",
        "requirements": "Go 1.23 o posterior. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n7\nvisitados: 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4\n7\nvisitados: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
