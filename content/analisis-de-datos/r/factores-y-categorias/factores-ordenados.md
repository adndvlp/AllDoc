---
titulo: Factores ordenados
orden: 20
busqueda:
  - ordinal
  - ordered
  - niveles
plantilla: curso
---

## Explicación

`ordered()` representa categorías ordinales.

## Ejemplo [1] · Definir niveles de satisfacción

```r probar
x <- ordered(c("alto", "bajo"), levels = c("bajo", "medio", "alto"))
x[1] > x[2]
```

Alto supera a bajo según los niveles.

### Resultado

`TRUE`.

## Para recordar

Ordena por significado, no alfabéticamente.
