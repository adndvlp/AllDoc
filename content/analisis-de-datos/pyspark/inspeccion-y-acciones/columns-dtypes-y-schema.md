---
titulo: columns, dtypes y schema
orden: 20
busqueda:
  - columns
  - dtypes y schema
  - consultar columnas
  - inspeccion y acciones
plantilla: curso
---

## Explicación

Estas propiedades describen las columnas y sus tipos sin convertir las filas a Python.

## Ejemplo [1] · Consultar columnas

```python
print(orders.columns)
```

### Resultado

['order_id', 'customer_id', 'amount', 'order_date', 'status', 'coupon'].

## Para recordar

`schema` incluye información de nulabilidad y campos anidados.
