---
titulo: testthat
orden: 40
busqueda:
  - testthat
  - expect_equal
  - unit test
plantilla: curso
---

## Explicación

testthat compara resultados reales con expectativas y agrupa comprobaciones en pruebas.

## Ejemplo [1] · Comprobar una función de descuento

```r
descuento <- function(x) x * .9
testthat::test_that("descuento del 10%", {
  testthat::expect_equal(descuento(100), 90)
})
```

La expectativa compara el resultado con 90. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Prueba aprobada.

## Para recordar

Prueba casos normales, límites y valores faltantes.

## Nota

Requiere testthat.
