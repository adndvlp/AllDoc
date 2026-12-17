---
titulo: Partitions, shuffle y data skew
orden: 30
busqueda:
  - partition
  - shuffle
  - skew
  - exchange
plantilla: curso
---

## Explicación

Una partición es una unidad de datos procesada por tareas. Shuffle redistribuye datos y skew aparece cuando pocas claves concentran demasiadas filas.

## Ejemplo [1] · Detectar una clave concentrada

```python
spark.table('orders').groupBy('customer_id').count().orderBy(F.desc('count')).show()
```

### Resultado

Cliente 1 tiene 3 filas, 2 y 3 tienen 2, 4 tiene 1; es una distribución pequeña ilustrativa.

## Para recordar

Una clave muy frecuente puede concentrar trabajo en pocas tareas.
