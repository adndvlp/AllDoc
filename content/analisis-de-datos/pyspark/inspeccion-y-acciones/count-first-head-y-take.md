---
titulo: count, first, head y take
orden: 30
busqueda:
  - count
  - first
  - head y take
  - recuperar dos ids
  - inspeccion y acciones
plantilla: curso
---

## Explicación

`count()` cuenta filas; `first()`, `head()` y `take(n)` recuperan pocas filas como objetos Row.

## Ejemplo [1] · Recuperar dos IDs

```python
print(orders.select("order_id").orderBy("order_id").take(2))
print(orders.count())
```

### Resultado

[Row(order_id=101), Row(order_id=102)] y 6.

## Para recordar

Sin orden explícito, la primera fila no tiene significado de negocio.
