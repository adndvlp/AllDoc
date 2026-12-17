---
titulo: Self join
orden: 70
busqueda:
  - Self join
  - encontrar clientes distintos del mismo país
  - join
plantilla: curso
---

## Explicación

Un self join usa dos alias del mismo DataFrame para relacionar filas entre sí.

## Ejemplo [1] · Encontrar clientes distintos del mismo país

```python
a=customers.alias("a")
b=customers.alias("b")
a.join(b,(F.col("a.country")==F.col("b.country")) & (F.col("a.customer_id")<F.col("b.customer_id"))).select(F.col("a.name").alias("a"),F.col("b.name").alias("b")).orderBy("a").show()
```

### Resultado

(Ana,Luis),(Marta,Sofia).

## Para recordar

Evita columnas ambiguas y condiciones que combinen una fila consigo misma sin intención.
