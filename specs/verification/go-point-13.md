# Go · Punto 13. Práctica de E/S, archivos y HTTP en memoria

12 de diciembre de 2026. Base `22eb741`. [SDD de Go](../go-sdd.md#7-secuencia-de-entregas-y-tdd) · [Recetas seleccionadas](../../scripts/lib/go-b6-recipes.mjs)

La matriz verifica 21 recetas de B6. La vista previa ofrece la primera receta acreditada de cada una de las 18 fichas, con un `main.go` editable. El editor carga la entrada y los datos declarados por la receta, y la evidencia vincula esos valores con el código, la salida y los archivos esperados.

| Caso | Comprobación |
| --- | --- |
| Entrada estándar | La semilla `4\n7\n` produce 11. La edición `9\n13`, sin salto final, produce 22. Un entero seguido de EOF produce el aviso y código 1. |
| Argumentos | `-id 3` imprime el ID. La variante `-id 5` conserva el argumento Unicode `Piña 🦫` completo. |
| Datos | JSON y CSV leen los cinco productos, suman 16 unidades y prueban archivos inválidos. |
| Escritura | La ejecución devuelve `resumen.txt` con `Pan: 7\n`. La siguiente instancia empieza sin ese archivo. |
| HTTP | El mux extrae el ID de la ruta. `ResponseRecorder` captura 200, cabecera y cuerpo para el producto 3, y 404 para el ID 99. |

El panel muestra los archivos iniciales y los cambios de la última ejecución en **Datos**. Cada Worker recibe un sistema de archivos nuevo, con hasta 32 archivos y 1 MiB de contenido. La entrada estándar permite hasta 32 KiB UTF-8 y los argumentos hasta 32 valores y 8 KiB en conjunto. Los borradores guardan la entrada en la misma revisión que el código. [Host WASI](../../scripts/lib/go-browser-wasi.mjs) · [Sistema de archivos](../../scripts/lib/c-browser-vfs.mjs)

El proyecto modular de CLI, el servidor con sockets, la consulta SQLite con CGO, `embed` y los ejemplos de plataformas se ejecutan con los comandos locales de sus fichas. La receta de respuesta HTTP con `json.Encoder` también se ejecuta en local. Su enlace agotó los 128 MiB disponibles incluso al ajustar los objetivos de memoria de Go a 96 y 80 MiB. Para las recetas admitidas se conservó el máximo lineal de 128 MiB y se fijó `GOMEMLIMIT=96MiB` en el enlazador. [Límites de Go](../../scripts/lib/go-browser-contract.mjs) · [Guía de memoria de Go](https://go.dev/doc/gc-guide)

## Verificación

En rojo faltaban la entrada en la matriz y el acceso a la ficha con `stdin`. Los dos casos pasan. Pasaron también 74 pruebas de código y protocolo, los tipos de aplicación y pruebas y el cotejo de las fichas generadas. [Pruebas B6](../../tests/go-b6.test.mjs)

Go 1.27.4 compiló y ejecutó las 21 recetas B6 y sus cuatro variantes en Workers de Node 26.13.1 sobre macOS ARM64. Dos comprobaciones adicionales confirmaron que la escritura posicionada respeta el límite y que las rutas hacia el host son inaccesibles. La memoria lineal medida del enlazador llegó a 127,5 MiB. Los recursos comprimidos suman 35 143 239 bytes y el archivo mayor tiene 16 777 216 bytes. El máximo lineal mide la memoria de WebAssembly.

La matriz pasó con Go nativo y con Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. Cada navegador completó 151 ejecuciones sin red y 11 casos de autocompletado. La acreditación registra las 142 recetas oficiales, incluidas las anteriores. Las otras nueve ejecuciones prueban ediciones, EOF, cancelación y un sistema de archivos limpio. [Acreditación](../go/browser-recipes.json) · [Matriz](../../scripts/lib/go-verify-browser-recipes.mjs)

Pasó el build acotado de vista previa. Sus páginas y el código del cliente incluyen las 18 fichas B6 con una receta acreditada. Los recorridos del panel para entrada editable, persistencia, datos descargables y Recorder sin red se ejecutan en CI. [Pruebas del panel](../../tests/ui/go-practice.spec.ts) · [Workflow](../../.github/workflows/go-editor.yml)
