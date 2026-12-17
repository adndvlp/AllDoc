---
titulo: Funciones y alcance
orden: 10
busqueda:
  - function
  - return
  - argumentos
plantilla: curso
---

## Explicación

`function()` define una operación reutilizable con argumentos y un resultado. R devuelve la última expresión evaluada salvo retorno explícito.

## Ejemplo [1] · Calcular un impuesto

```r probar
con_impuesto <- function(monto) monto * 1.16
con_impuesto(100)
```

El argumento se sustituye por 100.

### Resultado

`116` (aprox.).

## Para recordar

Define una vez y llama tantas veces como necesites.
