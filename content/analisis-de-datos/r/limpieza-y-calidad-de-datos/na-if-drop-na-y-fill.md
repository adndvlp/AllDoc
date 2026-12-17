---
titulo: na_if, drop_na y fill
orden: 30
busqueda:
  - NULLIF
  - missing values
  - fill
plantilla: curso
---

## Explicación

`na_if()` transforma un valor específico en NA; `drop_na()` elimina filas; `fill()` propaga valores vecinos por orden.

## Ejemplo [1] · Convertir código vacío a faltante

```r probar
na_if(c("MX", "", "ES"), "")
```

Solo se cambia la cadena vacía.

### Resultado

`c("MX", NA, "ES")`.

## Para recordar

Ordena y agrupa antes de propagar valores.
