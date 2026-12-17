---
titulo: lapply, sapply y vapply
orden: 30
busqueda:
  - sapply
  - vapply
  - FUN.VALUE
plantilla: curso
---

## Explicación

`sapply()` intenta simplificar una lista; `vapply()` exige un tipo de salida explícito.

## Ejemplo [1] · Contar caracteres

```r probar
vapply(c("MX", "USA"), nchar, integer(1))
```

`integer(1)` exige un entero por elemento.

### Resultado

Vector entero nombrado MX=2, USA=3.

## Para recordar

Usa vapply si necesitas una salida predecible.
