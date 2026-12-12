// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/mapas/definicion",
    "remember": "Consulta con una clave. Go no garantiza el orden de recorrido de un mapa.",
    "related": [
      "lenguajes/go/mapas/range-orden",
      "lenguajes/go/mapas/comma-ok"
    ],
    "reference": "https://go.dev/ref/spec#Map_types",
    "examples": [
      {
        "id": "go/mapas/definicion/consultar-categoria",
        "title": "Consultar conteos por categoría",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tconteos := map[string]int{\"bebidas\": 4, \"alimentos\": 7}\n\tfmt.Println(len(conteos), conteos[\"alimentos\"])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara dos claves y consulta un único valor de forma determinista.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "2 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/creacion",
    "remember": "La capacidad opcional de `make` para un mapa sirve como estimación inicial.",
    "note": "Un mapa puede crecer más allá de esa estimación y `cap` no se aplica a mapas.",
    "related": [
      "lenguajes/go/mapas/mapa-nil",
      "lenguajes/go/mapas/lectura-escritura"
    ],
    "reference": "https://go.dev/ref/spec#Making_slices_maps_and_channels",
    "examples": [
      {
        "id": "go/mapas/creacion/crear-dos-mapas",
        "title": "Crear un mapa vacío y otro con un par",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbase := map[string]int{\"bebidas\": 4}\n\tingreso := make(map[string]int, 2)\n\tingreso[\"bebidas\"] = 7\n\tfmt.Println(base[\"bebidas\"], ingreso[\"bebidas\"])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Consulta un valor inicial y registra el primer valor en el mapa vacío.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/lectura-escritura",
    "remember": "Si el valor cero es válido, usa la lectura con dos resultados para detectar ausencias.",
    "related": [
      "lenguajes/go/mapas/comma-ok",
      "lenguajes/go/mapas/mapa-nil"
    ],
    "reference": "https://go.dev/ref/spec#Index_expressions",
    "examples": [
      {
        "id": "go/mapas/lectura-escritura/recepcionar-stock",
        "title": "Incrementar existencias y registrar una categoría",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\talmacén := map[string]int{\"bebidas\": 4}\n\talmacén[\"bebidas\"] += 3\n\talmacén[\"alimentos\"] += 2\n\tfmt.Println(almacén[\"bebidas\"], almacén[\"alimentos\"])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Suma unidades a una clave existente y usa el valor cero inicial de una clave nueva.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/comma-ok",
    "remember": "Distingue una categoría con cero existencias de una categoría que aún no fue registrada.",
    "related": [
      "lenguajes/go/mapas/lectura-escritura"
    ],
    "reference": "https://go.dev/ref/spec#Index_expressions",
    "examples": [
      {
        "id": "go/mapas/comma-ok/detectar-presencia",
        "title": "Distinguir cero de una clave ausente",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := map[string]int{\"alimentos\": 0}\n\tfor _, categoria := range []string{\"alimentos\", \"bebidas\"} {\n\t\tcantidad, existe := stock[categoria]\n\t\tfmt.Println(cantidad, existe)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Consulta primero una categoría registrada con cero y después una clave inexistente.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 true\n0 false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "0 true\n0 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/delete-clear",
    "remember": "Borrar una clave ausente es válido. Ambas operaciones también admiten un mapa nil.",
    "related": [
      "lenguajes/go/mapas/comma-ok",
      "lenguajes/go/slices/clear"
    ],
    "reference": "https://go.dev/ref/spec#Deletion_of_map_elements",
    "examples": [
      {
        "id": "go/mapas/delete-clear/borrar-registros",
        "title": "Eliminar una entrada y vaciar el resto",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := map[string]int{\"bebidas\": 4, \"alimentos\": 7}\n\tdelete(stock, \"bebidas\")\n\t_, existe := stock[\"bebidas\"]\n\tfmt.Println(existe, len(stock))\n\tclear(stock)\n\tfmt.Println(len(stock))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba la presencia después de borrar una clave y la longitud después de clear.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false 1\n0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "false 1\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/mapa-nil",
    "remember": "Inicializa el mapa con `make` o un literal antes de escribir. Una asignación a un mapa nil provoca un panic.",
    "related": [
      "lenguajes/go/mapas/creacion",
      "lenguajes/go/mapas/comma-ok"
    ],
    "reference": "https://go.dev/ref/spec#Map_types",
    "examples": [
      {
        "id": "go/mapas/mapa-nil/preparar-antes-de-escribir",
        "title": "Leer un mapa nil y crearlo antes de escribir",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar stock map[string]int\n\tcantidad, existe := stock[\"bebidas\"]\n\tfmt.Println(stock == nil, len(stock), cantidad, existe)\n\tstock = make(map[string]int)\n\tstock[\"bebidas\"] = 4\n\tfmt.Println(stock == nil, stock[\"bebidas\"])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba una lectura ausente y luego inicializa el mapa para registrar existencias.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true 0 0 false\nfalse 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true 0 0 false\nfalse 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/claves",
    "remember": "Usa un array o una estructura de campos comparables para combinar varios identificadores.",
    "note": "Con claves de tipo interfaz, el valor concreto de cada clave también debe ser comparable.",
    "related": [
      "lenguajes/go/arrays/copia-comparacion",
      "lenguajes/go/estructuras/comparacion-copia"
    ],
    "reference": "https://go.dev/ref/spec#Map_types",
    "examples": [
      {
        "id": "go/mapas/claves/usar-clave-compuesta",
        "title": "Consultar stock con una clave de dos enteros",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tubicaciones := map[[2]int]int{{1, 3}: 7}\n\tstock, existe := ubicaciones[[2]int{1, 3}]\n\tfmt.Println(stock, existe)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Identifica una casilla mediante un array con almacén y estante.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/range-orden",
    "remember": "Ordena las claves para que un informe tenga la misma presentación entre ejecuciones.",
    "related": [
      "lenguajes/go/slices/paquete-slices",
      "lenguajes/go/mapas/paquete-maps"
    ],
    "reference": "https://go.dev/ref/spec#For_range",
    "examples": [
      {
        "id": "go/mapas/range-orden/imprimir-stock-ordenado",
        "title": "Imprimir categorías en orden alfabético",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tstock := map[string]int{\"bebidas\": 4, \"alimentos\": 7}\n\tcategorias := make([]string, 0, len(stock))\n\tfor categoria := range stock {\n\t\tcategorias = append(categorias, categoria)\n\t}\n\tslices.Sort(categorias)\n\tfor _, categoria := range categorias {\n\t\tfmt.Println(categoria, stock[categoria])\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Ordena las claves antes de imprimir el valor de cada categoría.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "alimentos 7\nbebidas 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "alimentos 7\nbebidas 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/mapas/paquete-maps",
    "remember": "`Clone` crea un mapa separado y copia los pares. Los valores que dan acceso a otros datos pueden seguir compartiéndolos.",
    "note": "`Keys` devuelve un iterador desde Go 1.23. Su orden sigue siendo el del recorrido del mapa.",
    "related": [
      "lenguajes/go/mapas/range-orden"
    ],
    "reference": "https://go.dev/pkg/maps/",
    "examples": [
      {
        "id": "go/mapas/paquete-maps/comparar-mapas",
        "title": "Clonar y actualizar un inventario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"maps\"\n)\n\nfunc main() {\n\toriginal := map[string]int{\"bebidas\": 4}\n\tcopia := maps.Clone(original)\n\tiguales := maps.Equal(original, copia)\n\tcopia[\"bebidas\"] = 9\n\tfmt.Println(iguales, maps.Equal(original, copia), original[\"bebidas\"], copia[\"bebidas\"])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba la igualdad de la copia y modifica un conteo en ella.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false 4 9\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false 4 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
