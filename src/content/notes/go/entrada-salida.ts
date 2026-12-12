// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/entrada-salida/definicion",
    "remember": "Usa la entrada estándar para datos, la salida estándar para resultados y la salida de errores para avisos.",
    "related": [
      "lenguajes/go/entrada-salida/io"
    ],
    "reference": "https://go.dev/pkg/os/",
    "examples": [
      {
        "id": "go/entrada-salida/definicion/separar-flujos",
        "title": "Separar resultado y aviso",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\tfmt.Fprintln(os.Stdout, \"Inventario listo\")\n\tfmt.Fprintln(os.Stderr, \"Aviso: hay un producto agotado\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara los dos flujos por separado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario listo\n",
          "stderr": "Aviso: hay un producto agotado\n",
          "status": 0
        },
        "textOutput": "Inventario listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/scan",
    "remember": "Comprueba cuántos valores se leyeron y el error antes de operar con ellos.",
    "related": [
      "lenguajes/go/entrada-salida/bufio"
    ],
    "reference": "https://go.dev/pkg/fmt/#Fscan",
    "examples": [
      {
        "id": "go/entrada-salida/scan/sumar-entrada",
        "title": "Sumar dos cantidades desde la entrada estándar",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\tvar a, b int\n\tn, err := fmt.Scan(&a, &b)\n\tif err != nil || n != 2 {\n\t\tfmt.Fprintln(os.Stderr, \"Se requieren dos enteros\")\n\t\tos.Exit(1)\n\t}\n\tfmt.Println(a + b)\n}",
        "filename": "main.go",
        "commands": "go run main.go < datos/entrada.txt",
        "instructions": "Lee dos enteros de datos/entrada.txt redirigido a la terminal.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Usa una terminal POSIX o introduce 4 y 7 al ejecutar go run main.go.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "stdin": "4\n7\n",
        "inputFiles": [
          "datos/entrada.txt"
        ],
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "go/entrada-salida/scan/leer-desde-reader",
        "title": "Leer los mismos valores desde un Reader",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tr := strings.NewReader(\"4\\n7\\n\")\n\tvar a, b int\n\tif _, err := fmt.Fscan(r, &a, &b); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Println(a + b)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Pasa un lector de texto a fmt.Fscan y comprueba la lectura.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/bufio",
    "remember": "Consulta Scanner.Err después del bucle. Para tokens grandes, configura Scanner.Buffer o usa un Reader.",
    "related": [
      "lenguajes/go/entrada-salida/open-close"
    ],
    "reference": "https://go.dev/pkg/bufio/",
    "examples": [
      {
        "id": "go/entrada-salida/bufio/leer-lineas",
        "title": "Recorrer líneas y conservar la última sin salto",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc main() {\n\tinput := \"Café\\nPan\"\n\tscanner := bufio.NewScanner(strings.NewReader(input))\n\tfor scanner.Scan() {\n\t\tfmt.Println(scanner.Text())\n\t}\n\tif err := scanner.Err(); err != nil {\n\t\tpanic(err)\n\t}\n\n\treader := bufio.NewReader(strings.NewReader(input))\n\tfor {\n\t\tline, err := reader.ReadString('\\n')\n\t\tif line != \"\" {\n\t\t\tfmt.Printf(\"%q\\n\", line)\n\t\t}\n\t\tif err == io.EOF {\n\t\t\tbreak\n\t\t}\n\t\tif err != nil {\n\t\t\tpanic(err)\n\t\t}\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara Scanner y ReadString al leer una entrada que termina sin salto.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café\nPan\n\"Café\\n\"\n\"Pan\"\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café\nPan\n\"Café\\n\"\n\"Pan\"\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/argumentos",
    "remember": "Declara las opciones antes de llamar a flag.Parse y valida el dominio de los valores.",
    "related": [
      "lenguajes/go/entrada-salida/scan"
    ],
    "reference": "https://go.dev/pkg/flag/",
    "examples": [
      {
        "id": "go/entrada-salida/argumentos/buscar-por-id",
        "title": "Buscar un producto con la opción -id",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"example.com/alldoc/cli-bandera/internal/inventario\"\n\t\"flag\"\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\tid := flag.Int(\"id\", 0, \"identificador del producto\")\n\tflag.Parse()\n\tif *id <= 0 {\n\t\tfmt.Fprintln(os.Stderr, \"Indica un ID positivo con -id\")\n\t\tos.Exit(2)\n\t}\n\n\tproducto, ok := inventario.Buscar(*id)\n\tif !ok {\n\t\tfmt.Println(\"sin producto\")\n\t\treturn\n\t}\n\tfmt.Println(producto.Nombre, producto.Stock)\n}",
        "filename": "cmd/inventario/main.go",
        "commands": "go run ./cmd/inventario -id 3",
        "instructions": "Ejecuta el comando con -id 3 y prueba una clave ausente.",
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
            "code": "module example.com/alldoc/cli-bandera\n\ngo 1.27.0"
          },
          {
            "path": "internal/inventario/productos.go",
            "language": "go",
            "code": "package inventario\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\nfunc Buscar(id int) (Producto, bool) {\n\tproductos := map[int]Producto{1: {\"Café\", 4}, 3: {\"Pan\", 7}}\n\tproducto, existe := productos[id]\n\treturn producto, existe\n}"
          }
        ],
        "archive": "proyectos/entrada-salida/argumentos/buscar-por-id.zip",
        "args": [
          "-id",
          "3"
        ],
        "textOutput": "Pan 7\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "go/entrada-salida/argumentos/leer-argumentos",
        "title": "Leer la opción -id del programa",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"flag\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tid := flag.Int(\"id\", 0, \"identificador del producto\")\n\tflag.Parse()\n\tfmt.Println(\"ID:\", *id)\n}",
        "filename": "main.go",
        "commands": "go run main.go -id 3",
        "instructions": "Cambia el ID recibido del entorno y distingue los argumentos de la ruta del ejecutable.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ID: 3\n",
          "stderr": "",
          "status": 0
        },
        "args": [
          "-id",
          "3"
        ],
        "textOutput": "ID: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/io",
    "remember": "Para entradas grandes, copia en flujo. Si necesitas cargar todo en memoria, pon un límite a la lectura.",
    "related": [
      "lenguajes/go/entrada-salida/buffers"
    ],
    "reference": "https://go.dev/pkg/io/",
    "examples": [
      {
        "id": "go/entrada-salida/io/copiar-y-leer",
        "title": "Copiar un informe y leer una muestra",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar report bytes.Buffer\n\tn, err := io.Copy(&report, strings.NewReader(\"Pan\\n\"))\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tprefix, err := io.ReadAll(io.LimitReader(strings.NewReader(\"stock=7\"), 3))\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Printf(\"%d bytes: %q\\n\", n, report.String())\n\tfmt.Printf(\"muestra: %s\\n\", prefix)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Cuenta los bytes transferidos y lee hasta tres bytes de otro flujo.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 bytes: \"Pan\\n\"\nmuestra: sto\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4 bytes: \"Pan\\n\"\nmuestra: sto\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/buffers",
    "remember": "Pasa estos tipos a funciones que reciben io.Reader o io.Writer para probar la E/S en memoria.",
    "related": [
      "lenguajes/go/entrada-salida/io"
    ],
    "reference": "https://go.dev/pkg/bytes/#Buffer",
    "examples": [
      {
        "id": "go/entrada-salida/buffers/armar-informe",
        "title": "Construir un informe en memoria",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc main() {\n\tinput := strings.NewReader(\"Pan: 7\\n\")\n\tvar report bytes.Buffer\n\treport.WriteString(\"Existencias\\n\")\n\tif _, err := io.Copy(&report, input); err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Print(report.String())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Combina un encabezado y una línea leída sin abrir archivos.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Existencias\nPan: 7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Existencias\nPan: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/archivos",
    "remember": "Revisa el error de cada operación. Para escrituras que deban ser atómicas, usa un archivo temporal y un renombrado con las garantías del sistema.",
    "related": [
      "lenguajes/go/entrada-salida/open-close"
    ],
    "reference": "https://go.dev/pkg/os/#WriteFile",
    "examples": [
      {
        "id": "go/entrada-salida/archivos/guardar-resumen",
        "title": "Escribir y volver a leer un resumen",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\tif err := os.WriteFile(\"resumen.txt\", []byte(\"Pan: 7\\n\"), 0o600); err != nil {\n\t\tpanic(err)\n\t}\n\tdata, err := os.ReadFile(\"resumen.txt\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Print(string(data))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Ejecuta en un directorio de prueba. Se crea o reemplaza resumen.txt.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pan: 7\n",
          "stderr": "",
          "status": 0
        },
        "expectedFiles": {
          "resumen.txt": "Pan: 7\n"
        },
        "textOutput": "Pan: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/open-close",
    "remember": "Después de abrir con éxito, registra defer f.Close(). En archivos que escribes, comprueba también el error de cierre.",
    "related": [
      "lenguajes/go/entrada-salida/archivos"
    ],
    "reference": "https://go.dev/pkg/os/#Open",
    "examples": [
      {
        "id": "go/entrada-salida/open-close/leer-archivo-lineas",
        "title": "Leer un archivo línea por línea",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\tfile, err := os.Open(\"datos/entrada.txt\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer file.Close()\n\n\tscanner := bufio.NewScanner(file)\n\tfor scanner.Scan() {\n\t\tfmt.Println(scanner.Text())\n\t}\n\tif err := scanner.Err(); err != nil {\n\t\tpanic(err)\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Abre el archivo descargado en datos/entrada.txt y comprueba el error de Scanner.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n7\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/entrada.txt"
        ],
        "textOutput": "4\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/fs-embed",
    "remember": "Las rutas de fs.FS usan barras /. Los archivos incorporados deben existir al compilar.",
    "related": [
      "lenguajes/go/plataformas/distribucion"
    ],
    "reference": "https://go.dev/pkg/embed/",
    "examples": [
      {
        "id": "go/entrada-salida/fs-embed/incorporar-archivo",
        "title": "Incorporar la entrada a un binario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"embed\"\n\t\"fmt\"\n\t\"io/fs\"\n)\n\n//go:embed datos/entrada.txt\nvar fixtures embed.FS\n\nfunc main() {\n\tdata, err := fs.ReadFile(fixtures, \"datos/entrada.txt\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfmt.Print(string(data))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Guarda datos/entrada.txt junto con main.go y lee el archivo incorporado al compilar.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n7\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/entrada.txt"
        ],
        "textOutput": "4\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/entrada-salida/rutas",
    "remember": "Construye rutas de archivos locales con filepath. Usa path para rutas con separador /, como las de io/fs.",
    "related": [
      "lenguajes/go/entrada-salida/fs-embed"
    ],
    "reference": "https://go.dev/pkg/path/filepath/",
    "examples": [
      {
        "id": "go/entrada-salida/rutas/listar-directorio",
        "title": "Localizar y listar el archivo de entrada",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tpath := filepath.Join(\"datos\", \"entrada.txt\")\n\tentries, err := os.ReadDir(filepath.Dir(path))\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tfor _, entry := range entries {\n\t\tfmt.Println(entry.Name(), entry.IsDir())\n\t}\n\tfmt.Println(filepath.Base(path))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Construye una ruta portátil a datos/entrada.txt y lee el directorio correspondiente.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "entrada.txt false\nentrada.txt\n",
          "stderr": "",
          "status": 0
        },
        "inputFiles": [
          "datos/entrada.txt"
        ],
        "textOutput": "entrada.txt false\nentrada.txt\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
