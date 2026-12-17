---
titulo: Return y funciones anónimas
orden: 30
busqueda:
  - return
  - lambda
  - función anónima
plantilla: curso
---

## Explicación

`return()` termina una función devolviendo un objeto; una función anónima se crea sin asignarle nombre.

## Ejemplo [1] · Controlar división por cero

```r probar
ratio <- function(a, b) {
  if (b == 0) return(NA_real_)
  a / b
}
ratio(5, 0)
```

Se retorna antes de dividir.

### Resultado

`NA_real_`.

## Para recordar

El retorno temprano evita ejecutar lo restante.
