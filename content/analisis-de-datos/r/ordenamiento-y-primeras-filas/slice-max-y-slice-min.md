---
titulo: slice_max y slice_min
orden: 30
busqueda:
  - top N
  - máximos
  - mínimos
plantilla: curso
---

## Explicación

Seleccionan extremos según una columna; `with_ties` controla si se incluyen empates.

## Ejemplo [1] · Obtener los pedidos de menor importe

```r probar
pedidos |> slice_min(monto, n = 1) |> pull(id)
```

El mínimo es 50.

### Resultado

`105`.

## Para recordar

Con empates, la cantidad puede superar n.
