---
titulo: filter, where, isin y between
orden: 60
busqueda:
  - filter
  - where
  - isin
  - between
  - "&"
  - "|"
plantilla: curso
---

## Explicación

filter y where mantienen filas que cumplen expresiones booleanas. isin comprueba pertenencia y between comprueba un intervalo inclusivo.

## Ejemplo [1] · Filtrar importes en un rango

```python
spark.table('orders').filter((F.col('status')=='completed') & F.col('amount').between(100,200)).select('order_id').orderBy('order_id').show()
```

### Resultado

101, 102, 105, 107, 108.

## Para recordar

Usa & y | con paréntesis en expresiones Column; no and/or de Python.
