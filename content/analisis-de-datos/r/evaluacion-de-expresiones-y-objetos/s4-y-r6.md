---
titulo: S4 y R6
orden: 40
busqueda:
  - S4
  - R6
  - slots
  - objetos mutables
plantilla: curso
---

## Explicación

S4 define clases y métodos formales con slots; R6 crea objetos con métodos y semántica de referencia.

## Ejemplo [1] · Crear una clase de contador

```r probar
Contador <- R6::R6Class("Contador", public = list(n = 0, sumar = function() self$n <- self$n + 1))
x <- Contador$new()
x$sumar()
x$n
```

El método cambia el estado de la instancia.

### Resultado

`1`.

## Para recordar

R6 permite modificar el mismo objeto a través de referencias.

## Nota

Requiere R6; S4 usa methods::setClass y methods::setMethod.
