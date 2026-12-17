---
titulo: Profiling y memoria
orden: 30
busqueda:
  - Rprof
  - profvis
  - memoria
  - benchmarking
plantilla: curso
---

## Explicación

`Rprof()` registra muestras de ejecución; `object.size()` estima el tamaño de un objeto.

## Ejemplo [1] · Comparar tamaños de vectores

```r probar
object.size(numeric(1000)) > object.size(numeric(10))
```

Se comparan dos objetos del mismo tipo.

### Resultado

`TRUE`.

## Para recordar

El tamaño de un objeto no equivale siempre a toda la memoria del proceso.
