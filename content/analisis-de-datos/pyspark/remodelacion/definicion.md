---
titulo: Remodelación de datos
orden: 10
busqueda:
  - Remodelación de datos
  - mostrar estados como columnas
  - remodelacion
plantilla: curso
---

## Explicación

Pivot transforma valores de una columna en columnas; unpivot o melt convierte columnas de medida en filas.

## Ejemplo [1] · Mostrar estados como columnas

```python
orders.groupBy("customer_id").pivot("status",["completed","cancelled"]).sum("amount").orderBy("customer_id").show()
```

### Resultado

(1,700,NULL),(2,700,300),(3,900,NULL).

## Para recordar

Cambia la forma de la tabla, no los hechos originales.
