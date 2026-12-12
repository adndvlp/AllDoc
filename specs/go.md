# Go

## Fundamentos
**Clave** `fundamentos`

### Definición
**Clave** `definicion`
**Definición** Go es un lenguaje compilado y de tipado estático. La función `main` del paquete `main` inicia un programa ejecutable.
**Búsqueda** Go, Golang, lenguaje Go, fundamentos de Go, hola mundo, package main, func main
**Para recordar** El paquete `fmt` permite imprimir texto y valores. `go run main.go` compila y ejecuta el archivo.
**Referencia** https://go.dev/ref/spec#Program_execution

#### Mostrar un mensaje de inventario
**Clave** `mostrar-mensaje`
**Objetivo** Ejecuta un programa con un único punto de entrada y un mensaje en la terminal.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Println("Inventario listo")
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Inventario listo\n","stderr":"","status":0}

### Instalación y `go version`
**Clave** `instalacion`
**Definición** Instala la herramienta `go` para tu sistema y comprueba que la terminal la encuentra con `go version`.
**Búsqueda** go version, instalar go, instalación Go, toolchain, PATH, runtime.Version
**Para recordar** `go version` muestra la versión de la herramienta, el sistema operativo y la arquitectura.
**Nota** El ejemplo imprime la versión usada para compilarlo. La salida de referencia corresponde a Go 1.27.4.
**Ver también** `fundamentos/run-build`
**Referencia** https://go.dev/doc/install

#### Comprobar la versión del compilador
**Clave** `comprobar-version`
**Objetivo** Consulta la versión de la terminal y comprueba la versión usada para construir el programa.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"runtime"
)

func main() {
	fmt.Println(runtime.Version())
}
```

```bash
go version
go run main.go
```

**Resultado esperado** {"stdout":"go1.27.4\n","stderr":"","status":0}

### Estructura de un programa con `main`
**Clave** `programa-main`
**Definición** Un ejecutable declara `package main` y define `func main()` como punto de entrada.
**Búsqueda** estructura programa go, package main, func main, entrada del ejecutable
**Para recordar** La función `main` carece de parámetros y de valores de retorno.
**Ver también** `fundamentos/import`
**Referencia** https://go.dev/ref/spec#Program_execution

#### Iniciar un programa desde main
**Clave** `iniciar-inventario`
**Objetivo** Declara una función auxiliar y llámala desde el punto de entrada.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func mostrarInicio() {
	fmt.Println("Abriendo inventario")
}

func main() {
	mostrarInicio()
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Abriendo inventario\n","stderr":"","status":0}

### Comentarios e identificadores
**Clave** `comentarios-identificadores`
**Definición** `//` inicia un comentario de línea y `/* ... */` delimita un bloque. Un identificador empieza con una letra o un guion bajo y puede incluir cifras después.
**Búsqueda** comentario go, identificador, //, /* */, nombres Go
**Para recordar** Go distingue mayúsculas de minúsculas. Para exportar una función o variable de paquete, empieza su nombre con una letra mayúscula.
**Nota** Los identificadores admiten letras Unicode. El primer `*/` termina el comentario de bloque.
**Referencia** https://go.dev/ref/spec#Comments

#### Explicar qué representa una cantidad
**Clave** `documentar-cantidad`
**Objetivo** Añade un comentario a una variable y usa su identificador al imprimir.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	// Cantidades registradas en el último conteo.
	cajas1 := 4
	fmt.Println(cajas1)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Importaciones
**Clave** `import`
**Definición** `import` permite usar los nombres exportados de otro paquete. Usa el nombre del paquete para calificar sus funciones, como en `fmt.Println`.
**Búsqueda** import Go, importar biblioteca estándar, paquete fmt, fmt.Println
**Para recordar** Go rechaza las importaciones sin uso. Agrupa varios imports entre paréntesis.
**Referencia** https://go.dev/ref/spec#Import_declarations

#### Usar una función de un paquete importado
**Clave** `importar-fmt`
**Objetivo** Importa fmt y muestra el nombre de un producto con Println.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Println("Café")
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café\n","stderr":"","status":0}

### Salida con `fmt.Print`, `Println` y `Printf`
**Clave** `salida-fmt`
**Definición** `Print` escribe valores, `Println` añade espacios entre ellos y un salto final, y `Printf` aplica un formato.
**Búsqueda** fmt print, fmt println, fmt printf, formatear número, %d, %.2f
**Para recordar** Usa `\n` en el formato cuando necesites que `Printf` termine la línea.
**Ver también** `fundamentos/import`
**Referencia** https://go.dev/doc/effective_go#printing

#### Mostrar producto, cantidad y precio
**Clave** `imprimir-existencias`
**Objetivo** Imprime una etiqueta sin salto, termina esa línea y da formato a una segunda línea.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Print("Producto: ")
	fmt.Println("Café", 4)
	fmt.Printf("Precio: %.2f\n", 25.5)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Producto: Café 4\nPrecio: 25.50\n","stderr":"","status":0}

### `go run` y `go build`
**Clave** `run-build`
**Definición** `go run` compila y ejecuta el programa. `go build` permite guardar un ejecutable para iniciarlo por separado.
**Búsqueda** go run, go build, compilar go, ejecutar binario
**Para recordar** Con `go build main.go`, el archivo es `main` en Linux y macOS y `main.exe` en Windows.
**Nota** La salida esperada corresponde a `go run`. La compilación correcta con `go build` no imprime una salida.
**Referencia** https://go.dev/cmd/go/

#### Ejecutar y producir un binario
**Clave** `compilar-inventario`
**Objetivo** Observa la salida del programa y compila el mismo archivo como ejecutable.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Println("Control de existencias")
}
```

```bash
go run main.go
go build main.go
```

**Resultado esperado** {"stdout":"Control de existencias\n","stderr":"","status":0}

### `gofmt` y `go fmt`
**Clave** `formato`
**Definición** `gofmt` aplica el estilo de código de Go. `go fmt` invoca el formateador sobre los archivos o paquetes indicados.
**Búsqueda** gofmt, go fmt, formato Go, indentación, gofmt -l
**Para recordar** `gofmt -l main.go` lista el archivo si su formato necesita cambios. `go fmt main.go` puede escribir los cambios.
**Nota** El archivo de muestra ya tiene el formato de Go. Puedes desalinear una línea para ver el nombre del archivo en la lista.
**Referencia** https://go.dev/cmd/gofmt/

#### Comprobar y ejecutar un archivo formateado
**Clave** `revisar-formato`
**Objetivo** Revisa el formato y ejecuta el programa. Los primeros dos comandos quedan en silencio para este archivo.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Println("Formato listo")
}
```

```bash
gofmt -l main.go
go fmt main.go
go run main.go
```

**Resultado esperado** {"stdout":"Formato listo\n","stderr":"","status":0}

### Errores básicos de compilación
**Clave** `diagnosticos`
**Definición** Los diagnósticos del compilador señalan un archivo y una posición. Una variable local declarada y sin uso impide compilar.
**Búsqueda** error compilación Go, declared and not used, variable sin usar, diagnóstico
**Para recordar** Empieza por el primer diagnóstico. Usa o elimina la variable local que lo provoca.
**Ver también** `variables-constantes/declaracion-corta`
**Referencia** https://go.dev/doc/effective_go#blank_unused

#### Provocar el error de una variable sin uso
**Clave** `declarar-sin-usar`
**Objetivo** Lee la línea del nombre señalado por el compilador.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `diagnostico`

```go
package main

func main() {
	existencias := 4
}
```

```bash
go run main.go
```

**Resultado esperado** {"line":4,"fragment":"declared and not used: existencias"}

#### Corregir el ejemplo usando la variable
**Clave** `usar-variable`
**Objetivo** Imprime la variable local para que el programa compile.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias := 4
	fmt.Println(existencias)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

## Variables y constantes
**Clave** `variables-constantes`

### Definición
**Clave** `definicion`
**Definición** Las variables guardan valores que pueden cambiar. Las constantes asocian un nombre a un valor conocido al compilar.
**Búsqueda** variables y constantes Go, declarar datos, var, const
**Para recordar** Usa una constante para un valor fijo, como el máximo de unidades por caja.
**Ver también** `variables-constantes/var`, `variables-constantes/const`
**Referencia** https://go.dev/ref/spec#Declarations_and_scope

#### Combinar una cantidad variable con una constante
**Clave** `contar-cajas`
**Objetivo** Calcula cuántas unidades hay en dos cajas con seis unidades en cada una.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	const unidadesPorCaja = 6
	var cajas = 2
	fmt.Println(cajas * unidadesPorCaja)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### `var`
**Clave** `var`
**Definición** `var` declara una variable con tipo explícito o inferido de su valor inicial.
**Búsqueda** var, declarar variable go, inferencia, tipo explícito
**Para recordar** `var` se puede usar dentro de una función y en el nivel de paquete.
**Referencia** https://go.dev/ref/spec#Variable_declarations

#### Declarar dos existencias con var
**Clave** `declarar-existencias`
**Objetivo** Compara una declaración con tipo int y otra cuyo tipo se infiere.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var bodega int = 8
	var tienda = 3
	fmt.Println(bodega, tienda)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"8 3\n","stderr":"","status":0}

### Declaración corta `:=`
**Clave** `declaracion-corta`
**Definición** `:=` declara variables locales e infiere sus tipos. Si reutiliza variables del mismo bloque, conserva sus tipos y debe introducir al menos una variable nueva.
**Búsqueda** :=, declaración corta, redeclaración, no new variables on left side of :=, operador morsa, asignar con =
**Para recordar** Si todos los nombres ya existen en ese bloque, usa `=` para cambiar sus valores.
**Ver también** `variables-constantes/asignacion`, `fundamentos/diagnosticos`
**Referencia** https://go.dev/ref/spec#Short_variable_declarations

#### Provocar una declaración sin nombres nuevos
**Clave** `redeclarar`
**Objetivo** Comprueba qué ocurre al usar := dos veces para el mismo nombre del bloque.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `diagnostico`

```go
package main

import "fmt"

func main() {
	existencias := 4
	existencias := 7
	fmt.Println(existencias)
}
```

```bash
go run main.go
```

**Resultado esperado** {"line":7,"fragment":"no new variables on left side of :="}

#### Actualizar una variable existente con igual
**Clave** `asignar`
**Objetivo** Conserva la declaración inicial y usa = para registrar el nuevo valor.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias := 4
	existencias = 7
	fmt.Println(existencias)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

### Asignación y asignación múltiple
**Clave** `asignacion`
**Definición** `=` cambia el valor de una variable existente. La asignación múltiple evalúa los valores del lado derecho antes de escribir los destinos.
**Búsqueda** asignación Go, asignación múltiple, intercambio de variables, =
**Para recordar** `a, b = b, a` intercambia los dos valores usando sus contenidos previos.
**Referencia** https://go.dev/ref/spec#Assignments

#### Intercambiar existencias entre registros
**Clave** `intercambiar-saldos`
**Objetivo** Intercambia los valores de dos variables con una sola asignación.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	bodega, tienda := 8, 3
	bodega, tienda = tienda, bodega
	fmt.Println(bodega, tienda)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"3 8\n","stderr":"","status":0}

### Identificador blanco `_`
**Clave** `identificador-blanco`
**Definición** El identificador blanco recibe un valor que quieres descartar. Puede aparecer en la parte izquierda de una asignación.
**Búsqueda** identificador blanco, _, ignorar valor go, descartar valor
**Para recordar** `_` no crea una variable que se pueda leer. Ignora solo los resultados que puedas omitir deliberadamente.
**Referencia** https://go.dev/ref/spec#Blank_identifier

#### Quedarse con una de dos cantidades
**Clave** `descartar-total`
**Objetivo** Descarta el primer valor y conserva el disponible. El mismo patrón sirve con resultados de funciones.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	_, disponible := 12, 7
	fmt.Println(disponible)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

### Valores cero
**Clave** `valores-cero`
**Definición** Una variable sin inicializador recibe el valor cero de su tipo. Para números es `0`, para `bool` es `false` y para `string` es la cadena vacía.
**Búsqueda** valor cero, zero value, inicialización por defecto, cadena vacía
**Para recordar** El valor cero de un puntero es `nil`. Declara un inicializador explícito si el valor inicial debe ser otro.
**Referencia** https://go.dev/ref/spec#The_zero_value

#### Observar tres valores iniciales
**Clave** `mostrar-valores-cero`
**Objetivo** Declara un contador, un indicador y un nombre sin indicarles valores.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var cantidad int
	var activo bool
	var nombre string
	fmt.Printf("%d %t %q\n", cantidad, activo, nombre)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0 false \"\"\n","stderr":"","status":0}

### Ámbito y shadowing
**Clave** `ambito`
**Definición** El ámbito indica dónde se puede usar un nombre. Una declaración interna puede ocultar un nombre de un bloque exterior.
**Búsqueda** scope, ámbito, shadowing, ocultar variable Go, bloque léxico
**Para recordar** `:=` en un bloque interno puede crear otra variable con el mismo nombre. Tras salir del bloque vuelve a verse el nombre exterior.
**Referencia** https://go.dev/ref/spec#Declarations_and_scope

#### Comparar una cantidad interna y una externa
**Clave** `mostrar-ambitos`
**Objetivo** Declara el mismo nombre en dos bloques y muestra qué valor se ve en cada nivel.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	cantidad := 8
	{
		cantidad := 3
		fmt.Println(cantidad)
	}
	fmt.Println(cantidad)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"3\n8\n","stderr":"","status":0}

### `const`
**Clave** `const`
**Definición** `const` da nombre a un valor que el compilador puede determinar. Puede usar literales y expresiones constantes.
**Búsqueda** const, constante Go, constante sin tipo, valor fijo, expresión constante
**Para recordar** Una constante sin tipo adquiere un tipo cuando el contexto lo exige y el valor cabe en él.
**Referencia** https://go.dev/ref/spec#Constant_declarations

#### Nombrar la capacidad máxima
**Clave** `calcular-capacidad`
**Objetivo** Usa una constante sin tipo como valor inicial de una variable int y de otra int64.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	const maximo = 5 * 6
	var cajas int = maximo
	var unidades int64 = maximo
	fmt.Println(cajas, unidades)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"30 30\n","stderr":"","status":0}

### `iota`
**Clave** `iota`
**Definición** `iota` vale el índice de la declaración dentro de un grupo `const`, contado desde cero.
**Búsqueda** iota, enumeración Go, bloque const, contador de constantes
**Para recordar** Un nuevo bloque `const` reinicia `iota`. Si omites la expresión en una línea, Go reutiliza la anterior.
**Referencia** https://go.dev/ref/spec#Iota

#### Asignar códigos a estados de un pedido
**Clave** `enumerar-estados`
**Objetivo** Numera tres estados con un bloque const y muestra sus códigos.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	const (
		pendiente = iota
		preparado
		enviado
	)
	fmt.Println(pendiente, preparado, enviado)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0 1 2\n","stderr":"","status":0}

## Tipos de datos
**Clave** `tipos`

### Definición
**Clave** `definicion`
**Definición** Un tipo establece qué valores puede almacenar una variable y qué operaciones admite.
**Búsqueda** tipos de datos Go, tipos estáticos, tipo int, tipo string, tipo bool
**Para recordar** El tipo forma parte de la declaración, incluso si Go lo infiere del inicializador.
**Ver también** `tipos/conversion`
**Referencia** https://go.dev/ref/spec#Types

#### Identificar los tipos inferidos
**Clave** `observar-tipos`
**Objetivo** Usa %T para ver los tipos de tres valores de inventario.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	cantidad, producto, disponible := 4, "Café", true
	fmt.Printf("%T %T %T\n", cantidad, producto, disponible)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"int string bool\n","stderr":"","status":0}

### `bool`
**Clave** `bool`
**Definición** `bool` representa `true` o `false`. Una comparación produce un valor de este tipo.
**Búsqueda** bool, booleano go, true false, bandera lógica
**Para recordar** Las condiciones en Go deben ser booleanas.
**Referencia** https://go.dev/ref/spec#Boolean_types

#### Determinar si se puede surtir un pedido
**Clave** `comprobar-existencias`
**Objetivo** Compara las existencias con la cantidad solicitada y muestra el resultado booleano.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias, pedido := 8, 3
	fmt.Println(existencias >= pedido)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true\n","stderr":"","status":0}

### Enteros con y sin signo
**Clave** `enteros`
**Definición** Los tipos `int8` a `int64` representan enteros con signo. Los tipos `uint8` a `uint64` representan enteros sin signo.
**Búsqueda** enteros Go, int, uint, int32, uint16, tamaño de entero
**Para recordar** Usa `int` para índices y conteos ordinarios. Elige un tamaño explícito cuando el rango o el formato de datos importe.
**Nota** El ancho de `int` y `uint` depende de la arquitectura.
**Referencia** https://go.dev/ref/spec#Numeric_types

#### Guardar una diferencia y un identificador
**Clave** `usar-enteros`
**Objetivo** Representa una diferencia que puede ser negativa y un identificador sin signo.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var diferencia int16 = -3
	var identificador uint16 = 250
	fmt.Printf("%d (%T) %d (%T)\n", diferencia, diferencia, identificador, identificador)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"-3 (int16) 250 (uint16)\n","stderr":"","status":0}

### `float32` y `float64`
**Clave** `flotantes`
**Definición** `float32` y `float64` representan números de punto flotante con precisiones distintas. Al declarar `precio := 2.5`, Go le da a `precio` el tipo `float64`.
**Búsqueda** float32, float64, flotante, decimal en Go, punto flotante
**Para recordar** Usa un formato como `%.2f` para controlar cuántos decimales muestras.
**Nota** Para importes que necesitan exactitud decimal, una opción es guardar las unidades menores en un entero.
**Referencia** https://go.dev/ref/spec#Numeric_types

#### Obtener un promedio con punto flotante
**Clave** `calcular-promedio`
**Objetivo** Divide una suma convertida a float64 y muestra el resultado con dos decimales.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	suma, cajas := 7, 2
	promedio := float64(suma) / float64(cajas)
	fmt.Printf("%.2f\n", promedio)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"3.50\n","stderr":"","status":0}

### `complex64` y `complex128`
**Clave** `complejos`
**Definición** Los tipos complejos almacenan una parte real y una imaginaria. `complex64` usa dos valores `float32` y `complex128` usa dos `float64`.
**Búsqueda** complex64, complex128, número complejo, real, imag, complex
**Para recordar** `complex` construye el valor y `real` e `imag` recuperan cada componente.
**Referencia** https://go.dev/ref/spec#Complex_numbers

#### Consultar ambas partes de un número complejo
**Clave** `separar-componentes`
**Objetivo** Construye un valor complejo y muestra sus componentes.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	valor := complex(3.0, 4.0)
	fmt.Println(real(valor), imag(valor))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"3 4\n","stderr":"","status":0}

### `string`, `byte` y `rune`
**Clave** `tipos-texto`
**Definición** `string` guarda una secuencia inmutable de bytes. `byte` es un alias de `uint8` y `rune` es un alias de `int32` que suele representar un punto de código Unicode.
**Búsqueda** string byte rune, Go texto, uint8 int32, cadena inmutable
**Para recordar** Indexar un string devuelve un byte. Un punto de código puede ocupar varios bytes con UTF-8.
**Referencia** https://go.dev/ref/spec#String_types

#### Distinguir un byte de una runa
**Clave** `mostrar-byte-runa`
**Objetivo** En un texto ASCII, imprime el valor del primer byte y el carácter de la runa A.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	texto := "A"
	var inicial rune = 'A'
	fmt.Printf("%d %c\n", texto[0], inicial)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"65 A\n","stderr":"","status":0}

### Conversión explícita
**Clave** `conversion`
**Definición** Escribe `T(x)` para convertir un valor al tipo `T` cuando la especificación lo permite.
**Búsqueda** conversión Go, convertir tipo, int(), float64(), truncar decimal
**Para recordar** Convertir un flotante a entero descarta la parte fraccionaria hacia cero.
**Ver también** `operadores/aritmeticos`
**Referencia** https://go.dev/ref/spec#Conversions

#### Convertir una cantidad fraccionaria a entero
**Clave** `convertir-fraccion`
**Objetivo** Convierte 3.8 a int y conserva el flotante original para comparar ambos valores.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	cantidad := 3.8
	fmt.Println(int(cantidad), cantidad)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"3 3.8\n","stderr":"","status":0}

### Tipos definidos y alias
**Clave** `tipos-definidos-alias`
**Definición** `type Unidades int` declara un tipo distinto con el mismo tipo subyacente. `type Cantidad = int` da otro nombre al mismo tipo.
**Búsqueda** type Go, alias, tipo definido, tipo subyacente
**Para recordar** Un valor de un tipo definido y otro de su tipo original pueden requerir una conversión para combinarse.
**Referencia** https://go.dev/ref/spec#Type_declarations

#### Reconocer el tipo de dos cantidades
**Clave** `comparar-alias-tipo`
**Objetivo** Declara un tipo distinto y un alias y observa qué indica %T en cada caso.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Unidades int
type Cantidad = int

func main() {
	var cajas Unidades = 3
	var tiendas Cantidad = 2
	fmt.Printf("%T %T\n", cajas, tiendas)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"main.Unidades int\n","stderr":"","status":0}

### `nil` y comparabilidad
**Clave** `nil-comparabilidad`
**Definición** `nil` es el valor cero de los punteros, slices, mapas, canales, funciones e interfaces. Un slice admite comparación con `nil`.
**Búsqueda** nil, comparabilidad Go, slice vacío, cero puntero, comparar nil
**Para recordar** Un slice vacío creado con `[]int{}` tiene longitud cero y un valor diferente de `nil`.
**Nota** Dos slices no se comparan entre sí con `==`. Compara sus elementos cuando quieras verificar su contenido.
**Referencia** https://go.dev/ref/spec#Comparison_operators

#### Distinguir un slice nil de uno vacío
**Clave** `distinguir-vacio-nil`
**Objetivo** Comprueba qué valor compara igual a nil y muestra la longitud de cada slice.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var sinCargar []int
	vacio := []int{}
	fmt.Println(sinCargar == nil, vacio == nil, len(sinCargar), len(vacio))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true false 0 0\n","stderr":"","status":0}

## Operadores
**Clave** `operadores`

### Definición
**Clave** `definicion`
**Definición** Un operador combina valores o aplica una operación a uno de ellos. El tipo de los operandos determina qué operadores están permitidos.
**Búsqueda** operadores Go, operaciones go, unario y binario, sintaxis básica
**Para recordar** Un operador como `+` puede sumar números o concatenar cadenas. Los tipos deben ser compatibles.
**Ver también** `operadores/aritmeticos`, `operadores/logicos`
**Referencia** https://go.dev/ref/spec#Operators_and_punctuation

#### Sumar cantidades y unir texto
**Clave** `combinar-valores`
**Objetivo** Usa el mismo símbolo para sumar dos enteros y construir una etiqueta.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	total := 4 + 7
	etiqueta := "Café" + " molido"
	fmt.Println(etiqueta, total)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café molido 11\n","stderr":"","status":0}

### Aritméticos y división entera
**Clave** `aritmeticos`
**Definición** `+`, `-`, `*` y `/` operan con números. Con enteros, `/` trunca el cociente hacia cero y `%` obtiene el resto.
**Búsqueda** división entera, división entera go, división decimal, resto, módulo, %, /, cociente
**Para recordar** Para conservar la parte fraccionaria, convierte los operandos antes de dividir.
**Nota** El resto cumple `a == (a/b)*b + a%b`. Su signo coincide con el del dividendo cuando el resto es distinto de cero.
**Ver también** `tipos/conversion`
**Referencia** https://go.dev/ref/spec#Arithmetic_operators

#### Comparar cociente, resto y división decimal
**Clave** `comparar-division`
**Objetivo** Divide 5 y −5 entre 2 como enteros y convierte los operandos para observar el cociente decimal.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	cantidad, divisor := 5, 2
	fmt.Println(cantidad/divisor, -cantidad/divisor, cantidad%divisor, float64(cantidad)/float64(divisor))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 -2 1 2.5\n","stderr":"","status":0}

### Comparación
**Clave** `comparacion`
**Definición** `==` y `!=` comparan igualdad. `<`, `<=`, `>` y `>=` ordenan los valores de tipos que admiten esas relaciones.
**Búsqueda** comparación Go, ==, !=, <, <=, >, >=, igualdad
**Para recordar** El resultado de una comparación es `bool`. Usa `==` para comparar y `=` para asignar.
**Referencia** https://go.dev/ref/spec#Comparison_operators

#### Comparar un saldo con la cantidad pedida
**Clave** `comparar-saldos`
**Objetivo** Comprueba si el saldo es igual al pedido, si alcanza y si es diferente.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	saldo, pedido := 7, 4
	fmt.Println(saldo == pedido, saldo >= pedido, saldo != pedido)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"false true true\n","stderr":"","status":0}

### Lógicos y cortocircuito
**Clave** `logicos`
**Definición** `&&` exige que ambos operandos sean verdaderos, `||` acepta que alguno lo sea y `!` niega un booleano.
**Búsqueda** lógicos Go, &&, ||, && ||, !, cortocircuito
**Para recordar** `&&` y `||` omiten el segundo operando cuando el primero determina el resultado.
**Referencia** https://go.dev/ref/spec#Logical_operators

#### Evitar dividir por cero con cortocircuito
**Clave** `comprobar-antes-de-dividir`
**Objetivo** Con un divisor cero, las dos expresiones obtienen su resultado sin evaluar la división.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	divisor := 0
	apto := divisor != 0 && 12/divisor > 1
	omitir := divisor == 0 || 12/divisor <= 1
	fmt.Println(apto, omitir, !apto)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"false true true\n","stderr":"","status":0}

### Bit a bit y desplazamientos
**Clave** `bits`
**Definición** `&` conserva los bits comunes, `|` junta bits, `^` alterna los bits indicados y `&^` los borra. `<<` y `>>` desplazan bits.
**Búsqueda** bits Go, bit a bit, máscara, <<, >>, &^, xor
**Para recordar** `1 << n` crea una máscara con un solo bit activo en la posición `n`.
**Referencia** https://go.dev/ref/spec#Arithmetic_operators

#### Cambiar bits de una máscara
**Clave** `modificar-permisos`
**Objetivo** Agrega un bit, quita otro y alterna un tercero. Muestra las máscaras en binario.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	permisos := 0b0110
	lectura := 1 << 1
	fmt.Printf("%04b %04b %04b\n", permisos|1, permisos&^lectura, permisos^0b0100)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0111 0100 0010\n","stderr":"","status":0}

### Asignaciones compuestas e incremento
**Clave** `asignacion-incremento`
**Definición** `+=` y `-=` combinan una operación con la asignación. `x++` y `x--` aumentan o reducen `x` en uno.
**Búsqueda** incremento Go, decremento, +=, -=, ++, --, asignación compuesta
**Para recordar** `++` y `--` son sentencias. Úsalas por separado, fuera de una expresión.
**Referencia** https://go.dev/ref/spec#IncDec_statements

#### Actualizar el contador de existencias
**Clave** `actualizar-contador`
**Objetivo** Suma una entrada de tres unidades, registra dos operaciones individuales y muestra el saldo.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	saldo := 4
	saldo += 3
	saldo++
	saldo--
	fmt.Println(saldo)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

### Precedencia
**Clave** `precedencia`
**Definición** La precedencia determina qué operadores se agrupan primero. La multiplicación se agrupa antes de la suma.
**Búsqueda** precedencia Go, paréntesis, prioridad de operadores, orden de operaciones
**Para recordar** Usa paréntesis para cambiar la agrupación o hacer visible el cálculo que quieres.
**Referencia** https://go.dev/ref/spec#Operator_precedence

#### Comparar dos agrupaciones de un cálculo
**Clave** `comparar-agrupaciones`
**Objetivo** Calcula la suma con la multiplicación primero y luego con la suma entre paréntesis.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Println(2+3*4, (2+3)*4)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"14 20\n","stderr":"","status":0}

## Control de flujo
**Clave** `control-flujo`

### Definición
**Clave** `definicion`
**Definición** El control de flujo elige qué sentencias se ejecutan y cuáles se repiten. Go usa `if`, `switch` y `for` para esas decisiones.
**Búsqueda** control de flujo Go, decidir, condicional, bucle
**Para recordar** Cada bloque agrupa sentencias entre llaves. Una condición se escribe sin paréntesis obligatorios.
**Ver también** `control-flujo/if`, `control-flujo/for-clausulas`
**Referencia** https://go.dev/ref/spec#Statements

#### Mostrar un mensaje según el saldo
**Clave** `elegir-estado`
**Objetivo** Comprueba si el saldo es positivo y ejecuta el bloque correspondiente.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	saldo := 7
	if saldo > 0 {
		fmt.Println("Disponible")
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Disponible\n","stderr":"","status":0}

### `if`, `else if` y `else`
**Clave** `if`
**Definición** `if` ejecuta un bloque cuando su condición es verdadera. `else if` prueba otra condición y `else` cubre el caso restante.
**Búsqueda** if Go, else if, else, condicional Go, alternativa
**Para recordar** Ordena primero las condiciones más específicas cuando varias podrían ser verdaderas.
**Referencia** https://go.dev/ref/spec#If_statements

#### Clasificar el nivel de existencias
**Clave** `clasificar-saldo`
**Objetivo** Distingue entre falta de existencias, un saldo bajo y un saldo suficiente.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	saldo := 3
	if saldo == 0 {
		fmt.Println("Agotado")
	} else if saldo < 5 {
		fmt.Println("Reponer")
	} else {
		fmt.Println("Suficiente")
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Reponer\n","stderr":"","status":0}

### `if` con inicialización
**Clave** `if-inicializacion`
**Definición** Puedes ejecutar una sentencia breve antes de la condición de `if`. Se separa de la condición con punto y coma.
**Búsqueda** if con inicialización, if Go variable local, if init, ámbito del if
**Para recordar** Una variable declarada allí se puede usar en la condición y en las ramas del mismo `if`.
**Referencia** https://go.dev/ref/spec#If_statements

#### Calcular lo que falta al evaluar una condición
**Clave** `calcular-faltante`
**Objetivo** Declara el faltante dentro del if y úsalo solo para resolver esa decisión.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	saldo, pedido := 3, 8
	if faltante := pedido - saldo; faltante > 0 {
		fmt.Println("Faltan", faltante)
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Faltan 5\n","stderr":"","status":0}

### `switch` y `default`
**Clave** `switch`
**Definición** `switch` prueba sus casos en orden y ejecuta la rama que coincide. `default` cubre los valores que quedaron sin coincidencia.
**Búsqueda** switch Go, case, default, seleccionar un caso
**Para recordar** El caso elegido termina al final de su bloque. Usa `break` si quieres salir antes.
**Referencia** https://go.dev/ref/spec#Switch_statements

#### Mostrar el texto de un estado
**Clave** `traducir-estado`
**Objetivo** Asocia un código con su descripción mediante un switch.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	estado := 2
	switch estado {
	case 1:
		fmt.Println("Recibido")
	case 2:
		fmt.Println("Preparado")
	default:
		fmt.Println("Desconocido")
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Preparado\n","stderr":"","status":0}

### `fallthrough`
**Clave** `fallthrough`
**Definición** `fallthrough` continúa con el bloque del siguiente caso de un `switch` de expresiones, aunque su condición no coincida.
**Búsqueda** fallthrough, siguiente case Go, saltar al siguiente caso del switch
**Para recordar** Pon `fallthrough` al final de un caso que tenga otro caso después.
**Referencia** https://go.dev/ref/spec#Expression_switches

#### Mostrar un aviso adicional en el caso urgente
**Clave** `compartir-avisos`
**Objetivo** Pasa al bloque siguiente para mostrar el mismo recordatorio que se aplica al estado normal.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	estado := "urgente"
	switch estado {
	case "urgente":
		fmt.Println("Atender ahora")
		fallthrough
	case "normal":
		fmt.Println("Registrar seguimiento")
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Atender ahora\nRegistrar seguimiento\n","stderr":"","status":0}

### `for` con condición
**Clave** `for-condicion`
**Definición** `for condición { ... }` repite el bloque mientras la condición sea verdadera. Go la evalúa antes de cada vuelta.
**Búsqueda** for condición Go, while en Go, bucle con condición
**Para recordar** Actualiza el valor que controla el bucle para que la condición pueda volverse falsa.
**Referencia** https://go.dev/ref/spec#For_statements

#### Descontar pendientes hasta llegar a cero
**Clave** `descontar-pendientes`
**Objetivo** Usa un contador que disminuye en cada vuelta del bucle.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	pendientes := 3
	for pendientes > 0 {
		fmt.Println(pendientes)
		pendientes--
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"3\n2\n1\n","stderr":"","status":0}

### `for` con tres cláusulas
**Clave** `for-clausulas`
**Definición** `for inicio; condición; avance { ... }` agrupa la inicialización, la condición y el paso que ocurre al terminar cada iteración.
**Búsqueda** for tres cláusulas, for clásico Go, inicialización condición incremento, for i
**Para recordar** Una condición como `i < n` produce `n` iteraciones cuando `i` empieza en cero y avanza de uno en uno.
**Referencia** https://go.dev/ref/spec#For_statements

#### Sumar los identificadores de tres posiciones
**Clave** `sumar-posiciones`
**Objetivo** Acumula los valores del 1 al 3 con un for de tres cláusulas.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	total := 0
	for i := 1; i <= 3; i++ {
		total += i
	}
	fmt.Println(total)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### `for` sin condición
**Clave** `for-infinito`
**Definición** `for { ... }` repite el bloque sin evaluar una condición inicial. Un `break` dentro del bucle permite salir.
**Búsqueda** for sin condición, for infinito Go, bucle sin condición, salir con break
**Para recordar** Si el bucle debe terminar, deja una salida que se pueda alcanzar.
**Referencia** https://go.dev/ref/spec#For_statements

#### Terminar el bucle al llegar a dos registros
**Clave** `parar-tras-dos`
**Objetivo** Usa un contador y break para demostrar una salida controlada.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	registrados := 0
	for {
		registrados++
		if registrados == 2 {
			break
		}
	}
	fmt.Println(registrados)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2\n","stderr":"","status":0}

### `break` y `continue`
**Clave** `break-continue`
**Definición** Dentro de un `for`, `break` termina el bucle y `continue` salta el resto de la vuelta actual.
**Búsqueda** break continue, break, continue, salir de bucle, saltar iteración
**Para recordar** En un `for` con tres cláusulas, `continue` pasa por la cláusula de avance antes de evaluar otra vez la condición.
**Ver también** `control-flujo/for-clausulas`
**Referencia** https://go.dev/ref/spec#Continue_statements

#### Omitir una posición y detener el recorrido
**Clave** `saltar-y-parar`
**Objetivo** Compara el efecto de continue para omitir el 2 con el de break para detenerse en el 4.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	for i := 1; i <= 5; i++ {
		if i == 2 {
			continue
		}
		if i == 4 {
			break
		}
		fmt.Println(i)
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"1\n3\n","stderr":"","status":0}

### Etiquetas y `goto`
**Clave** `etiquetas-goto`
**Definición** Una etiqueta nombra una posición dentro de una función. `goto` transfiere el control a una etiqueta de esa misma función.
**Búsqueda** goto Go, etiqueta Go, salto de control, label
**Para recordar** `goto` no puede saltarse una declaración si la variable queda en el ámbito de la etiqueta de destino.
**Referencia** https://go.dev/ref/spec#Goto_statements

#### Ir al cierre de la operación
**Clave** `saltar-a-cierre`
**Objetivo** Salta a una etiqueta de la misma función cuando no hay unidades.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	saldo := 0
	if saldo == 0 {
		goto cierre
	}
	fmt.Println("Preparar pedido")
cierre:
	fmt.Println("Operación cerrada")
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Operación cerrada\n","stderr":"","status":0}

### `range` sobre entero
**Clave** `range-entero`
**Definición** Desde Go 1.22, `for i := range n` recorre los enteros del cero al anterior a `n`.
**Búsqueda** range sobre entero, range entero Go, Go 1.22, for range n
**Para recordar** Si `n` es cero o negativo, el cuerpo no se ejecuta.
**Referencia** https://go.dev/ref/spec#For_range

#### Enumerar tres posiciones desde cero
**Clave** `enumerar-posiciones`
**Objetivo** Usa un entero como origen del recorrido y observa los tres índices.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	for i := range 3 {
		fmt.Println(i)
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0\n1\n2\n","stderr":"","status":0}

## Funciones
**Clave** `funciones`

### Definición
**Clave** `definicion`
**Definición** Una función reúne sentencias bajo una firma que determina sus parámetros y sus resultados.
**Búsqueda** función Go, funciones Go, firma, argumentos, parámetros
**Para recordar** Los argumentos se pasan al invocar la función. La firma declara los tipos que recibe y devuelve.
**Ver también** `funciones/func`, `funciones/return`
**Referencia** https://go.dev/ref/spec#Function_declarations

#### Calcular unidades con una función
**Clave** `calcular-pedido`
**Objetivo** Encapsula el cálculo de unidades de un pedido en una función.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func unidades(cajas, porCaja int) int {
	return cajas * porCaja
}

func main() {
	fmt.Println(unidades(3, 4))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Declaración y parámetros
**Clave** `func`
**Definición** `func` introduce la declaración de una función. Puedes declarar varios parámetros consecutivos del mismo tipo como `a, b int`.
**Búsqueda** func, declarar función Go, parámetro Go, parámetros del mismo tipo
**Para recordar** La llamada debe entregar argumentos que correspondan a los parámetros de la firma.
**Referencia** https://go.dev/ref/spec#Function_declarations

#### Calcular el saldo con dos parámetros int
**Clave** `calcular-saldo`
**Objetivo** Declara una función que recibe una cantidad inicial y una cantidad vendida.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func saldo(inicial, vendido int) int {
	return inicial - vendido
}

func main() {
	fmt.Println(saldo(12, 5))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

### `return` y múltiples resultados
**Clave** `return`
**Definición** `return` termina la función y entrega los resultados declarados. Una función puede devolver varios valores en una llamada.
**Búsqueda** return Go, múltiples resultados, retornar dos valores
**Para recordar** Recibe varios resultados con una asignación múltiple y respeta su orden.
**Referencia** https://go.dev/ref/spec#Return_statements

#### Devolver cajas completas y unidades sueltas
**Clave** `dividir-en-cajas`
**Objetivo** Descompón una cantidad en dos resultados y asígnalos a dos variables.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func empacar(total, capacidad int) (int, int) {
	return total / capacidad, total % capacidad
}

func main() {
	cajas, sueltas := empacar(14, 6)
	fmt.Println(cajas, sueltas)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 2\n","stderr":"","status":0}

### Resultados nombrados
**Clave** `resultados-nombrados`
**Definición** Los resultados con nombre actúan como variables de la función y empiezan con el valor cero de su tipo.
**Búsqueda** resultados nombrados, named returns, return sin expresión
**Para recordar** Un `return` sin expresiones devuelve los valores actuales de esas variables. En una función larga, un retorno explícito ayuda a leer el flujo.
**Referencia** https://go.dev/ref/spec#Return_statements

#### Nombrar dos resultados en la firma
**Clave** `nombrar-cajas-y-sueltas`
**Objetivo** Asigna ambas variables de resultado y devuélvelas con un return sin expresiones.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func separar(total int) (cajas, sueltas int) {
	cajas = total / 6
	sueltas = total % 6
	return
}

func main() {
	fmt.Println(separar(15))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 3\n","stderr":"","status":0}

### Funciones variádicas
**Clave** `variadicas`
**Definición** Un último parámetro declarado como `...T` admite cero o más argumentos de tipo `T`.
**Búsqueda** variádica Go, ...int, argumentos variables, parámetro variádico
**Para recordar** Dentro de la función, recibes los argumentos juntos como un slice del tipo indicado.
**Referencia** https://go.dev/ref/spec#Passing_arguments_to_..._parameters

#### Sumar un número variable de entregas
**Clave** `sumar-entregas`
**Objetivo** Llama a la misma función sin argumentos y luego con tres cantidades.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func sumar(cantidades ...int) int {
	total := 0
	for _, cantidad := range cantidades {
		total += cantidad
	}
	return total
}

func main() {
	fmt.Println(sumar(), sumar(2, 3, 4))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0 9\n","stderr":"","status":0}

### Funciones anónimas
**Clave** `funciones-anonimas`
**Definición** Un literal de función usa `func` sin nombre. Puedes guardarlo como valor o invocarlo en el mismo lugar.
**Búsqueda** función anónima Go, literal de función, función inmediata, func()
**Para recordar** Los paréntesis después del cuerpo invocan el literal de inmediato.
**Referencia** https://go.dev/ref/spec#Function_literals

#### Invocar un literal de función
**Clave** `calcular-dentro-del-bloque`
**Objetivo** Calcula un valor dentro de una función anónima y úsalo al imprimir.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	bono := func(unidades int) int {
		return unidades * 2
	}(3)
	fmt.Println(bono)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Funciones como valores
**Clave** `funciones-valor`
**Definición** Un valor de tipo función se puede asignar a una variable, pasar como argumento o devolver como resultado.
**Búsqueda** función como valor Go, tipo func, callback, pasar función
**Para recordar** Las firmas deben ser compatibles. Una variable de tipo función se invoca con los argumentos de su firma.
**Referencia** https://go.dev/ref/spec#Function_types

#### Pasar una función de ajuste como argumento
**Clave** `aplicar-regla`
**Objetivo** Envía una función para cambiar la cantidad y deja que aplicar decida cuándo llamarla.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func aplicar(cantidad int, regla func(int) int) int {
	return regla(cantidad)
}

func agregarReserva(cantidad int) int {
	return cantidad + 2
}

func main() {
	fmt.Println(aplicar(7, agregarReserva))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

### Closures
**Clave** `closures`
**Definición** Un literal de función puede conservar acceso a variables del bloque donde se creó, incluso después de que ese bloque termine.
**Búsqueda** closure, cierre, capturar variable Go, función con estado
**Para recordar** La función captura una variable, con sus cambios, en lugar de congelar su valor inicial.
**Referencia** https://go.dev/ref/spec#Function_literals

#### Conservar un contador en un closure
**Clave** `contar-registros`
**Objetivo** Crea una función que actualiza la misma variable local en cada llamada.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func contador() func() int {
	total := 0
	return func() int {
		total++
		return total
	}
}

func main() {
	registrar := contador()
	fmt.Println(registrar())
	fmt.Println(registrar())
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"1\n2\n","stderr":"","status":0}

### Paso por valor
**Clave** `paso-valor`
**Definición** Al llamar una función, Go copia el valor de cada argumento en su parámetro. Reasignar un parámetro escalar deja intacta la variable del llamador.
**Búsqueda** paso por valor Go, copiar argumento, cambiar parámetro
**Para recordar** Las referencias copiadas siguen dando acceso a los datos compartidos. Solo se copia el valor del argumento.
**Referencia** https://go.dev/ref/spec#Calls

#### Comprobar que el entero original se conserva
**Clave** `comparar-copia`
**Objetivo** Ajusta una cantidad en la función y compara su resultado con la variable del llamador.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func ajustar(cantidad int) int {
	cantidad++
	return cantidad
}

func main() {
	existencias := 4
	nuevas := ajustar(existencias)
	fmt.Println(existencias, nuevas)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"4 5\n","stderr":"","status":0}

### Recursión
**Clave** `recursion`
**Definición** Una función recursiva se llama a sí misma con un problema más pequeño hasta alcanzar un caso base.
**Búsqueda** recursión Go, caso base, función recursiva, suma recursiva
**Para recordar** Escribe primero el caso base y comprueba que cada llamada se acerca a él.
**Referencia** https://go.dev/ref/spec#Calls

#### Sumar los enteros hasta cuatro
**Clave** `sumar-hasta`
**Objetivo** Reduce n en cada llamada y devuelve cero cuando n llega al caso base.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func sumarHasta(n int) int {
	if n <= 0 {
		return 0
	}
	return n + sumarHasta(n-1)
}

func main() {
	fmt.Println(sumarHasta(4))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

## Texto y Unicode
**Clave** `texto`

### Definición
**Clave** `definicion`
**Definición** Una cadena de Go es una secuencia inmutable de bytes. Para representar texto, los literales suelen contener UTF-8.
**Búsqueda** texto go, string go, texto y unicode, codificación utf-8
**Para recordar** Distingue bytes, puntos de código y caracteres percibidos cuando cuentes texto.
**Nota** Un string puede contener bytes que no formen UTF-8 válido.
**Ver también** `tipos/tipos-texto`, `texto/utf8-range`
**Referencia** https://go.dev/ref/spec#String_types

#### Leer una etiqueta con acento
**Clave** `mostrar-etiqueta`
**Objetivo** Muestra el texto y lee su primer byte como un número.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	etiqueta := "Café"
	fmt.Println(etiqueta, etiqueta[0])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café 67\n","stderr":"","status":0}

### Literales interpretados y raw
**Clave** `literales`
**Definición** Las comillas dobles permiten secuencias de escape. En un literal raw, delimitado por acentos graves, una barra invertida es un byte ordinario.
**Búsqueda** literales string go, string literal, raw string, comillas dobles, escapes, \
**Para recordar** Usa un literal raw para conservar las barras invertidas de un texto.
**Nota** Un literal raw admite saltos de línea y no puede contener su propio delimitador.
**Referencia** https://go.dev/ref/spec#String_literals

#### Comparar un salto con una barra literal
**Clave** `comparar-escapes`
**Objetivo** Muestra dos cadenas con formato entrecomillado para distinguir sus bytes.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fmt.Printf("%q %q\n", "fila\n2", `fila\n2`)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"\"fila\\n2\" \"fila\\\\n2\"\n","stderr":"","status":0}

### Índices, longitud y slicing
**Clave** `indices-longitud`
**Definición** `s[i]` devuelve un byte, `len(s)` cuenta bytes y `s[i:j]` toma el intervalo desde `i` hasta antes de `j`.
**Búsqueda** índice string go, len string, slicing string, subcadena por bytes
**Para recordar** Usa límites en fronteras de UTF-8 si quieres mantener completo un punto de código.
**Nota** Cortar en medio de una secuencia multibyte puede producir texto UTF-8 inválido.
**Ver también** `texto/utf8-range`
**Referencia** https://go.dev/ref/spec#Slice_expressions

#### Recortar una etiqueta por bytes
**Clave** `extraer-sufijo`
**Objetivo** Extrae las tres letras ASCII y después la letra que ocupa dos bytes.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	etiqueta := "Café"
	fmt.Println(len(etiqueta), etiqueta[3], etiqueta[:3], etiqueta[3:])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"5 195 Caf é\n","stderr":"","status":0}

### UTF-8 y range sobre string
**Clave** `utf8-range`
**Definición** En una cadena, `range` decodifica UTF-8. Entrega el índice en bytes y el punto de código como `rune`.
**Búsqueda** utf-8 range Go, range sobre string, Café, bytes y runas, índice UTF-8, contar runas
**Para recordar** En `Café`, la `é` empieza en el byte 3 y ocupa dos bytes.
**Nota** Una codificación inválida en la cadena produce la runa de reemplazo y avanza un byte. Una runa puede ser solo parte de un carácter percibido.
**Ver también** `texto/indices-longitud`, `texto/unicode`
**Referencia** https://go.dev/ref/spec#For_range

#### Contar bytes y recorrer runas de Café
**Clave** `contar-cafe`
**Objetivo** Compara la longitud en bytes con el conteo de runas y muestra cada índice.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"strings"
	"unicode/utf8"
)

func main() {
	etiqueta := "Café"
	fmt.Printf("%d bytes, %d runas\n", len(etiqueta), utf8.RuneCountInString(etiqueta))
	posiciones := make([]string, 0)
	for indice, runa := range etiqueta {
		posiciones = append(posiciones, fmt.Sprintf("%d:%c", indice, runa))
	}
	fmt.Println(strings.Join(posiciones, " "))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"5 bytes, 4 runas\n0:C 1:a 2:f 3:é\n","stderr":"","status":0}

### Conversión a []byte y []rune
**Clave** `bytes-runas`
**Definición** `[]byte(s)` obtiene los bytes de una cadena. `[]rune(s)` decodifica sus puntos de código.
**Búsqueda** []byte string, []rune string, convertir string a bytes, convertir a runas
**Para recordar** Modificar un elemento del slice deja intacta la cadena original.
**Nota** Al convertir las runas de vuelta a `string`, Go codifica sus puntos de código en UTF-8.
**Ver también** `texto/utf8-range`
**Referencia** https://go.dev/ref/spec#Conversions_to_and_from_a_string_type

#### Cambiar una letra en una copia
**Clave** `editar-primera-runa`
**Objetivo** Convierte la etiqueta a bytes y a runas, y reconstruye texto tras editar la primera runa.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	etiqueta := "Café"
	bytes := []byte(etiqueta)
	runas := []rune(etiqueta)
	runas[0] = 'c'
	fmt.Println(etiqueta, string(runas), len(bytes), len(runas))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café café 5 4\n","stderr":"","status":0}

### Paquete strings
**Clave** `strings`
**Definición** `strings` agrupa operaciones para buscar, limpiar, dividir y unir cadenas.
**Búsqueda** paquete strings go, strings.TrimSpace, strings.Split, strings.Join, strings.Contains
**Para recordar** Recoge el resultado de la transformación para seguir trabajando con él.
**Nota** `Split` usa el separador exacto. `Fields` separa por secuencias de espacios Unicode.
**Ver también** `texto/builder`
**Referencia** https://go.dev/pkg/strings/

#### Limpiar y unir categorías
**Clave** `limpiar-categorias`
**Objetivo** Separa una lista por comas y recorta los espacios de cada campo.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	categorias := strings.Split(" bebidas , alimentos ", ",")
	for i, categoria := range categorias {
		categorias[i] = strings.TrimSpace(categoria)
	}
	fmt.Println(strings.Join(categorias, " | "))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"bebidas | alimentos\n","stderr":"","status":0}

### Paquete strconv
**Clave** `strconv`
**Definición** `strconv` convierte entre cadenas y valores como enteros, booleanos y números de punto flotante.
**Búsqueda** strconv go, strconv.Atoi, strconv.Itoa, ParseInt, FormatInt
**Para recordar** Al leer un valor, comprueba el error antes de usar el resultado.
**Nota** `Atoi` espera un entero decimal representable como `int`.
**Referencia** https://go.dev/pkg/strconv/

#### Validar un conteo escrito como texto
**Clave** `validar-existencia`
**Objetivo** Convierte un dato válido, reconvierte el total a texto y verifica un dato inválido.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	for _, entrada := range []string{"12", "siete"} {
		cantidad, err := strconv.Atoi(entrada)
		if err != nil {
			fmt.Println("Dato inválido:", entrada)
			continue
		}
		fmt.Println(strconv.Itoa(cantidad + 5))
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"17\nDato inválido: siete\n","stderr":"","status":0}

### Paquetes unicode y unicode/utf8
**Clave** `unicode`
**Definición** `unicode` clasifica puntos de código y ofrece transformaciones simples de mayúsculas. `unicode/utf8` valida y decodifica secuencias UTF-8.
**Búsqueda** unicode Go, unicode.IsLetter, unicode.ToUpper, utf8.ValidString, RuneCountInString
**Para recordar** Valida UTF-8 antes de tratar bytes externos como texto.
**Nota** La clasificación de una runa y la validez de una secuencia de bytes son comprobaciones distintas.
**Ver también** `texto/utf8-range`
**Referencia** https://go.dev/pkg/unicode/

#### Clasificar una letra y validar sus bytes
**Clave** `validar-etiqueta`
**Objetivo** Prueba una letra con acento y una secuencia que contiene un byte inválido.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"unicode"
	"unicode/utf8"
)

func main() {
	fmt.Printf("%t %c %t %t\n", unicode.IsLetter('é'), unicode.ToUpper('é'), utf8.ValidString("Café"), utf8.ValidString("\xff"))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true É true false\n","stderr":"","status":0}

### strings.Builder
**Clave** `builder`
**Definición** `strings.Builder` acumula texto con métodos como `WriteString` y `WriteRune`. `String` entrega la cadena construida.
**Búsqueda** strings.Builder, WriteString, WriteRune, construir texto en Go
**Para recordar** Usa su valor cero directamente y evita copiar un Builder que ya recibió contenido.
**Ver también** `texto/strings`
**Referencia** https://go.dev/pkg/strings/#Builder

#### Construir una etiqueta de inventario
**Clave** `armar-resumen`
**Objetivo** Combina el nombre, un separador y un valor formateado.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	var texto strings.Builder
	texto.WriteString("Café")
	texto.WriteRune(' ')
	texto.WriteRune('·')
	fmt.Fprintf(&texto, " %d unidades", 4)
	fmt.Println(texto.String())
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café · 4 unidades\n","stderr":"","status":0}

## Arrays
**Clave** `arrays`

### Definición
**Clave** `definicion`
**Definición** Un array agrupa un número fijo de elementos del mismo tipo. La longitud forma parte del tipo.
**Búsqueda** array go, arreglo go, longitud fija, [N]T
**Para recordar** `[2]int` y `[3]int` son tipos distintos.
**Ver también** `slices/definicion`
**Referencia** https://go.dev/ref/spec#Array_types

#### Guardar cantidades de dos turnos
**Clave** `guardar-turnos`
**Objetivo** Declara un array de dos enteros y consulta su tipo y contenido.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	turnos := [2]int{4, 7}
	fmt.Printf("%T %v\n", turnos, turnos)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[2]int [4 7]\n","stderr":"","status":0}

### Declaración [N]T y [...]T
**Clave** `declaracion`
**Definición** Un literal `[N]T{...}` fija la longitud. En `[...]T{...}`, el compilador la deduce del mayor índice inicializado.
**Búsqueda** [...]T, [N]T, [...]int, declarar array go, literal de array
**Para recordar** Los elementos que no inicialices reciben el valor cero del tipo.
**Ver también** `arrays/indices`
**Referencia** https://go.dev/ref/spec#Composite_literals

#### Declarar longitudes fijas e inferidas
**Clave** `declarar-tamanos`
**Objetivo** Combina un literal de tamaño explícito con uno que fija la última posición mediante un índice.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	fijo := [3]int{4}
	inferido := [...]int{2: 7}
	fmt.Println(fijo, inferido, len(inferido))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[4 0 0] [0 0 7] 3\n","stderr":"","status":0}

### Índice y len
**Clave** `indices`
**Definición** Los índices de un array van de cero hasta `len(a)-1`. La expresión `a[i]` accede al elemento de esa posición.
**Búsqueda** índice array go, len array, primer acceso array, límites array
**Para recordar** Comprueba `0 <= i && i < len(a)` antes de acceder con un índice recibido.
**Nota** Un índice constante fuera de los límites se rechaza al compilar. Un índice variable fuera de rango provoca un panic al evaluarse.
**Referencia** https://go.dev/ref/spec#Index_expressions

#### Leer la última casilla
**Clave** `leer-ultima`
**Objetivo** Usa `len` para obtener el índice del último elemento y modificarlo.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	apartados := [3]int{4, 7, 9}
	ultimo := len(apartados) - 1
	anterior := apartados[ultimo]
	apartados[ultimo] = 5
	fmt.Println(ultimo, anterior, apartados)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 9 [4 7 5]\n","stderr":"","status":0}

### range sobre array
**Clave** `range`
**Definición** `range` recorre un array por índices crecientes. Con dos variables entrega también el valor de cada elemento.
**Búsqueda** range sobre array Go, iterar array go, for range array
**Para recordar** Para modificar elementos, recorre índices y asigna mediante `a[i]`.
**Nota** La variable del valor recibe una copia del elemento.
**Ver también** `arrays/indices`
**Referencia** https://go.dev/ref/spec#For_range

#### Sumar los conteos de cada casilla
**Clave** `sumar-casillas`
**Objetivo** Enumera índice y cantidad, y acumula la suma.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	casillas := [3]int{4, 7, 9}
	total := 0
	for indice, cantidad := range casillas {
		fmt.Printf("%d=%d ", indice, cantidad)
		total += cantidad
	}
	fmt.Printf("total=%d\n", total)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0=4 1=7 2=9 total=20\n","stderr":"","status":0}

### Arrays multidimensionales
**Clave** `multidimensionales`
**Definición** `[2][3]int` declara un array de dos elementos, cada uno de tipo `[3]int`. Encadena índices para seleccionar una casilla.
**Búsqueda** array multidimensional Go, matriz fija Go, array de arrays, [2][3]int
**Para recordar** Cada dimensión tiene longitud fija y se puede consultar con `len`.
**Ver también** `arrays/indices`
**Referencia** https://go.dev/ref/spec#Array_types

#### Consultar una casilla por fila y columna
**Clave** `leer-estante`
**Objetivo** Usa dos índices y muestra el número de filas y columnas.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	estantes := [2][3]int{{4, 7, 9}, {2, 5, 7}}
	fmt.Println(len(estantes), len(estantes[0]), estantes[1][2])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 3 7\n","stderr":"","status":0}

### Copia y comparabilidad
**Clave** `copia-comparacion`
**Definición** Asignar un array copia sus elementos. Dos arrays del mismo tipo se comparan con `==` si el tipo de sus elementos es comparable.
**Búsqueda** copia de array go, comparar arrays go, asignar array Go
**Para recordar** Si un elemento contiene una referencia, copiar su valor puede conservar acceso a datos compartidos.
**Ver también** `slices/aliasing`, `mapas/claves`
**Referencia** https://go.dev/ref/spec#Comparison_operators

#### Comparar un array antes y después de cambiar la copia
**Clave** `copiar-antes-de-ajustar`
**Objetivo** Comprueba la igualdad, modifica solo un elemento de la copia y vuelve a comparar.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	actual := [2]int{4, 7}
	ajuste := actual
	iguales := actual == ajuste
	ajuste[0] = 9
	fmt.Println(iguales, actual == ajuste, actual, ajuste)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true false [4 7] [9 7]\n","stderr":"","status":0}

## Slices
**Clave** `slices`

### Definición
**Clave** `definicion`
**Definición** Un slice describe un tramo de un array. `len` cuenta los elementos visibles y `cap` indica cuántos caben desde el primer elemento del tramo hasta el final del array subyacente, salvo que el slicing haya reducido ese límite.
**Búsqueda** slice, slices go, tramo de un array, array subyacente, []T, longitud, capacidad, len, cap
**Para recordar** Dos slices del mismo array pueden compartir elementos. Escribir en uno puede cambiar lo que se lee a través del otro.
**Ver también** `slices/append`
**Referencia** https://go.dev/ref/spec#Slice_types

#### Consultar las últimas dos existencias
**Clave** `consultar-existencias`
**Objetivo** Crea un slice que empieza en el índice 1 y muestra sus elementos, longitud y capacidad.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias := [3]int{4, 7, 9}
	tramo := existencias[1:]
	fmt.Println(tramo, len(tramo), cap(tramo))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[7 9] 2 2\n","stderr":"","status":0}

### Literales y slice nil
**Clave** `literales-nil`
**Definición** Un slice sin inicializar tiene valor `nil`. El literal `[]T{}` crea un slice vacío cuyo valor es distinto de `nil`.
**Búsqueda** slice nil, slice vacío, literal slice go, []int{}, nil vs slice vacío
**Para recordar** Ambos admiten `len`, `range` y `append`. Su longitud inicial es cero.
**Ver también** `slices/make-len-cap`, `tipos/nil-comparabilidad`
**Referencia** https://go.dev/ref/spec#Slice_types

#### Distinguir un slice nil de un slice vacío
**Clave** `comparar-dos-vacios`
**Objetivo** Compara cada slice con nil y consulta su longitud.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var pendiente []int
	atendido := []int{}
	fmt.Println(pendiente == nil, atendido == nil, len(pendiente), len(atendido))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true false 0 0\n","stderr":"","status":0}

### make, len y cap
**Clave** `make-len-cap`
**Definición** `make([]T, longitud, capacidad)` crea un slice con elementos inicializados al valor cero y reserva el espacio indicado.
**Búsqueda** capacidad slice Go, make slice, len cap go, reservar slice, longitud y capacidad
**Para recordar** La longitud determina qué índices son accesibles. Reserva capacidad con longitud cero si vas a llenar el slice mediante `append`.
**Nota** Con dos argumentos, la capacidad inicial de `make([]T, longitud)` coincide con la longitud.
**Ver también** `slices/append`, `slices/slicing`
**Referencia** https://go.dev/ref/spec#Making_slices_maps_and_channels

#### Reservar espacio y ocupar solo una posición
**Clave** `reservar-existencias`
**Objetivo** Crea un slice con longitud uno y capacidad cuatro, y escribe en su primer elemento.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias := make([]int, 1, 4)
	existencias[0] = 7
	fmt.Println(existencias, len(existencias), cap(existencias))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[7] 1 4\n","stderr":"","status":0}

### Slicing y expresión de tres índices
**Clave** `slicing`
**Definición** `s[bajo:alto]` describe un tramo. Con `s[bajo:alto:maximo]`, la longitud es `alto-bajo` y la capacidad queda limitada a `maximo-bajo`.
**Búsqueda** slicing go, rebanar slice, slice de tres índices, full slice expression, limitar capacidad
**Para recordar** Cortar un slice comparte su array subyacente. Acotar la capacidad puede forzar otro array en un `append` posterior.
**Nota** El tercer índice se admite en slices y arrays. En strings se usa la forma de dos índices.
**Ver también** `slices/aliasing`, `slices/append`
**Referencia** https://go.dev/ref/spec#Full_slice_expressions

#### Limitar una vista antes de añadir
**Clave** `limitar-crecimiento`
**Objetivo** Recorta la capacidad a dos para que añadir un tercer elemento deje intacto el tramo siguiente del original.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	original := []int{4, 7, 9, 12}
	tramo := original[:2:2]
	fmt.Println(len(tramo), cap(tramo))
	tramo = append(tramo, 5)
	fmt.Println(original, tramo)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 2\n[4 7 9 12] [4 7 5]\n","stderr":"","status":0}

### `append`
**Clave** `append`
**Definición** `append` agrega elementos al final de un slice y devuelve el slice con la longitud actualizada.
**Búsqueda** append, append go, agregar elementos al final, añadir a un slice, crecer un slice, insertar al final
**Para recordar** Guarda el slice devuelto por `append` para usar su nueva longitud.
**Nota** Si queda capacidad suficiente, `append` usa el mismo array subyacente. Si hace falta más espacio, crea otro array. El tamaño de esa nueva capacidad puede variar.
**Ver también** `slices/definicion`
**Referencia** https://go.dev/ref/spec#Appending_and_copying_slices

#### Añadir dos cantidades a un slice vacío
**Clave** `agregar-elementos`
**Objetivo** Reserva tres posiciones y registra dos cantidades de existencias. Observa qué cambia en la longitud y la capacidad.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias := make([]int, 0, 3)
	existencias = append(existencias, 4, 7)
	fmt.Println(existencias, len(existencias), cap(existencias))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[4 7] 2 3\n","stderr":"","status":0}

### copy
**Clave** `copy`
**Definición** `copy(destino, origen)` copia tantos elementos como permite el slice más corto y devuelve la cantidad copiada. Los dos slices pueden solaparse.
**Búsqueda** copy go, copiar slice go, copia de slice, slices solapados
**Para recordar** Da longitud al destino antes de llamar a `copy`. La capacidad por sí sola no deja posiciones accesibles.
**Ver también** `slices/make-len-cap`, `slices/aliasing`
**Referencia** https://go.dev/ref/spec#Appending_and_copying_slices

#### Copiar los primeros dos conteos
**Clave** `copiar-prefijo`
**Objetivo** Crea un destino de longitud dos y copia desde una fuente de tres elementos.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	origen := []int{4, 7, 9}
	destino := make([]int, 2)
	cantidad := copy(destino, origen)
	fmt.Println(cantidad, destino)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 [4 7]\n","stderr":"","status":0}

### clear
**Clave** `clear`
**Definición** `clear(s)` asigna el valor cero a cada elemento dentro de la longitud del slice.
**Búsqueda** clear slice go, poner slice a cero, limpiar slice go, borrar elementos
**Para recordar** `clear` conserva longitud y capacidad. Los slices que compartan los elementos limpiados ven el cambio.
**Ver también** `slices/aliasing`, `mapas/delete-clear`
**Referencia** https://go.dev/ref/spec#Clear

#### Limpiar dos posiciones a través de una vista
**Clave** `limpiar-vista`
**Objetivo** Aplica clear a las dos primeras posiciones y consulta el array compartido desde el slice original.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	original := []int{4, 7, 9}
	vista := original[:2]
	clear(vista)
	fmt.Println(original, len(vista), cap(vista))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[0 0 9] 2 3\n","stderr":"","status":0}

### Array subyacente compartido
**Clave** `aliasing`
**Definición** Al copiar un slice o crear una vista, varios slices pueden referirse a los mismos elementos del array subyacente.
**Búsqueda** aliasing slice go, array subyacente compartido, vista y copia, copiar sin alias
**Para recordar** Crea un nuevo destino y usa `copy` cuando necesites editar los elementos de un slice de forma independiente.
**Nota** La copia separa el almacenamiento del slice. Si sus elementos son referencias, los datos referenciados todavía pueden compartirse.
**Ver también** `slices/copy`, `arrays/copia-comparacion`
**Referencia** https://go.dev/ref/spec#Slice_types

#### Comparar una vista y una copia
**Clave** `comparar-vista-y-copia`
**Objetivo** Copia los valores de la vista, cambia la vista y observa qué almacenamientos se modifican.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	original := []int{4, 7, 5}
	vista := original[:2]
	independiente := make([]int, len(vista))
	copy(independiente, vista)
	vista[0] = 9
	fmt.Println(original, vista, independiente)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[9 7 5] [9 7] [4 7]\n","stderr":"","status":0}

### Inserción y eliminación
**Clave** `insercion-eliminacion`
**Definición** `slices.Insert` agrega elementos en una posición. `slices.Delete` quita el tramo desde `i` hasta antes de `j`.
**Búsqueda** insertar en slice go, eliminar en slice go, slices.Insert, slices.Delete
**Para recordar** Conserva el slice devuelto por ambas funciones. Pueden desplazar elementos en el array subyacente.
**Nota** Si otro slice comparte esos elementos, puede observar el desplazamiento.
**Ver también** `slices/aliasing`
**Referencia** https://go.dev/pkg/slices/#Delete

#### Insertar un conteo y quitar el anterior
**Clave** `mover-turno`
**Objetivo** Inserta un 2 antes del 7 y elimina después el 7.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	conteos := []int{4, 7, 9}
	conteos = slices.Insert(conteos, 1, 2)
	conteos = slices.Delete(conteos, 2, 3)
	fmt.Println(conteos)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[4 2 9]\n","stderr":"","status":0}

### Paquete slices
**Clave** `paquete-slices`
**Definición** `slices` ofrece operaciones como `Clone`, `Sort`, `Equal` y `Contains` sobre slices.
**Búsqueda** paquete slices Go, slices.Clone, slices.Sort, slices.Equal, slices.Contains
**Para recordar** `Sort` modifica su argumento. Usa `Clone` antes si necesitas conservar el orden del original.
**Nota** `Clone` copia elementos. Una referencia guardada dentro de un elemento conserva su propia semántica de copia.
**Ver también** `slices/aliasing`, `mapas/range-orden`
**Referencia** https://go.dev/pkg/slices/

#### Ordenar una copia del inventario
**Clave** `ordenar-copia`
**Objetivo** Muestra la lista original, la lista ordenada y el resultado de buscar un valor.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	inventario := []int{9, 4, 7}
	ordenado := slices.Clone(inventario)
	slices.Sort(ordenado)
	fmt.Println(inventario, ordenado, slices.Contains(ordenado, 7))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"[9 4 7] [4 7 9] true\n","stderr":"","status":0}

## Mapas
**Clave** `mapas`

### Definición
**Clave** `definicion`
**Definición** Un mapa `map[K]V` asocia claves únicas de tipo `K` con valores de tipo `V`.
**Búsqueda** mapas go, diccionario go, map[K]V, clave valor
**Para recordar** Consulta con una clave. Go no garantiza el orden de recorrido de un mapa.
**Ver también** `mapas/range-orden`, `mapas/comma-ok`
**Referencia** https://go.dev/ref/spec#Map_types

#### Consultar conteos por categoría
**Clave** `consultar-categoria`
**Objetivo** Declara dos claves y consulta un único valor de forma determinista.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	conteos := map[string]int{"bebidas": 4, "alimentos": 7}
	fmt.Println(len(conteos), conteos["alimentos"])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"2 7\n","stderr":"","status":0}

### Literales y make
**Clave** `creacion`
**Definición** Un literal `map[K]V{...}` crea un mapa con los pares dados. `make(map[K]V)` prepara un mapa vacío que admite escrituras.
**Búsqueda** crear mapa go, inicializar map, map literal Go, make mapa
**Para recordar** La capacidad opcional de `make` para un mapa sirve como estimación inicial.
**Nota** Un mapa puede crecer más allá de esa estimación y `cap` no se aplica a mapas.
**Ver también** `mapas/mapa-nil`, `mapas/lectura-escritura`
**Referencia** https://go.dev/ref/spec#Making_slices_maps_and_channels

#### Crear un mapa vacío y otro con un par
**Clave** `crear-dos-mapas`
**Objetivo** Consulta un valor inicial y registra el primer valor en el mapa vacío.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	base := map[string]int{"bebidas": 4}
	ingreso := make(map[string]int, 2)
	ingreso["bebidas"] = 7
	fmt.Println(base["bebidas"], ingreso["bebidas"])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"4 7\n","stderr":"","status":0}

### Lectura y escritura
**Clave** `lectura-escritura`
**Definición** `m[clave]` lee un valor y `m[clave] = valor` inserta o actualiza la entrada. Una clave ausente se lee como el valor cero.
**Búsqueda** leer mapa go, escribir mapa go, actualizar clave go, acceso map
**Para recordar** Si el valor cero es válido, usa la lectura con dos resultados para detectar ausencias.
**Ver también** `mapas/comma-ok`, `mapas/mapa-nil`
**Referencia** https://go.dev/ref/spec#Index_expressions

#### Incrementar existencias y registrar una categoría
**Clave** `recepcionar-stock`
**Objetivo** Suma unidades a una clave existente y usa el valor cero inicial de una clave nueva.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	almacén := map[string]int{"bebidas": 4}
	almacén["bebidas"] += 3
	almacén["alimentos"] += 2
	fmt.Println(almacén["bebidas"], almacén["alimentos"])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7 2\n","stderr":"","status":0}

### Comprobación comma-ok
**Clave** `comma-ok`
**Definición** `valor, existe := m[clave]` entrega el valor asociado y un booleano que indica si la clave está presente.
**Búsqueda** comma-ok, coma ok, clave existe go, dos valores mapa, value ok
**Para recordar** Distingue una categoría con cero existencias de una categoría que aún no fue registrada.
**Ver también** `mapas/lectura-escritura`
**Referencia** https://go.dev/ref/spec#Index_expressions

#### Distinguir cero de una clave ausente
**Clave** `detectar-presencia`
**Objetivo** Consulta primero una categoría registrada con cero y después una clave inexistente.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	stock := map[string]int{"alimentos": 0}
	for _, categoria := range []string{"alimentos", "bebidas"} {
		cantidad, existe := stock[categoria]
		fmt.Println(cantidad, existe)
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0 true\n0 false\n","stderr":"","status":0}

### delete y clear
**Clave** `delete-clear`
**Definición** `delete(m, clave)` quita una entrada. `clear(m)` quita todas las entradas del mapa.
**Búsqueda** delete mapa go, clear mapa go, borrar clave go, vaciar map
**Para recordar** Borrar una clave ausente es válido. Ambas operaciones también admiten un mapa nil.
**Ver también** `mapas/comma-ok`, `slices/clear`
**Referencia** https://go.dev/ref/spec#Deletion_of_map_elements

#### Eliminar una entrada y vaciar el resto
**Clave** `borrar-registros`
**Objetivo** Comprueba la presencia después de borrar una clave y la longitud después de clear.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	stock := map[string]int{"bebidas": 4, "alimentos": 7}
	delete(stock, "bebidas")
	_, existe := stock["bebidas"]
	fmt.Println(existe, len(stock))
	clear(stock)
	fmt.Println(len(stock))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"false 1\n0\n","stderr":"","status":0}

### Mapa nil
**Clave** `mapa-nil`
**Definición** Un mapa sin inicializar vale `nil`. Su longitud es cero y sus lecturas devuelven el valor cero del tipo.
**Búsqueda** mapa nil go, nil map, mapa cero, assignment to entry in nil map
**Para recordar** Inicializa el mapa con `make` o un literal antes de escribir. Una asignación a un mapa nil provoca un panic.
**Ver también** `mapas/creacion`, `mapas/comma-ok`
**Referencia** https://go.dev/ref/spec#Map_types

#### Leer un mapa nil y crearlo antes de escribir
**Clave** `preparar-antes-de-escribir`
**Objetivo** Comprueba una lectura ausente y luego inicializa el mapa para registrar existencias.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var stock map[string]int
	cantidad, existe := stock["bebidas"]
	fmt.Println(stock == nil, len(stock), cantidad, existe)
	stock = make(map[string]int)
	stock["bebidas"] = 4
	fmt.Println(stock == nil, stock["bebidas"])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true 0 0 false\nfalse 4\n","stderr":"","status":0}

### Claves comparables
**Clave** `claves`
**Definición** El tipo de las claves debe admitir `==` y `!=`. Son opciones comunes los enteros, las cadenas y los arrays o estructuras cuyos componentes sean comparables.
**Búsqueda** clave comparable mapa, tipo clave Go, array como clave, struct como clave, invalid map key type
**Para recordar** Usa un array o una estructura de campos comparables para combinar varios identificadores.
**Nota** Con claves de tipo interfaz, el valor concreto de cada clave también debe ser comparable.
**Ver también** `arrays/copia-comparacion`, `estructuras/comparacion-copia`
**Referencia** https://go.dev/ref/spec#Map_types

#### Consultar stock con una clave de dos enteros
**Clave** `usar-clave-compuesta`
**Objetivo** Identifica una casilla mediante un array con almacén y estante.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	ubicaciones := map[[2]int]int{{1, 3}: 7}
	stock, existe := ubicaciones[[2]int{1, 3}]
	fmt.Println(stock, existe)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7 true\n","stderr":"","status":0}

### range y orden explícito
**Clave** `range-orden`
**Definición** `range` recorre pares de clave y valor sin un orden garantizado. Para imprimir en orden, reúne las claves y ordénalas antes de consultar sus valores.
**Búsqueda** ordenar mapa go, range map go, orden determinista Go, sorted map keys
**Para recordar** Ordena las claves para que un informe tenga la misma presentación entre ejecuciones.
**Ver también** `slices/paquete-slices`, `mapas/paquete-maps`
**Referencia** https://go.dev/ref/spec#For_range

#### Imprimir categorías en orden alfabético
**Clave** `imprimir-stock-ordenado`
**Objetivo** Ordena las claves antes de imprimir el valor de cada categoría.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	stock := map[string]int{"bebidas": 4, "alimentos": 7}
	categorias := make([]string, 0, len(stock))
	for categoria := range stock {
		categorias = append(categorias, categoria)
	}
	slices.Sort(categorias)
	for _, categoria := range categorias {
		fmt.Println(categoria, stock[categoria])
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"alimentos 7\nbebidas 4\n","stderr":"","status":0}

### Paquete maps
**Clave** `paquete-maps`
**Definición** `maps` incluye operaciones como `Clone`, `Copy`, `Equal` y `Keys`.
**Búsqueda** paquete maps Go, maps.Clone, maps.Copy, maps.Equal, maps.Keys
**Para recordar** `Clone` crea un mapa separado y copia los pares. Los valores que dan acceso a otros datos pueden seguir compartiéndolos.
**Nota** `Keys` devuelve un iterador desde Go 1.23. Su orden sigue siendo el del recorrido del mapa.
**Ver también** `mapas/range-orden`
**Referencia** https://go.dev/pkg/maps/

#### Clonar y actualizar un inventario
**Clave** `comparar-mapas`
**Objetivo** Comprueba la igualdad de la copia y modifica un conteo en ella.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"fmt"
	"maps"
)

func main() {
	original := map[string]int{"bebidas": 4}
	copia := maps.Clone(original)
	iguales := maps.Equal(original, copia)
	copia["bebidas"] = 9
	fmt.Println(iguales, maps.Equal(original, copia), original["bebidas"], copia["bebidas"])
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true false 4 9\n","stderr":"","status":0}

## Punteros
**Clave** `punteros`

### Definición
**Clave** `definicion`
**Definición** Un valor de tipo `*T` puede señalar una variable de tipo `T`. A través de ese puntero puedes consultar o modificar su valor.
**Búsqueda** punteros go, puntero a valor, *T, apuntador go
**Para recordar** Usa un puntero cuando dos partes del programa necesiten acceder a la misma variable.
**Nota** El valor cero de un puntero es `nil`.
**Ver también** `punteros/direccion-desreferencia`, `punteros/puntero-nil`
**Referencia** https://go.dev/ref/spec#Pointer_types

#### Consultar las existencias mediante un puntero
**Clave** `consultar-ubicacion`
**Objetivo** Guarda la dirección de un entero y lee su valor a través del puntero.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	existencias := 4
	ubicacion := &existencias
	fmt.Printf("%T %d\n", ubicacion, *ubicacion)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"*int 4\n","stderr":"","status":0}

### Dirección & y desreferencia *
**Clave** `direccion-desreferencia`
**Definición** `&x` obtiene la dirección de una variable. `*p` accede a la variable señalada por un puntero válido.
**Búsqueda** dirección go, desreferencia go, operador &, operador *, &x, *p
**Para recordar** Asignar a `*p` cambia la variable a la que apunta `p`.
**Nota** Go admite tomar la dirección de un literal compuesto. El valor de otras expresiones debe ser direccionable según las reglas del lenguaje.
**Ver también** `punteros/mutacion`
**Referencia** https://go.dev/ref/spec#Address_operators

#### Ajustar una cantidad a través de su dirección
**Clave** `ajustar-existencias`
**Objetivo** Actualiza mediante el puntero y observa el mismo valor desde ambos nombres.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	cantidad := 4
	referencia := &cantidad
	*referencia += 3
	fmt.Println(cantidad, *referencia)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7 7\n","stderr":"","status":0}

### Puntero nil
**Clave** `puntero-nil`
**Definición** Un puntero nil carece de una variable señalada. Compararlo con `nil` permite decidir si se puede desreferenciar.
**Búsqueda** puntero nil Go, nil pointer, comprobar puntero, invalid memory address
**Para recordar** Comprueba `p != nil` antes de usar `*p` cuando la referencia pueda faltar.
**Nota** Desreferenciar un puntero nil provoca un panic.
**Ver también** `tipos/nil-comparabilidad`, `punteros/new`
**Referencia** https://go.dev/ref/spec#Address_operators

#### Comprobar un puntero antes de leer
**Clave** `comprobar-referencia`
**Objetivo** Observa el estado inicial, asigna la dirección de una cantidad y solo entonces lee su valor.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var pendiente *int
	faltaba := pendiente == nil
	cantidad := 4
	pendiente = &cantidad
	fmt.Println(faltaba, pendiente == nil, *pendiente)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true false 4\n","stderr":"","status":0}

### new(T) y new(expr)
**Clave** `new`
**Definición** `new(T)` devuelve un puntero a una variable inicializada con el valor cero de `T`. Desde Go 1.26, `new(expr)` inicializa la variable con el valor de la expresión.
**Búsqueda** new(expr) Go, new(T), new(4), Go 1.26 new, puntero inicializado
**Para recordar** Con `new(expresión)`, la variable nueva guarda una copia del valor calculado.
**Nota** Para versiones anteriores, asigna el valor a una variable y toma su dirección.
**Ver también** `punteros/direccion-desreferencia`
**Referencia** https://go.dev/ref/spec#Allocation

#### Comparar valor cero y expresión
**Clave** `comparar-inicializadores`
**Objetivo** Crea un entero con new(int) y otro con el resultado de una suma.
**Requisitos** Go 1.26 o posterior instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	base := 4
	vacio := new(int)
	total := new(base + 3)
	fmt.Println(*vacio, *total, base)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"0 7 4\n","stderr":"","status":0}

### Mutación mediante parámetros
**Clave** `mutacion`
**Definición** Una función recibe una copia del puntero pasado como argumento. Ese puntero conserva acceso a la variable del llamador.
**Búsqueda** pasar puntero a función Go, mutar por puntero, parámetro *int
**Para recordar** Si quieres cambiar la variable del llamador, modifica `*p`. Reasignar `p` dentro de la función cambia solo el parámetro.
**Ver también** `funciones/paso-valor`, `punteros/aliasing`
**Referencia** https://go.dev/ref/spec#Calls

#### Sumar existencias desde una función
**Clave** `registrar-entrega`
**Objetivo** Pasa la dirección de un contador para que la función lo actualice.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func registrar(stock *int, unidades int) {
	*stock += unidades
}
func main() {
	stock := 4
	registrar(&stock, 3)
	fmt.Println(stock)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

### Valores compartidos y aliasing
**Clave** `aliasing`
**Definición** Dos punteros iguales que señalan una variable permiten observar los cambios de esa misma variable. Copiar un puntero conserva el acceso al valor señalado.
**Búsqueda** aliasing puntero go, punteros compartidos, copiar puntero go, compartir variable
**Para recordar** Copia el valor señalado para editar una variable independiente cuando el valor es escalar.
**Nota** Imprimir direcciones no garantiza una salida reproducible. Comprueba la igualdad y el efecto de modificar los valores.
**Ver también** `punteros/mutacion`, `slices/aliasing`
**Referencia** https://go.dev/ref/spec#Pointer_types

#### Comparar un puntero compartido y un valor copiado
**Clave** `identificar-stock-compartido`
**Objetivo** Cambia la cantidad mediante un alias y observa que la copia del entero conserva su valor.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	stock := 4
	primero := &stock
	segundo := primero
	independiente := *primero
	*segundo = 9
	fmt.Println(primero == segundo, stock, *primero, independiente)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true 9 9 4\n","stderr":"","status":0}

## Estructuras
**Clave** `estructuras`

### Definición
**Clave** `definicion`
**Definición** Una estructura agrupa campos, cada uno con su propio tipo. Los campos con nombre se consultan mediante un selector como `producto.Stock`.
**Búsqueda** estructuras go, structs go, grupo de campos, registro Go
**Para recordar** Usa una estructura para dar nombre a los datos que describen la misma entidad.
**Ver también** `estructuras/literales-campos`
**Referencia** https://go.dev/ref/spec#Struct_types

#### Consultar el nombre y las existencias
**Clave** `leer-producto`
**Objetivo** Define un producto con dos campos y consulta ambos.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Producto struct {
	Nombre string
	Stock  int
}

func main() {
	producto := Producto{Nombre: "Café", Stock: 4}
	fmt.Println(producto.Nombre, producto.Stock)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café 4\n","stderr":"","status":0}

### type y struct
**Clave** `struct`
**Definición** Con `type Producto struct { ... }` declaras un tipo con nombre. Cada campo de la estructura declara su tipo.
**Búsqueda** type struct Go, declarar struct go, estructura con nombre, struct fields
**Para recordar** Una variable sin inicializador recibe el valor cero en cada campo.
**Ver también** `estructuras/literales-campos`, `tipos/tipos-definidos-alias`
**Referencia** https://go.dev/ref/spec#Struct_types

#### Observar los campos de un producto nuevo
**Clave** `observar-valor-cero`
**Objetivo** Declara una variable sin inicializador y muestra su tipo, texto y número.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Producto struct {
	Nombre         string
	PrecioCentavos int
}

func main() {
	var pendiente Producto
	fmt.Printf("%T %q %d\n", pendiente, pendiente.Nombre, pendiente.PrecioCentavos)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"main.Producto \"\" 0\n","stderr":"","status":0}

### Literales y campos
**Clave** `literales-campos`
**Definición** Un literal con claves, como `Producto{Nombre: "Café"}`, inicializa los campos indicados. Los demás reciben el valor cero.
**Búsqueda** literal struct go, inicializar campos go, struct literal, campos omitidos
**Para recordar** Los nombres de campo dejan explícito qué se inicializa aunque luego cambie el orden de la declaración.
**Nota** Si omites las claves, debes proporcionar todos los campos en su orden de declaración.
**Ver también** `estructuras/literales-selectores`
**Referencia** https://go.dev/ref/spec#Composite_literals

#### Crear un producto con algunos campos
**Clave** `crear-y-editar-producto`
**Objetivo** Observa el stock inicial y después modifica ese campo con un selector.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Producto struct {
	Nombre string
	Stock  int
}

func main() {
	producto := Producto{Nombre: "Café"}
	fmt.Println(producto.Nombre, producto.Stock)
	producto.Stock = 4
	fmt.Println(producto.Nombre, producto.Stock)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café 0\nCafé 4\n","stderr":"","status":0}

### Selectores en literales de Go 1.27
**Clave** `literales-selectores`
**Definición** Desde Go 1.27, un literal de estructura puede inicializar un campo promovido mediante su nombre, como `Stock: 4` para un campo de `Inventario` embebido.
**Búsqueda** selectores en literales Go 1.27, campo promovido literal, clave de struct Go 1.27, literal selector
**Para recordar** Para compilar con Go 1.26 o anterior, inicializa explícitamente el campo exterior con su propio literal.
**Nota** El camino hacia un campo promovido no puede atravesar un campo embebido de tipo puntero. Inicializar un campo y una parte de ese campo con claves separadas se rechaza.
**Ver también** `estructuras/embedding`, `estructuras/literales-campos`
**Referencia** https://go.dev/ref/spec#Composite_literals

#### Inicializar el stock con una clave promovida
**Clave** `inicializar-stock-promovido`
**Objetivo** Compara el literal de Go 1.27 con la inicialización explícita del campo embebido.
**Requisitos** Go 1.27 o posterior instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Inventario struct {
	Stock int
}
type Producto struct {
	Nombre string
	Inventario
}

func main() {
	directo := Producto{Nombre: "Café", Stock: 4}
	explicito := Producto{Nombre: "Café", Inventario: Inventario{Stock: 4}}
	fmt.Println(directo.Nombre, directo.Stock, directo == explicito)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café 4 true\n","stderr":"","status":0}

### Estructuras anónimas y anidadas
**Clave** `anonimas-anidadas`
**Definición** Puedes declarar una estructura sin asociarle un nombre de tipo. Un campo también puede tener su propio tipo de estructura, con nombre o anónimo.
**Búsqueda** struct anónimo go, struct anidado go, estructura sin nombre
**Para recordar** Un campo anidado con nombre se recorre con selectores sucesivos, como `producto.Ubicacion.Estante`.
**Ver también** `estructuras/embedding`
**Referencia** https://go.dev/ref/spec#Struct_types

#### Guardar una ubicación en una estructura anidada
**Clave** `registrar-estante`
**Objetivo** Define una forma de datos local con un campo anidado y asigna el estante.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

func main() {
	var producto struct {
		Nombre    string
		Ubicacion struct {
			Estante string
		}
	}
	producto.Nombre = "Café"
	producto.Ubicacion.Estante = "B2"
	fmt.Println(producto.Nombre, producto.Ubicacion.Estante)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café B2\n","stderr":"","status":0}

### Campos embebidos y promoción
**Clave** `embedding`
**Definición** Un campo embebido se declara con un tipo y sin un nombre de campo explícito. Sus campos pueden promoverse y consultarse con un selector corto cuando el nombre se resuelve sin ambigüedad.
**Búsqueda** embedding go, campo embebido, campo promovido, composición struct
**Para recordar** Con un campo embebido `Inventario`, `producto.Stock` puede seleccionar `producto.Inventario.Stock`.
**Nota** Si el mismo nombre aparece a la misma profundidad en varios campos embebidos, usa el camino explícito para distinguirlos.
**Ver también** `estructuras/literales-selectores`
**Referencia** https://go.dev/ref/spec#Struct_types

#### Leer un campo embebido por ambos caminos
**Clave** `leer-campo-promovido`
**Objetivo** Inicializa el campo exterior y compara el selector corto con el selector completo.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Inventario struct {
	Stock int
}
type Producto struct {
	Inventario
}

func main() {
	producto := Producto{Inventario: Inventario{Stock: 4}}
	fmt.Println(producto.Stock, producto.Inventario.Stock)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"4 4\n","stderr":"","status":0}

### Comparación y copia de estructuras
**Clave** `comparacion-copia`
**Definición** La asignación copia los valores de los campos de una estructura. Las estructuras de un mismo tipo se pueden comparar con `==` si todos sus campos son comparables.
**Búsqueda** comparar struct go, copia struct Go, estructura comparable, struct con slice
**Para recordar** Copiar un campo slice, mapa o puntero conserva acceso al almacenamiento que referenciaba ese campo.
**Nota** Una estructura con un campo slice o mapa no admite comparación con `==`.
**Ver también** `arrays/copia-comparacion`, `slices/aliasing`
**Referencia** https://go.dev/ref/spec#Comparison_operators

#### Modificar una copia y comparar las dos estructuras
**Clave** `comparar-dos-registros`
**Objetivo** Compara dos estructuras que tienen campos comparables, antes y después de un cambio en la copia.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Producto struct {
	Nombre string
	Stock  int
}

func main() {
	original := Producto{"Café", 4}
	copia := original
	iguales := original == copia
	copia.Stock = 9
	fmt.Println(iguales, original == copia, original.Stock, copia.Stock)
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"true false 4 9\n","stderr":"","status":0}

### Factorías NewX
**Clave** `factorias`
**Definición** Una función con un nombre como `NuevoProducto` puede reunir la validación y la inicialización de un tipo. En paquetes Go es común el nombre `New` o `NewTipo`.
**Búsqueda** factoría go, constructor Go, NewX, función New, inicializar estructura
**Para recordar** Haz explícito en la firma si devuelves un valor, un puntero o un error.
**Nota** `New` es una convención de nombres. `new` es una función predeclarada para crear variables.
**Ver también** `punteros/new`, `estructuras/literales-campos`
**Referencia** https://go.dev/ref/spec#Function_declarations

#### Crear un producto y rechazar un conteo negativo
**Clave** `validar-producto-nuevo`
**Objetivo** Valida la cantidad en la factoría y usa el producto únicamente cuando se pudo inicializar.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import "fmt"

type Producto struct {
	Nombre string
	Stock  int
}

func NuevoProducto(nombre string, stock int) (Producto, error) {
	if stock < 0 {
		return Producto{}, fmt.Errorf("las existencias deben ser no negativas")
	}
	return Producto{Nombre: nombre, Stock: stock}, nil
}
func main() {
	for _, cantidad := range []int{4, -1} {
		producto, err := NuevoProducto("Café", cantidad)
		if err != nil {
			fmt.Println(err)
			continue
		}
		fmt.Println(producto.Nombre, producto.Stock)
	}
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"Café 4\nlas existencias deben ser no negativas\n","stderr":"","status":0}

### Tags de campos
**Clave** `tags`
**Definición** Una etiqueta de campo es un literal de cadena unido a su declaración. Paquetes como `encoding/json` leen estas etiquetas para decidir cómo representar los datos.
**Búsqueda** struct tags go, etiquetas struct, json tag go, omitempty, encoding/json
**Para recordar** Incluye el nombre de la clave JSON en la etiqueta y conserva el nombre Go del campo para usarlo en el programa.
**Nota** `encoding/json` solo codifica los campos exportados. Con `omitempty` se omite, entre otros casos, el cero de un campo numérico.
**Ver también** `estructuras/struct`
**Referencia** https://go.dev/ref/spec#Struct_types

#### Cambiar los nombres de las claves JSON
**Clave** `serializar-etiquetas`
**Objetivo** Serializa una etiqueta con acento y omite un conteo cuyo valor es cero.
**Requisitos** Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.
**Perfil** `go-native`
**Archivo** `main.go`
**Tipo de resultado** `salida`

```go
package main

import (
	"encoding/json"
	"fmt"
)

type Producto struct {
	Nombre string `json:"nombre"`
	Stock  int    `json:"stock,omitempty"`
}

func main() {
	etiqueta, err := json.Marshal(Producto{Nombre: "Café"})
	if err != nil {
		fmt.Println(err)
		return
	}
	fmt.Println(string(etiqueta))
}
```

```bash
go run main.go
```

**Resultado esperado** {"stdout":"{\"nombre\":\"Café\"}\n","stderr":"","status":0}

## Fuentes

- [Especificación de Go](https://go.dev/ref/spec)
- [Historial de versiones de Go](https://go.dev/doc/devel/release)
