---
titulo: Ordenamiento y límites
orden: 10
busqueda:
  - Ordenamiento y límites
  - obtener dos pedidos mayores
  - ordenamiento y limites
plantilla: curso
---

## Explicación

`orderBy()` y `sort()` ordenan por una o varias expresiones; `limit()` limita la cantidad de filas.

## Ejemplo [1] · Obtener dos pedidos mayores

```python
orders.orderBy(F.desc("amount"), "order_id").select("order_id", "amount").limit(2).show()
```

### Resultado

(106,800), (103,700).

## Para recordar

Para un top N reproducible, ordena antes de limitar.
