# AllDoc — SDD de Go

**Estado:** propuesta de diseño para revisión; no implica implementación ni aprobación de los puntos. **Referencia:** Go 1.27, toolchain de referencia `go1.27.4` (29 de noviembre de 2026). **Clave de lenguaje:** `go`.

## 1. Punto de partida y alcance

Go es un lenguaje de tipado estático, compilado en su implementación oficial, con gestión automática de memoria, composición mediante tipos y métodos, interfaces de satisfacción implícita y primitivas de concurrencia. AllDoc ofrecerá fichas de consulta en español, ejemplos breves reproducibles y práctica editable local al navegador solo cuando se acredite el motor. Se presupone conocimiento elemental de variables, decisiones y funciones, no experiencia previa en Go; los pasos de terminal serán explícitos. [R1, R3, R4, A1]

Se separan cuatro niveles: especificación (sintaxis, tipos y reglas), compilador oficial `gc` y herramientas `go`, runtime (GC, scheduler, goroutines), y biblioteca estándar/módulos. `GOOS`, `GOARCH`, `CGO_ENABLED`, versión del módulo y del compilador condicionan la portabilidad. El entorno habitual es Go nativo en Linux/macOS/Windows; `js/wasm` y `wasip1/wasm` son destinos diferentes. El segundo requiere un host WASI, no se ejecuta directamente como un programa de navegador sin adaptador. [R1, R5, R8, R9]

### Inventario y transformación de las fuentes

| Material | Cobertura realmente consultada | Destino y decisión editorial |
| --- | --- | --- |
| A1 — *El Pequeño Libro de Go*, Karl Seguin, traducción Raúl Expósito, PDF de 54 páginas, sin versión exacta del lenguaje declarada | Inicio y cap. 1 (pp. PDF 5–14): instalación, compilación, variables, funciones | Fundamentos, variables, tipos, funciones. Sustituir el flujo histórico de GOPATH por módulos; usar `fmt` en lugar de `println` para resultados controlados. |
| A1 cap. 2 (15–22) | Estructuras, punteros, receptores, factorías, `new`, composición | Separar punteros de structs y métodos. Distinguir promoción de miembros de sobrecarga y evitar regla indiscriminada «usar punteros». |
| A1 cap. 3 (23–30) | Arrays, slices, mapas, `make`, `append`, `copy`, aliasing | Tres grupos; conservar progresión longitud/capacidad y copia/compartición, completar `nil`, `clear`, claves comparables y borrado estable. |
| A1 cap. 4 (31–37) | Paquetes, ciclos, exportación, dependencias, interfaces e `io` | Interfaces y módulos en grupos separados; mantener ejercicio de ruptura de ciclos, actualizar dependencias con `go.mod`, `go.sum`, `go install`. |
| A1 cap. 5 (38–43) | Errores, `defer`, formato, inicialización en `if`, interfaces vacías, texto y funciones como valores | Distribuir por concepto; agregar `errors.Is/As`, wrapping, closures, UTF-8 y assertions seguras. |
| A1 cap. 6 (44–53) | Goroutines, mutex, canales, buffers, `select`, timeout, trabajadores | Tres grupos: concurrencia, canales y cancelación. Reemplazar bucles infinitos y esperas arbitrarias por ejemplos finitos y coordinados. |
| A2 — `https-go-tour-lat.appspot.com-welcome-1.txt` | Solo contiene `hacer scrap y crawl`; URL recuperada del nombre. La página en español devolvió la navegación mínima; la descripción oficial del Tour sí confirmó sus bloques. | Complementar bases, datos, métodos, interfaces, genéricos y concurrencia con Tour oficial [R4]; rastreo íntegro de traducción pendiente. No atribuirle lecciones específicas no recuperadas. |
| A3 — `https-www.tutorialesprogramacionya.com-goya.txt` | Solo contiene `hacer scrap y crawl`. El índice indexado de Go Ya permitió leer los primeros 15 temas: instalación, fundamentos, secuencia, errores, condicionales, inferencia, tres formas de `for`, strings y arrays. La apertura completa del índice falló. | Fundamentos, control, variables, texto, arrays. Integrar ejercicios de entrada y procesamiento; no afirmar cobertura del resto del curso sin rastrearlo. |
| R1–R7 — fuentes oficiales complementarias | Especificación, versiones, Tour, módulos y tutoriales | Autoridad normativa y cobertura de genéricos, reglas modernas, pruebas, herramientas y proyectos. |

A1 es la base pedagógica más extensa disponible, no una referencia normativa contemporánea. Sus términos y progresión se conservan, pero las fichas serán originales: licencia del libro CC BY-NC-SA 4.0, autor y traductor acreditados; no copiar sus ejemplos, explicaciones o personajes. A2/A3 se emplean como referencias de estructura, no como material para reproducir. Antes de implementar el punto 1, verificar si el proyecto dispone de más contenido o restricciones de licencia.

### Versión y cambios que afectan las fichas

La referencia oficial informa que Go 1.27 se publicó en agosto de 2026 y el parche 1.27.4 el 10 de noviembre de 2026. [R2] Se fija la versión del lenguaje para el catálogo y se registra el parche exacto de cada entorno de ejecución. No se deduce que un motor WASM soporte esa versión. Los ejemplos generales usarán sintaxis consolidada salvo donde la ficha trate precisamente novedades.

| Diferencia | Tratamiento |
| --- | --- |
| Módulos (1.11; modo de módulos por defecto desde 1.16) | Proyecto fuera de GOPATH; `go get` administra dependencias del módulo, `go install ruta@versión` instala herramientas; `go.work` para varios módulos (1.18). [R5] |
| Genéricos (1.18), `any`, `comparable` | Grupo propio después de interfaces; distinguir type sets de interfaces de valor. [R1, R6] |
| Go 1.21–1.24 | `min`, `max`, `clear` (1.21); variables de bucle por iteración e iteración sobre entero (1.22); `range` sobre funciones iteradoras (1.23); alias genéricos (1.24). Identificar versión mínima, especialmente semántica de variables declaradas por el bucle. [R1, R2] |
| Go 1.26 | `new` con expresión inicializadora, además de `new(T)`; ficha de `new`, ejemplo distinto y etiquetado. [R2] |
| Go 1.27 | Métodos con parámetros de tipo propios (no métodos de interfaces); claves de literales struct con selectores válidos; inferencia de funciones genéricas ampliada. Variantes en métodos/genéricos/estructuras con evidencia separada. [R2] |
| Arquitectura | No fijar tamaño de `int` a 64 bits universalmente; usar tipos explícitos cuando importe. No afirmar paralelismo de hilos para goroutines en navegador. [R1, R8] |

Correcciones necesarias a A1: un `string` es una secuencia inmutable de bytes, no necesariamente UTF-8 válido; `range` decodifica runas. Una assertion `x.(T)` no equivale a conversión `T(x)`. El orden de iteración de un mapa no está especificado, no se promete aleatoriedad. `append` puede realojar, pero no se garantiza una política concreta de crecimiento. Pasar valores no implica inmutabilidad profunda (slices, mapas, punteros y canales pueden compartir estado). Los canales no transfieren exclusividad automática de memoria apuntada. `defer` se ejecuta al retornar o durante el desenrollado por panic, no ante cualquier terminación (p. ej., `os.Exit`). `recover` tiene reglas específicas y no sustituye a `error`. Go sí admite polimorfismo por interfaces, aunque no clases ni sobrecarga tradicional. [R1, R3, R7]

**Primera publicación (B1):** fundamentos, variables y constantes, tipos, operadores, control de flujo y funciones. B2: texto, colecciones, punteros y estructuras. B3: métodos, interfaces, errores y genéricos. B4: proyectos y pruebas. B5: concurrencia y sincronización. B6: biblioteca aplicada y entornos especiales. B7: ejercicios integradores. Quedan fuera del alcance inicial frameworks específicos (Gin, Echo), microservicios distribuidos, Kubernetes, compiladores internos, programación de drivers, criptografía aplicada avanzada y catálogo exhaustivo de paquetes. No bloquear la publicación editorial por la práctica integrada.

## 2. Temario y dependencias

Árbol propuesto. Cada línea de grupo identifica `clave`, bloque y dependencias (claves de grupo); cada ficha tiene su clave entre paréntesis. Las dependencias son pedagógicas, no restricciones de acceso. La ficha `definicion` existe en cada grupo; las claves de fichas son únicas dentro de su grupo. Los títulos visibles no llevan numeración. Fuentes: A1 para las materias identificadas en §1; A3 para las bases; R1–R7 para reglas, novedades y complementos. Las APIs de biblioteca se validarán en la versión fijada de R7.

### Fundamentos — `fundamentos`

**Bloque:** B1. **Prerrequisitos:** —. **Base:** A1 inicio/cap. 1; A3; R3/R5.

- Definición (`definicion`)
- Instalación y go version (`instalacion`)
- Estructura de un programa (package main, func main) (`programa-main`)
- Comentarios e identificadores (`comentarios-identificadores`)
- Importaciones (`import`)
- Salida con fmt.Print, Println y Printf (`salida-fmt`)
- go run y go build (`run-build`)
- gofmt y go fmt (`formato`)
- Errores de compilación básicos (`diagnosticos`)

### Variables y constantes — `variables-constantes`

**Bloque:** B1. **Prerrequisitos:** fundamentos. **Base:** A1 cap. 1; A3; R1.

- Definición (`definicion`)
- var (`var`)
- Declaración corta := (`declaracion-corta`)
- Asignación y asignación múltiple (`asignacion`)
- Identificador blanco _ (`identificador-blanco`)
- Valores cero (`valores-cero`)
- Ámbito y shadowing (`ambito`)
- const (`const`)
- iota (`iota`)

### Tipos de datos — `tipos`

**Bloque:** B1. **Prerrequisitos:** variables-constantes. **Base:** A1 caps. 1 y 5; R1.

- Definición (`definicion`)
- bool (`bool`)
- Enteros con y sin signo (`enteros`)
- float32 y float64 (`flotantes`)
- complex64 y complex128 (`complejos`)
- string, byte y rune (`tipos-texto`)
- Conversión explícita (`conversion`)
- Tipos definidos y alias (`tipos-definidos-alias`)
- nil y comparabilidad (`nil-comparabilidad`)

### Operadores — `operadores`

**Bloque:** B1. **Prerrequisitos:** tipos. **Base:** A3; R1.

- Definición (`definicion`)
- Aritméticos y división entera (`aritmeticos`)
- Comparación (`comparacion`)
- Lógicos y cortocircuito (`logicos`)
- Bit a bit y desplazamientos (`bits`)
- Asignaciones compuestas e incremento (`asignacion-incremento`)
- Precedencia (`precedencia`)

### Control de flujo — `control-flujo`

**Bloque:** B1. **Prerrequisitos:** operadores. **Base:** A3; A1 cap. 5; R1.

- Definición (`definicion`)
- if, else if y else (`if`)
- if con inicialización (`if-inicializacion`)
- switch y default (`switch`)
- fallthrough (`fallthrough`)
- for con condición (`for-condicion`)
- for con tres cláusulas (`for-clausulas`)
- for sin condición (`for-infinito`)
- break y continue (`break-continue`)
- Etiquetas y goto (`etiquetas-goto`)
- range sobre entero (Go 1.22) (`range-entero`)

### Funciones — `funciones`

**Bloque:** B1. **Prerrequisitos:** control-flujo. **Base:** A1 caps. 1 y 5; R1.

- Definición (`definicion`)
- Declaración y parámetros (`func`)
- return y múltiples resultados (`return`)
- Resultados nombrados (`resultados-nombrados`)
- Funciones variádicas (`variadicas`)
- Funciones anónimas (`funciones-anonimas`)
- Funciones como valores (`funciones-valor`)
- Closures (`closures`)
- Paso por valor (`paso-valor`)
- Recursión (`recursion`)

### Texto y Unicode — `texto`

**Bloque:** B2. **Prerrequisitos:** tipos, funciones. **Base:** A1 cap. 5; A3; R1/R7.

- Definición (`definicion`)
- Literales interpretados y raw (`literales`)
- Índices, len y slicing de string (`indices-longitud`)
- UTF-8 y range sobre string (`utf8-range`)
- Conversión []byte y []rune (`bytes-runas`)
- strings (`strings`)
- strconv (`strconv`)
- unicode y unicode/utf8 (`unicode`)
- strings.Builder (`builder`)

### Arrays — `arrays`

**Bloque:** B2. **Prerrequisitos:** tipos, control-flujo. **Base:** A1 cap. 3; A3; R1.

- Definición (`definicion`)
- Declaración [N]T y [...]T (`declaracion`)
- Índice y len (`indices`)
- range sobre array (`range`)
- Arrays multidimensionales (`multidimensionales`)
- Copia y comparabilidad (`copia-comparacion`)

### Slices — `slices`

**Bloque:** B2. **Prerrequisitos:** arrays, funciones. **Base:** A1 cap. 3; R1/R7.

- Definición (`definicion`)
- Literales y slice nil (`literales-nil`)
- make, len y cap (`make-len-cap`)
- Slicing y expresión de tres índices (`slicing`)
- append (`append`)
- copy (`copy`)
- clear (`clear`)
- Array subyacente y aliasing (`aliasing`)
- Inserción y eliminación (`insercion-eliminacion`)
- Paquete slices (`paquete-slices`)

### Mapas — `mapas`

**Bloque:** B2. **Prerrequisitos:** slices, tipos. **Base:** A1 cap. 3; R1/R7.

- Definición (`definicion`)
- Literales y make (`creacion`)
- Lectura y escritura (`lectura-escritura`)
- Comprobación comma-ok (`comma-ok`)
- delete y clear (`delete-clear`)
- Mapa nil (`mapa-nil`)
- Claves comparables (`claves`)
- range y orden explícito (`range-orden`)
- Paquete maps (`paquete-maps`)

### Punteros — `punteros`

**Bloque:** B2. **Prerrequisitos:** tipos, funciones. **Base:** A1 cap. 2; R1.

- Definición (`definicion`)
- Dirección & y desreferencia * (`direccion-desreferencia`)
- Puntero nil (`puntero-nil`)
- new(T) y new(expr) (Go 1.26) (`new`)
- Mutación mediante parámetros (`mutacion`)
- Valores compartidos y aliasing (`aliasing`)

### Estructuras — `estructuras`

**Bloque:** B2. **Prerrequisitos:** punteros, mapas. **Base:** A1 cap. 2; R1.

- Definición (`definicion`)
- type y struct (`struct`)
- Literales y campos (`literales-campos`)
- Selectores en literales (Go 1.27) (`literales-selectores`)
- Estructuras anónimas y anidadas (`anonimas-anidadas`)
- Campos embebidos y promoción (`embedding`)
- Comparación y copia (`comparacion-copia`)
- Factorías NewX (`factorias`)
- Tags de campos (`tags`)

### Métodos — `metodos`

**Bloque:** B3. **Prerrequisitos:** estructuras, funciones. **Base:** A1 cap. 2; R1.

- Definición (`definicion`)
- Declaración y receptor (`receptor`)
- Receptor por valor o puntero (`valor-puntero`)
- Conjunto de métodos (`method-set`)
- Promoción y colisiones (`promocion`)
- Valores y expresiones de método (`valores-expresiones`)

### Interfaces — `interfaces`

**Bloque:** B3. **Prerrequisitos:** metodos. **Base:** A1 caps. 4–5; R1.

- Definición (`definicion`)
- Satisfacción implícita (`satisfaccion`)
- Valor de interfaz y tipo dinámico (`valor-dinamico`)
- any e interface{} (`any`)
- Interfaz nil y puntero tipado nil (`nil-tipado`)
- Type assertion y comma-ok (`type-assertion`)
- Type switch (`type-switch`)
- Composición de interfaces (`composicion`)
- io.Reader e io.Writer (`reader-writer`)
- fmt.Stringer (`stringer`)
- Inyección de dependencias (`inyeccion`)

### Errores y defer — `errores`

**Bloque:** B3. **Prerrequisitos:** interfaces, funciones. **Base:** A1 cap. 5; R1/R7.

- Definición (`definicion`)
- error y err != nil (`error`)
- errors.New (`errors-new`)
- fmt.Errorf y %w (`errorf`)
- errors.Is y errors.As (`is-as`)
- Errores centinela y personalizados (`errores-propios`)
- errors.Join (`join`)
- defer y orden LIFO (`defer`)
- panic (`panic`)
- recover (`recover`)
- Cierre de recursos y errores de Close (`cierre-recursos`)

### Genéricos — `genericos`

**Bloque:** B3. **Prerrequisitos:** interfaces, funciones, metodos. **Base:** R1/R2/R6.

- Definición (`definicion`)
- Parámetros de tipo (`parametros-tipo`)
- Constraints y type sets (`constraints`)
- any y comparable (`constraints-basicas`)
- Uniones y aproximación ~ (`uniones`)
- Funciones genéricas e inferencia (`funciones-genericas`)
- Tipos genéricos (`tipos-genericos`)
- Alias genéricos (Go 1.24) (`alias-genericos`)
- Métodos de tipos genéricos (`receptor-generico`)
- Métodos genéricos (Go 1.27) (`metodos-genericos`)
- Iteradores y range sobre función (Go 1.23) (`iteradores`)

### Paquetes y módulos — `paquetes-modulos`

**Bloque:** B4. **Prerrequisitos:** fundamentos, interfaces. **Base:** A1 cap. 4; R5/R6.

- Definición (`definicion`)
- Paquetes y archivos (`paquetes`)
- Exportación de identificadores (`exportacion`)
- Imports con alias, _ y punto (`imports-variantes`)
- Inicialización y init (`init`)
- Importaciones cíclicas (`ciclos`)
- go mod init y go.mod (`mod-init`)
- go.sum y go mod tidy (`mod-tidy`)
- go get y versiones (`go-get`)
- go install (`go-install`)
- Paquetes internal y cmd (`internal-cmd`)
- replace y vendor (`replace-vendor`)
- go.work (`go-work`)
- Build tags (`build-tags`)

### Pruebas y herramientas — `pruebas`

**Bloque:** B4. **Prerrequisitos:** paquetes-modulos, errores. **Base:** R5/R6/R7.

- Definición (`definicion`)
- testing y archivos _test.go (`testing`)
- Pruebas de tabla (`table-driven`)
- Subtests y t.Run (`subtests`)
- Examples y Output (`examples`)
- go test y cobertura (`go-test`)
- Benchmarks (`benchmarks`)
- Fuzzing (`fuzzing`)
- go vet (`vet`)
- go doc (`go-doc`)
- Depuración y pprof (`depuracion-perfilado`)

### Goroutines y sincronización — `concurrencia`

**Bloque:** B5. **Prerrequisitos:** funciones, errores, pruebas. **Base:** A1 cap. 6; R1/R7/R10.

- Definición (`definicion`)
- go y goroutines (`goroutines`)
- Concurrencia vs paralelismo (`paralelismo`)
- Captura de variables de bucle (`captura-bucle`)
- sync.WaitGroup (`waitgroup`)
- sync.Mutex (`mutex`)
- sync.RWMutex (`rwmutex`)
- sync.Once (`once`)
- sync/atomic (`atomic`)
- Data races y go test -race (`race`)
- Deadlocks (`deadlocks`)

### Canales — `canales`

**Bloque:** B5. **Prerrequisitos:** concurrencia. **Base:** A1 cap. 6; R1.

- Definición (`definicion`)
- make(chan T) y canal nil (`creacion`)
- Envío y recepción <- (`envio-recepcion`)
- Canales con buffer (`buffer`)
- Canales direccionales (`direccionales`)
- close y recepción comma-ok (`close`)
- range sobre canal (`range`)
- select y default (`select`)
- Pipeline y worker pool (`worker-pool`)

### Tiempo y cancelación — `tiempo-cancelacion`

**Bloque:** B5. **Prerrequisitos:** canales. **Base:** A1 cap. 6; R7.

- Definición (`definicion`)
- time.Duration y time.Time (`time`)
- Timers y tickers (`timers`)
- time.After y select (`timeout`)
- context.Context (`context`)
- WithCancel (`with-cancel`)
- WithTimeout y WithDeadline (`deadline`)
- Propagación y cierre de goroutines (`propagacion`)

### Entrada, salida y archivos — `entrada-salida`

**Bloque:** B6. **Prerrequisitos:** errores, texto, paquetes-modulos. **Base:** A1 caps. 1, 4 y 5; R7.

- Definición (`definicion`)
- fmt.Scan y Fscan (`scan`)
- bufio.Scanner y Reader (`bufio`)
- os.Args y flag (`argumentos`)
- io.Copy e io.ReadAll (`io`)
- bytes.Buffer y strings.Reader (`buffers`)
- os.ReadFile y WriteFile (`archivos`)
- os.Open y Close (`open-close`)
- io/fs y embed (`fs-embed`)
- filepath y directorios (`rutas`)

### Biblioteca estándar aplicada — `biblioteca`

**Bloque:** B6. **Prerrequisitos:** entrada-salida, genericos. **Base:** R7.

- Definición (`definicion`)
- Ordenación sort y slices (`ordenacion`)
- math (`math`)
- math/rand/v2 (`rand`)
- regexp (`regexp`)
- encoding/json (`json`)
- encoding/csv (`csv`)
- log y log/slog (`logging`)

### HTTP y servicios — `http`

**Bloque:** B6. **Prerrequisitos:** entrada-salida, tiempo-cancelacion, pruebas. **Base:** R6/R7.

- Definición (`definicion`)
- net/http cliente (`cliente`)
- http.Handler y ServeMux (`handler`)
- Servidor local y rutas (`servidor`)
- JSON y códigos HTTP (`json-http`)
- httptest (`httptest`)
- database/sql y driver (`database-sql`)

### Plataformas y despliegue — `plataformas`

**Bloque:** B6. **Prerrequisitos:** paquetes-modulos, entrada-salida. **Base:** R5/R8/R9.

- Definición (`definicion`)
- GOOS, GOARCH y cross-compilation (`cross-compilation`)
- WASM para navegador y syscall/js (`wasm-js`)
- WASI y wasip1 (`wasi`)
- CGO y dependencias nativas (`cgo`)
- Binarios y distribución (`distribucion`)

### Ejercicios integradores — `ejercicios`

**Bloque:** B7. **Prerrequisitos:** biblioteca, http, canales, pruebas. **Base:** Propuesta AllDoc.

- Definición (`definicion`)
- Inventario en memoria (`inventario`)
- CLI modular de inventario (`cli-inventario`)
- Procesamiento concurrente (`procesamiento-concurrente`)
- API local de inventario (`api-inventario`)

**Total propuesto:** 26 grupos y 232 fichas, incluidas las definiciones. El número puede ajustarse al aprobar el inventario sin renombrar claves ya publicadas.

## 3. Contrato editorial y navegación

**Fuente única propuesta:** `specs/go.md`, versionada junto al catálogo. El SDD no sustituye esa fuente. Generar las fichas MDX con el mecanismo existente, sin duplicar su texto ni crear un segundo catálogo. Consultar `guia-apuntes-herramientas.md` antes de fijar la sintaxis exacta de metadatos: no estaba disponible entre los archivos inspeccionados.

- `##` delimita grupos, `###` fichas y `####` ejemplos; cada grupo empieza con `Definición`. No usar encabezados numerados en títulos visibles.
- Grupo y ficha declaran **Clave**; cada ficha incluye **Definición**, **Búsqueda**, **Para recordar** y **Nota** cuando haya un matiz relevante. Añadir referencia a versión mínima, fuentes y condiciones de entorno donde apliquen, sin imponer campos incompatibles con el parser actual.
- Cada ejemplo tiene objetivo, código completo (o fragmento identificado como no ejecutable), archivos/entrada, requisitos, comando local, resultado esperado observable y, cuando corresponda, acción y diagnóstico de referencia. Mantener código original formateado con `gofmt`; el código inválido intencional se exceptúa y se marca.
- Separar stdout, stderr, errores de compilación, panic/error de ejecución y código de salida. No usar una cadena de salida simulada como prueba de ejecución. Marcar una salida esperada frente a una observada con versión y entorno.
- Ordenar mapas antes de imprimir si importa el orden; verificar propiedades en concurrencia (cantidad, conjunto, terminación) en vez de secuencias arbitrarias; fijar datos, zona UTC, semilla local y formatos. No exigir tiempos exactos, direcciones de punteros, crecimiento de capacidad, mensajes íntegros dependientes del compilador ni tiempos de benchmark.

### Muestra de fuente Markdown

La forma siguiente representa el contrato que deberá validar el parser existente. La definición del grupo precede a la ficha de `append` (en el documento completo irán también las otras fichas del árbol).

````markdown
## Slices
**Clave:** slices

### Definición
**Clave:** definicion
**Definición:** Un slice describe una porción de un array subyacente. Tiene longitud y capacidad y puede compartir elementos con otros slices.
**Búsqueda:** slice, segmento, []T, array subyacente
**Para recordar:** Un slice no es un array de tamaño fijo.

### append
**Clave:** append
**Definición:** La función predeclarada `append` añade elementos a un slice y devuelve el slice resultante.
**Búsqueda:** append, agregar, añadir, insertar al final, []int, len, cap
**Para recordar:** Guarda el resultado de `append` si quieres conservar la longitud actualizada.
**Nota:** Si no hay capacidad suficiente, el nuevo slice puede utilizar otro array subyacente; no supongas un factor de crecimiento.

#### Agregar elementos a un slice vacío
**Objetivo:** observar la longitud y la capacidad al añadir dos elementos.
**Requisitos:** Go nativo; archivo `main.go`; sin dependencias externas.

```go
package main

import "fmt"

func main() {
	stock := make([]int, 0, 3)
	stock = append(stock, 4, 7)
	fmt.Println(stock, len(stock), cap(stock))
}
```

**Ejecutar en tu entorno:** `go run main.go` desde el directorio del archivo.
**Resultado esperado:** `[4 7] 2 3` en stdout.
**Fuente:** https://go.dev/ref/spec#Appending_and_copying_slices
````

Ejemplo negativo complementario para `variables-constantes/declaracion-corta`:

```go
package main

import "fmt"

func main() {
	stock := 4
	stock := 7 // error: ninguna variable nueva
	fmt.Println(stock)
}
```

Resultado esperado: rechazo de compilación con diagnóstico equivalente a `no new variables on left side of :=`; no se ejecuta `main`. Corrección: sustituir el segundo `:=` por `=`; salida `7`. Buscar tanto el diagnóstico original como «redeclaración» y «declaración corta». [R1: Short variable declarations].

### Identidad y navegación

- Raíz `/apuntes/lenguajes/go/`; ruta propuesta de ficha `/apuntes/lenguajes/go/<grupo>/<ficha>/`, por ejemplo `/apuntes/lenguajes/go/slices/append/`. La raíz selecciona `fundamentos/definicion` (redirigir o resolver según patrón existente); la entrada de grupo resuelve su `definicion` si el router lo permite.
- Clave canónica conceptual `(go, grupo, ficha)`, p. ej. `go/slices/append`; identificador de ejemplo estable independiente de su orden, p. ej. `agregar-elementos`. Serialización concreta según catálogo/práctica existentes. Favoritos, recientes, búsqueda y enlaces alternos usan la misma identidad; no duplicar el perfil si Go aparece en otra área.
- Menú: grupos contraídos de inicio; al abrir una ruta directa se abre solo la rama necesaria y se marca la ficha. Atrás/adelante y cambio de grupo mantienen selección coherente; favoritos y recientes recuperan esa misma ruta. Verificar alias y redirección si cambia una clave publicada.
- Índice: Go y Golang, títulos, términos en español y nombres de API, sintaxis como `:=`, `<-`, `[]T`, `errors.Is`, `go test -race`; el tokenizador deberá admitir signos o un índice exacto alternativo. Consultas de control: `append`, `capacidad`, `no new variables on left side of :=`, `comma-ok`, `goroutine`, `context`. No confundir `go` palabra del lenguaje con resultados de otras herramientas.

## 4. Datos, archivos y proyectos

### Estado y semilla

No se requiere un dataset global al estilo SQL. Cada programa autocontenido incluye su propia entrada. Se propone una semilla de inventario reutilizable por copia dentro de ejemplos de colecciones, estructuras, errores, interfaces, genéricos, JSON y concurrencia; los datos están visibles en el código, no en una base oculta. Entidades `Producto{ID int, Nombre string, Categoria string, Stock int, PrecioCentavos int}` y `Categoria{ID string, Nombre string}` (la referencia es el ID de categoría). Los importes en centavos evitan comparar floats como dinero. Clave de producto única y positiva, stock/precio no negativos, categoría existente.

| ID | Nombre | Categoría | Stock | PrecioCentavos |
| --- | --- | --- | ---: | ---: |
| 1 | Café | bebidas | 4 | 2500 |
| 2 | Té | bebidas | 0 | 1800 |
| 3 | Pan | alimentos | 7 | 1200 |
| 4 | Agua | bebidas | 4 | 1000 |
| 5 | Café descafeinado | bebidas | 1 | 2600 |

Categorías: `bebidas` → Bebidas; `alimentos` → Alimentos; `otros` → Otros (sin productos). Casos inválidos aparte de la semilla: ID duplicado, ID 99 inexistente, categoría no registrada, stock negativo, texto vacío, lista vacía y JSON mal formado. Resultados de referencia: 5 productos, stock total 16, valor total 25000 centavos, 1 agotado, 4 productos en bebidas; búsqueda 99 devuelve `false` o error según contrato de la ficha. Ordenar por ID al serializar un informe. Usar UTF-8 para nombres. Para los ejercicios de texto basta `"Café"`: 5 bytes y 4 runas. Para aleatoriedad, generador local con semilla fija y versión documentada, o valores fijos si no es el objeto de estudio.

Estado por ejecución: nuevo proceso/instancia de programa, memoria y FS virtual limpia, sin variables, goroutines, descriptores o archivos heredados. El código/borrador, entradas editables declaradas y preferencias pueden conservarse por ejemplo; resultado anterior etiquetado con revisión y estado obsoleto. Reiniciar entorno termina el Worker, limpia salida y estado efímero, preserva borrador. Restaurar ejemplo es acción diferente con confirmación si hay cambios: repone código/entrada semilla. No se necesita panel **Datos** porque la semilla reside en `main.go`; si se habilita edición de archivos de entrada como dataset independiente, mostrar **Datos** arriba del editor y versionar sus cambios con la revisión ejecutada.

### Formas de ejemplo

| Familia | Archivos y preparación | Comando desde su raíz | Resultado verificable |
| --- | --- | --- | --- |
| Programa autocontenido | `main.go`; biblioteca estándar | `go run main.go` | stdout/error documentado |
| Varios archivos de un paquete | `go.mod`, `main.go`, `inventario.go`; mismo paquete | `go run .` (no solo `main.go`) | resumen de inventario |
| Paquetes propios | `go.mod`, `cmd/inventario/main.go`, `internal/inventario/inventario.go` | `go run ./cmd/inventario` | importa y ejecuta la función exportada |
| Pruebas | anterior + `internal/inventario/inventario_test.go` | `go test ./...` | código de salida 0 y pruebas PASS |
| Entrada y archivos | `main.go`, `datos/entrada.txt` con `4\n7\n` (dos líneas), `datos/productos.json` si procede | `go run .` en raíz de módulo o `go run main.go` sin módulo | suma 11 o JSON validado; fixture escrita explícitamente |
| CLI | `go.mod`, `cmd/inventario/main.go`, paquete interno | `go run ./cmd/inventario -id 3` | ficha CLI específica: `Pan` y stock 7 |
| HTTP local | módulo, `cmd/servidor/main.go`, paquete interno `httpapi` y `_test.go` | `go test ./...`; `go run ./cmd/servidor` | `GET http://127.0.0.1:8080/productos/3` devuelve 200 y JSON; 99 devuelve 404 |
| Módulo de tercero | `go.mod`, `go.sum`, `main.go`; dependencia y versión fijadas | `go mod download`; `go run .` | salida comprobada sin versión flotante; red solo durante preparación |
| Varios módulos | `go.work`, `app/go.mod`, `lib/go.mod`, sus fuentes | `go work sync`; `go run ./app` desde workspace | uso de lib local |
| CGO | módulo, `main.go` con `import "C"`, `sum.c`, `sum.h`; compilador C disponible | `CGO_ENABLED=1 go run .` (shell POSIX; PowerShell: `$env:CGO_ENABLED='1'`) | suma de dos enteros, p. ej. 5 |

Los últimos proyectos son diseños de fichas: todavía no se han escrito todos los archivos ni acreditado sus comandos. En cada implementación se incorporará el contenido completo, versiones/dependencias y comandos específicos de la plataforma; no habrá ejemplos con archivos omitidos. La dependencia externa inicial puede elegirse en B4 tras revisar su licencia y versión; no usar una referencia `@latest` como fixture. Para `database/sql`, elegir driver y versión explícitos (p. ej. SQLite pure Go o driver CGO diferenciados); las consultas tienen un dataset propio y no reutilizan automáticamente la sesión SQL de AllDoc.

### Proyecto mínimo de módulos (contrato reproducible)

Desde un directorio vacío `inventario/`, crear estos archivos. No requiere `go mod download` ni dependencias de terceros.

`go.mod`:

```go
module example.com/alldoc/inventario

go 1.27.0
```

`internal/inventario/inventario.go`:

```go
package inventario

func Total(stock []int) int {
	total := 0
	for _, n := range stock {
		total += n
	}
	return total
}
```

`cmd/inventario/main.go`:

```go
package main

import (
	"fmt"

	"example.com/alldoc/inventario/internal/inventario"
)

func main() {
	fmt.Println(inventario.Total([]int{4, 0, 7, 4, 1}))
}
```

`internal/inventario/inventario_test.go`:

```go
package inventario

import "testing"

func TestTotal(t *testing.T) {
	for _, tc := range []struct {
		name string
		in   []int
		want int
	}{
		{"semilla", []int{4, 0, 7, 4, 1}, 16},
		{"vacio", nil, 0},
	} {
		t.Run(tc.name, func(t *testing.T) {
			if got := Total(tc.in); got != tc.want {
				t.Fatalf("got %d; want %d", got, tc.want)
			}
		})
	}
}
```

Desde `inventario/`: `go version`, `go fmt ./...`, `go test ./...`, `go vet ./...`, `go run ./cmd/inventario`, `go build ./cmd/inventario`. Esperado: tests verdes, vet sin hallazgos, stdout `16`, binario `inventario` o `inventario.exe`. El ejercicio CLI con flags amplía esta base; no confundirlo con el ejemplo mínimo. Variante negativa de ciclos: crear dos paquetes con imports mutuos y comprobar `import cycle not allowed`, después extraer contrato compartido o invertir dependencia. [R5, R6]

### Ejercicios integradores

1. **Inventario en memoria:** cargar semilla dentro de `main.go`, filtrar agotados, agrupar por categoría y calcular valor total; devolver error si falta ID, ordenar salida. Requisitos B1–B3 y biblioteca estándar; candidato de navegador. Verificar 16 unidades y 25000 centavos, caso vacío y error.
2. **CLI modular:** separar lógica del paquete y CLI, probar casos de tabla y leer `-id`; B4 y B6; ejecución local desde raíz, `go test ./...` y `go run ./cmd/inventario -id 3`.
3. **Procesamiento concurrente:** enviar cinco IDs por canal a dos workers; cerrar trabajos desde el emisor, esperar con WaitGroup, cerrar resultados por coordinador y ordenar antes de mostrar. Cada ID exactamente una vez, suma de stock 16, cancelación sin fugas; B5; candidato limitado para navegador y prueba `-race` local.
4. **API local:** listar productos y buscar ID, JSON, errores y tests de handler sin servicio público; B6; `go test ./...` y servidor loopback local. `httptest.ResponseRecorder` para la variante en memoria, no `httptest.NewServer` en navegador sin soporte acreditado.

## 5. Ejecución y alternativas de navegador

### Decisión propuesta

Preferir compilación real con el toolchain oficial dentro del navegador, siguiendo el precedente de Rust, si es viable en tamaño, rendimiento y aislamiento. No basta con servir un `main.wasm` precompilado: eso ejecuta el código fijado durante build, no las ediciones del lector. Mientras no exista una evidencia de integración, **todos los ejemplos serán `Ejecutar en tu entorno`**; los marcados candidatos podrán promocionarse individualmente. No se añade un servicio de compilación ni se envía código a terceros.

| Alternativa | Funcionamiento, alcance y versión | Licencia, costos y decisión |
| --- | --- | --- |
| Toolchain oficial `gc` compilado para WASM; referencia `ccbrown/wasm-go-playground` | El repositorio demuestra como diseño `compile`, `link`, archivos precompilados y FS virtual en JS. Intentar construir herramientas host `js/wasm` de Go 1.27.4, luego compilar texto editado y enlazar para `js/wasm` (o `wasip1/wasm` si se valida host separado). Fijar archivos `.a` del destino, `importcfg`, toolchain, glue y módulos compatibles. Inicio con un `main.go`, lista cerrada de paquetes estándar pure Go; no presupone `go run`, `go test` ni resolución de módulos completos en el navegador. [R8, R11] | Go BSD-3-Clause; proyecto MIT, comprobar licencias de artefactos y dependencias. Carga alta potencial por compilador/enlazador/archivos de stdlib, RAM de FS y compilación; no hay medidas reales de la versión objetivo. Opción preferente para spike; no desplegar el demo antiguo como runtime moderno sin auditoría. |
| Yaegi v0 (`v0.16.1` como candidato sujeto a confirmar tag y build) compilado a `js/wasm` | El wrapper Go se compila previamente; el intérprete ejecuta texto editado mediante Eval dentro de Worker. Exponer solo símbolos permitidos, entrada/salida acotadas. El README declara restricciones de módulos y otras diferencias; genéricos, reflexión, interfaces y librerías deben contrastarse caso a caso. El motor no es `gc`. [R12] | Apache-2.0; añadir licencia Go. Tamaño y memoria pendientes. Alternativa si gc no cumple; etiqueta explícita de intérprete, no atribuir diagnósticos a gc. |
| Yaegi v2 experimental | El proveedor documenta parser/tipos Go, SSA y VM, AOT para algunas librerías; versión experimental con API inestable. No se ha demostrado su build `js/wasm` para AllDoc ni compatibilidad 1.27. Fijar versión/commit y dependencias si se prueba; importar módulos offline requiere diseño adicional. [R12] | Apache-2.0, dependencias adicionales; el proveedor advierte que no constituye sandbox. No incluir por defecto hasta acreditar compatibilidad y aislamiento; comparar tamaño total, no solo metadatos comprimidos. |
| Go oficial `GOOS=js GOARCH=wasm` / `GOOS=wasip1 GOARCH=wasm` sobre código fijo | `go build` en CI/local produce WASM; `wasm_exec.js` de misma toolchain en JS o host WASI en segundo destino. Solo demo del resultado de ese código y de esas APIs; no procesa texto editado. `syscall/js` no es WASI. [R8, R9] | BSD-3-Clause; costo de un binario y host. Útil como ficha de despliegue o prueba de infraestructura, no habilita práctica. |
| Go Playground oficial y TinyGo Playground | El oficial ejecuta en servidores; TinyGo compila para WASM y ejecuta en navegador, no acredita compilador local a la pestaña. TinyGo es otra implementación, con diferencias de biblioteca/GC/targets. [R13, R14] | Servicios externos con sus términos y disponibilidad; no integrarlos como motor ni mandar código automáticamente. Ofrecer enlaces voluntarios además de comandos locales. TinyGo no es objetivo inicial. |

Para el spike gc, CI puede ensayar `GOOS=js GOARCH=wasm CGO_ENABLED=0 go build -o compile.wasm cmd/compile` y análogo para `cmd/link`, junto con archivos de paquetes del destino producidos por `go list -export -deps` sobre un programa de imports controlados. Son comandos candidatos, no una receta ya probada; usar exactamente el mismo parche de toolchain para herramientas, librerías, archivos de exportación y soporte JS. La adaptación puede requerir cambios de host y de herramientas. Documentar `importcfg` con `packagefile` por paquete transitivo, invocar `compile` con `-p main -importcfg ... -o main.a main.go` y `link` con su config y salida; verificar flags/formatos del parche. Cada ejecución toma el texto actual, produce artefacto nuevo, instancia runtime independiente y devuelve stdout/stderr. El resultado de la compilación no se reutiliza para una revisión distinta. `go/parser`/`go/types` solos sirven para diagnósticos/sugerencias, no ejecutan.

### Matriz de familias por ejemplo

C = candidato, sin comprobación en AllDoc; L = entorno del lector. En todas las filas la acción inicial es **Ejecutar en tu entorno**. Solo las filas C pasan a **Probar este ejemplo** si superan sus pruebas específicas además del spike y aislamiento. La columna de requisitos aplica también al ejemplo negativo de esa familia.

| Familia / variantes | Requisitos | Evidencia actual | Acción futura condicionada / comprobación |
| --- | --- | --- | --- |
| Fundamentos, variables, operadores, tipos, control y funciones | `main.go`, fmt | C; prueba nativa parcial 1.23.2 | Compilar y ejecutar edición; error `:=`, import no usado, alcance, bucles finitos |
| Texto, arrays, slices, mapas | `fmt`, strings, strconv, unicode, slices/maps según versión | C; muestra nativa append | Unicode, nil, límites, copia y aliasing, orden normalizado |
| Punteros, structs, métodos e interfaces | stdlib, sin unsafe | C | Método por valor/puntero, interfaz tipada nil, assertion incorrecta, promoción |
| Errores, defer, panic/recover | errors, fmt | C | Wrapping, recuperación, panic real y stderr; no simular `os.Exit` |
| Genéricos consolidados y novedades 1.24–1.27 | versión mínima exacta | C condicionado | Constraints, alias, `new(expr)`, iteradores, método genérico y selector de literal; si motor anterior, L para novedades |
| Goroutines, canales, sync, context y timers | runtime con scheduler; casos finitos | C | Worker pool finito, bloqueo, cancelación, timeout, salida no dependiente de scheduling; sin prometer paralelismo |
| Race detector, benchmarks representativos, fuzzing, profiling nativo | toolchain y plataforma compatibles | L | `go test -race`, `go test -bench=.`, `go test -fuzz=... -fuzztime=...`; sin comparar rendimiento con WASM |
| `fmt.Fscan` desde `strings.Reader`, buffers, JSON/CSV, regexp | imports permitidos; datos incluidos | C | Input fijo, parseo erróneo, encode/decode; `fmt.Stringer`/MarshalJSON en intérprete |
| `fmt.Scan`, `os.Args`, flags, FS virtual | adaptador explícito de stdin/argv/FS | C posterior | EOF, args editables, lectura y escritura efímera; si no se acredita, L |
| `os.Open`, directorios reales, permisos, procesos | SO nativo | L | fixture temporal, cleanup, comando/permiso de plataforma |
| Varios archivos y módulos, tests | grafo, toolchain y FS | L inicialmente | `go run .`, `go test ./...`; C solo tras demostrar archivos editables y compilación real offline |
| Dependencias externas | versión y checksum, preparación local | L | `go mod download`, `go test`; nunca descargas arbitrarias del lector desde sandbox |
| HTTP Handler y Recorder en memoria | `net/http`, `httptest` sin sockets | C posterior | status/body, 404; no confundir con listener |
| HTTP real, `httptest.NewServer`, SQL driver, red | listener/servicio/driver | L | loopback, `curl`, tests de integración; no asumir CORS ni red del navegador |
| WASM JS/DOM, WASI, CGO, build tags y cross-build | toolchain/host/C según caso | L o demo fija | comandos locales, distinguir binario precompilado y código editado; `syscall/js` solo destino JS; cgo nativo |

### Prueba técnica de viabilidad (punto 8)

1. Construir/pinear candidato y manifiesto, registrar `go version`, commit, hash SHA-256, licencias, destino y paquetes. Servir solo assets estáticos en origen de práctica, sin endpoint que reciba código. Ejecutar en Worker aislado a través de la misma frontera que usa AllDoc.
2. Compilar `package main; import "fmt"; func main(){fmt.Println(2+3)}` desde el editor. Capturar `5\n`. Editar `3` a `7`: resultado `9\n`. Verificar que el fuente de la revisión se pasa al motor; no sustituir resultados por tablas. Introducir `fmt.Println(noExiste)`; exigir diagnóstico real con posición cuando exista y ningún resultado antiguo presentado como nuevo. Corregir y ejecutar de nuevo.
3. Tras cargar todos los recursos del ejemplo, bloquear tráfico mediante DevTools/automatización y volver a editar a `2+8`; salida `10\n`, cero solicitudes de compilación o paquetes a internet. No confundir este caso con arranque frío sin assets ni exigir soporte offline de toda la web.
4. Medir primera preparación, compilación y ejecución separadas (fría y caliente, mínimo cinco muestras, mediana y p95 orientativo), bytes de cada asset sin comprimir y transferidos, total, RAM/heap WASM y JS cuando navegador lo permita, tiempo de cancelación, error de carga y límite observado. Registrar Chrome/Edge y Firefox actuales, Safari macOS/iOS y Chrome Android, versión exacta, SO, RAM/dispositivo y condiciones de red. No rellenar medidas que no se obtengan.
5. Comprobar aislamiento: no DOM de AllDoc, cookies/tokens, storage del sitio, acceso a red, host filesystem, imports arbitrarios, persistencia no declarada ni mensajes de otro frame. Ejecutar loop infinito, salida ilimitada y asignación creciente de memoria controlada; cancelar y ejecutar nuevamente sin perder borrador. Si no se logra limitar la memoria o recuperar la pestaña de manera segura, bloquear publicación móvil o toda práctica según evidencia.
6. Probar las familias iniciales contra `go1.27.4` nativo, incluidos diagnósticos y salidas. Si gc falla por incompatibilidad, volumen o permisos, registrar bloqueo y probar Yaegi con misma matriz; nunca cambiar semántica silenciosamente. Si ninguno cumple, continuar con contenido local sin motor.

Umbrales **propuestos, no medidos**: fuente 64 KiB; stdout/stderr combinados 64 KiB, con truncamiento visible; preparación fría ≤ 15 s en escritorio y ≤ 25 s en móvil objetivo bajo red de prueba acordada; ejecución de ejemplo simple caliente ≤ 3 s (compilación + ejecución); timeout inicial 10 s de compilación y 3 s de ejecución, separado de la preparación; respuesta a cancelar ≤ 1 s; presupuesto de memoria total del Worker 256 MiB en escritorio y objetivo ≤ 128 MiB móvil, sujeto a mecanismos efectivos del host. Si solo se puede medir memoria aproximada, documentar método y no tratarla como límite duro. Ajustar tras medición y aprobación. Umbrales de seguridad (no acceso a red/secretos, recuperación) no se relajan para cumplir rendimiento.

### Hosting y seguridad

Cloudflare Workers Static Assets documenta límite de 25 MiB por archivo [R15]. Medir los módulos `compile.wasm`/`link.wasm` y archivos de biblioteca; si alguno excede, evaluar fragmentación estática con reconstrucción e integridad verificada (cada asset dentro de límite), o almacenamiento de objetos solo si se aprueba como cambio del diseño. No usar compresión como supuesto para evadir el límite. Versionar `/practice/go/<motor>/<version>/manifest.json` y assets inmutables; MIME WASM `application/wasm`, cabeceras y caché compatibles, CORS de orígenes permitidos sin credenciales si se necesita. No relajar CSP del sitio principal para WASM; mantener permisos mínimos en origen de práctica (`script-src` con `wasm-unsafe-eval` solo si realmente requerido, `worker-src` explícito, `connect-src` acotado para bootstrap). Comprobar navegador y CSP real, no confiar en que Worker por sí solo sea un sandbox de red. Tras preparación, código usuario no dispone de puente JS libre (`syscall/js`, `unsafe`, módulos nativos, imports dinámicos y red bloqueados por capacidades del host, no solo escaneo textual). Si el runtime requiere capacidades JS o FS, limitar y auditar glue/host. Aislamiento de origen, permisos de iframe, no credenciales ni datos del sitio, FS virtual con rutas normalizadas, cuotas de archivos, sin enlaces fuera del root, sin acceso a secretos. Evitar COOP/COEP o SharedArrayBuffer si no es requisito probado; si lo es, evaluar impacto en el sitio, orígenes y regresiones. [R8, R9, R15]

## 6. Integración con el editor de AllDoc

Integrar solo después del spike. Reutilizar el panel contextual de práctica y catálogo; no insertar un playground externo como iframe de ejecución ni crear editor separado. Perfil `go` comparte infraestructura con SQL/Rust pero mantiene estado por lenguaje y ejemplo. Nombres de rutas/mensajes y adaptadores aquí son conceptuales; contrastar `practice-sdd.md` y `practice-runtime-deployment.md` y código existente antes de implementarlos.

**Flujo:** desde ficha verificada, `Probar este ejemplo` abre panel y prepara `main.go` y entrada declarada, recupera borrador existente o semilla; no ejecuta automáticamente. Si ya hay cambios, conservar por ID al navegar y ofrecer restaurar semilla. La unidad inicial es todo `main.go`, no selección; botón Ejecutar y atajo existente (si no existe, propuesta Ctrl/⌘+Enter) ejecutan la misma revisión completa. No inventar imports faltantes ni envolturas de fragmentos. Editor editable con CodeMirror cargado bajo demanda. Etiquetar motor y versión, destino, paquete(s) admitidos. No ofrecer sugerencia o control de funciones no soportadas. En fichas de entorno propio conservar código copiable, rutas y comandos; sin botón engañoso.

**Editor → Resultado:** preparación (descargando/verificando/inicializando) con progreso si se puede medir; listo; compilando; ejecutando; éxito; error de compilación; error de runtime/panic; cancelado; timeout; fallo de infraestructura. Mostrar stdout y stderr claramente, código de salida si disponible, diagnóstico real y línea/columna cuando el motor las produzca; mapear `main.go` sin desplazar por envolturas, usar columna de bytes a posición CodeMirror UTF-16 donde proceda. Un error de host, descarga o WASM no se describe como error Go. Conservar fuente y revisión (`revisionId`) asociada a cada resultado; después de editar marcar «resultado de revisión anterior». El lector decide ejecutar/cancelar/reintentar. Mostrar truncamiento, no bloquear UI por miles de líneas. No afirmar código de salida si host no lo entrega.

**Sugerencias:** primera fase sintaxis/reservadas y predeclarados (`func`, `var`, `make`, `append`, `len`, `cap`) con catálogo y versión; snippets simples. Segunda fase, si se acredita parser/import metadata o `go/types` dentro del entorno, símbolos locales, paquetes permitidos, campos/métodos y firmas de stdlib fijada. No prometer gopls/LSP, resolución completa, autoimports o completado semántico de módulos arbitrarios sin motor probado. Probar `fmt.Pr` → `fmt.Println` (solo reemplazar sufijo), `sto` → `stock`, símbolos fuera del ámbito, UTF-8, sugerencia de `clear` según versión. CodeMirror debe respetar selección, cursor, indentación, tabulación, undo y navegación por teclado. La práctica no necesita un dataset separado en primera fase.

**Mensajes y ciclo de vida:** frame/Worker según arquitectura actual; handshake con origen esperado y canal dedicado; validar origen, fuente, schema, sessionId, requestId y revisionId, versión de protocolo, tipos/tamaño y transición de estados. Ejemplo conceptual `prepare`/`ready`, `run`/`output`/`diagnostic`/`done`, `cancel`/`cancelled`, `reset`/`error`. Ignorar respuestas antiguas, duplicadas o de otra sesión, cancelar cuando se cambia contexto según contrato; no usar `postMessage` indiscriminado ni confiar en contenido del programa como comandos de UI. Renderizar salida como texto, no HTML. Una ejecución simultánea por sesión; separar Worker supervisor de ejecutor si es necesario; el temporizador vive fuera del hilo ocupado y puede terminarlo. Tras terminar o fallar reconstruir instancia usando assets verificados y preservar borrador; no reutilizar memoria del código usuario. Cargar motor solo al entrar a práctica Go, no en la raíz ni al abrir ficha. Revisar tamaños y precarga por familia, sin bloquear navegación.

**Pruebas UI:** teclado y foco al abrir/cerrar, volver a ficha, tabulación/escape sin trampas, lector de pantalla para estados, tamaño de fuente, copiar código/salida, ancho 320/375/768 px y escritorio, rotación, scroll independiente, panel durante descarga/error, cancelar loop y volver a ejecutar, red bloqueada después de cargar. Regresión SQL (dataset y sesión), Rust (main.rs, diagnósticos y carga), favoritos/recientes y SSR/build Docusaurus. Probar en navegadores acreditados; en otros mantener pasos locales y explicar incompatibilidad.

## 7. Secuencia de entregas y TDD

Cada punto requiere solicitud/aprobación del usuario antes de implementarse. Las dependencias permiten avanzar con los bloques editoriales aunque el spike falle; B6 y B7 no dependen del motor. Primero escribir una prueba funcional que falle por la ausencia del comportamiento, guardar el fallo, luego implementar lo mínimo y ejecutar la misma prueba sin debilitarla. Los errores de red/toolchain/infraestructura son bloqueos, no pruebas rojas funcionales. No se consideran aprobados los puntos por estar listados aquí.

| Punto | Entregable y alcance | Dependencias | Prueba roja (antes del cambio) | Criterio de cierre / evidencia verde |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol de claves, contrato y ficha de muestra en `specs/go.md`; registro de fuentes/licencia | revisión del SDD y acceso al repositorio | parser no encuentra `go/slices/append`, primera ficha `definicion` o campos/ruta esperados | fixture de parser válida; catálogo sin colisiones; ruta, menú y búsqueda de muestra; aprobar inventario y versión; evidencia de tests y fuentes faltantes |
| 2 | B1: fundamentos, variables, tipos, operadores, flujo, funciones | 1 | faltan grupos o ejemplos; caso `:=` no tiene diagnóstico/corrección; división entera sin resultado | todas las fichas B1 y ejemplos completos; ejecutar casos de referencia con `go1.27.4`, registrar stdout/stderr, códigos de salida y compilación intencional negativa; búsqueda por sintaxis |
| 3 | B2: texto, arrays, slices, mapas, punteros, estructuras | 2 | faltan UTF-8, aliasing, nil o capacidad; fixtures no dan resultados definidos | `Café` → 5 bytes/4 runas; append → `[4 7] 2 3`; comparación copia/alias y nil; variante selector 1.27; routes y lint |
| 4 | B3: métodos, interfaces, errores | 3 | faltan receiver, typed nil, error wrapping o LIFO; falla ejemplo de cada contrato | pruebas receptor valor/puntero, assertion, `errors.Is/As`, defer y panic/recover; ejemplos negativos corregibles y búsqueda diagnóstica |
| 5 | B3: genéricos e iteradores | 4 | no se puede consultar constraint o distinguir métodos 1.27 y versiones previas | instanciación e inferencia; constraint inválido rechazado; alias, iterator, método genérico etiquetados; checks contra versión mínima cuando disponible |
| 6 | B4: módulos, proyectos, testing y herramientas | 4 | no existen fixture modular, test de import cycle o pruebas de tabla | proyecto de §4 con `go test ./...`, `go vet ./...`, `go run ./cmd/inventario` y build; ciclo falla y corrección pasa; fijar dependencias; verificar go.work y entorno propio |
| 7 | B5: concurrencia, canales, tiempo y cancelación | 5, 6 | worker pool no cumple cantidad/terminación; cancelación no se comprueba; falta fixture de race | pruebas finitas de envío/close, cancelación, `select`, `WaitGroup`, mutex, `go test -race` en host compatible; ejemplo race positivo con diagnóstico y corrección; no validar por sleeps |
| 8 | Spike de ejecución navegador (§5), sin publicar acción | 1, 2; puede correr en paralelo con 3–7 | interfaz de prueba no obtiene `5`, `9`, diagnóstico, ni reejecución offline del código editado | evidencias reales de las seis etapas del spike, assets/tamaños/medidas, seguridad y navegador; seleccionar motor y versión o registrar no viable; no sustituir con demo precompilada |
| 9 | Perfil Go y panel integrado: carga diferida, mensajes, ejecución, cancelación, borrador, sugerencias sintácticas | 8 verde viable, 2 | acción no prepara editor, ejecución ignora edición, respuesta vieja pisa nueva o cancelación pierde borrador | E2E de botón/atajo, offline, revisión, error y recuperación; pruebas de origen/protocolo, límites, foco/UI y regresiones SQL/Rust; habilitar solo ejemplos B1 acreditados |
| 10 | Ampliar práctica B2–B3 y sugerencias comprobables | 3–5, 9 | fixtures de colecciones/interfaces/errores/genéricos fallan en motor o aparecen sugerencias incompatibles | ejecutar matriz por ID y versión, contrastar con nativo; habilitar solo familias aprobadas; verificar inserción, scopes y diagnósticos UTF-8 |
| 11 | Ampliar práctica B5: goroutines, canales y cancelación | 7, 9 | caso concurrente se bloquea, pierde IDs o cancelación no recupera | invariantes y cancelación en motor real, pruebas sin orden arbitrario; race detector sigue local; limitar ejemplos y declarar excepciones |
| 12 | B6: E/S, biblioteca estándar aplicada, HTTP, plataformas | 5–7 | faltan fixtures de entrada/archivo/JSON/HTTP o requisitos de CGO | comandos locales reproducibles, JSON/CSV/error, tests con Recorder y loopback, build targets, CGO cuando host compatible; documentación de plataforma y driver; motor no requerido |
| 13 | Práctica B6 seleccionada y, opcionalmente, archivos/argv/múltiples archivos | 9, 12; 6 para proyectos | fixture stdin/argv/FS no funciona o accede a estado anterior; Recorder no retorna cuerpo esperado | adaptador limitado verificado, aislamiento FS, EOF, revisión de entradas, JSON/CSV y HTTP en memoria; solo si se acredita multiarchivo, ejecución de proyecto editable; si no, permanece local |
| 14 | B7: ejercicios integradores y cierre de cobertura | 2–7, 12 (9–11/13 solo si se ofrece práctica) | faltan ejercicios/fixtures, resultados 16 y 25000 o validación 404; rutas/favoritos no coherentes | proyectos completos, tests verdes nativos, práctica solo donde conste evidencia, manifest y catálogo completos; build, tipos, lint, accesibilidad, móvil y regresiones |

### Contrato de evidencia

- **Contenido:** script/prueba del generador verifica encabezados, campos, unicidad de `(grupo,ficha)`, orden de definiciones, IDs estables de ejemplos, código completo/requisitos y resultados. Comparar catálogo generado contra árbol aprobado. Probar enlaces directos y búsqueda por cada familia; prueba de rutas reales con el router y no solo concatenación de strings.
- **Go nativo:** cada fixture positiva se ejecuta en directorio temporal limpio con la toolchain fijada (`GOTOOLCHAIN=local`), dependencias descargadas y verificadas si las necesita, `gofmt` y `go vet` donde corresponda; `go test ./...` para módulos. Capturar exit, stdout/stderr, tiempo límite. Negativas: aislar en archivo/proyecto separado para no romper build general; asertar categoría y fragmento estable del diagnóstico, no ruta temporal. Pruebas con `-race` solo en plataformas admitidas y con CGO/compilador C cuando se requiera; distinguir observación del detector de ausencia demostrada de races. Tests que necesitan versión moderna no se ejecutan con versión antigua como sustituto.
- **Navegador:** comparar los mismos fixtures (salvo los dependientes de entorno) con el motor real y un oracle nativo fijado. Cada registro de ejemplo conserva id, versión mínima, hash de código, motor/versión, navegador, resultado esperado y observado, estado `pendiente`, `verificado` o `solo-local`; una prueba fallida no promociona la acción. Revalidar al cambiar código, toolchain, paquete, host o política de seguridad.
- **Repositorio AllDoc:** usar los scripts reales de pruebas, tipos y build cuando se disponga de `package.json`; no inventar nombres de scripts. Revisar SSR/hidratación, imports dinámicos, worker assets, rutas, UI y regresiones de práctica. Para publicación, verificar MIME/CORS/CSP/manifest en staging real, no únicamente servidor de desarrollo.
- **Registro:** propuesta `verification/go-point-N.md`, siguiendo convenciones existentes: fecha, commit, prerequisitos, comandos, entorno/versions, prueba roja observada, mismo test verde, salidas, capturas UI si aplican, cobertura aprobada, errores/bloqueos y pendientes. No crear estos registros como si ya se hubiera implementado AllDoc.

## 8. Decisiones pendientes y referencias

| Decisión pendiente | Evidencia para resolver | Impacto |
| --- | --- | --- |
| Aprobar alcance de 26 grupos y orden de publicación | contraste del inventario con el proyecto y rastreo restante A2/A3 | 1; adiciones por bloque sin romper claves |
| Confirmar contrato real de parser, rutas e IDs | `guia-apuntes-herramientas.md`, SDD SQL/Rust y repositorio | 1, 9; ajustar representación sin duplicar catálogo |
| Aprobar referencia Go 1.27.4 y política de actualizar parches | release oficial, fixture local con esa versión y matriz de mínimas | todos; no confundir Go 1.23.2 de verificación parcial con objetivo |
| Elegir motor y destino de ejecución | spike 8 completo, incluyendo gc y alternativa solo si hace falta | 9–11, 13; si no cumple, no publicar práctica Go |
| Tamaños de assets, presupuestos y navegadores soportados | medir en hardware representativo, validar límite de Cloudflare | 8–9; no bloquear temario local |
| Adaptador de archivos/argv, sugerencias semánticas, proyectos | pruebas por ejemplo, aislamiento y compatibilidad con editor existente | 10, 13; mantener local si no cumple |
| Dependencia de tercero/driver SQL y alcance CGO | elegir versión, licencia, fixtures, host y CI compatibles | 6, 12 |
| Disponibilidad de documentación previa de AllDoc y fuentes completas A2/A3 | archivos originales, código y rastreo de sitios; sin reemplazar por suposiciones | 1 y refinamientos; pendiente no impide revisión del SDD |

### Evidencia realmente obtenida al redactar este SDD

El 29 de noviembre de 2026, en el entorno de trabajo Linux/amd64 disponible, `go version` devolvió `go version go1.23.2 linux/amd64`. Con `GOTOOLCHAIN=local GOPROXY=off GOSUMDB=off` se ejecutaron dos programas equivalentes a los de §3 (formato compacto):

| Comando | Observado | Interpretación |
| --- | --- | --- |
| `go run main.go` | `[4 7] 2 3`, sin error | Coincide con la salida esperada del ejemplo `append`. |
| `go run invalid.go` | `# command-line-arguments` y `./invalid.go:3:33: no new variables on left side of :=`, salida no cero | Rechazo de compilación esperado. La línea/columna corresponde a la variante compacta ejecutada. |

No se verificó todavía Go 1.27.4, navegador, compilador WASM, integración AllDoc, parser, rutas, build, proyectos locales completos ni umbrales. No se realizaron implementaciones de los puntos 1–14. Los criterios pendientes son pruebas de aceptación futuras, no resultados observados.

### Referencias utilizadas

Enlaces consultados el 29 de noviembre de 2026. Las referencias `[A#]` son materiales de partida y `[R#]` sustentan reglas/complementos o decisiones técnicas. El temario, ejemplos, límites y secuencia son propuestas originales de AllDoc; no constituyen afirmaciones de que el proveedor implemente dichas decisiones.

| ID | Fuente y versión/edición | Decisión o evidencia que respalda |
| --- | --- | --- |
| A1 | `go-pequeno-libro.pdf`, *The Little Go Book / El Pequeño Libro de Go*, Karl Seguin, traducción Raúl Expósito, 54 pp., edición sin número Go explícito. [Repositorio](https://github.com/raulexposito/the-little-go-book), [licencia CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). | Estructura pedagógica y temas de caps. 1–6; modelo histórico pre-módulos, no autoridad para versiones actuales. |
| A2 | `https-go-tour-lat.appspot.com-welcome-1.txt`; [Un tour por Go](https://go-tour-lat.appspot.com/welcome/1), traducción sin versión recuperada. | Referencia adjunta para rastreo; apertura devolvió contenido mínimo, no lecciones completas. Complemento oficial R4. |
| A3 | `https-www.tutorialesprogramacionya.com-goya.txt`; [Go Ya](https://tutorialesprogramacionya.com/goya/index.php?inicio=0), versión no identificada. | Índice parcial (temas 1–15 recuperados por búsqueda); progresión inicial y variantes de control. No se completó el crawl. |
| R1 | [The Go Programming Language Specification](https://go.dev/ref/spec), edición vigente; [Version history](https://go.dev/ref/spec#Language_versions). | Tipos, declaraciones, control, métodos, interfaces, memoria compartida, genéricos, builtins, concurrencia. |
| R2 | [Release history](https://go.dev/doc/devel/release), [Go 1.27](https://go.dev/doc/go1.27), [Go 1.26](https://go.dev/doc/go1.26), [Go 1.24](https://go.dev/doc/go1.24). | Versión y cambios etiquetados; parche 1.27.4 y diferencias de `new`, métodos y alias. |
| R3 | [Go FAQ](https://go.dev/doc/faq), [documentación general](https://go.dev/doc/). | Modelo de lenguaje, tipos, herramientas, runtime. |
| R4 | [Tour oficial — descripción de bloques](https://go.dev/blog/tour), [índice](https://go.dev/tour/list). | Progresión sintaxis/estructuras, métodos/interfaces, genéricos y concurrencia; no sustituye edición traducida completa. |
| R5 | [Go Modules Reference](https://go.dev/ref/mod), [Go Toolchains](https://go.dev/doc/toolchain), [layout](https://go.dev/doc/modules/layout), [workspaces](https://go.dev/doc/tutorial/workspaces). | Módulos, versión, comandos, dependencias y proyectos. |
| R6 | [Tutoriales oficiales](https://go.dev/doc/tutorial/), [crear módulo](https://go.dev/doc/tutorial/create-module), [pruebas](https://go.dev/doc/tutorial/add-a-test), [genéricos](https://go.dev/doc/tutorial/generics), [instalación](https://go.dev/doc/install). | Completar temas no incluidos en libro y criterios de proyectos. |
| R7 | [Biblioteca estándar](https://pkg.go.dev/std); [Effective Go](https://go.dev/doc/effective_go). | Referencia API/idiomas; revisar versión de cada paquete en implementación (no se revisaron exhaustivamente todas las APIs al redactar). |
| R8 | [Go Wiki: WebAssembly](https://go.dev/wiki/WebAssembly), [cmd/compile](https://go.dev/src/cmd/compile/doc.go), [licencia Go](https://go.dev/LICENSE). | Destino JS, glue, compilación y redistribución. |
| R9 | [WASI support in Go](https://go.dev/blog/wasi), Go 1.21 en adelante. | Distinción destino WASI vs JS y host. |
| R10 | [Go Memory Model](https://go.dev/ref/mem), [Race Detector](https://go.dev/doc/articles/race_detector). | Referencias normativas para validar concurrencia, sincronización y race durante implementación. |
| R11 | [ccbrown/wasm-go-playground](https://github.com/ccbrown/wasm-go-playground), README y licencia MIT; commit/tag moderno pendiente de fijar. | Precedente de compilador/enlazador WASM, biblioteca precompilada y filesystem virtual; sin garantía de versión o cobertura moderna. |
| R12 | [Yaegi](https://github.com/traefik/yaegi), [Yaegi v0](https://pkg.go.dev/github.com/traefik/yaegi), [Yaegi v2 experimental](https://pkg.go.dev/github.com/traefik/yaegi/v2), Apache-2.0. | Alternativa intérprete, limitaciones, VM/AOT y advertencia de aislamiento; build navegador y versión exacta pendientes. |
| R13 | [Go Playground](https://go.dev/play/). | Servicio de ejecución remota, no práctica integrada local. |
| R14 | [TinyGo Playground](https://tinygo.org/play/). | Otra implementación y flujo de compilación/ejecución; no prueba de compilación íntegramente local al navegador. |
| R15 | [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [Static Assets](https://developers.cloudflare.com/workers/static-assets/). | Límite por archivo, despliegue estático y necesidad de medir artefactos. |

Documentos internos previstos pero **no disponibles para inspección**: `sql-sdd.md`, `rust-sdd.md`, `verification/rust-point-6.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`. Su contexto se tomó solo de la guía SDD adjunta (`guia-sdd-lenguajes(2).md`), no de su contenido individual. Revisarlos antes de fijar detalles de implementación.
