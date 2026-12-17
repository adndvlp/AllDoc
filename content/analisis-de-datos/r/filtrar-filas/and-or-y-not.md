---
titulo: AND, OR y NOT
orden: 20
busqueda:
  - filtros múltiples
  - AND
  - OR
  - NOT
plantilla: curso
---

## Explicación

Usa `&`, `|`, `!` o varias condiciones separadas por comas (AND).

## Ejemplo [1] · Filtrar por estado e importe

```r probar
pedidos |> filter(estado == "completado", monto >= 200) |> pull(id)
```

Ambas condiciones deben ser verdaderas.

### Resultado

`c(102, 103)`.

## Para recordar

Agrupa OR con paréntesis si se combina con AND.
