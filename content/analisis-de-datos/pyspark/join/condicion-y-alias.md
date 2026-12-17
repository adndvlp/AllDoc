---
titulo: Condición y alias
orden: 20
busqueda:
  - Condición y alias
  - unir usando on explícito
  - join
plantilla: curso
---

## Explicación

Una condición Column permite comparar nombres distintos o varias expresiones; `alias()` desambigua referencias de ambos lados.

## Ejemplo [1] · Unir usando ON explícito

```python
o = orders.alias("o")
c = customers.alias("c")
o.join(c,F.col("o.customer_id")==F.col("c.customer_id")).select("o.order_id","c.name").orderBy("order_id").show(1)
```

### Resultado

101,Ana.

## Para recordar

Una lista de nombres de clave comunes genera una sola copia de esas claves.
