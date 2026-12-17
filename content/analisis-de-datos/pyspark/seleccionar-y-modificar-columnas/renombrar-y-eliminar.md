---
titulo: Renombrar y eliminar
orden: 50
busqueda:
  - Renombrar y eliminar
  - renombrar importe y quitar cupón
  - seleccionar y modificar columnas
plantilla: curso
---

## Explicación

`withColumnRenamed`, `withColumnsRenamed` y `drop` cambian las columnas del nuevo DataFrame.

## Ejemplo [1] · Renombrar importe y quitar cupón

```python
print(orders.withColumnRenamed("amount", "total").drop("coupon").columns)
```

### Resultado

order_id, customer_id, total, order_date, status.

## Para recordar

No alteran el DataFrame original.
