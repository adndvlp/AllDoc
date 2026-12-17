---
titulo: Muestreo y semillas
orden: 30
busqueda:
  - sample
  - set.seed
  - muestreo aleatorio
plantilla: curso
---

## Explicación

`sample()` selecciona elementos con o sin reemplazo; `set.seed()` fija el estado inicial del generador aleatorio.

## Ejemplo [1] · Seleccionar dos clientes sin reemplazo

```r probar
set.seed(42)
x <- sample(clientes$id, size = 2, replace = FALSE)
length(unique(x))
```

Se obtienen dos identificadores diferentes.

### Resultado

`2`.

## Para recordar

Una semilla permite repetir una simulación con el mismo entorno y algoritmo.
