---
titulo: Agrupar varias columnas
orden: 30
busqueda:
  - varios grupos
  - ungroup
  - .groups
plantilla: curso
---

## Explicación

La combinación de valores define cada grupo; `ungroup()` elimina agrupación residual.

## Ejemplo [1] · Resumir por cliente y estado

```r probar
pedidos |> group_by(cliente_id, estado) |> summarise(total = sum(monto), .groups = "drop")
```

Marta tiene dos grupos.

### Resultado

Cuatro filas: `(1,completado,300)`, `(2,completado,400)`, `(3,cancelado,150)`, `(3,completado,50)`.

## Para recordar

Usa `.groups = "drop"` si no deseas heredar agrupación.
