---
titulo: Depuración
orden: 30
busqueda:
  - debugonce
  - traceback
  - browser
plantilla: curso
---

## Explicación

`traceback()` muestra llamadas tras un error no capturado; `debugonce()` y `browser()` permiten inspeccionar ejecución.

## Ejemplo [1] · Inspeccionar la definición de una función

```r probar
calcular <- function(x) sum(x)
body(calcular)
```

Puedes revisar el cuerpo antes de iniciar depuración interactiva.

### Resultado

Expresión `sum(x)`.

## Para recordar

Reproduce primero el fallo con el mínimo código.
