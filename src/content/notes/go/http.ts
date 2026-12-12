// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/http/definicion",
    "remember": "Un servidor recibe peticiones con un Handler. Un cliente las envía y decide cómo manejar la respuesta.",
    "related": [
      "lenguajes/go/http/cliente",
      "lenguajes/go/http/handler"
    ],
    "reference": "https://go.dev/pkg/net/http/",
    "examples": [
      {
        "id": "go/http/definicion/construir-peticion",
        "title": "Construir una petición GET",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n)\n\nfunc main() {\n\trequest, err := http.NewRequest(http.MethodGet, \"http://127.0.0.1:8080/productos/3\", nil)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\trequest.Header.Set(\"Accept\", \"application/json\")\n\tfmt.Println(request.Method, request.URL.Path, request.Header.Get(\"Accept\"))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Inspecciona método, ruta y cabeceras antes de enviar la petición.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "GET /productos/3 application/json\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "GET /productos/3 application/json\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/http/cliente",
    "remember": "Configura un timeout, cierra Response.Body y decide qué estados acepta tu programa.",
    "related": [
      "lenguajes/go/http/servidor",
      "lenguajes/go/tiempo-cancelacion/deadline"
    ],
    "reference": "https://go.dev/pkg/net/http/#Client",
    "examples": [
      {
        "id": "go/http/cliente/consultar-local",
        "title": "Hacer una petición a un servidor local de prueba",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"time\"\n)\n\nfunc main() {\n\tserver := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\thttp.NotFound(w, r)\n\t}))\n\tdefer server.Close()\n\n\tclient := &http.Client{Timeout: 2 * time.Second}\n\tresponse, err := client.Get(server.URL + \"/productos/99\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer response.Body.Close()\n\tbody, err := io.ReadAll(response.Body)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(response.StatusCode, strings.TrimSpace(string(body)))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Inicia un servidor efímero y consulta un producto ausente.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. El sistema debe permitir conexiones HTTP por loopback.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "404 404 page not found\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "404 404 page not found\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/http/handler",
    "remember": "Registra patrones concretos y lee sus segmentos variables con Request.PathValue.",
    "related": [
      "lenguajes/go/http/httptest"
    ],
    "reference": "https://go.dev/pkg/net/http/#ServeMux",
    "examples": [
      {
        "id": "go/http/handler/despachar-ruta",
        "title": "Extraer el ID de una ruta",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /productos/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprintln(w, r.PathValue(\"id\"))\n\t})\n\n\trequest := httptest.NewRequest(http.MethodGet, \"/productos/3\", nil)\n\trecorder := httptest.NewRecorder()\n\tmux.ServeHTTP(recorder, request)\n\tfmt.Printf(\"%d %s\", recorder.Code, recorder.Body.String())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Envía una petición en memoria al mux y muestra el segmento capturado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "200 3\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "200 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/http/servidor",
    "remember": "Ejecuta go run ./cmd/servidor para abrir el servicio en 127.0.0.1:8080 y detenlo con Ctrl+C. Prueba /productos/3 y /productos/99.",
    "note": "El modo -comprobar usa un puerto efímero y termina. La ruta de datos es relativa a la raíz del proyecto.",
    "related": [
      "lenguajes/go/http/json-http",
      "lenguajes/go/http/httptest"
    ],
    "reference": "https://go.dev/pkg/net/http/#Server",
    "examples": [
      {
        "id": "go/http/servidor/servir-inventario",
        "title": "Servir el inventario y comprobar dos rutas",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"flag\"\n\t\"fmt\"\n\t\"io\"\n\t\"log\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"time\"\n\n\t\"example.com/alldoc/http-inventario/internal/httpapi\"\n)\n\nfunc comprobar(handler http.Handler) error {\n\tservidor := httptest.NewServer(handler)\n\tdefer servidor.Close()\n\tcliente := servidor.Client()\n\tcliente.Timeout = 2 * time.Second\n\n\tfor _, ruta := range []string{\"/productos/3\", \"/productos/99\"} {\n\t\trespuesta, err := cliente.Get(servidor.URL + ruta)\n\t\tif err != nil {\n\t\t\treturn err\n\t\t}\n\t\tcuerpo, err := io.ReadAll(respuesta.Body)\n\t\tcierre := respuesta.Body.Close()\n\t\tif err != nil {\n\t\t\treturn err\n\t\t}\n\t\tif cierre != nil {\n\t\t\treturn cierre\n\t\t}\n\t\tfmt.Printf(\"%d %s\", respuesta.StatusCode, cuerpo)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tprueba := flag.Bool(\"comprobar\", false, \"consulta local y finaliza\")\n\tflag.Parse()\n\thandler, err := httpapi.Cargar(\"datos/productos.json\")\n\tif err != nil {\n\t\tlog.Fatal(err)\n\t}\n\tif *prueba {\n\t\tif err := comprobar(handler); err != nil {\n\t\t\tlog.Fatal(err)\n\t\t}\n\t\treturn\n\t}\n\n\tservidor := &http.Server{\n\t\tAddr:              \"127.0.0.1:8080\",\n\t\tHandler:           handler,\n\t\tReadHeaderTimeout: 5 * time.Second,\n\t}\n\tlog.Println(\"Inventario en http://\" + servidor.Addr)\n\tlog.Fatal(servidor.ListenAndServe())\n}",
        "filename": "cmd/servidor/main.go",
        "commands": "go test ./...\ngo run ./cmd/servidor -comprobar",
        "instructions": "Ejecuta las pruebas y consulta el mismo handler a través de un socket local.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. El sistema debe permitir conexiones HTTP por loopback. El modo interactivo usa el puerto 8080.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "200 {\"id\":3,\"nombre\":\"Pan\",\"stock\":7}\n404 producto no encontrado\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/http-inventario\n\ngo 1.27.0"
          },
          {
            "path": "internal/httpapi/productos.go",
            "language": "go",
            "code": "package httpapi\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"os\"\n\t\"strconv\"\n)\n\ntype Producto struct {\n\tID     int    `json:\"id\"`\n\tNombre string `json:\"nombre\"`\n\tStock  int    `json:\"stock\"`\n}\n\nfunc Cargar(path string) (http.Handler, error) {\n\tdata, err := os.ReadFile(path)\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tvar productos []Producto\n\tif err := json.Unmarshal(data, &productos); err != nil {\n\t\treturn nil, err\n\t}\n\n\tporID := make(map[int]Producto, len(productos))\n\tfor _, producto := range productos {\n\t\tif producto.ID <= 0 || producto.Stock < 0 || producto.Nombre == \"\" {\n\t\t\treturn nil, fmt.Errorf(\"producto inválido: %d\", producto.ID)\n\t\t}\n\t\tif _, duplicado := porID[producto.ID]; duplicado {\n\t\t\treturn nil, fmt.Errorf(\"ID duplicado: %d\", producto.ID)\n\t\t}\n\t\tporID[producto.ID] = producto\n\t}\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /productos/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid, err := strconv.Atoi(r.PathValue(\"id\"))\n\t\tif err != nil || id <= 0 {\n\t\t\thttp.Error(w, \"ID inválido\", http.StatusBadRequest)\n\t\t\treturn\n\t\t}\n\t\tproducto, existe := porID[id]\n\t\tif !existe {\n\t\t\thttp.Error(w, \"producto no encontrado\", http.StatusNotFound)\n\t\t\treturn\n\t\t}\n\t\tw.Header().Set(\"Content-Type\", \"application/json\")\n\t\t// Producto contiene tipos que json puede serializar.\n\t\t// Al fallar la escritura, la conexión ya no admite una segunda respuesta.\n\t\t_ = json.NewEncoder(w).Encode(producto)\n\t})\n\treturn mux, nil\n}"
          },
          {
            "path": "internal/httpapi/productos_test.go",
            "language": "go",
            "code": "package httpapi\n\nimport (\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"path/filepath\"\n\t\"testing\"\n\t\"time\"\n)\n\nfunc TestProductos(t *testing.T) {\n\thandler, err := Cargar(filepath.Join(\"..\", \"..\", \"datos\", \"productos.json\"))\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\ttype caso struct {\n\t\truta         string\n\t\testado       int\n\t\ttipo, cuerpo string\n\t}\n\tcasos := []caso{\n\t\t{\"/productos/3\", 200, \"application/json\", \"{\\\"id\\\":3,\\\"nombre\\\":\\\"Pan\\\",\\\"stock\\\":7}\\n\"},\n\t\t{\"/productos/99\", 404, \"text/plain; charset=utf-8\", \"producto no encontrado\\n\"},\n\t\t{\"/productos/abc\", 400, \"text/plain; charset=utf-8\", \"ID inválido\\n\"},\n\t}\n\tverificar := func(t *testing.T, respuesta *http.Response, want caso) {\n\t\tt.Helper()\n\t\tdefer respuesta.Body.Close()\n\t\tcuerpo, err := io.ReadAll(respuesta.Body)\n\t\tif err != nil {\n\t\t\tt.Fatal(err)\n\t\t}\n\t\tif respuesta.StatusCode != want.estado || respuesta.Header.Get(\"Content-Type\") != want.tipo || string(cuerpo) != want.cuerpo {\n\t\t\tt.Fatalf(\"%s: %d %v %q\", want.ruta, respuesta.StatusCode, respuesta.Header, cuerpo)\n\t\t}\n\t}\n\tt.Run(\"recorder\", func(t *testing.T) {\n\t\tfor _, caso := range casos {\n\t\t\trecorder := httptest.NewRecorder()\n\t\t\thandler.ServeHTTP(recorder, httptest.NewRequest(http.MethodGet, caso.ruta, nil))\n\t\t\tverificar(t, recorder.Result(), caso)\n\t\t}\n\t})\n\tt.Run(\"loopback\", func(t *testing.T) {\n\t\tserver := httptest.NewServer(handler)\n\t\tdefer server.Close()\n\t\tclient := server.Client()\n\t\tclient.Timeout = 2 * time.Second\n\t\tfor _, caso := range casos {\n\t\t\trespuesta, err := client.Get(server.URL + caso.ruta)\n\t\t\tif err != nil {\n\t\t\t\tt.Fatal(err)\n\t\t\t}\n\t\t\tverificar(t, respuesta, caso)\n\t\t}\n\t})\n}"
          }
        ],
        "archive": "proyectos/http/servidor/servir-inventario.zip",
        "args": [
          "-comprobar"
        ],
        "inputFiles": [
          "datos/productos.json"
        ],
        "textOutput": "200 {\"id\":3,\"nombre\":\"Pan\",\"stock\":7}\n404 producto no encontrado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/http/json-http",
    "remember": "Fija las cabeceras antes de WriteHeader o de escribir el cuerpo. Usa códigos distintos para una petición inválida y un recurso ausente.",
    "related": [
      "lenguajes/go/http/servidor",
      "lenguajes/go/biblioteca/json"
    ],
    "reference": "https://go.dev/pkg/net/http/#ResponseWriter",
    "examples": [
      {
        "id": "go/http/json-http/responder-json",
        "title": "Emitir una respuesta JSON con estado 201",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\trecorder := httptest.NewRecorder()\n\trecorder.Header().Set(\"Content-Type\", \"application/json\")\n\trecorder.WriteHeader(http.StatusCreated)\n\tif err := json.NewEncoder(recorder).Encode(map[string]int{\"id\": 3}); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(recorder.Code, recorder.Header().Get(\"Content-Type\"))\n\tfmt.Print(recorder.Body.String())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba el estado, el tipo de contenido y el cuerpo por separado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "201 application/json\n{\"id\":3}\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "201 application/json\n{\"id\":3}\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/http/httptest",
    "remember": "Usa NewRecorder para probar estado, cabeceras y cuerpo. Cierra NewServer al terminar una prueba de integración.",
    "related": [
      "lenguajes/go/http/servidor",
      "lenguajes/go/pruebas/definicion"
    ],
    "reference": "https://go.dev/pkg/net/http/httptest/",
    "examples": [
      {
        "id": "go/http/httptest/grabar-respuesta",
        "title": "Probar un handler sin abrir un puerto",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\thandler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tif r.URL.Path != \"/productos/3\" {\n\t\t\tw.WriteHeader(http.StatusNotFound)\n\t\t\tfmt.Fprintln(w, \"producto no encontrado\")\n\t\t\treturn\n\t\t}\n\t\tw.Header().Set(\"X-Inventario\", \"disponible\")\n\t\tfmt.Fprintln(w, \"Pan 7\")\n\t})\n\tfor _, path := range []string{\"/productos/3\", \"/productos/99\"} {\n\t\trecorder := httptest.NewRecorder()\n\t\thandler.ServeHTTP(recorder, httptest.NewRequest(http.MethodGet, path, nil))\n\t\tif value := recorder.Header().Get(\"X-Inventario\"); value != \"\" {\n\t\t\tfmt.Println(recorder.Code, value)\n\t\t} else {\n\t\t\tfmt.Println(recorder.Code)\n\t\t}\n\t\tfmt.Print(recorder.Body.String())\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Llama a ServeHTTP directamente y compara la respuesta del producto 3 con la del ID 99.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "200 disponible\nPan 7\n404\nproducto no encontrado\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "200 disponible\nPan 7\n404\nproducto no encontrado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/http/database-sql",
    "remember": "Pasa parámetros a QueryRowContext y comprueba sql.ErrNoRows al llamar a Scan. Limita el pool al compartir una sola base SQLite en memoria.",
    "note": "El proyecto fija github.com/mattn/go-sqlite3 v1.14.32 (MIT) y usa SQLite en memoria con los productos del JSON descargado. go mod download prepara la dependencia; la consulta se ejecuta localmente.",
    "related": [
      "lenguajes/go/plataformas/cgo",
      "lenguajes/go/biblioteca/json"
    ],
    "reference": "https://go.dev/pkg/database/sql/",
    "examples": [
      {
        "id": "go/http/database-sql/consultar-sqlite",
        "title": "Consultar el inventario con un driver SQLite",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"database/sql\"\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"log\"\n\t\"os\"\n\t\"time\"\n\n\t_ \"github.com/mattn/go-sqlite3\"\n)\n\ntype producto struct {\n\tID     int    `json:\"id\"`\n\tNombre string `json:\"nombre\"`\n\tStock  int    `json:\"stock\"`\n}\n\nfunc sembrar(ctx context.Context, db *sql.DB, productos []producto) error {\n\ttx, err := db.BeginTx(ctx, nil)\n\tif err != nil {\n\t\treturn err\n\t}\n\tdefer tx.Rollback()\n\tif _, err := tx.ExecContext(ctx, \"CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, stock INTEGER NOT NULL)\"); err != nil {\n\t\treturn err\n\t}\n\tfor _, p := range productos {\n\t\tif _, err := tx.ExecContext(ctx, \"INSERT INTO productos VALUES (?, ?, ?)\", p.ID, p.Nombre, p.Stock); err != nil {\n\t\t\treturn err\n\t\t}\n\t}\n\treturn tx.Commit()\n}\n\nfunc consultar() error {\n\tdata, err := os.ReadFile(\"datos/productos.json\")\n\tif err != nil {\n\t\treturn err\n\t}\n\tvar productos []producto\n\tif err := json.Unmarshal(data, &productos); err != nil {\n\t\treturn err\n\t}\n\n\tdb, err := sql.Open(\"sqlite3\", \":memory:\")\n\tif err != nil {\n\t\treturn err\n\t}\n\tdefer db.Close()\n\tdb.SetMaxOpenConns(1)\n\tctx, cancelar := context.WithTimeout(context.Background(), 3*time.Second)\n\tdefer cancelar()\n\tif err := sembrar(ctx, db, productos); err != nil {\n\t\treturn err\n\t}\n\tfor _, id := range []int{3, 99} {\n\t\tvar nombre string\n\t\tvar stock int\n\t\terr := db.QueryRowContext(ctx, \"SELECT nombre, stock FROM productos WHERE id = ?\", id).Scan(&nombre, &stock)\n\t\tif errors.Is(err, sql.ErrNoRows) {\n\t\t\tfmt.Println(\"sin producto\")\n\t\t\tcontinue\n\t\t}\n\t\tif err != nil {\n\t\t\treturn err\n\t\t}\n\t\tfmt.Println(nombre, stock)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tif err := consultar(); err != nil {\n\t\tlog.Fatal(err)\n\t}\n}",
        "filename": "main.go",
        "commands": "go mod download github.com/mattn/go-sqlite3\ngo mod verify\nCGO_ENABLED=1 go run .",
        "instructions": "Carga los cinco productos y consulta los ID 3 y 99 con parámetros.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Compilador de C en PATH y CGO habilitado. Red al preparar la dependencia por primera vez. Los comandos usan una terminal POSIX.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pan 7\nsin producto\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/sql-inventario\n\ngo 1.27.0\n\nrequire github.com/mattn/go-sqlite3 v1.14.32"
          },
          {
            "path": "go.sum",
            "language": "text",
            "code": "github.com/mattn/go-sqlite3 v1.14.32 h1:JD12Ag3oLy1zQA+BNn74xRgaBbdhbNIDYvQUEuuErjs=\ngithub.com/mattn/go-sqlite3 v1.14.32/go.mod h1:Uh1q+B4BYcTPb+yiD3kU8Ct7aC0hY9fxUwlHK0RXw+Y="
          }
        ],
        "archive": "proyectos/http/database-sql/consultar-sqlite.zip",
        "inputFiles": [
          "datos/productos.json"
        ],
        "textOutput": "Pan 7\nsin producto\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
