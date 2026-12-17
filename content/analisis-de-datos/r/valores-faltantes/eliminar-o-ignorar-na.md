---
titulo: Eliminar o ignorar NA
orden: 30
busqueda:
  - na.rm
  - na.omit
  - complete.cases
plantilla: curso
---

## Explicación

`na.omit()` elimina observaciones faltantes; `na.rm = TRUE` las excluye de una agregación compatible.

## Ejemplo [1] · Calcular una media disponible

```r probar
mean(c(10, NA, 20), na.rm = TRUE)
```

Se promedian solo 10 y 20.

### Resultado

`15`.

## Para recordar

Ignorar NA cambia el denominador del cálculo.
