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

## Fuentes

- [Especificación de Go](https://go.dev/ref/spec)
- [Historial de versiones de Go](https://go.dev/doc/devel/release)
