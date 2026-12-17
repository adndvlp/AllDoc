---
titulo: Filtros
orden: 10
busqueda:
  - Filtros
  - filtrar por importe
  - filtros
plantilla: curso
---

## Explicación

`filter()` y `where()` conservan filas cuya condición sea verdadera.

## Ejemplo [1] · Filtrar por importe

```python
orders.filter(F.col("amount") > 300).select("order_id").orderBy("order_id").show()
```

### Resultado

101,103,106.

## Para recordar

NULL o false no superan el filtro.
