// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/slices/definicion",
    "remember": "Dos slices del mismo array pueden compartir elementos. Escribir en uno puede cambiar lo que se lee a través del otro.",
    "related": [
      "lenguajes/go/slices/append"
    ],
    "reference": "https://go.dev/ref/spec#Slice_types",
    "examples": [
      {
        "id": "go/slices/definicion/consultar-existencias",
        "title": "Consultar las últimas dos existencias",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := [3]int{4, 7, 9}\n\ttramo := existencias[1:]\n\tfmt.Println(tramo, len(tramo), cap(tramo))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un slice que empieza en el índice 1 y muestra sus elementos, longitud y capacidad.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[7 9] 2 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[7 9] 2 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/literales-nil",
    "remember": "Ambos admiten `len`, `range` y `append`. Su longitud inicial es cero.",
    "related": [
      "lenguajes/go/slices/make-len-cap",
      "lenguajes/go/tipos/nil-comparabilidad"
    ],
    "reference": "https://go.dev/ref/spec#Slice_types",
    "examples": [
      {
        "id": "go/slices/literales-nil/comparar-dos-vacios",
        "title": "Distinguir un slice nil de un slice vacío",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar pendiente []int\n\tatendido := []int{}\n\tfmt.Println(pendiente == nil, atendido == nil, len(pendiente), len(atendido))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara cada slice con nil y consulta su longitud.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false 0 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false 0 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/make-len-cap",
    "remember": "La longitud determina qué índices son accesibles. Reserva capacidad con longitud cero si vas a llenar el slice mediante `append`.",
    "note": "Con dos argumentos, la capacidad inicial de `make([]T, longitud)` coincide con la longitud.",
    "related": [
      "lenguajes/go/slices/append",
      "lenguajes/go/slices/slicing"
    ],
    "reference": "https://go.dev/ref/spec#Making_slices_maps_and_channels",
    "examples": [
      {
        "id": "go/slices/make-len-cap/reservar-existencias",
        "title": "Reservar espacio y ocupar solo una posición",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := make([]int, 1, 4)\n\texistencias[0] = 7\n\tfmt.Println(existencias, len(existencias), cap(existencias))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un slice con longitud uno y capacidad cuatro, y escribe en su primer elemento.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[7] 1 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[7] 1 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/slicing",
    "remember": "Cortar un slice comparte su array subyacente. Acotar la capacidad puede forzar otro array en un `append` posterior.",
    "note": "El tercer índice se admite en slices y arrays. En strings se usa la forma de dos índices.",
    "related": [
      "lenguajes/go/slices/aliasing",
      "lenguajes/go/slices/append"
    ],
    "reference": "https://go.dev/ref/spec#Full_slice_expressions",
    "examples": [
      {
        "id": "go/slices/slicing/limitar-crecimiento",
        "title": "Limitar una vista antes de añadir",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\toriginal := []int{4, 7, 9, 12}\n\ttramo := original[:2:2]\n\tfmt.Println(len(tramo), cap(tramo))\n\ttramo = append(tramo, 5)\n\tfmt.Println(original, tramo)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Recorta la capacidad a dos para que añadir un tercer elemento deje intacto el tramo siguiente del original.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 2\n[4 7 9 12] [4 7 5]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 2\n[4 7 9 12] [4 7 5]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/append",
    "remember": "Guarda el slice devuelto por `append` para usar su nueva longitud.",
    "note": "Si queda capacidad suficiente, `append` usa el mismo array subyacente. Si hace falta más espacio, crea otro array. El tamaño de esa nueva capacidad puede variar.",
    "related": [
      "lenguajes/go/slices/definicion"
    ],
    "reference": "https://go.dev/ref/spec#Appending_and_copying_slices",
    "examples": [
      {
        "id": "go/slices/append/agregar-elementos",
        "title": "Añadir dos cantidades a un slice vacío",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\texistencias := make([]int, 0, 3)\n\texistencias = append(existencias, 4, 7)\n\tfmt.Println(existencias, len(existencias), cap(existencias))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Reserva tres posiciones y registra dos cantidades de existencias. Observa qué cambia en la longitud y la capacidad.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4 7] 2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4 7] 2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/copy",
    "remember": "Da longitud al destino antes de llamar a `copy`. La capacidad por sí sola no deja posiciones accesibles.",
    "related": [
      "lenguajes/go/slices/make-len-cap",
      "lenguajes/go/slices/aliasing"
    ],
    "reference": "https://go.dev/ref/spec#Appending_and_copying_slices",
    "examples": [
      {
        "id": "go/slices/copy/copiar-prefijo",
        "title": "Copiar los primeros dos conteos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\torigen := []int{4, 7, 9}\n\tdestino := make([]int, 2)\n\tcantidad := copy(destino, origen)\n\tfmt.Println(cantidad, destino)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Crea un destino de longitud dos y copia desde una fuente de tres elementos.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 [4 7]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 [4 7]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/clear",
    "remember": "`clear` conserva longitud y capacidad. Los slices que compartan los elementos limpiados ven el cambio.",
    "related": [
      "lenguajes/go/slices/aliasing",
      "lenguajes/go/mapas/delete-clear"
    ],
    "reference": "https://go.dev/ref/spec#Clear",
    "examples": [
      {
        "id": "go/slices/clear/limpiar-vista",
        "title": "Limpiar dos posiciones a través de una vista",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\toriginal := []int{4, 7, 9}\n\tvista := original[:2]\n\tclear(vista)\n\tfmt.Println(original, len(vista), cap(vista))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Aplica clear a las dos primeras posiciones y consulta el array compartido desde el slice original.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[0 0 9] 2 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[0 0 9] 2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/aliasing",
    "remember": "Crea un nuevo destino y usa `copy` cuando necesites editar los elementos de un slice de forma independiente.",
    "note": "La copia separa el almacenamiento del slice. Si sus elementos son referencias, los datos referenciados todavía pueden compartirse.",
    "related": [
      "lenguajes/go/slices/copy",
      "lenguajes/go/arrays/copia-comparacion"
    ],
    "reference": "https://go.dev/ref/spec#Slice_types",
    "examples": [
      {
        "id": "go/slices/aliasing/comparar-vista-y-copia",
        "title": "Comparar una vista y una copia",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\toriginal := []int{4, 7, 5}\n\tvista := original[:2]\n\tindependiente := make([]int, len(vista))\n\tcopy(independiente, vista)\n\tvista[0] = 9\n\tfmt.Println(original, vista, independiente)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Copia los valores de la vista, cambia la vista y observa qué almacenamientos se modifican.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[9 7 5] [9 7] [4 7]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[9 7 5] [9 7] [4 7]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/insercion-eliminacion",
    "remember": "Conserva el slice devuelto por ambas funciones. Pueden desplazar elementos en el array subyacente.",
    "note": "Si otro slice comparte esos elementos, puede observar el desplazamiento.",
    "related": [
      "lenguajes/go/slices/aliasing"
    ],
    "reference": "https://go.dev/pkg/slices/#Delete",
    "examples": [
      {
        "id": "go/slices/insercion-eliminacion/mover-turno",
        "title": "Insertar un conteo y quitar el anterior",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tconteos := []int{4, 7, 9}\n\tconteos = slices.Insert(conteos, 1, 2)\n\tconteos = slices.Delete(conteos, 2, 3)\n\tfmt.Println(conteos)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Inserta un 2 antes del 7 y elimina después el 7.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4 2 9]\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[4 2 9]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/slices/paquete-slices",
    "remember": "`Sort` modifica su argumento. Usa `Clone` antes si necesitas conservar el orden del original.",
    "note": "`Clone` copia elementos. Una referencia guardada dentro de un elemento conserva su propia semántica de copia.",
    "related": [
      "lenguajes/go/slices/aliasing",
      "lenguajes/go/mapas/range-orden"
    ],
    "reference": "https://go.dev/pkg/slices/",
    "examples": [
      {
        "id": "go/slices/paquete-slices/ordenar-copia",
        "title": "Ordenar una copia del inventario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tinventario := []int{9, 4, 7}\n\tordenado := slices.Clone(inventario)\n\tslices.Sort(ordenado)\n\tfmt.Println(inventario, ordenado, slices.Contains(ordenado, 7))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Muestra la lista original, la lista ordenada y el resultado de buscar un valor.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[9 4 7] [4 7 9] true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[9 4 7] [4 7 9] true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
