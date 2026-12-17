---
titulo: isin y between
orden: 30
busqueda:
  - isin y between
  - seleccionar clientes e importes
  - filtros
plantilla: curso
---

## Explicación

`isin()` compara con una lista; `between()` incluye ambos límites.

## Ejemplo [1] · Seleccionar clientes e importes

```python
orders.where(F.col("customer_id").isin(1,2) & F.col("amount").between(200,500)).select("order_id").orderBy("order_id").show()
```

### Resultado

101,102,105.

## Para recordar

Para negar una condición, usa ~ sobre la expresión.
