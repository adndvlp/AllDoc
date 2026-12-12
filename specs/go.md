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
