// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/biblioteca/definicion",
    "remember": "Elige el paquete por el contrato de los datos. Acumula importes de inventario en centavos enteros.",
    "related": [
      "lenguajes/go/biblioteca/ordenacion"
    ],
    "reference": "https://go.dev/doc/",
    "examples": [
      {
        "id": "go/biblioteca/definicion/resumir-inventario",
        "title": "Resumir unidades y valor en centavos",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tproductos := []struct{ stock, centavos int }{{4, 2500}, {0, 1800}, {7, 1200}, {4, 1000}, {1, 2600}}\n\tstock, valor := 0, 0\n\tfor _, producto := range productos {\n\t\tstock += producto.stock\n\t\tvalor += producto.stock * producto.centavos\n\t}\n\tfmt.Printf(\"%d unidades, %d centavos\\n\", stock, valor)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Calcula un total con datos de inventario en memoria.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16 unidades, 25000 centavos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "16 unidades, 25000 centavos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/ordenacion",
    "remember": "La ordenación modifica el slice. Clónalo primero si necesitas conservar la secuencia original.",
    "related": [
      "lenguajes/go/slices/aliasing"
    ],
    "reference": "https://go.dev/pkg/slices/#SortFunc",
    "examples": [
      {
        "id": "go/biblioteca/ordenacion/ordenar-stock",
        "title": "Ordenar cantidades y productos por ID",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n\t\"sort\"\n)\n\nfunc main() {\n\tcantidades := []int{7, 4, 0}\n\tsort.Ints(cantidades)\n\n\ttype producto struct {\n\t\tid     int\n\t\tnombre string\n\t}\n\tproductos := []producto{{3, \"Pan\"}, {1, \"Café\"}}\n\tslices.SortFunc(productos, func(a, b producto) int {\n\t\treturn cmp.Compare(a.id, b.id)\n\t})\n\tfmt.Println(cantidades)\n\tfmt.Println(productos[0].nombre, productos[1].nombre)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Aplica una ordenación simple y una basada en el ID de una estructura.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[0 4 7]\nCafé Pan\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "[0 4 7]\nCafé Pan\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/math",
    "remember": "Elige el método de redondeo según el problema. Mantén los montos del inventario en enteros.",
    "related": [
      "lenguajes/go/operadores/aritmeticos"
    ],
    "reference": "https://go.dev/pkg/math/",
    "examples": [
      {
        "id": "go/biblioteca/math/calcular-distancia",
        "title": "Calcular una distancia y redondear una medición",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\tancho, alto := 3.0, 4.0\n\tdiagonal := math.Hypot(ancho, alto)\n\tfmt.Printf(\"diagonal: %.1f\\n\", diagonal)\n\tfmt.Printf(\"medición: %.0f\\n\", math.Round(7.5))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Calcula la diagonal de un rectángulo y redondea una medición.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "diagonal: 5.0\nmedición: 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "diagonal: 5.0\nmedición: 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/rand",
    "remember": "Usa un generador local con las mismas semillas en pruebas. Para secretos, usa crypto/rand.",
    "related": [
      "lenguajes/go/biblioteca/definicion"
    ],
    "reference": "https://go.dev/pkg/math/rand/v2/",
    "examples": [
      {
        "id": "go/biblioteca/rand/repetir-muestra",
        "title": "Repetir una selección con semilla fija",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"math/rand/v2\"\n)\n\nfunc main() {\n\ta := rand.New(rand.NewPCG(1, 2))\n\tb := rand.New(rand.NewPCG(1, 2))\n\tprimera, segunda := a.IntN(5), b.IntN(5)\n\tfmt.Println(primera == segunda, primera >= 0 && primera < 5)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Verifica que dos generadores con la misma semilla obtienen la misma posición.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/regexp",
    "remember": "Ancla el patrón con ^ y $ cuando quieras validar el texto completo. Compila una vez si vas a reutilizarlo.",
    "related": [
      "lenguajes/go/texto/definicion"
    ],
    "reference": "https://go.dev/pkg/regexp/",
    "examples": [
      {
        "id": "go/biblioteca/regexp/validar-sku",
        "title": "Validar identificadores de inventario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\tsku, err := regexp.Compile(\"^[A-Z]{2}-[0-9]{3}$\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(sku.MatchString(\"BE-003\"), sku.MatchString(\"BE-99\"))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba el prefijo y tres dígitos en dos identificadores.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/json",
    "remember": "Valida el documento completo y las reglas del dominio. DisallowUnknownFields rechaza claves inesperadas al usar Decoder.",
    "related": [
      "lenguajes/go/http/json-http"
    ],
    "reference": "https://go.dev/pkg/encoding/json/",
    "examples": [
      {
        "id": "go/biblioteca/json/leer-inventario-json",
        "title": "Cargar el inventario JSON",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"os\"\n)\n\ntype Producto struct {\n\tID             int    `json:\"id\"`\n\tNombre         string `json:\"nombre\"`\n\tCategoria      string `json:\"categoria\"`\n\tStock          int    `json:\"stock\"`\n\tPrecioCentavos int    `json:\"precio_centavos\"`\n}\n\nfunc main() {\n\tdata, err := os.ReadFile(\"datos/productos.json\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tvar productos []Producto\n\tif err := json.Unmarshal(data, &productos); err != nil {\n\t\tpanic(err)\n\t}\n\tunidades := 0\n\tfor _, producto := range productos {\n\t\tunidades += producto.Stock\n\t}\n\tfmt.Printf(\"%d productos, %d unidades\\n\", len(productos), unidades)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Conserva datos/productos.json en la ruta indicada y suma las existencias.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 productos, 16 unidades\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/productos.json"
        ],
        "textOutput": "5 productos, 16 unidades\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "go/biblioteca/json/rechazar-json",
        "title": "Detectar JSON mal formado y claves desconocidas",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n\t\"strings\"\n)\n\nfunc main() {\n\tdata, err := os.ReadFile(\"datos/productos-invalido.json\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tvar productos []struct{ ID int }\n\tvar syntax *json.SyntaxError\n\tif err := json.Unmarshal(data, &productos); errors.As(err, &syntax) {\n\t\tfmt.Println(\"JSON inválido\")\n\t}\n\n\tdecoder := json.NewDecoder(strings.NewReader(\"{\\\"id\\\":3,\\\"stok\\\":7}\"))\n\tdecoder.DisallowUnknownFields()\n\tvar producto struct{ ID, Stock int }\n\tif err := decoder.Decode(&producto); err != nil {\n\t\tfmt.Println(err)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Prueba dos formas de rechazo sin usar datos parciales.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "JSON inválido\njson: unknown field \"stok\"\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/productos-invalido.json"
        ],
        "textOutput": "JSON inválido\njson: unknown field \"stok\"\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/csv",
    "remember": "Comprueba el encabezado y el número de campos. Convierte las columnas numéricas con strconv y revisa el error de conversión.",
    "related": [
      "lenguajes/go/biblioteca/json"
    ],
    "reference": "https://go.dev/pkg/encoding/csv/",
    "examples": [
      {
        "id": "go/biblioteca/csv/leer-inventario-csv",
        "title": "Sumar stock desde el archivo CSV",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/csv\"\n\t\"fmt\"\n\t\"io\"\n\t\"os\"\n\t\"slices\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tfile, err := os.Open(\"datos/productos.csv\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer file.Close()\n\treader := csv.NewReader(file)\n\theader, err := reader.Read()\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tif !slices.Equal(header, []string{\"id\", \"nombre\", \"categoria\", \"stock\", \"precio_centavos\"}) {\n\t\tpanic(\"encabezado inesperado\")\n\t}\n\tproductos, unidades := 0, 0\n\tfor {\n\t\trow, err := reader.Read()\n\t\tif err == io.EOF {\n\t\t\tbreak\n\t\t}\n\t\tif err != nil {\n\t\t\tpanic(err)\n\t\t}\n\t\tstock, err := strconv.Atoi(row[3])\n\t\tif err != nil {\n\t\t\tpanic(err)\n\t\t}\n\t\tproductos++\n\t\tunidades += stock\n\t}\n\tfmt.Printf(\"%d productos, %d unidades\\n\", productos, unidades)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Lee el CSV de cinco productos y convierte la columna stock a enteros.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 productos, 16 unidades\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/productos.csv"
        ],
        "textOutput": "5 productos, 16 unidades\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "go/biblioteca/csv/rechazar-csv",
        "title": "Detectar un registro CSV incompleto",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/csv\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\tfile, err := os.Open(\"datos/productos-invalido.csv\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer file.Close()\n\n\treader := csv.NewReader(file)\n\tif _, err := reader.Read(); err != nil {\n\t\tpanic(err)\n\t}\n\tif _, err := reader.Read(); errors.Is(err, csv.ErrFieldCount) {\n\t\tfmt.Println(\"CSV inválido: faltan columnas\")\n\t} else if err != nil {\n\t\tpanic(err)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba ErrFieldCount al leer una fila con columnas faltantes.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "CSV inválido: faltan columnas\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/productos-invalido.csv"
        ],
        "textOutput": "CSV inválido: faltan columnas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/biblioteca/logging",
    "remember": "Usa claves estables para poder filtrar eventos. En las pruebas, controla el destino y los campos variables.",
    "related": [
      "lenguajes/go/entrada-salida/definicion"
    ],
    "reference": "https://go.dev/pkg/log/slog/",
    "examples": [
      {
        "id": "go/biblioteca/logging/registrar-consulta",
        "title": "Comparar un mensaje y un evento estructurado",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"log\"\n\t\"log/slog\"\n\t\"os\"\n)\n\nfunc main() {\n\tlog.New(os.Stderr, \"inventario: \", 0).Print(\"consulta iniciada\")\n\tlogger := slog.New(slog.NewJSONHandler(os.Stderr, &slog.HandlerOptions{\n\t\tReplaceAttr: func(groups []string, attr slog.Attr) slog.Attr {\n\t\t\tif len(groups) == 0 && attr.Key == slog.TimeKey {\n\t\t\t\treturn slog.Attr{}\n\t\t\t}\n\t\t\treturn attr\n\t\t},\n\t}))\n\tlogger.Info(\"producto consultado\", \"id\", 3, \"stock\", 7)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Quita marcas de tiempo para obtener un resultado reproducible.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "inventario: consulta iniciada\n{\"level\":\"INFO\",\"msg\":\"producto consultado\",\"id\":3,\"stock\":7}\n",
          "status": 0
        },
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
