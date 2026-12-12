// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/estructuras/definicion",
    "remember": "Usa una estructura para dar nombre a los datos que describen la misma entidad.",
    "related": [
      "lenguajes/go/estructuras/literales-campos"
    ],
    "reference": "https://go.dev/ref/spec#Struct_types",
    "examples": [
      {
        "id": "go/estructuras/definicion/leer-producto",
        "title": "Consultar el nombre y las existencias",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\nfunc main() {\n\tproducto := Producto{Nombre: \"Café\", Stock: 4}\n\tfmt.Println(producto.Nombre, producto.Stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Define un producto con dos campos y consulta ambos.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/struct",
    "remember": "Una variable sin inicializador recibe el valor cero en cada campo.",
    "related": [
      "lenguajes/go/estructuras/literales-campos",
      "lenguajes/go/tipos/tipos-definidos-alias"
    ],
    "reference": "https://go.dev/ref/spec#Struct_types",
    "examples": [
      {
        "id": "go/estructuras/struct/observar-valor-cero",
        "title": "Observar los campos de un producto nuevo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre         string\n\tPrecioCentavos int\n}\n\nfunc main() {\n\tvar pendiente Producto\n\tfmt.Printf(\"%T %q %d\\n\", pendiente, pendiente.Nombre, pendiente.PrecioCentavos)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Declara una variable sin inicializador y muestra su tipo, texto y número.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "main.Producto \"\" 0\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "main.Producto \"\" 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/literales-campos",
    "remember": "Los nombres de campo dejan explícito qué se inicializa aunque luego cambie el orden de la declaración.",
    "note": "Si omites las claves, debes proporcionar todos los campos en su orden de declaración.",
    "related": [
      "lenguajes/go/estructuras/literales-selectores"
    ],
    "reference": "https://go.dev/ref/spec#Composite_literals",
    "examples": [
      {
        "id": "go/estructuras/literales-campos/crear-y-editar-producto",
        "title": "Crear un producto con algunos campos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\nfunc main() {\n\tproducto := Producto{Nombre: \"Café\"}\n\tfmt.Println(producto.Nombre, producto.Stock)\n\tproducto.Stock = 4\n\tfmt.Println(producto.Nombre, producto.Stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Observa el stock inicial y después modifica ese campo con un selector.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café 0\nCafé 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café 0\nCafé 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/literales-selectores",
    "remember": "Para compilar con Go 1.26 o anterior, inicializa explícitamente el campo exterior con su propio literal.",
    "note": "El camino hacia un campo promovido no puede atravesar un campo embebido de tipo puntero. Inicializar un campo y una parte de ese campo con claves separadas se rechaza.",
    "related": [
      "lenguajes/go/estructuras/embedding",
      "lenguajes/go/estructuras/literales-campos"
    ],
    "reference": "https://go.dev/ref/spec#Composite_literals",
    "examples": [
      {
        "id": "go/estructuras/literales-selectores/inicializar-stock-promovido",
        "title": "Inicializar el stock con una clave promovida",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Inventario struct {\n\tStock int\n}\ntype Producto struct {\n\tNombre string\n\tInventario\n}\n\nfunc main() {\n\tdirecto := Producto{Nombre: \"Café\", Stock: 4}\n\texplicito := Producto{Nombre: \"Café\", Inventario: Inventario{Stock: 4}}\n\tfmt.Println(directo.Nombre, directo.Stock, directo == explicito)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara el literal de Go 1.27 con la inicialización explícita del campo embebido.",
        "requirements": "Go 1.27 o posterior instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café 4 true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café 4 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/anonimas-anidadas",
    "remember": "Un campo anidado con nombre se recorre con selectores sucesivos, como `producto.Ubicacion.Estante`.",
    "related": [
      "lenguajes/go/estructuras/embedding"
    ],
    "reference": "https://go.dev/ref/spec#Struct_types",
    "examples": [
      {
        "id": "go/estructuras/anonimas-anidadas/registrar-estante",
        "title": "Guardar una ubicación en una estructura anidada",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar producto struct {\n\t\tNombre    string\n\t\tUbicacion struct {\n\t\t\tEstante string\n\t\t}\n\t}\n\tproducto.Nombre = \"Café\"\n\tproducto.Ubicacion.Estante = \"B2\"\n\tfmt.Println(producto.Nombre, producto.Ubicacion.Estante)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Define una forma de datos local con un campo anidado y asigna el estante.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café B2\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café B2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/embedding",
    "remember": "Con un campo embebido `Inventario`, `producto.Stock` puede seleccionar `producto.Inventario.Stock`.",
    "note": "Si el mismo nombre aparece a la misma profundidad en varios campos embebidos, usa el camino explícito para distinguirlos.",
    "related": [
      "lenguajes/go/estructuras/literales-selectores"
    ],
    "reference": "https://go.dev/ref/spec#Struct_types",
    "examples": [
      {
        "id": "go/estructuras/embedding/leer-campo-promovido",
        "title": "Leer un campo embebido por ambos caminos",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Inventario struct {\n\tStock int\n}\ntype Producto struct {\n\tInventario\n}\n\nfunc main() {\n\tproducto := Producto{Inventario: Inventario{Stock: 4}}\n\tfmt.Println(producto.Stock, producto.Inventario.Stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Inicializa el campo exterior y compara el selector corto con el selector completo.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/comparacion-copia",
    "remember": "Copiar un campo slice, mapa o puntero conserva acceso al almacenamiento que referenciaba ese campo.",
    "note": "Una estructura con un campo slice o mapa no admite comparación con `==`.",
    "related": [
      "lenguajes/go/arrays/copia-comparacion",
      "lenguajes/go/slices/aliasing"
    ],
    "reference": "https://go.dev/ref/spec#Comparison_operators",
    "examples": [
      {
        "id": "go/estructuras/comparacion-copia/comparar-dos-registros",
        "title": "Modificar una copia y comparar las dos estructuras",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\nfunc main() {\n\toriginal := Producto{\"Café\", 4}\n\tcopia := original\n\tiguales := original == copia\n\tcopia.Stock = 9\n\tfmt.Println(iguales, original == copia, original.Stock, copia.Stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara dos estructuras que tienen campos comparables, antes y después de un cambio en la copia.",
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
  },
  {
    "id": "lenguajes/go/estructuras/factorias",
    "remember": "Haz explícito en la firma si devuelves un valor, un puntero o un error.",
    "note": "`New` es una convención de nombres. `new` es una función predeclarada para crear variables.",
    "related": [
      "lenguajes/go/punteros/new",
      "lenguajes/go/estructuras/literales-campos"
    ],
    "reference": "https://go.dev/ref/spec#Function_declarations",
    "examples": [
      {
        "id": "go/estructuras/factorias/validar-producto-nuevo",
        "title": "Crear un producto y rechazar un conteo negativo",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\nfunc NuevoProducto(nombre string, stock int) (Producto, error) {\n\tif stock < 0 {\n\t\treturn Producto{}, fmt.Errorf(\"las existencias deben ser no negativas\")\n\t}\n\treturn Producto{Nombre: nombre, Stock: stock}, nil\n}\nfunc main() {\n\tfor _, cantidad := range []int{4, -1} {\n\t\tproducto, err := NuevoProducto(\"Café\", cantidad)\n\t\tif err != nil {\n\t\t\tfmt.Println(err)\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(producto.Nombre, producto.Stock)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Valida la cantidad en la factoría y usa el producto únicamente cuando se pudo inicializar.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café 4\nlas existencias deben ser no negativas\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café 4\nlas existencias deben ser no negativas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/estructuras/tags",
    "remember": "Incluye el nombre de la clave JSON en la etiqueta y conserva el nombre Go del campo para usarlo en el programa.",
    "note": "`encoding/json` solo codifica los campos exportados. Con `omitempty` se omite, entre otros casos, el cero de un campo numérico.",
    "related": [
      "lenguajes/go/estructuras/struct"
    ],
    "reference": "https://go.dev/ref/spec#Struct_types",
    "examples": [
      {
        "id": "go/estructuras/tags/serializar-etiquetas",
        "title": "Cambiar los nombres de las claves JSON",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Producto struct {\n\tNombre string `json:\"nombre\"`\n\tStock  int    `json:\"stock,omitempty\"`\n}\n\nfunc main() {\n\tetiqueta, err := json.Marshal(Producto{Nombre: \"Café\"})\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(string(etiqueta))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Serializa una etiqueta con acento y omite un conteo cuyo valor es cero.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "{\"nombre\":\"Café\"}\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "{\"nombre\":\"Café\"}\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
