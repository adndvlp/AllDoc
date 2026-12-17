---
titulo: Operadores y condiciones compuestas
orden: 20
busqueda:
  - Operadores y condiciones compuestas
  - filtrar pedidos completados costosos
  - filtros
plantilla: curso
---

## Explicación

Usa ==, !=, >, >= y los demás comparadores; combina Columns con &, | y ~, colocando paréntesis.

## Ejemplo [1] · Filtrar pedidos completados costosos

```python
orders.where((F.col("status") == "completed") & (F.col("amount") >= 500)).select("order_id").orderBy("order_id").show()
```

### Resultado

101,103,106.

## Para recordar

`and`, `or` y `not` de Python no combinan Columns.
