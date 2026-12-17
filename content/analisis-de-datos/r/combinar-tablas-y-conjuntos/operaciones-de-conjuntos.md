---
titulo: Operaciones de conjuntos
orden: 20
busqueda:
  - UNION
  - INTERSECT
  - EXCEPT
  - setdiff
plantilla: curso
---

## Explicación

`union()`, `intersect()` y `setdiff()` combinan, intersectan o restan conjuntos, eliminando duplicados.

## Ejemplo [1] · Encontrar códigos exclusivos

```r probar
setdiff(c("MX", "ES", "MX"), c("ES", "US"))
```

Se conservan valores de a ausentes de b.

### Resultado

`"MX"`.

## Para recordar

`setdiff(a,b)` no equivale a `setdiff(b,a)`.
