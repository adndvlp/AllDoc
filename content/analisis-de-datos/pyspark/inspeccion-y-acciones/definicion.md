---
titulo: Inspección y acciones
orden: 10
busqueda:
  - Inspección y acciones
  - inspeccionar pedidos
  - inspeccion y acciones
plantilla: curso
---

## Explicación

Inspeccionar permite conocer el esquema, ejemplos de filas y tamaño de los datos sin traer necesariamente el dataset completo al driver.

## Ejemplo [1] · Inspeccionar pedidos

```python
orders.printSchema()
orders.orderBy("order_id").show(2)
```

### Resultado

order_id y customer_id enteros, amount entero, order_date date, status string, coupon string; se muestran 101 y 102.

## Para recordar

Primero esquema y muestra; después análisis.
