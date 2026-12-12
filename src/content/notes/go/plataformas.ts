// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/plataformas/definicion",
    "remember": "Si tu código depende de archivos, llamadas al sistema o un compilador C, comprueba cada destino por separado.",
    "related": [
      "lenguajes/go/plataformas/cross-compilation"
    ],
    "reference": "https://go.dev/pkg/runtime/",
    "examples": [
      {
        "id": "go/plataformas/definicion/identificar-plataforma",
        "title": "Identificar el destino dentro del binario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n)\n\nfunc main() {\n\tfmt.Println(\"sistema definido:\", runtime.GOOS != \"\")\n\tfmt.Println(\"arquitectura definida:\", runtime.GOARCH != \"\")\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Comprueba que el runtime conoce el sistema y la arquitectura con los que se construyó.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sistema definido: true\narquitectura definida: true\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "sistema definido: true\narquitectura definida: true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/plataformas/cross-compilation",
    "remember": "Inspecciona el archivo con go version -m y ejecuta cada binario en un sistema compatible. CGO requiere también un compilador C para el destino.",
    "note": "El primer archivo declara GOOS=linux y GOARCH=arm64. El segundo declara GOOS=windows y GOARCH=amd64. go version -m imprime esos metadatos.",
    "related": [
      "lenguajes/go/plataformas/cgo",
      "lenguajes/go/plataformas/distribucion"
    ],
    "reference": "https://go.dev/doc/install/source#environment",
    "examples": [
      {
        "id": "go/plataformas/cross-compilation/compilar-dos-destinos",
        "title": "Construir binarios para Linux y Windows",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(\"Inventario listo\")\n}",
        "filename": "main.go",
        "commands": "CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build -o inventario-linux-arm64 main.go\nCGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -o inventario-windows-amd64.exe main.go\ngo version -m inventario-linux-arm64\ngo version -m inventario-windows-amd64.exe",
        "instructions": "Genera los binarios y comprueba sus metadatos con go version -m.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Los comandos usan una terminal POSIX. La comprobación del destino lee los binarios sin ejecutarlos.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "",
          "status": 0
        },
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/plataformas/wasm-js",
    "remember": "Usa el wasm_exec.js de tu toolchain. Ejecuta el módulo con Go.run desde el host JavaScript.",
    "note": "Para abrir la página en el navegador, sirve la carpeta del proyecto con python3 -m http.server 8080 --bind 127.0.0.1 y abre http://127.0.0.1:8080. El comando de Node comprueba la salida sin DOM y fija GOMAXPROCS=1 para el destino WebAssembly.",
    "related": [
      "lenguajes/go/plataformas/wasi"
    ],
    "reference": "https://go.dev/wiki/WebAssembly",
    "examples": [
      {
        "id": "go/plataformas/wasm-js/compilar-wasm-js",
        "title": "Ejecutar Go con un host JavaScript",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"syscall/js\"\n)\n\nfunc main() {\n\tmensaje := \"Inventario WASM\"\n\tdocumento := js.Global().Get(\"document\")\n\tif !documento.IsUndefined() && !documento.IsNull() {\n\t\tdocumento.Call(\"getElementById\", \"resultado\").Set(\"textContent\", mensaje)\n\t}\n\tfmt.Println(mensaje)\n}",
        "filename": "main.go",
        "commands": "GOOS=js GOARCH=wasm go build -o inventario.wasm main.go\ncp \"$(go env GOROOT)/lib/wasm/wasm_exec.js\" .\nGOMAXPROCS=1 node \"$(go env GOROOT)/lib/wasm/wasm_exec_node.js\" inventario.wasm",
        "instructions": "Construye el WASM, copia el puente de Go y ejecuta en Node. La página incluida muestra el mismo texto en el navegador.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Node.js 26 para la comprobación en terminal POSIX. Para la página, navegador con WebAssembly y Python 3 para servir los archivos por HTTP local.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario WASM\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "index.html",
            "language": "text",
            "code": "<!doctype html>\n<html lang=\"es\">\n  <meta charset=\"utf-8\">\n  <title>Inventario WASM</title>\n  <p id=\"resultado\">Cargando inventario</p>\n  <script src=\"wasm_exec.js\"></script>\n  <script type=\"module\">\n    const resultado = document.getElementById('resultado');\n    try {\n      const go = new Go();\n      go.env.GOMAXPROCS = '1';\n      const response = await fetch('inventario.wasm');\n      if (!response.ok) throw new Error('HTTP ' + response.status);\n      const {instance} = await WebAssembly.instantiate(await response.arrayBuffer(), go.importObject);\n      await go.run(instance);\n    } catch (error) {\n      resultado.textContent = 'Error al iniciar Go: ' + error.message;\n    }\n  </script>\n</html>"
          }
        ],
        "archive": "proyectos/plataformas/wasm-js/compilar-wasm-js.zip",
        "textOutput": "Inventario WASM\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/plataformas/wasi",
    "remember": "Ejecuta ese módulo con un host que implemente WASI Preview 1. El acceso al sistema depende de los recursos que el host le proporcione.",
    "note": "El lanzador incluido ejecuta este módulo de confianza con Node. También se puede ejecutar con un runtime que implemente WASI Preview 1.",
    "related": [
      "lenguajes/go/plataformas/wasm-js"
    ],
    "reference": "https://go.dev/blog/wasi",
    "examples": [
      {
        "id": "go/plataformas/wasi/ejecutar-wasi-local",
        "title": "Ejecutar un programa WASI en la terminal",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(\"Inventario WASI\", 4+7)\n}",
        "filename": "main.go",
        "commands": "GOOS=wasip1 GOARCH=wasm go build -o inventario.wasm main.go\nnode --disable-warning=ExperimentalWarning ejecutar.mjs",
        "instructions": "Compila para WASI Preview 1 y usa el lanzador de este proyecto para leer su salida.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Node.js 26 con node:wasi. Los comandos usan una terminal POSIX.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario WASI 11\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "ejecutar.mjs",
            "language": "text",
            "code": "import {readFile} from 'node:fs/promises';\nimport {WASI} from 'node:wasi';\n\nconst wasi = new WASI({version: 'preview1', args: ['inventario'], env: {GOMAXPROCS: '1'}, returnOnExit: true});\nconst bytes = await readFile(new URL('inventario.wasm', import.meta.url));\nconst {instance} = await WebAssembly.instantiate(bytes, wasi.getImportObject());\nprocess.exitCode = wasi.start(instance);"
          }
        ],
        "archive": "proyectos/plataformas/wasi/ejecutar-wasi-local.zip",
        "textOutput": "Inventario WASI 11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/plataformas/cgo",
    "remember": "Usa una cabecera para declarar la interfaz, compila el paquete completo y habilita CGO con un compilador C disponible.",
    "note": "En PowerShell, asigna $env:CGO_ENABLED a 1 antes de go run . y usa un compilador C compatible en PATH.",
    "related": [
      "lenguajes/go/plataformas/cross-compilation",
      "lenguajes/go/http/database-sql"
    ],
    "reference": "https://go.dev/cmd/cgo/",
    "examples": [
      {
        "id": "go/plataformas/cgo/sumar-desde-c",
        "title": "Llamar una función definida en C",
        "language": "go",
        "code": "package main\n\n// #include \"sum.h\"\nimport \"C\"\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(int(C.sumar(2, 3)))\n}",
        "filename": "main.go",
        "commands": "CGO_ENABLED=1 go run .",
        "instructions": "Descarga los cuatro archivos y compila el módulo desde la raíz.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. Compilador C compatible en PATH. El comando mostrado usa una terminal POSIX.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/suma-c\n\ngo 1.27.0"
          },
          {
            "path": "sum.h",
            "language": "c",
            "code": "#ifndef ALLDOC_SUM_H\n#define ALLDOC_SUM_H\nint sumar(int a, int b);\n#endif"
          },
          {
            "path": "sum.c",
            "language": "c",
            "code": "#include \"sum.h\"\n\nint sumar(int a, int b) {\n    return a + b;\n}"
          }
        ],
        "archive": "proyectos/plataformas/cgo/sumar-desde-c.zip",
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/plataformas/distribucion",
    "remember": "Distribuye un binario por sistema y arquitectura. Documenta requisitos dinámicos y verifica el artefacto antes de publicarlo.",
    "note": "En Windows usa -o inventario.exe y ejecuta .\\inventario.exe desde PowerShell.",
    "related": [
      "lenguajes/go/plataformas/cross-compilation",
      "lenguajes/go/entrada-salida/fs-embed"
    ],
    "reference": "https://go.dev/cmd/go/#hdr-Compile_packages_and_dependencies",
    "examples": [
      {
        "id": "go/plataformas/distribucion/empaquetar-binario",
        "title": "Construir y comprobar un ejecutable local",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(\"Inventario listo\")\n}",
        "filename": "main.go",
        "commands": "go build -trimpath -o inventario .\ngo version -m inventario\n./inventario",
        "instructions": "Compila con -trimpath, consulta los metadatos y ejecuta el archivo generado.",
        "requirements": "Go 1.27 o posterior. Verificado con Go 1.27.4. El comando mostrado usa una terminal POSIX.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario listo\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "go.mod",
            "language": "text",
            "code": "module example.com/alldoc/binario-inventario\n\ngo 1.27.0"
          }
        ],
        "archive": "proyectos/plataformas/distribucion/empaquetar-binario.zip",
        "textOutput": "Inventario listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
