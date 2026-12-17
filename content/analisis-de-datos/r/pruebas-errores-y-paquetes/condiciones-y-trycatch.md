---
titulo: Condiciones y tryCatch
orden: 20
busqueda:
  - tryCatch
  - warning
  - stop
  - error
plantilla: curso
---

## Explicación

`stop()` señala error; `warning()` advierte; `tryCatch()` permite manejar condiciones.

## Ejemplo [1] · Dar una alternativa ante un fallo conocido

```r probar
tryCatch(stop("Dato inválido"), error = function(e) NA_real_)
```

El manejador devuelve un valor faltante.

### Resultado

`NA_real_`.

## Para recordar

Captura únicamente los errores que sepas tratar.
