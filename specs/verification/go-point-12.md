# Go · Punto 12. Entrada, salida, HTTP y plataformas

12 de diciembre de 2026. Base `a04faae`. [SDD de Go](../go-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente de las fichas](../go.md)

El bloque B6 añade 31 fichas y 34 recetas locales. El catálogo de Go reúne 227 fichas en 25 grupos.

| Grupo | Fichas | Casos de referencia |
| --- | ---: | --- |
| Entrada, salida y archivos | 10 | `Scan` y `Fscan` suman 11. La CLI devuelve `Pan 7` para el ID 3. Lectura, escritura, rutas y `embed` usan archivos reproducibles. |
| Biblioteca estándar aplicada | 8 | JSON y CSV cargan cinco productos y suman 16 unidades. Los fixtures inválidos muestran errores de sintaxis JSON y de número de columnas CSV. |
| HTTP y servicios | 7 | El mismo handler devuelve 200 y JSON para el ID 3, 404 para el ID 99 y 400 para un ID inválido. Las pruebas comprueban estado, cabeceras y cuerpo con un recorder y por loopback. |
| Plataformas y despliegue | 6 | Los binarios cruzados incluyen metadatos de destino. Los módulos `js/wasm` y `wasip1/wasm` imprimen su salida en hosts de Node. El proyecto CGO enlaza `sum.c` y devuelve 5. |

La receta de `database/sql` usa `github.com/mattn/go-sqlite3@v1.14.32` (MIT) con los hashes fijados en `go.sum`. Requiere CGO y un compilador de C. La consulta se ejecuta sobre su propio inventario SQLite en memoria. [Driver](https://pkg.go.dev/github.com/mattn/go-sqlite3@v1.14.32) · [API database/sql](https://pkg.go.dev/database/sql)

El ZIP de HTTP contiene el módulo, la CLI de servidor, el paquete de rutas, sus pruebas y el JSON de entrada. La ficha explica cómo iniciar el servidor en `127.0.0.1:8080` desde la terminal. `-comprobar` usa un puerto efímero, consulta dos rutas y termina. [httptest](https://pkg.go.dev/net/http/httptest) · [Proyecto HTTP](../../static/practice/go/proyectos/http/servidor/servir-inventario.zip)

Las fichas de WebAssembly documentan por separado el puente `wasm_exec.js` y WASI Preview 1. La receta para navegador incluye una página HTML que carga el WASM producido con la toolchain local. [Go y WebAssembly](https://go.dev/wiki/WebAssembly) · [Go y WASI](https://go.dev/blog/wasi)

## TDD

Antes de generar B6 fallaron cuatro comprobaciones porque faltaban los grupos, las recetas y sus datos, el catálogo y la búsqueda. Las cuatro pasaron con las fichas generadas. [Contrato de contenido y descargas](../../tests/go-foundation.test.mjs) · [Catálogo y búsqueda](../../tests/go-navigation.test.ts)

## Verificación

Go 1.27.4 en macOS ARM64 verificó las 32 recetas nuevas que pueden completarse sin abrir un puerto. La prueba del servidor verificó con `ResponseRecorder` los códigos 200, 404 y 400, las cabeceras y los cuerpos. SQLite devolvió `Pan 7` y `sin producto`. El compilador C enlazó el módulo de CGO y obtuvo 5. Los destinos Linux ARM64 y Windows AMD64 se comprobaron por compilación y metadatos del ejecutable. Los dos módulos WASM se ejecutaron con Node 26.13.1. La receta `js/wasm` fijó `GOMAXPROCS=1` después de reproducir el error de creación de hilos con la configuración de pruebas nativas. [Prueba nativa](../../tests/go-examples.native.mjs)

Pasaron las 32 pruebas de código de Go, los tipos de aplicación y pruebas, y el build acotado. Se comprobaron las 227 páginas renderizadas, los enlaces a los recursos de HTTP, JSON y CGO, y las 40 descargas de Go byte por byte.

El entorno de trabajo devolvió `EPERM` al abrir un puerto local y denegó el arranque de Chromium. El workflow de apuntes de Go ejecuta las recetas HTTP con loopback y el workflow del editor ejecuta el recorrido nuevo del lector en cuatro tamaños. [CI nativa](../../.github/workflows/go-docs.yml) · [CI del lector](../../.github/workflows/go-editor.yml)
