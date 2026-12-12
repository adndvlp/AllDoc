// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/ejercicios/definicion",
    "remember": "Comprueba primero los cinco productos, las 16 unidades y los 25000 centavos. Usa esos valores para detectar cambios en los otros proyectos.",
    "related": [
      "lenguajes/go/ejercicios/inventario",
      "lenguajes/go/ejercicios/cli-inventario",
      "lenguajes/go/ejercicios/procesamiento-concurrente",
      "lenguajes/go/ejercicios/api-inventario"
    ],
    "reference": "https://go.dev/doc/",
    "examples": [
      {
        "id": "go/ejercicios/definicion/comprobar-punto-de-partida",
        "title": "Comprobar los totales de partida",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := []int{4, 0, 7, 4, 1}\n\tprecios := []int{2500, 1800, 1200, 1000, 2600}\n\tunidades, valor := 0, 0\n\tfor i, cantidad := range stock {\n\t\tunidades += cantidad\n\t\tvalor += cantidad * precios[i]\n\t}\n\tfmt.Printf(\"%d productos, %d unidades, %d centavos\\n\", len(stock), unidades, valor)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Calcula la cantidad de productos, las existencias totales y el valor del stock en centavos.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 productos, 16 unidades, 25000 centavos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 productos, 16 unidades, 25000 centavos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/ejercicios/inventario",
    "remember": "Ordena los productos por ID antes de mostrarlos y devuelve un error reconocible cuando un ID no existe.",
    "related": [
      "lenguajes/go/estructuras/definicion",
      "lenguajes/go/biblioteca/ordenacion",
      "lenguajes/go/ejercicios/cli-inventario"
    ],
    "reference": "https://go.dev/pkg/slices/",
    "examples": [
      {
        "id": "go/ejercicios/inventario/resumir-inventario-en-memoria",
        "title": "Agrupar el inventario y comprobar sus invariantes",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"errors\"\n\t\"fmt\"\n\t\"slices\"\n\t\"strings\"\n)\n\ntype Producto struct {\n\tID             int\n\tNombre         string\n\tCategoria      string\n\tStock          int\n\tPrecioCentavos int\n}\n\nvar categorias = []string{\"alimentos\", \"bebidas\", \"otros\"}\nvar errNoEncontrado = errors.New(\"producto no encontrado\")\n\nfunc semilla() []Producto {\n\treturn []Producto{\n\t\t{1, \"Café\", \"bebidas\", 4, 2500},\n\t\t{2, \"Té\", \"bebidas\", 0, 1800},\n\t\t{3, \"Pan\", \"alimentos\", 7, 1200},\n\t\t{4, \"Agua\", \"bebidas\", 4, 1000},\n\t\t{5, \"Café descafeinado\", \"bebidas\", 1, 2600},\n\t}\n}\n\ntype Resumen struct {\n\tUnidades      int\n\tValorCentavos int\n\tAgotados      []int\n\tPorCategoria  map[string][]int\n}\n\nfunc resumir(productos []Producto) (Resumen, error) {\n\tordenados := slices.Clone(productos)\n\tslices.SortFunc(ordenados, func(a, b Producto) int { return cmp.Compare(a.ID, b.ID) })\n\tresumen := Resumen{PorCategoria: make(map[string][]int)}\n\tfor i, producto := range ordenados {\n\t\tif producto.ID <= 0 || strings.TrimSpace(producto.Nombre) == \"\" ||\n\t\t\tproducto.Stock < 0 || producto.PrecioCentavos < 0 || !slices.Contains(categorias, producto.Categoria) {\n\t\t\treturn Resumen{}, fmt.Errorf(\"producto inválido: %d\", producto.ID)\n\t\t}\n\t\tif i > 0 && ordenados[i-1].ID == producto.ID {\n\t\t\treturn Resumen{}, fmt.Errorf(\"ID duplicado: %d\", producto.ID)\n\t\t}\n\t\tresumen.Unidades += producto.Stock\n\t\tresumen.ValorCentavos += producto.Stock * producto.PrecioCentavos\n\t\tresumen.PorCategoria[producto.Categoria] = append(resumen.PorCategoria[producto.Categoria], producto.ID)\n\t\tif producto.Stock == 0 {\n\t\t\tresumen.Agotados = append(resumen.Agotados, producto.ID)\n\t\t}\n\t}\n\treturn resumen, nil\n}\n\nfunc buscar(productos []Producto, id int) (Producto, error) {\n\tfor _, producto := range productos {\n\t\tif producto.ID == id {\n\t\t\treturn producto, nil\n\t\t}\n\t}\n\treturn Producto{}, fmt.Errorf(\"%w: %d\", errNoEncontrado, id)\n}\n\nfunc main() {\n\tproductos := semilla()\n\tresumen, err := resumir(productos)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Printf(\"%d productos, %d unidades, %d centavos\\n\", len(productos), resumen.Unidades, resumen.ValorCentavos)\n\tfor _, categoria := range categorias {\n\t\tfmt.Printf(\"%s: %v\\n\", categoria, resumen.PorCategoria[categoria])\n\t}\n\tfmt.Println(\"Agotados:\", resumen.Agotados)\n\tif _, err := buscar(productos, 99); errors.Is(err, errNoEncontrado) {\n\t\tfmt.Println(err)\n\t}\n}",
        "filename": "main.go",
        "commands": "go test ./...\ngo run .",
        "instructions": "Calcula el informe, filtra el producto agotado y prueba la búsqueda de un ID inexistente.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 productos, 16 unidades, 25000 centavos\nalimentos: [3]\nbebidas: [1 2 4 5]\notros: []\nAgotados: [2]\nproducto no encontrado: 99\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/ejercicio-inventario\n\ngo 1.27.0"
          },
          {
            "path": "inventario_test.go",
            "language": "go",
            "code": "package main\n\nimport (\n\t\"errors\"\n\t\"slices\"\n\t\"testing\"\n)\n\nfunc TestResumenOrdenado(t *testing.T) {\n\tproductos := semilla()\n\tslices.Reverse(productos)\n\tgot, err := resumir(productos)\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\tif got.Unidades != 16 || got.ValorCentavos != 25000 || !slices.Equal(got.Agotados, []int{2}) ||\n\t\t!slices.Equal(got.PorCategoria[\"bebidas\"], []int{1, 2, 4, 5}) ||\n\t\t!slices.Equal(got.PorCategoria[\"alimentos\"], []int{3}) || len(got.PorCategoria[\"otros\"]) != 0 ||\n\t\tproductos[0].ID != 5 {\n\t\tt.Fatalf(\"resumen o entrada incorrectos: %+v, primer ID %d\", got, productos[0].ID)\n\t}\n}\n\nfunc TestInventarioVacioYBusqueda(t *testing.T) {\n\tgot, err := resumir(nil)\n\tif err != nil || got.Unidades != 0 || got.ValorCentavos != 0 || len(got.Agotados) != 0 || len(got.PorCategoria) != 0 {\n\t\tt.Fatalf(\"inventario vacío: %+v, %v\", got, err)\n\t}\n\tp, err := buscar(semilla(), 3)\n\tif err != nil || p.Nombre != \"Pan\" || p.Stock != 7 {\n\t\tt.Fatalf(\"producto 3: %+v, %v\", p, err)\n\t}\n\tif _, err := buscar(semilla(), 99); !errors.Is(err, errNoEncontrado) {\n\t\tt.Fatalf(\"producto 99: %v\", err)\n\t}\n}\n\nfunc TestInventarioInvalido(t *testing.T) {\n\tcasos := []struct {\n\t\tnombre  string\n\t\tcambiar func([]Producto)\n\t}{\n\t\t{\"duplicado\", func(p []Producto) { p[1].ID = p[0].ID }},\n\t\t{\"id cero\", func(p []Producto) { p[0].ID = 0 }},\n\t\t{\"stock negativo\", func(p []Producto) { p[0].Stock = -1 }},\n\t\t{\"precio negativo\", func(p []Producto) { p[0].PrecioCentavos = -1 }},\n\t\t{\"nombre vacío\", func(p []Producto) { p[0].Nombre = \" \" }},\n\t\t{\"categoría desconocida\", func(p []Producto) { p[0].Categoria = \"sin-categoria\" }},\n\t}\n\tfor _, caso := range casos {\n\t\tt.Run(caso.nombre, func(t *testing.T) {\n\t\t\tproductos := semilla()\n\t\t\tcaso.cambiar(productos)\n\t\t\tif _, err := resumir(productos); err == nil {\n\t\t\t\tt.Fatal(\"se aceptó el inventario inválido\")\n\t\t\t}\n\t\t})\n\t}\n}"
          }
        ],
        "archive": "proyectos/ejercicios/inventario/resumir-inventario-en-memoria.zip",
        "textOutput": "5 productos, 16 unidades, 25000 centavos\nalimentos: [3]\nbebidas: [1 2 4 5]\notros: []\nAgotados: [2]\nproducto no encontrado: 99\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/ejercicios/cli-inventario",
    "remember": "Prueba la lógica con datos en memoria y verifica la salida y el código de la CLI con casos de tabla.",
    "note": "Ejecuta los comandos desde la raíz del ZIP. Prueba -id 99 para observar el mensaje de producto ausente.",
    "related": [
      "lenguajes/go/entrada-salida/argumentos",
      "lenguajes/go/pruebas/table-driven",
      "lenguajes/go/ejercicios/inventario"
    ],
    "reference": "https://go.dev/doc/modules/layout",
    "examples": [
      {
        "id": "go/ejercicios/cli-inventario/consultar-inventario-cli",
        "title": "Buscar Pan desde una CLI modular",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"flag\"\n\t\"fmt\"\n\t\"io\"\n\t\"os\"\n\n\t\"example.com/alldoc/inventario-integrador/internal/inventario\"\n)\n\nfunc ejecutar(args []string, salida, errores io.Writer) int {\n\topciones := flag.NewFlagSet(\"inventario\", flag.ContinueOnError)\n\topciones.SetOutput(errores)\n\tid := opciones.Int(\"id\", 0, \"ID del producto\")\n\tdatos := opciones.String(\"datos\", \"datos/productos.json\", \"ruta del inventario\")\n\tif err := opciones.Parse(args); err != nil {\n\t\tif err == flag.ErrHelp {\n\t\t\treturn 0\n\t\t}\n\t\treturn 2\n\t}\n\tif *id <= 0 || opciones.NArg() != 0 {\n\t\tfmt.Fprintln(errores, \"Indica un ID positivo con -id\")\n\t\treturn 2\n\t}\n\tf, err := os.Open(*datos)\n\tif err != nil {\n\t\tfmt.Fprintln(errores, err)\n\t\treturn 1\n\t}\n\tdefer f.Close()\n\tproductos, err := inventario.Leer(f)\n\tif err != nil {\n\t\tfmt.Fprintln(errores, err)\n\t\treturn 1\n\t}\n\tproducto, err := inventario.Buscar(productos, *id)\n\tif err != nil {\n\t\tfmt.Fprintln(errores, err)\n\t\treturn 1\n\t}\n\tfmt.Fprintln(salida, producto.Nombre, producto.Stock)\n\treturn 0\n}\n\nfunc main() {\n\tos.Exit(ejecutar(os.Args[1:], os.Stdout, os.Stderr))\n}",
        "filename": "cmd/inventario/main.go",
        "commands": "go test ./...\ngo run ./cmd/inventario -id 3",
        "instructions": "Ejecuta las pruebas de tabla y consulta el producto 3 en el JSON incluido.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pan 7\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/inventario-integrador\n\ngo 1.27.0"
          },
          {
            "path": "internal/inventario/inventario.go",
            "language": "go",
            "code": "package inventario\n\nimport (\n\t\"cmp\"\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"io\"\n\t\"slices\"\n\t\"strings\"\n)\n\ntype Producto struct {\n\tID             int    `json:\"id\"`\n\tNombre         string `json:\"nombre\"`\n\tCategoria      string `json:\"categoria\"`\n\tStock          int    `json:\"stock\"`\n\tPrecioCentavos int    `json:\"precio_centavos\"`\n}\n\nvar ErrNoEncontrado = errors.New(\"producto no encontrado\")\n\nfunc Leer(entrada io.Reader) ([]Producto, error) {\n\tbytes, err := io.ReadAll(entrada)\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tproductos := []Producto{}\n\tif err := json.Unmarshal(bytes, &productos); err != nil {\n\t\treturn nil, fmt.Errorf(\"inventario JSON: %w\", err)\n\t}\n\tif productos == nil {\n\t\treturn nil, errors.New(\"el inventario debe ser una lista\")\n\t}\n\tids := make(map[int]bool, len(productos))\n\tfor _, p := range productos {\n\t\tif p.ID <= 0 || strings.TrimSpace(p.Nombre) == \"\" || p.Stock < 0 || p.PrecioCentavos < 0 ||\n\t\t\t!slices.Contains([]string{\"alimentos\", \"bebidas\", \"otros\"}, p.Categoria) {\n\t\t\treturn nil, fmt.Errorf(\"producto inválido: %d\", p.ID)\n\t\t}\n\t\tif ids[p.ID] {\n\t\t\treturn nil, fmt.Errorf(\"ID duplicado: %d\", p.ID)\n\t\t}\n\t\tids[p.ID] = true\n\t}\n\tslices.SortFunc(productos, func(a, b Producto) int { return cmp.Compare(a.ID, b.ID) })\n\treturn productos, nil\n}\n\nfunc Buscar(productos []Producto, id int) (Producto, error) {\n\tfor _, producto := range productos {\n\t\tif producto.ID == id {\n\t\t\treturn producto, nil\n\t\t}\n\t}\n\treturn Producto{}, fmt.Errorf(\"%w: %d\", ErrNoEncontrado, id)\n}"
          },
          {
            "path": "internal/inventario/inventario_test.go",
            "language": "go",
            "code": "package inventario\n\nimport (\n\t\"errors\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"strings\"\n\t\"testing\"\n)\n\nfunc TestLeerInventario(t *testing.T) {\n\tf, err := os.Open(filepath.Join(\"..\", \"..\", \"datos\", \"productos.json\"))\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\tdefer f.Close()\n\tproductos, err := Leer(f)\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\tif len(productos) != 5 || productos[0].Nombre != \"Café\" || productos[4].ID != 5 {\n\t\tt.Fatalf(\"inventario: %+v\", productos)\n\t}\n\tfor _, caso := range []struct {\n\t\tid, stock int\n\t\tnombre    string\n\t\tfalta     bool\n\t}{{1, 4, \"Café\", false}, {3, 7, \"Pan\", false}, {99, 0, \"\", true}} {\n\t\tgot, err := Buscar(productos, caso.id)\n\t\tif caso.falta {\n\t\t\tif !errors.Is(err, ErrNoEncontrado) {\n\t\t\t\tt.Errorf(\"ID %d: %v\", caso.id, err)\n\t\t\t}\n\t\t} else if err != nil || got.Nombre != caso.nombre || got.Stock != caso.stock {\n\t\t\tt.Errorf(\"ID %d: %+v, %v\", caso.id, got, err)\n\t\t}\n\t}\n}\n\nfunc TestDatosValidosEInvalidos(t *testing.T) {\n\tp := \"{\\\"id\\\":3,\\\"nombre\\\":\\\"Pan\\\",\\\"categoria\\\":\\\"alimentos\\\",\\\"stock\\\":7}\"\n\tfor _, caso := range []struct {\n\t\tnombre, texto string\n\t\tválido        bool\n\t}{\n\t\t{\"vacío\", \"[]\", true},\n\t\t{\"un producto\", \"[\" + p + \"]\", true},\n\t\t{\"duplicado\", \"[\" + p + \",\" + p + \"]\", false},\n\t\t{\"malformado\", \"[\" + p + \",]\", false},\n\t\t{\"categoría\", \"[\" + strings.Replace(p, \"alimentos\", \"inventada\", 1) + \"]\", false},\n\t\t{\"stock\", \"[\" + strings.Replace(p, \":7\", \":-1\", 1) + \"]\", false},\n\t} {\n\t\tt.Run(caso.nombre, func(t *testing.T) {\n\t\t\tif _, err := Leer(strings.NewReader(caso.texto)); (err == nil) != caso.válido {\n\t\t\t\tt.Fatalf(\"resultado inesperado: %v\", err)\n\t\t\t}\n\t\t})\n\t}\n}"
          },
          {
            "path": "cmd/inventario/main_test.go",
            "language": "go",
            "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"path/filepath\"\n\t\"testing\"\n)\n\nfunc TestCLI(t *testing.T) {\n\tfor _, caso := range []struct {\n\t\tid, salida, errores string\n\t\testado              int\n\t}{\n\t\t{\"3\", \"Pan 7\\n\", \"\", 0},\n\t\t{\"99\", \"\", \"producto no encontrado: 99\\n\", 1},\n\t\t{\"0\", \"\", \"Indica un ID positivo con -id\\n\", 2},\n\t} {\n\t\tt.Run(caso.id, func(t *testing.T) {\n\t\t\tvar salida, errores bytes.Buffer\n\t\t\testado := ejecutar([]string{\"-id\", caso.id, \"-datos\", filepath.Join(\"..\", \"..\", \"datos\", \"productos.json\")}, &salida, &errores)\n\t\t\tif estado != caso.estado || salida.String() != caso.salida || errores.String() != caso.errores {\n\t\t\t\tt.Fatalf(\"estado %d, salida %q, errores %q\", estado, salida.String(), errores.String())\n\t\t\t}\n\t\t})\n\t}\n}"
          }
        ],
        "archive": "proyectos/ejercicios/cli-inventario/consultar-inventario-cli.zip",
        "args": [
          "-id",
          "3"
        ],
        "inputFiles": [
          "datos/productos.json"
        ],
        "textOutput": "Pan 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/ejercicios/procesamiento-concurrente",
    "remember": "El emisor cierra los trabajos. El coordinador cierra los resultados cuando terminan los workers. Propaga el contexto también a la operación de cada producto.",
    "note": "El informe se entrega completo o se descarta si el contexto se cancela. Las pruebas coordinan la cancelación mediante canales.",
    "related": [
      "lenguajes/go/canales/worker-pool",
      "lenguajes/go/tiempo-cancelacion/propagacion",
      "lenguajes/go/ejercicios/inventario"
    ],
    "reference": "https://go.dev/pkg/sync/#WaitGroup",
    "examples": [
      {
        "id": "go/ejercicios/procesamiento-concurrente/procesar-el-lote",
        "title": "Procesar cinco productos con dos workers",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"context\"\n\t\"fmt\"\n\t\"slices\"\n\t\"sync\"\n)\n\ntype Producto struct {\n\tID    int\n\tStock int\n}\n\ntype Resultado struct {\n\tID       int\n\tUnidades int\n}\n\nfunc semilla() []Producto {\n\treturn []Producto{{4, 4}, {1, 4}, {5, 1}, {2, 0}, {3, 7}}\n}\n\nfunc procesar(ctx context.Context, productos []Producto, contar func(context.Context, Producto) int) ([]Resultado, error) {\n\ttrabajos := make(chan Producto)\n\tresultados := make(chan Resultado)\n\temisor := make(chan struct{})\n\tgo func() {\n\t\tdefer close(emisor)\n\t\tdefer close(trabajos)\n\t\tfor _, producto := range productos {\n\t\t\tselect {\n\t\t\tcase trabajos <- producto:\n\t\t\tcase <-ctx.Done():\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}()\n\n\tvar workers sync.WaitGroup\n\tfor range 2 {\n\t\tworkers.Go(func() {\n\t\t\tfor producto := range trabajos {\n\t\t\t\tif ctx.Err() != nil {\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t\tresultado := Resultado{producto.ID, contar(ctx, producto)}\n\t\t\t\tselect {\n\t\t\t\tcase resultados <- resultado:\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t}\n\t\t})\n\t}\n\tgo func() {\n\t\tworkers.Wait()\n\t\t<-emisor\n\t\tclose(resultados)\n\t}()\n\n\tinforme := make([]Resultado, 0, len(productos))\n\tfor resultado := range resultados {\n\t\tinforme = append(informe, resultado)\n\t}\n\tif err := ctx.Err(); err != nil {\n\t\treturn nil, err\n\t}\n\tslices.SortFunc(informe, func(a, b Resultado) int { return cmp.Compare(a.ID, b.ID) })\n\treturn informe, nil\n}\n\nfunc main() {\n\tresultados, err := procesar(context.Background(), semilla(),\n\t\tfunc(_ context.Context, producto Producto) int { return producto.Stock })\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tids := make([]int, 0, len(resultados))\n\tunidades := 0\n\tfor _, resultado := range resultados {\n\t\tids = append(ids, resultado.ID)\n\t\tunidades += resultado.Unidades\n\t}\n\tfmt.Println(\"IDs:\", ids)\n\tfmt.Println(\"Unidades:\", unidades)\n}",
        "filename": "main.go",
        "commands": "go test ./...\ngo test -race -count=1 ./...\ngo run .",
        "instructions": "Comprueba que cada ID se procesa una vez y que ambos workers terminan al cancelar.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Para go test -race usa un sistema compatible con el detector de carreras y un compilador de C.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "IDs: [1 2 3 4 5]\nUnidades: 16\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/lote-inventario\n\ngo 1.27.0"
          },
          {
            "path": "lote_test.go",
            "language": "go",
            "code": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"slices\"\n\t\"sync/atomic\"\n\t\"testing\"\n\t\"time\"\n)\n\nfunc TestLoteCompleto(t *testing.T) {\n\tinforme, err := procesar(t.Context(), semilla(),\n\t\tfunc(_ context.Context, producto Producto) int { return producto.Stock })\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\tesperado := []Resultado{{1, 4}, {2, 0}, {3, 7}, {4, 4}, {5, 1}}\n\tif !slices.Equal(informe, esperado) {\n\t\tt.Fatalf(\"lote: %+v, se esperaba %+v\", informe, esperado)\n\t}\n}\n\nfunc TestCancelacionDuranteLote(t *testing.T) {\n\tctx, cancelar := context.WithCancel(t.Context())\n\tdefer cancelar()\n\tplazo := time.NewTimer(3 * time.Second)\n\tdefer plazo.Stop()\n\tiniciados := make(chan int, 2)\n\tvar activos atomic.Int32\n\ttype salida struct {\n\t\tinforme []Resultado\n\t\terr     error\n\t}\n\tfin := make(chan salida, 1)\n\tgo func() {\n\t\tinforme, err := procesar(ctx, semilla(), func(ctx context.Context, producto Producto) int {\n\t\t\tactivos.Add(1)\n\t\t\tdefer activos.Add(-1)\n\t\t\tiniciados <- producto.ID\n\t\t\t<-ctx.Done()\n\t\t\treturn producto.Stock\n\t\t})\n\t\tfin <- salida{informe, err}\n\t}()\n\n\tfor range 2 {\n\t\tselect {\n\t\tcase <-iniciados:\n\t\tcase <-plazo.C:\n\t\t\tt.Fatal(\"no arrancaron ambos workers\")\n\t\t}\n\t}\n\tcancelar()\n\tselect {\n\tcase resultado := <-fin:\n\t\tif !errors.Is(resultado.err, context.Canceled) || resultado.informe != nil || activos.Load() != 0 {\n\t\t\tt.Fatalf(\"cancelación: %+v, workers activos %d\", resultado, activos.Load())\n\t\t}\n\tcase <-plazo.C:\n\t\tt.Fatal(\"los workers no terminaron tras cancelar\")\n\t}\n}"
          }
        ],
        "archive": "proyectos/ejercicios/procesamiento-concurrente/procesar-el-lote.zip",
        "textOutput": "IDs: [1 2 3 4 5]\nUnidades: 16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/ejercicios/api-inventario",
    "remember": "Comprueba por separado el listado, un ID válido, un ID ausente con 404 y un ID mal formado con 400.",
    "note": "Desde la raíz del ZIP ejecuta go run ./cmd/servidor y abre http://127.0.0.1:8080/productos o /productos/3 en tu navegador. Para detenerlo usa Ctrl+C.",
    "related": [
      "lenguajes/go/http/servidor",
      "lenguajes/go/http/json-http",
      "lenguajes/go/ejercicios/cli-inventario"
    ],
    "reference": "https://go.dev/pkg/net/http/httptest/",
    "examples": [
      {
        "id": "go/ejercicios/api-inventario/servir-api-de-inventario",
        "title": "Listar productos y comprobar un 404 en JSON",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"flag\"\n\t\"fmt\"\n\t\"log\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"os\"\n\t\"time\"\n\n\t\"example.com/alldoc/inventario-integrador/internal/httpapi\"\n\t\"example.com/alldoc/inventario-integrador/internal/inventario\"\n)\n\nfunc cargar() ([]inventario.Producto, error) {\n\tf, err := os.Open(\"datos/productos.json\")\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tdefer f.Close()\n\treturn inventario.Leer(f)\n}\n\nfunc comprobar(handler http.Handler) error {\n\tconsultar := func(path string, destino any) (int, error) {\n\t\trecorder := httptest.NewRecorder()\n\t\thandler.ServeHTTP(recorder, httptest.NewRequest(http.MethodGet, path, nil))\n\t\treturn recorder.Code, json.Unmarshal(recorder.Body.Bytes(), destino)\n\t}\n\n\tvar productos []inventario.Producto\n\testado, err := consultar(\"/productos\", &productos)\n\tif err != nil {\n\t\treturn err\n\t}\n\tids := make([]int, 0, len(productos))\n\tfor _, p := range productos {\n\t\tids = append(ids, p.ID)\n\t}\n\tfmt.Println(estado, ids)\n\n\tvar p inventario.Producto\n\testado, err = consultar(\"/productos/3\", &p)\n\tif err != nil {\n\t\treturn err\n\t}\n\tfmt.Println(estado, p.Nombre, p.Stock)\n\n\tvar errorJSON struct {\n\t\tError string `json:\"error\"`\n\t}\n\testado, err = consultar(\"/productos/99\", &errorJSON)\n\tif err != nil {\n\t\treturn err\n\t}\n\tfmt.Println(estado, errorJSON.Error)\n\treturn nil\n}\n\nfunc main() {\n\tprueba := flag.Bool(\"comprobar\", false, \"consulta tres rutas y termina\")\n\tflag.Parse()\n\tproductos, err := cargar()\n\tif err != nil {\n\t\tlog.Fatal(err)\n\t}\n\thandler := httpapi.Rutas(productos)\n\tif *prueba {\n\t\tif err := comprobar(handler); err != nil {\n\t\t\tlog.Fatal(err)\n\t\t}\n\t\treturn\n\t}\n\n\tservidor := &http.Server{Addr: \"127.0.0.1:8080\", Handler: handler, ReadHeaderTimeout: 5 * time.Second}\n\tlog.Println(\"Inventario en http://\" + servidor.Addr)\n\tlog.Fatal(servidor.ListenAndServe())\n}",
        "filename": "cmd/servidor/main.go",
        "commands": "go test ./...\ngo run ./cmd/servidor -comprobar",
        "instructions": "Ejecuta las pruebas del handler y del servidor local. El modo -comprobar recorre la API y termina.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Para la prueba de integración el sistema debe permitir conexiones por loopback.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "200 [1 2 3 4 5]\n200 Pan 7\n404 producto no encontrado\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/inventario-integrador\n\ngo 1.27.0"
          },
          {
            "path": "internal/inventario/inventario.go",
            "language": "go",
            "code": "package inventario\n\nimport (\n\t\"cmp\"\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"io\"\n\t\"slices\"\n\t\"strings\"\n)\n\ntype Producto struct {\n\tID             int    `json:\"id\"`\n\tNombre         string `json:\"nombre\"`\n\tCategoria      string `json:\"categoria\"`\n\tStock          int    `json:\"stock\"`\n\tPrecioCentavos int    `json:\"precio_centavos\"`\n}\n\nvar ErrNoEncontrado = errors.New(\"producto no encontrado\")\n\nfunc Leer(entrada io.Reader) ([]Producto, error) {\n\tbytes, err := io.ReadAll(entrada)\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tproductos := []Producto{}\n\tif err := json.Unmarshal(bytes, &productos); err != nil {\n\t\treturn nil, fmt.Errorf(\"inventario JSON: %w\", err)\n\t}\n\tif productos == nil {\n\t\treturn nil, errors.New(\"el inventario debe ser una lista\")\n\t}\n\tids := make(map[int]bool, len(productos))\n\tfor _, p := range productos {\n\t\tif p.ID <= 0 || strings.TrimSpace(p.Nombre) == \"\" || p.Stock < 0 || p.PrecioCentavos < 0 ||\n\t\t\t!slices.Contains([]string{\"alimentos\", \"bebidas\", \"otros\"}, p.Categoria) {\n\t\t\treturn nil, fmt.Errorf(\"producto inválido: %d\", p.ID)\n\t\t}\n\t\tif ids[p.ID] {\n\t\t\treturn nil, fmt.Errorf(\"ID duplicado: %d\", p.ID)\n\t\t}\n\t\tids[p.ID] = true\n\t}\n\tslices.SortFunc(productos, func(a, b Producto) int { return cmp.Compare(a.ID, b.ID) })\n\treturn productos, nil\n}\n\nfunc Buscar(productos []Producto, id int) (Producto, error) {\n\tfor _, producto := range productos {\n\t\tif producto.ID == id {\n\t\t\treturn producto, nil\n\t\t}\n\t}\n\treturn Producto{}, fmt.Errorf(\"%w: %d\", ErrNoEncontrado, id)\n}"
          },
          {
            "path": "internal/httpapi/httpapi.go",
            "language": "go",
            "code": "package httpapi\n\nimport (\n\t\"encoding/json\"\n\t\"net/http\"\n\t\"strconv\"\n\n\t\"example.com/alldoc/inventario-integrador/internal/inventario\"\n)\n\ntype errorJSON struct {\n\tError string `json:\"error\"`\n}\n\nfunc responder(w http.ResponseWriter, estado int, datos any) {\n\tcuerpo, err := json.Marshal(datos)\n\tif err != nil {\n\t\thttp.Error(w, \"error al serializar la respuesta\", http.StatusInternalServerError)\n\t\treturn\n\t}\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tw.WriteHeader(estado)\n\t_, _ = w.Write(cuerpo)\n}\n\n// Rutas recibe los productos validados y ordenados por inventario.Leer.\nfunc Rutas(productos []inventario.Producto) http.Handler {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /productos\", func(w http.ResponseWriter, _ *http.Request) {\n\t\tresponder(w, http.StatusOK, productos)\n\t})\n\tmux.HandleFunc(\"GET /productos/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid, err := strconv.Atoi(r.PathValue(\"id\"))\n\t\tif err != nil || id <= 0 {\n\t\t\tresponder(w, http.StatusBadRequest, errorJSON{\"ID inválido\"})\n\t\t\treturn\n\t\t}\n\t\tp, err := inventario.Buscar(productos, id)\n\t\tif err != nil {\n\t\t\tresponder(w, http.StatusNotFound, errorJSON{\"producto no encontrado\"})\n\t\t\treturn\n\t\t}\n\t\tresponder(w, http.StatusOK, p)\n\t})\n\treturn mux\n}"
          },
          {
            "path": "internal/httpapi/httpapi_test.go",
            "language": "go",
            "code": "package httpapi\n\nimport (\n\t\"encoding/json\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"slices\"\n\t\"testing\"\n\t\"time\"\n\n\t\"example.com/alldoc/inventario-integrador/internal/inventario\"\n)\n\nfunc cargarHandler(t *testing.T) http.Handler {\n\tt.Helper()\n\tf, err := os.Open(filepath.Join(\"..\", \"..\", \"datos\", \"productos.json\"))\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\tdefer f.Close()\n\tproductos, err := inventario.Leer(f)\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\treturn Rutas(productos)\n}\n\nfunc probarRutas(t *testing.T, consultar func(string) (*http.Response, error)) {\n\tt.Helper()\n\tfor _, caso := range []struct {\n\t\truta   string\n\t\testado int\n\t\tcuerpo string\n\t}{\n\t\t{\"/productos\", 200, \"\"},\n\t\t{\"/productos/3\", 200, \"{\\\"id\\\":3,\\\"nombre\\\":\\\"Pan\\\",\\\"categoria\\\":\\\"alimentos\\\",\\\"stock\\\":7,\\\"precio_centavos\\\":1200}\"},\n\t\t{\"/productos/99\", 404, \"{\\\"error\\\":\\\"producto no encontrado\\\"}\"},\n\t\t{\"/productos/no-valido\", 400, \"{\\\"error\\\":\\\"ID inválido\\\"}\"},\n\t} {\n\t\tt.Run(caso.ruta, func(t *testing.T) {\n\t\t\tresp, err := consultar(caso.ruta)\n\t\t\tif err != nil {\n\t\t\t\tt.Fatal(err)\n\t\t\t}\n\t\t\tdefer resp.Body.Close()\n\t\t\tcuerpo, err := io.ReadAll(resp.Body)\n\t\t\tif err != nil {\n\t\t\t\tt.Fatal(err)\n\t\t\t}\n\t\t\tif resp.StatusCode != caso.estado || resp.Header.Get(\"Content-Type\") != \"application/json\" {\n\t\t\t\tt.Fatalf(\"estado %d, cabeceras %v, cuerpo %s\", resp.StatusCode, resp.Header, cuerpo)\n\t\t\t}\n\n\t\t\tif caso.ruta == \"/productos\" {\n\t\t\t\tvar productos []inventario.Producto\n\t\t\t\tif err := json.Unmarshal(cuerpo, &productos); err != nil {\n\t\t\t\t\tt.Fatal(err)\n\t\t\t\t}\n\t\t\t\tvar ids []int\n\t\t\t\tfor _, p := range productos {\n\t\t\t\t\tids = append(ids, p.ID)\n\t\t\t\t}\n\t\t\t\tif !slices.Equal(ids, []int{1, 2, 3, 4, 5}) {\n\t\t\t\t\tt.Fatalf(\"listado fuera de orden: %v\", ids)\n\t\t\t\t}\n\t\t\t} else if string(cuerpo) != caso.cuerpo {\n\t\t\t\tt.Fatalf(\"cuerpo: %s\", cuerpo)\n\t\t\t}\n\t\t})\n\t}\n}\n\nfunc TestAPIEnMemoria(t *testing.T) {\n\thandler := cargarHandler(t)\n\tprobarRutas(t, func(ruta string) (*http.Response, error) {\n\t\tgrabador := httptest.NewRecorder()\n\t\thandler.ServeHTTP(grabador, httptest.NewRequest(http.MethodGet, ruta, nil))\n\t\treturn grabador.Result(), nil\n\t})\n}\n\nfunc TestAPIEnLoopback(t *testing.T) {\n\tservidor := httptest.NewServer(cargarHandler(t))\n\tdefer servidor.Close()\n\tcliente := servidor.Client()\n\tcliente.Timeout = 3 * time.Second\n\tprobarRutas(t, func(ruta string) (*http.Response, error) {\n\t\treturn cliente.Get(servidor.URL + ruta)\n\t})\n}"
          }
        ],
        "archive": "proyectos/ejercicios/api-inventario/servir-api-de-inventario.zip",
        "args": [
          "-comprobar"
        ],
        "inputFiles": [
          "datos/productos.json"
        ],
        "textOutput": "200 [1 2 3 4 5]\n200 Pan 7\n404 producto no encontrado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
